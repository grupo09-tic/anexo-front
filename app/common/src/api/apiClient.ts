import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { authService, authEndpoints } from '../auth';

const convertBigIntsToStrings = (data: any): any => {
    if (data === null || typeof data !== 'object') return data;
    if (Array.isArray(data)) return data.map(convertBigIntsToStrings);
    if (data instanceof Date) return data;
    const newData: { [key: string]: any } = {};
    for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
            const value = data[key];
            if (typeof value === 'bigint') newData[key] = value.toString();
            else if (typeof value === 'object') newData[key] = convertBigIntsToStrings(value);
            else newData[key] = value;
        }
    }
    return newData;
};

const defaultConfig: AxiosRequestConfig = {
    baseURL: typeof import.meta.env !== 'undefined' ? import.meta.env.VITE_API_URL : '/api',
    timeout: 10000,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
};

export class ApiClient {
    public client: AxiosInstance;

    constructor(config: AxiosRequestConfig = {}) {
        this.client = axios.create({ ...defaultConfig, ...config });

        this.client.interceptors.request.use(
            (config) => {
                if (config.data && ['post', 'put', 'patch', 'delete'].includes(config.method as string)) {
                    config.data = convertBigIntsToStrings(config.data);
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        this.client.interceptors.request.use(
            (config) => {
                const token = authService.getAccessToken();
                if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
                return config;
            },
            (error) => Promise.reject(error)
        );

        this.client.interceptors.response.use(
            (response) => response,
            async (error) => {
                const originalRequest = error.config;
                if (!originalRequest) return Promise.reject(error);

                const isLoginRequest = originalRequest.url?.includes('auth/login');
                const isRefreshRequest = originalRequest.url === authEndpoints.refreshToken;

                if (error.response?.status === 401 && !isRefreshRequest && !isLoginRequest) {
                    
                    return new Promise((resolve, reject) => {
                        // Esse lock é compartilhado entre todas as tabs do navegador
                        navigator.locks.request('token-refresh-lock', async (lock) => {
                            
                            // 1. Verifica se outra tab JÁ usou o refreshToken enquanto "esperamos na linha"
                            const currentToken = authService.getAccessToken();
                            const failedRequestToken = originalRequest.headers['Authorization']?.replace('Bearer ', '');
                            
                            if (currentToken && currentToken !== failedRequestToken) {
                                // Outra tab já fez: então, atualiza o header e tenta novamente
                                originalRequest.headers['Authorization'] = 'Bearer ' + currentToken;
                                return this.client(originalRequest).then(resolve).catch(reject);
                            }

                            // 2. Nós somos a primeira tab a chegar no lock, nós fazemos o refresh 
                            try {
                                const rememberMe = localStorage.getItem('remember_me') === 'true';
                                const response = await this.client.post(authEndpoints.refreshToken, {}, {
                                    headers: { 'x-remember-me': rememberMe ? 'true' : 'false' }
                                });

                                const { token: newAccessToken } = response.data.data;
                                authService.setToken(newAccessToken);
                                originalRequest.headers['Authorization'] = 'Bearer ' + newAccessToken;
                                
                                resolve(this.client(originalRequest));
                            } catch (refreshError) {
                                window.dispatchEvent(new CustomEvent('axios:logout')); 
                                reject(refreshError);
                            }
                        });
                    });
                }

                if (!error.response) {
                    const netError = new Error('O servidor não respondeu.');
                    if (!isLoginRequest) window.dispatchEvent(new CustomEvent('axios:network-error'));
                    return Promise.reject(netError);
                }

                if (error.response?.status === 401) {
                    if (isLoginRequest) {
                        const data = error.response.data;
                        const message = data?.error?.message || data?.message || 'E-mail ou senha incorretos.';
                        const authError = Object.assign(new Error(message), { code: data?.code });
                        return Promise.reject(authError);
                    }
                    window.dispatchEvent(new CustomEvent('axios:unauthorized'));
                    return Promise.reject(error);
                }

                if (error.response?.status === 422) {
                    if (isRefreshRequest) return Promise.reject(error);
                    const msg = error.response.data.error?.message || 'Dados inválidos.';
                    if (!isLoginRequest) {
                        window.dispatchEvent(new CustomEvent('axios:unprocessable-entity', { detail: error.response.data.error }));
                    }
                    return Promise.reject(new Error(msg));
                }

                return Promise.reject(error);
            }
        );
    }

    async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.post(url, data, config);
        return response.data;
    }

    async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.get(url, config);
        return response.data;
    }
    
    async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.patch(url, data, config);
        return response.data;
    }

    async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.put(url, data, config);
        return response.data;
    }

    async delete<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response: AxiosResponse<T> = await this.client.delete(url, { ...config, data });
        return response.data;
    }
}

export const apiClient = new ApiClient();
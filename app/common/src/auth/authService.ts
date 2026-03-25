import Cookies from 'js-cookie';
import { apiClient } from '../api/apiClient';
import { authEndpoints } from './auth.endpoints';
import { UpdatePasswordFormData } from '../schemas/auth.schemas';

export interface PermissionItem {
  acao: string;
  permissao: number;
}

export interface RoutinePermission {
  rotina: string;
  permissoes: PermissionItem[];
}

export interface UserFromApi {
  id: number;
  nome: string;
  email: string;
  avatar: string | null;
  ultimoAcesso: string | Date | null;
  perfilUsuario: {
    id: number | string;
    nome: string;
    permissao: RoutinePermission[];
  };
}

export interface LoginResponseData {
  usuario: UserFromApi;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface LoginCredentials extends Record<string, string | boolean | undefined> {
  email: string;
  senha: string;
  rememberMe?: boolean;
}

export interface ResetPasswordCredentials {
  refreshToken: string;
  senha: string;
  confirmacaoSenha: string;
}

export interface UpdatePasswordCredentials {
  senhaAtual: string;
  novaSenha: string;
  confirmacaoNovaSenha: string;
}

const TOKEN_COOKIE_NAME = 'auth_token';

export const authService = {
  
  async login(credentials: LoginCredentials): Promise<LoginResponseData> {
    const response = await apiClient.post<ApiResponse<LoginResponseData>>(
      authEndpoints.login,
      credentials,
    );

    const loginData = response.data; 
    const { token: accessToken } = loginData;

    if (accessToken) {
      this.setToken(accessToken);
    }
    
    if (credentials.rememberMe) {
      localStorage.setItem('remember_me', 'true');
    } else {
      localStorage.removeItem('remember_me');
    }

    return loginData;
  },

  async getCurrentUser(): Promise<UserFromApi | null> {
    try {
      const response = await apiClient.get<ApiResponse<UserFromApi>>(authEndpoints.me);
      return response.data; 
    } catch (error) {
      console.error('[AuthService] Error fetching current user:', error);
      return null;
    }
  },

  async forgotPassword(email: string): Promise<void> {
    await apiClient.post(authEndpoints.forgotPassword, { email });
  },

  async resetPassword(credentials: ResetPasswordCredentials): Promise<void> {
    await apiClient.post(authEndpoints.resetPassword, credentials);
  },

  async updatePassword(credentials: UpdatePasswordFormData): Promise<void> {
    const payload: UpdatePasswordCredentials = {
      senhaAtual: credentials.currentPassword,        
      novaSenha: credentials.newPassword,           
      confirmacaoNovaSenha: credentials.confirmNewPassword
    };
    await apiClient.patch(authEndpoints.updatePassword, payload);
  },
   
  async logout(): Promise<void> {
    console.warn("[AuthService] Logout triggered.");
    try {
      await apiClient.post(authEndpoints.logout);
    } catch (error) {
      console.error('[AuthService] Logout API error:', error);
    } finally {
      Cookies.remove(TOKEN_COOKIE_NAME, { path: '/' });
      localStorage.removeItem('remember_me');
    }
  },
  
  isAuthenticated(): boolean {
    return !!Cookies.get(TOKEN_COOKIE_NAME);
  },
  
  getAccessToken(): string | undefined {
    return Cookies.get(TOKEN_COOKIE_NAME);
  },

  getRefreshToken(): string | null {
    return null; // Cookie HttpOnly invisível para o JavaScript 
  },

  setToken(token: string): void {
    // 1 hora
    const expires = new Date(Date.now() + 60 * 60 * 1000);

    Cookies.set(TOKEN_COOKIE_NAME, token, {
      expires: expires,
      path: '/',
      sameSite: 'lax',
      secure: window.location.protocol === 'https:',
    });
  }
};
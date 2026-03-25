import { apiClient, ApiListResponse, ApiResponse } from "@front-end/common";
import { DeleteInput } from "@front-end/common/src/schemas";
import { ApiKeyDTO, CreateApiKeyInput } from '../schemas/apiKeys.schema';

const endpoints = {
  list: '/api-key',
  getById: (id: string | number) => `/api-key/${id}`,
  create: '/api-key',
  delete: (id: string | number) => `/api-key/${id}`,
  exportCsv: '/api-key/export/csv', 
};

interface ApiKeyApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  id?: string;
  nome?: string;
  ativo?: string;
}

const getAll = async (params: ApiKeyApiParams) => {
  const response = await apiClient.client.get<ApiListResponse<ApiKeyDTO>>(endpoints.list, { params });
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getById = async (id: string | number) => {
  const response = await apiClient.client.get<ApiResponse<ApiKeyDTO>>(endpoints.getById(id));
  const { data } = response.data;
  return { data };
};

const createApiKey = async (data: CreateApiKeyInput) => {
  const response = await apiClient.post<ApiResponse<ApiKeyDTO>>(endpoints.create, data);
  return response.data;
}; 

const deleteApiKey = async (id: string | number, data: DeleteInput) => {
  const response = await apiClient.delete(endpoints.delete(id), data);
  return response.data;
};

const exportCsv = async (filters: any) => {
  const response = await apiClient.client.get(endpoints.exportCsv, {
    params: filters,
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `apikeys_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const ApiKeyService = {
  getAll,
  getById,
  createApiKey,
  deleteApiKey,
  exportCsv
};
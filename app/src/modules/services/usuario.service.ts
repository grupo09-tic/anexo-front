import { apiClient, DeleteInput } from '@front-end/common';
import type { ApiListResponse, ApiResponse, ApiUploadProgress } from '@front-end/common';
import { type UsuarioDTO, type CreateUsuarioInput, type UpdateUsuarioInput } from '../schemas/usuario.schema';

const endpoints = {
  list: '/usuario',
  getById: (id: string | number) => `/usuario/${id}`,
  create: '/usuario',
  update: (id: string | number) => `/usuario/${id}`,
  delete: (id: string | number) => `/usuario/${id}`,
  uploadAvatar: (id: string | number) => `/usuario/${id}/avatar`,
  exportCsv: '/usuario/export/csv', 
};

interface UsuarioApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  id?: string;
  nome?: string;
  email?: string;
  ativo?: boolean;
}

const getAll = async (params: UsuarioApiParams) => {
  const response = await apiClient.client.get<ApiListResponse<UsuarioDTO>>(endpoints.list, { params });
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getById = async (id: string | number) => {
  const response = await apiClient.client.get<ApiResponse<UsuarioDTO>>(endpoints.getById(id));
  const { data } = response.data;
  return { data };
};

const createUsuario = async (data: CreateUsuarioInput) => {
  const response = await apiClient.post<ApiResponse<UsuarioDTO>>(endpoints.create, data);
  return response.data;
};

const updateUsuario = async (id: string, data: UpdateUsuarioInput) => {
  const response = await apiClient.put<ApiResponse<UsuarioDTO>>(endpoints.update(id), data);
  return response.data;
};

const deleteUsuario = async (id: string, data: DeleteInput) => {
  const response = await apiClient.delete(endpoints.delete(id), data);
  return response.data;
};

const uploadAvatar = (
  id: string,
  file: File,
  onUploadProgress?: ApiUploadProgress
) => {
  const formData = new FormData();
  formData.append('avatar', file); 

  return apiClient.client.patch(endpoints.uploadAvatar(id), formData, {
    headers: { 'Content-Type': 'multipart/form-data', },
    onUploadProgress,
  });
};

const exportCsv = async (filters: any) => {
  const response = await apiClient.client.get(endpoints.exportCsv, {
    params: filters,
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `usuarios_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const UsuarioService = {
  getAll,
  getById,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  uploadAvatar,
  exportCsv,
};
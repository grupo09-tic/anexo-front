import { apiClient, DeleteInput } from '@front-end/common';
import type { ApiListResponse, ApiResponse } from '@front-end/common';
import { type PerfilUsuarioDTO } from '../schemas/perfilUsuario.schema';
import { CreatePerfilUsuarioInput, UpdatePerfilUsuarioInput } from '../schemas';

const endpoints = {
  list: '/perfilUsuario',
  getById: (id: string | number) => `/perfilUsuario/${id}`,
  create: '/perfilUsuario',
  update: (id: string | number) => `/perfilUsuario/${id}`,
  delete: (id: string | number) => `/perfilUsuario/${id}`,
  clone: (id: string | number) => `/perfilUsuario/${id}/clone`,
  exportCsv: '/perfilUsuario/export/csv',
};

interface PerfilUsuarioApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  id?: string;
  nome?: string;
}

const getAll = async (params: PerfilUsuarioApiParams) => {
  const response = await apiClient.client.get<ApiListResponse<PerfilUsuarioDTO>>(endpoints.list, { params });
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getById = async (id: string | number) => {
  const response = await apiClient.client.get<ApiResponse<PerfilUsuarioDTO>>(endpoints.getById(id));
  const { data } = response.data;
  return { data };
};

const createPerfilUsuario = async (data: CreatePerfilUsuarioInput) => {
  const response = await apiClient.post<ApiResponse<PerfilUsuarioDTO>>(endpoints.create, data);
  return response.data;
};

const updatePerfilUsuario = async (id: string, data: UpdatePerfilUsuarioInput) => {
  const response = await apiClient.put<ApiResponse<PerfilUsuarioDTO>>(endpoints.update(id), data);
  return response.data;
};

const deletePerfilUsuario = async (id: string, data: DeleteInput) => {
  const response = await apiClient.delete(endpoints.delete(id), data);
  return response.data;
};

const clonePerfilUsuario = async (id: string | number, nome: string) => {
  const response = await apiClient.client.post(endpoints.clone(id), { nome });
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
  link.setAttribute('download', `perfis_usuarios_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url); 
};

export const PerfilUsuarioService = {
  getAll,
  getById,
  createPerfilUsuario,
  updatePerfilUsuario,
  deletePerfilUsuario,
  clonePerfilUsuario,
  exportCsv,
};
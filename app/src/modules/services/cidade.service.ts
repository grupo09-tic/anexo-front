import { DeleteInput } from "@front-end/common/src/schemas";
import { apiClient, ApiListResponse, ApiResponse } from "@front-end/common";
import { CidadeDTO, CreateCidadeInput, UpdateCidadeInput } from "../schemas/cidade.schema";

const endpoints = {
  list: "/cidade",
  getById: (id: string | number) => `/cidade/${id}`,
  create: "/cidade",
  update: (id: string | number) => `/cidade/${id}`,
  delete: (id: string | number) => `/cidade/${id}`,
  exportCsv: "/cidade/export/csv",
  findByNomeUF: "/cidade/find-by-name"
};

interface CidadeApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: "asc" | "desc";
  id?: string;
  nome?: string;
  uf?: string;
}

const getAll = async (params: CidadeApiParams) => {
  const response = await apiClient.client.get<ApiListResponse<CidadeDTO>>(endpoints.list, { params });
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getById = async (id: string | number) => {
  const response = await apiClient.client.get<ApiResponse<CidadeDTO>>(endpoints.getById(id));
  const { data } = response.data;
  return { data };
};

const createCidade = async (data: CreateCidadeInput) => {
  const response = await apiClient.post<ApiResponse<CidadeDTO>>(endpoints.create, data);
  return response.data;
};

const updateCidade = async (id: string, data: UpdateCidadeInput) => {
  const response = await apiClient.put<ApiResponse<CidadeDTO>>(endpoints.update(id), data);
  return response.data;
};

const deleteCidade = async (id: string, data: DeleteInput) => {
  const response = await apiClient.delete(endpoints.delete(id), data);
  return response.data;
};

const getByNomeUF = async (nome: string, uf: string) => {
  const response = await apiClient.client.get<ApiResponse<CidadeDTO>>(endpoints.findByNomeUF, { 
    params: { nome, uf } 
  });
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
  link.setAttribute('download', `cidades_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  
  window.URL.revokeObjectURL(url);
};

export const CidadeService = {
  getAll,
  getById,
  createCidade,
  updateCidade,
  deleteCidade,
  exportCsv,
  getByNomeUF
};

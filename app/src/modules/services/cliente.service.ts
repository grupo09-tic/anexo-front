import { apiClient, ApiListResponse, ApiResponse, DeleteInput, unmask } from "@front-end/common";
import { ClienteDTO, CreateClienteInput, UpdateClienteInput } from "../schemas";

const endpoints = {
  list: "/cliente",
  getById: (id: string | number) => `/cliente/${id}`,
  create: "/cliente",
  update: (id: string | number) => `/cliente/${id}`,
  delete: (id: string | number) => `/cliente/${id}`,
  exportCsv: "/cliente/export/csv",
};

interface ClienteApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: "asc" | "desc";
  id?: string;
  nome?: string;
  email?: string;
  ativo?: boolean;
  revenda?: boolean;
}

const cleanPayload = (data: CreateClienteInput | UpdateClienteInput) => {
  return {
    ...data,
    cnpjCpf: data.cnpjCpf ? unmask(data.cnpjCpf) : undefined,
    fone: data.fone ? unmask(data.fone) : undefined,
    cep: data.cep ? unmask(data.cep) : undefined,
  };
};

const getAll = async (params: ClienteApiParams) => {
  const response = await apiClient.client.get<ApiListResponse<ClienteDTO>>(
    endpoints.list, 
    { params }
  );
  
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getById = async (id: string | number) => {
  const response = await apiClient.client.get<ApiResponse<ClienteDTO>>(endpoints.getById(id));  
  const { data } = response.data;
  return { data };
};

const createCliente = async (data: CreateClienteInput) => {
  const payload = cleanPayload(data);  
  const response = await apiClient.post<ApiResponse<ClienteDTO>>(endpoints.create, payload);  
  return response.data;
};

const updateCliente = async (id: string, data: UpdateClienteInput) => {
  const payload = cleanPayload(data);  
  const response = await apiClient.put<ApiResponse<ClienteDTO>>(endpoints.update(id), payload);  
  return response.data;
};

const deleteCliente = async (id: string, data: DeleteInput) => {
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
  link.setAttribute('download', `clientes_${new Date().toISOString().split('T')[0]}.csv`);  
  document.body.appendChild(link);
  link.click();
  link.remove();
  
  window.URL.revokeObjectURL(url);
};

export const ClienteService = {
  getAll,
  getById,
  createCliente,
  updateCliente,
  deleteCliente,
  exportCsv,
};
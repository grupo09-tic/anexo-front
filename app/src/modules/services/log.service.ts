import { apiClient, formatDateForApi, type ApiListResponse } from '@front-end/common';
import type { AcaoDTO, RotinaDTO, LogDTO } from '../schemas';

const endpoints = {
  list: '/log',
  listAcao: '/acao',
  listRotina: '/rotina',
  exportCsv: '/log/csv',
};

interface LogApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  dataInicio?: Date | string;
  dataTermino?: Date | string;
  usuarioId?: string[];
  acaoId?: string[];
  rotinaId?: string[];
  descricao?: string;
}

const getAll = async (params: LogApiParams) => {
  const { usuarioId, acaoId, rotinaId, dataInicio, dataTermino, ...standardParams } = params;

  const formattedParams: any = { ...standardParams };
  if (dataInicio) formattedParams.dataInicio = formatDateForApi(dataInicio);
  if (dataTermino) formattedParams.dataTermino = formatDateForApi(dataTermino);

  const searchParams = new URLSearchParams();

  Object.keys(formattedParams).forEach(key => {
    if (formattedParams[key] !== undefined && formattedParams[key] !== '') {
      searchParams.append(key, String(formattedParams[key]));
    }
  });

  if (usuarioId && Array.isArray(usuarioId)) {
    usuarioId.forEach(id => { if(id) searchParams.append('usuarioId[]', id) });
  }
  if (acaoId && Array.isArray(acaoId)) {
    acaoId.forEach(id => { if(id) searchParams.append('acaoId[]', id) });
  }
  if (rotinaId && Array.isArray(rotinaId)) {
    rotinaId.forEach(id => { if(id) searchParams.append('rotinaId[]', id) });
  }

  const response = await apiClient.client.get<ApiListResponse<LogDTO>>(endpoints.list, { 
    params: searchParams, 
  });
  
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getAllAcao = async () => {
  const response = await apiClient.client.get<ApiListResponse<AcaoDTO>>(endpoints.listAcao);
  const { data, pagination } = response.data;
  return { data, pagination };
};

const getAllRotina = async () => {
  const response = await apiClient.client.get<ApiListResponse<RotinaDTO>>(endpoints.listRotina);
  const { data, pagination } = response.data;
  return { data, pagination };
}; 

const exportCsv = async (filters: any) => {
  const { usuarioId, acaoId, rotinaId, columns, ...rest } = filters;
  const searchParams = new URLSearchParams();
  
  Object.keys(rest).forEach(key => {
     if (rest[key]) searchParams.append(key, String(rest[key]));
  });
  
  if (usuarioId && Array.isArray(usuarioId)) usuarioId.forEach((id: string) => searchParams.append('usuarioId[]', id));
  if (acaoId && Array.isArray(acaoId)) acaoId.forEach((id: string) => searchParams.append('acaoId[]', id));
  if (rotinaId && Array.isArray(rotinaId)) rotinaId.forEach((id: string) => searchParams.append('rotinaId[]', id));

  const response = await apiClient.client.get(endpoints.exportCsv, {
    params: searchParams,
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `logs_sistema_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const LogService = {
  getAll,
  getAllAcao,
  getAllRotina,
  exportCsv,
};
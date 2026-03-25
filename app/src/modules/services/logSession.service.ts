import { apiClient } from '@front-end/common';
import type { ApiListResponse } from '@front-end/common';
import { LogSessionDTO, FindLogSessionInput } from '../schemas/logSession.schema';

const endpoints = {
  list: '/logSession',
  exportCsv: '/logSession/csv',
};

const getAll = async (params: FindLogSessionInput) => {
  const response = await apiClient.client.get<ApiListResponse<LogSessionDTO>>(endpoints.list, { params });
  const { data, pagination } = response.data;
  return { data, pagination };
};

const exportCsv = async (filters: any) => {
  const response = await apiClient.client.get(endpoints.exportCsv, {
    params: filters,
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `logSession_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const LogSessionService = {
  getAll,
  exportCsv,
};
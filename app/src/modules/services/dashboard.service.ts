import { apiClient, ApiResponse } from "@front-end/common";

export interface DashboardSummary {
  clients: number;
  licenses: number;
  projects: number;
}

const endpoints = {
  summary: "/summary",
};

const getSummary = async () => {
  const response = await apiClient.client.get<ApiResponse<DashboardSummary>>(endpoints.summary);
  return response.data; 
};

export const DashboardService = {
  getSummary,
};
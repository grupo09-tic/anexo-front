import { apiClient } from '@front-end/common';

const endpoints = {
  template: '/perfilUsuario/permissoes/template',
  getByProfile: (profileId: string | number) => `/perfilUsuario/${profileId}/permissoes`,
  updateByProfile: (profileId: string | number) => `/perfilUsuario/${profileId}/permissoes`,
};

const getTemplate = async () => {
    const response = await apiClient.client.get(endpoints.template);
    return response.data;
}

const getPermissionsByProfile = async (id: string | number) => {
    const response = await apiClient.client.get(endpoints.getByProfile(id));
    return response.data;
}

const updatePermissions = async (id: string | number, permissions: any[]) => {
    const response = await apiClient.client.put(endpoints.updateByProfile(id), permissions);
    return response.data;
}
  
export const PermissaoService = {
    getTemplate,
    getPermissionsByProfile,
    updatePermissions,
};
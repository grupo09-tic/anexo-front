import { useMemo, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sidebar as UiSidebar, type NavItem } from '@front-end/ui';
import { useAuth, PERMISSIONS } from '@front-end/common';

export interface PermissionNavItem {
  id: string; 
  href?: string;
  label: string;
  icon?: string;
  permission?: string;
  children?: PermissionNavItem[];
}

export const tenantNavItems: PermissionNavItem[] = [
  {
    id: 'home-group', label: '', icon: '',
    children: [{ id: 'home', href: '/', label: 'Home', icon: 'home' }] 
  },
  {
    id: 'admin-group', label: 'Administração',
    children: [
      { id: 'cidades', href: '/tenant/cidade', label: 'Cidades', icon: 'cidade', permission: PERMISSIONS.CIDADE.LIST },
      { id: 'clientes', href: '/tenant/cliente', label: 'Clientes', icon: 'user', permission: PERMISSIONS.CLIENTE.LIST },
    ],
  },
  {
    id: 'config-group', label: 'Configuração',
    children: [
      { id: 'config-email', href: '/tenant/configEmail', label: 'Configuração Email', icon: 'configEmail', permission: PERMISSIONS.CONFIG_EMAIL.VIEW },
      { id: 'config-storage', href: '/tenant/configStorage', label: 'Configuração Storage', icon: 'configStorage', permission: PERMISSIONS.CONFIG_STORAGE.VIEW },
    ],
  },
  {
    id: 'seguranca-group', label: 'Segurança',
    children: [
      { id: 'api-keys', href: '/tenant/apiKeys', label: "Chaves API", icon: 'key', permission: PERMISSIONS.API_KEY.VIEW },
      { id: 'usuario', href: '/tenant/usuario', label: 'Usuário', icon: 'usuario', permission: PERMISSIONS.USUARIO.LIST },
      { id: 'perfil-usuario', href: '/tenant/perfilUsuario', label: 'Perfil de Usuário', icon: 'perfilUsuario', permission: PERMISSIONS.PERFIL_USUARIO.LIST },
      { id: 'log', href: '/tenant/log', label: 'Log', icon: 'log', permission: PERMISSIONS.LOG.LIST },
      { id: 'log-session', href: '/tenant/logSession', label: 'Log de Seção', icon: 'users', permission: PERMISSIONS.LOG_SESSAO.LIST },
      { id: 'change-password', href: '/tenant/changePassword', label: 'Alterar Senha', icon: 'changePassword', permission: PERMISSIONS.USUARIO.CHANGE_PASSWORD },
      { id: 'logout-action', href: '/tenant/logout-trigger', label: 'Logout', icon: 'logout' },
    ],
  },
];

export default function TenantSidebar() {
  const authContext = useAuth() as any;
  const hasPermission = authContext?.hasPermission || (() => false);
  const logout = authContext?.logout || (async () => {});
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/tenant/logout-trigger') {
      const handleLogout = async () => {
        await logout();
        navigate('/login');
      };
      handleLogout();
    }
  }, [location.pathname, logout, navigate]);

  const filterNavItems = useCallback((items: PermissionNavItem[]): PermissionNavItem[] => {
    function runFilter(list: PermissionNavItem[]): PermissionNavItem[] {
      return list.reduce((acc: PermissionNavItem[], item) => {
        if (item.permission && !hasPermission(item.permission)) return acc;

        if (item.children) {
          const filteredChildren = runFilter(item.children);
          if (filteredChildren.length === 0 && !item.href) return acc;
          acc.push({ ...item, children: filteredChildren });
        } else {
          acc.push(item);
        }
        return acc;
      }, []);
    }
    
    return runFilter(items);
  }, [hasPermission]);

  const filteredItems = useMemo(() => filterNavItems(tenantNavItems) as NavItem[], [filterNavItems]);

  return <UiSidebar navItems={filteredItems} />;
}
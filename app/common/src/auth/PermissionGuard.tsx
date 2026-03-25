import { ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface PermissionGuardProps {
  /**
   * A permissão necessária para renderizar os componentes filhos.
   */
  permission: string;
  /**
   * Componentes filhos que serão renderizados se o usuário tiver a permissão.
   */
  children: ReactNode;
}

/**
 * Um componente que renderiza seus filhos apenas se o usuário autenticado
 * possuir a permissão especificada.
 */
export const PermissionGuard = ({ permission, children }: PermissionGuardProps) => {
  // Obtém a função hasPermission do contexto de autenticação
  const { hasPermission } = useAuth();

  if (hasPermission(permission)) {
    return <>{children}</>;
  }

  return null;
};
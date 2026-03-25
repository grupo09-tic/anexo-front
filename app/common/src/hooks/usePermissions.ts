import { useMemo } from 'react';
import { useAuth } from '../auth/AuthContext';

/**
 * Um mapa onde a chave é um nome de ação legível e o valor é a string de permissão correspondente.
 * @example
 * {
 * canCreateUsers: 'users:create',
 * canDeleteUsers: 'users:delete'
 * }
 */
type PermissionMap = Record<string, string>;

/**
 * O tipo de retorno do hook, com as mesmas chaves do mapa de entrada, mas com valores booleanos.
 */
type PermissionsResult<T extends PermissionMap> = {
  [K in keyof T]: boolean;
};

/**
 * Hook customizado que recebe um mapa de permissões e retorna um objeto
 * com valores booleanos indicando se o usuário possui cada permissão.
 *
 * É otimizado com `useMemo` para recalcular apenas quando as permissões do usuário mudam.
 *
 * @param permissionMap Um objeto mapeando nomes de ação para strings de permissão.
 * @returns Um objeto com as mesmas chaves e valores booleanos.
 */
export const usePermissions = <T extends PermissionMap>(
  permissionMap: T
): PermissionsResult<T> => {
  const { hasPermission } = useAuth();

  return useMemo(() => {
    const result = {} as PermissionsResult<T>;
    for (const key in permissionMap) {
      result[key] = hasPermission(permissionMap[key]);
    }
    return result;
  }, [permissionMap, hasPermission]);
};
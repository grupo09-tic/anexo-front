import { PermissionNavItem } from '../interfaces/navigation.types';

export const findFirstAllowedRoute = (
  items: PermissionNavItem[],
  checkPermission: (p: string) => boolean
): string | null => {
  for (const item of items) {
    // Se o item exige permissão e o usuário não tem, pula o item e os filhos dele
    if (item.permission && !checkPermission(item.permission)) continue;

    // Se achou um link direto (que não seja logout), essa é a nossa rota
    if (item.href && item.href !== '/tenant/logout') return item.href;

    // Se tiver filhos, busca neles recursivamente
    if (item.children) {
      const found = findFirstAllowedRoute(item.children, checkPermission);
      if (found) return found;
    }
  }
  return null;
};
export interface PermissionNavItem {
  href?: string;
  label: string;
  icon?: string;
  permission?: string;
  onClick?: () => void; // opcional para o logout
  children?: PermissionNavItem[];
}
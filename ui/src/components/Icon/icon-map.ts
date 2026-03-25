/**
 * Mapeamento de nomes semânticos para nomes de ícones `lucide-react`.
 */
export const standardIcons = {
  // --- Ações Comuns ---
  add: 'CirclePlus',
  edit: 'Pencil',
  delete: 'Trash2',
  save: 'Save',
  close: 'X',
  search: 'Search',
  settings: 'Settings',
  refresh: 'RefreshCw',
  filter: 'Filter',
  upload: 'Upload',
  download: 'Download',
  copy: 'Copy',
  view: 'Eye',
  hide: 'EyeOff',
  email: 'Mail',
  alerta: 'TriangleAlert',
  sucesso: 'CheckCircle2',
  check: 'Check',
  checkCircle: 'CheckCircle',
  checkSquare: 'CheckSquare',
  image: 'Image',
  file: 'File',
  folder: 'Folder',
  find: 'Binoculars',
  select: 'SquareCheckBig',

  // --- Modulos ---
  admin: 'User',
  cadastro: 'Package',
  erp: 'Briefcase',
  saude: 'Briefcase',
  tenant: 'TowerControl',
  modulos: 'Blocks',
  certificados: 'BadgeCheck',

  // --- rotinas ---
  usuario: 'User',
  perfilUsuario:'ShieldUser',
  log: 'FileClock',
  revenda: 'HouseHeart',
  configEmail: 'MailQuestionMark',
  configStorage: 'Archive',
  projetos: 'Rocket',
  contratos: 'FilePenLine',
  reclamacoes: 'Megaphone',
  licencas: 'FileCog',

  cidade: 'MapPin',
  vigencia: 'calendarclock',
  competencia: 'calendar-sync',
  associado: 'User',
  
  // --- Navegação ---
  home: 'House',
  back: 'ArrowLeft',
  next: 'ArrowRight',
  up: 'ArrowUp',
  down: 'ArrowDown',
  chevronLeft: 'ChevronLeft',
  chevronRight: 'ChevronRight',
  chevronUp: 'ChevronUp',
  chevronDown: 'ChevronDown',
  menu: 'Menu',
  moreHorizontal: 'MoreHorizontal',
  moreVertical: 'MoreVertical',
  externalLink: 'ExternalLink',

  // --- Usuário e Autenticação ---
  user: 'User',
  userProfile: 'UserCircle2',
  users: 'Users',
  login: 'LogIn',
  logout: 'LogOut',
  lock: 'Lock',
  unlock: 'LockOpen',
  eye: 'Eye',
  eyeOff: 'EyeOff',
  key: 'Key',
  changePassword: 'Key',

  // --- Status e Feedback ---
  success: 'CircleCheck',
  error: 'CircleX',
  warning: 'TriangleAlert',
  info: 'Info',
  help: 'HelpCircle',
  loading: 'LoaderCircle',

  // --- Outros ---
  calendar: 'Calendar',
  clock: 'Clock',
  dashboard: 'LayoutDashboard',
  billing: 'CreditCard',
  notifications: 'Bell',
  recursos: 'Package',
  attachment: 'Paperclip',
  computer: 'Computer',
  report: 'FileText',
  statistics: 'ChartBar',
  money: 'DollarSign',
  percent: 'Percent',
  fingerprint: 'Fingerprint',

  // --- Temas ---
  light: 'Sun',
  dark: 'Moon',
} as const;

export type StandardIconName = keyof typeof standardIcons;

/**
 * Verifica se um nome de ícone é um ícone padrão.
 * @param name O nome do ícone a ser verificado.
 * @returns `true` se o nome for um ícone padrão, `false` caso contrário.
 */
export function isStandardIcon(name: any): name is StandardIconName {
  return name in standardIcons;
}
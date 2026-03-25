// Exportar auth
export * from './auth/ProtectedRoute';

// Exportar componentes
export * from './components/Alert';
export * from './components/Avatar';
export * from './components/Badge';
export * from './components/Button';
export * from './components/Card';
export * from './components/Checkbox';
export * from './components/DatePickerRange';
export * from './components/DatePicker';
export * from './components/Header/index';
export * from './components/Grid';
export * from './components/GroupInfoId';
export * from './components/Icon';
export * from './components/Image';
export * from './components/ImageUpload';
export * from './components/Layout';
export * from './components/Label';
export * from './components/Link';
export * from './components/Loading';
export * from './components/MessageBox';
export * from './components/Modal';
export * from './components/MultiSelect';
export * from './components/Pagination';
export * from './components/Popover';
export * from './components/Select';
export * from './components/Sidebar';
export * from './components/Table';
export * from './components/Tabs';
export * from './components/LogTimeline';
export * from './components/TextArea';
export * from './components/TextField/TextField';
export * from './components/TextField/MaskedTextField';
export * from './components/Tooltip';
export * from './components/SplitTable';
export * from './components/PermissaoMatrix';
export * from './components/FilterRow';
export * from './components/FindActions';
export * from './components/MetricCard';
export * from './components/Form';
export * from './components/FilterDateRange';
export * from './components/TableActions';
export * from './components/ColumnsBadge';
export * from './components/LabelError';

// Exportar hooks
export * from './hooks/use-toast';

export * from './schemas/base.schemas';

// Exportar contextos
export * from './contexts/ThemeContext';
export * from './contexts/MessageBoxContext';
// Exportando apenas o LayoutProvider do LayoutContext para evitar conflito com useLayout
export { LayoutProvider } from './contexts/LayoutContext';

export * from './types';
export * from './utils';
import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@front-end/ui';
import { ResetPasswordPage } from '@front-end/common/src/pages';
import ForgotPasswordPage from '@front-end/common/src/pages/ForgotPasswordPage';

import LoginPage from './auth/LoginPage';
import NotFoundPage from './auth/NotFoundPage';
import TenantRoutes from './modules/routes';

function AppRoutes() {
  return (
    <ProtectedRoute>
      <Routes>
        {/* Rotas específicas protegidas */}
        <Route path="/tenant/*" element={<TenantRoutes />} />
        <Route path="/*" element={<TenantRoutes />} />
        {/* Rota 404 para qualquer caminho não encontrado dentro da área protegida */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ProtectedRoute>
  );
}

export default function Router() {
  return (
    <Routes>
      {/* Rotas Públicas */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      {/* Rotas Protegidas */}
      <Route path="/*" element={<AppRoutes />} />
      {/* Rota 404 para qualquer caminho não encontrado na raiz (opcional, mas recomendado) */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@front-end/common';

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Protege uma rota, permitindo o acesso apenas a usuários autenticados.
 *
 * - Exibe um estado de carregamento enquanto a autenticação é verificada.
 * - Redireciona usuários não autenticados para a página de login.
 * - Renderiza o conteúdo da rota para usuários autenticados.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    // Exibe um loader para evitar piscar a tela ou redirecionar antes da hora.
    // O AuthProvider já mostra um loader global na inicialização,
    // mas isso é útil para transições de rota subsequentes.
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
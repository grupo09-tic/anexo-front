import { Link } from 'react-router-dom';
import { Button } from '@front-end/ui';

export function UnauthorizedPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-center px-4">
      <h1 className="text-6xl font-bold text-red-500">403</h1>
      <h2 className="text-2xl font-semibold mt-4 text-gray-800 dark:text-gray-200">Acesso Negado</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Você não tem permissão para acessar esta página.
      </p>
      <Button asChild className="mt-6">
        <Link to="/">Voltar para o Início</Link>
      </Button>
    </div>
  );
}

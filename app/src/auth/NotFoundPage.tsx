import { Link } from 'react-router-dom';
import { Button, Icon } from '@front-end/ui';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[32rem] bg-background text-foreground text-center">
      <Icon icon="alerta" className="w-16 h-16 text-destructive mb-4" />
      <h1 className="text-6xl font-bold text-destructive">404</h1>
      <h2 className="text-2xl font-semibold mt-4 mb-2">Página Não Encontrada</h2>
      <p className="text-muted-foreground mb-6">
        Desculpe, a página que você está procurando não existe ou foi movida.
      </p>
      <Button asChild>
        <Link to="/">
          <Icon icon="chevronLeft" className="mr-2 h-4 w-4" /> Voltar para a Home
        </Link>
      </Button>
    </div>
  );
}


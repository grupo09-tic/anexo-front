import 'react-toastify/dist/ReactToastify.css';
import '../Sidebar/scrollbar.css';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { PageLayout } from './index';
import { Content } from './index';
import { Header } from '../Header';
import { TooltipProvider } from '../Tooltip';
import { Footer } from '../Footer';
import { ThemeProvider } from '../../contexts/ThemeContext';

interface AuthenticatedLayoutProps {
  sidebar: React.ReactNode;
}

/**
 * Um layout padrão para páginas autenticadas, incluindo Sidebar, Header e área de conteúdo principal.
 * Ele abstrai a estrutura repetitiva encontrada em vários layouts da aplicação.
 *
 * @param {AuthenticatedLayoutProps} props As propriedades do componente.
 * @returns {JSX.Element} O componente de layout autenticado.
 */
export function AuthenticatedLayout({ sidebar }: AuthenticatedLayoutProps) {
  return (
    <TooltipProvider>
      <ThemeProvider>
        <PageLayout>
          {sidebar}
          {/* Adicionando classes flex para garantir que o conteúdo principal se expanda e empurre o rodapé para baixo */}
          {/* h-screen e overflow-hidden são necessários para que o layout ocupe toda a tela e controle o scroll */}
          <Content className="flex flex-1 flex-col h-screen overflow-hidden">
            <Header />
            {/* A área do Outlet (conteúdo principal) deve crescer para preencher o espaço */}
            <main className="flex-1 overflow-y-auto p-4">
              <Outlet />
            </main>
            <Footer version={import.meta.env.VITE_APP_VERSION} />
              
          </Content>
        </PageLayout>
      </ThemeProvider>
    </TooltipProvider>
  );
}
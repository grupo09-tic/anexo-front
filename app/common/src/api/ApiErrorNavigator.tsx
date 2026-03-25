import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMessageBox, useToast } from '@front-end/ui';
import { useAuth } from '../auth';
import { useRef } from 'react';


interface EntityErrorDetail { path: string; message: string; }

/**
 * Componente para lidar com eventos globais da API, como erros de rede e deslogar.
 * Este componente deve ser renderizado no topo da árvore de componentes da sua aplicação.
 */
export function ApiErrorNavigator() {
  const navigate = useNavigate();
  const showMessageBox = useMessageBox();
  const { logout } = useAuth();
  const { toast } = useToast();

  const isLoggingOut = useRef(false);

  useEffect(() => {
    const handleNetworkError = (event: CustomEvent) => {
      //const { message } = event.detail;
      showMessageBox({
        title: 'Erro de Conexão',
        message: 'Ocorreu um erro de rede.',
        icon: 'error',
        iconVariant: 'error',
        buttons: [{ id: 'ok', label: 'OK' }],
      });
    };

    const handleInternalServerError = (event: CustomEvent) => {
      //const { message } = event.detail;
      showMessageBox({
        title: 'Erro interno do Servidor',
        message: 'Ocorreu um erro no servidor.',
        icon: 'error',
        iconVariant: 'error',
        buttons: [{ id: 'ok', label: 'OK' }],
      });
    };

    const handleLogout = async () => {
      // Se já estiver deslogando, ignora as outras chamadas
      if (isLoggingOut.current) {
        console.log("Flickering evitado! Ignorando pedido de logout duplicado.");
        return;
      }
      isLoggingOut.current = true;

      toast({
        variant: 'warning',
        title: 'Sessão Expirada',
        description: 'Sua sessão expirou. Por favor, faça o login novamente.',
      });

      // Adiciona um pequeno atraso para que o usuário possa ler o toast
      setTimeout(async () => {
        await logout();
        navigate('/login?expired=true');
        // Reseta a trava após a navegação 
        isLoggingOut.current = false;
      }, 1500);
    };

    const handleUnauthorized = () => {
      navigate('/unauthorized');
    };

    const handleForbidden = () => {
      navigate('/unauthorized');
    };

    const handleUnprocessableEntity = (event: CustomEvent) => {
      const { message, details } = event.detail;
      const errorMessages = (details as EntityErrorDetail[])
        .map(detail => `- ${detail.path}: ${detail.message}`)
        .join('<br />');

      showMessageBox({
        title: message || 'Erro de Validação',
        message: `Por favor, corrija os seguintes erros:<br /><br />${errorMessages}`,
        icon: 'error',
        iconVariant: 'error',
        buttons: [{ id: 'ok', label: 'OK' }],
      });
    };

    window.addEventListener('axios:network-error', handleNetworkError as EventListener);
    window.addEventListener('axios:internal-server-error', handleInternalServerError as EventListener);
    window.addEventListener('axios:logout', handleLogout);
    window.addEventListener('axios:unauthorized', handleUnauthorized);
    window.addEventListener('axios:forbidden', handleForbidden);
    window.addEventListener('axios:unprocessable-entity', handleUnprocessableEntity as EventListener);

    // Limpa os listeners quando o componente é desmontado
    return () => {
      window.removeEventListener('axios:network-error', handleNetworkError as EventListener);
      window.removeEventListener('axios:internal-server-error', handleInternalServerError as EventListener);
      window.removeEventListener('axios:logout', handleLogout);
      window.removeEventListener('axios:unauthorized', handleUnauthorized);
      window.removeEventListener('axios:forbidden', handleForbidden);
      window.removeEventListener('axios:unprocessable-entity', handleUnprocessableEntity as EventListener);
    };
  }, [showMessageBox, logout, navigate, toast]);

  return null; // Este componente não renderiza nada na UI
}
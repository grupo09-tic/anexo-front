import { useMessageBox, useToast } from '@front-end/ui';

interface UseContratoActionsOptions {
  refetch: () => void;
}

export interface ContratoLike {
  id: string | number | bigint;
  chave: string;
}

export interface CancelarContratoInput {
  motivoCancelamento: string;
  dhCancelamento: Date;
}

export interface ContratoActionsApi {
  cancelar: (id: string, data: CancelarContratoInput) => Promise<unknown>;
  desbloquear: (id: string) => Promise<unknown>;
  abertura: (id: string) => Promise<unknown>;
}

const defaultApi: ContratoActionsApi = {
  cancelar: async () => {
    throw new Error('cancelar não configurado');
  },
  desbloquear: async () => {
    throw new Error('desbloquear não configurado');
  },
  abertura: async () => {
    throw new Error('abertura não configurado');
  },
};

export function useContratoActions<T extends ContratoLike>(
  { refetch }: UseContratoActionsOptions,
  api: ContratoActionsApi = defaultApi
) {
  const showMessageBox = useMessageBox();
  const { toast } = useToast();

  const handleCancel = async (contrato: T) => {
    const { button } = await showMessageBox({
      title: `Cancelar Contrato ${contrato.chave}`,
      message: `Tem certeza? O contrato será inativado.`,
      icon: 'warning',
      iconVariant: 'error',
      buttons: [
        { id: 'cancel', label: 'Voltar', icon: 'close', variant: 'outline' },
        { id: 'confirm', label: 'Prosseguir', icon: 'check', variant: 'red' },
      ],
    });

    if (button !== 'confirm') return;

    const { value: motivo, button: reasonButton } = await showMessageBox({
      title: 'Motivo do Cancelamento',
      message: `Informe o motivo do cancelamento do contrato ${contrato.chave}.`,
      prompt: {
        label: 'Motivo:',
        required: 'O motivo é obrigatório.',
      },
      buttons: [
        { id: 'cancel', label: 'Cancelar', icon: 'close', variant: 'outline' },
        { id: 'confirm', label: 'Confirmar Cancelamento', icon: 'check', variant: 'red' },
      ],
    });

    if (reasonButton !== 'confirm' || !motivo) return;

    try {
      await api.cancelar(String(contrato.id), {
        motivoCancelamento: motivo,
        dhCancelamento: new Date()
      });
      toast({ variant: 'success', title: 'Contrato cancelado com sucesso!' });
      refetch();
    } catch (error: any) {
      toast({ variant: 'error', title: error?.message || 'Erro ao cancelar.' });
    }
  };

  const handleUnblock = async (contrato: T) => {
    const { button } = await showMessageBox({
      title: 'Desbloquear Contrato',
      message: `Confirmar desbloqueio do contrato ${contrato.chave}?`,
      buttons: [
        { id: 'cancel', label: 'Cancelar', icon: 'close', variant: 'outline' },
        { id: 'confirm', label: 'Desbloquear', icon: 'unlock', variant: 'green' }
      ]
    });

    if (button !== 'confirm') return;

    try {
      await api.desbloquear(String(contrato.id));
      toast({ variant: 'success', title: 'Contrato desbloqueado!' });
      refetch();
    } catch (error: any) {
      toast({ variant: 'error', title: 'Erro ao desbloquear.' });
    }
  };

  const handleReopen = async (contrato: T) => {
    const { button } = await showMessageBox({
      title: 'Reativar Contrato',
      message: `Confirmar reativação do contrato ${contrato.chave}?`,
      buttons: [
        { id: 'cancel', label: 'Cancelar', icon: 'close', variant: 'outline' },
        { id: 'confirm', label: 'Reativar', icon: 'refresh', variant: 'blue' }
      ]
    });

    if (button !== 'confirm') return;

    try {
      await api.abertura(String(contrato.id));
      toast({ variant: 'success', title: 'Contrato reativado!' });
      refetch();
    } catch (error: any) {
      toast({ variant: 'error', title: 'Erro ao reativar.' });
    }
  };

  return { handleCancel, handleUnblock, handleReopen };
}

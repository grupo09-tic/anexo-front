import { useToast, useMessageBox } from '@front-end/ui';

export interface LicencaLike {
  id: string | number | bigint;
  nome: string;
  ativo: boolean;
}

const defaultAlternarStatus = async () => {
  throw new Error('alternarStatus não configurado');
};

export const useLicencaActions = <T extends LicencaLike>(
  onStatusToggle: () => void,
  alternarStatus: (id: string) => Promise<unknown> = defaultAlternarStatus
) => {
  const { toast } = useToast();
  const showMessageBox = useMessageBox();

  const handleStatusToggle = async (data: T, canEdit: boolean) => {
    if (!canEdit) return;

    const newStatus = !data.ativo;
    const action = newStatus ? "ATIVAR" : "INATIVAR";
    const actionColor = newStatus ? "green" : "red";
    const statusIcon = newStatus ? "check" : "close";

    const { button } = await showMessageBox({
      title: `Confirmar ${action} Licença`,
      message: `Deseja realmente ${action.toLowerCase()} a licença ${data.nome}?`,
      icon: "warning",
      iconVariant: "warning",
      buttons: [
        { id: "cancel", label: "Cancelar", icon: "close", variant: "outline" },
        { id: "confirm", label: action, icon: statusIcon, variant: actionColor as any },
      ],
    });

    if (button !== "confirm") return;

    try {
      await alternarStatus(String(data.id));
      toast({
        variant: "success",
        title: `Licença ${data.nome} ${newStatus ? 'ativada' : 'inativada'} com sucesso.`
      });
      onStatusToggle();
    } catch (error) {
      console.error(error);
      toast({ variant: "error", title: "Erro ao alterar status." });
    }
  };

  return { handleStatusToggle };
};

import { useMessageBox, useToast } from '@front-end/ui';
import type { DeleteFormValues } from '../schemas/delete.schema';

interface UseDeleteActionOptions<T> {
  deleteService: (id: string, data: DeleteFormValues) => Promise<any>;
  refetch: () => void;
  entityName: string;
  getDisplayName: (item: T) => string;
}

export function useDeleteAction<T extends { id: string | number | bigint }>({
  deleteService,
  refetch,
  entityName,
  getDisplayName,
}: UseDeleteActionOptions<T>) {
  const showMessageBox = useMessageBox();
  const { toast } = useToast();

  const handleDelete = async (item: T) => {
    
    const { button: reasonButton } = await showMessageBox({
      title: `Confirmar Exclusão de ${entityName}`,
      message: `Você tem certeza que deseja excluir "${getDisplayName(item)}"? Esta ação não pode ser desfeita.`,
      icon: 'warning',
      iconVariant: 'warning',
      buttons: [
        { id: 'cancel', label: 'Cancelar', icon: "close", variant: 'outline' },
        { id: 'delete', label: 'Excluir', icon: "delete", variant: 'red' },
      ],
    });

    if (reasonButton === 'delete') {
      let motivoValido = false;
      let motivoFinal = "";

      while (!motivoValido) {
        const { value: motivo, button: confirmButton } = await showMessageBox({
          title: 'Motivo da Exclusão',
          message: `Por favor, informe o motivo da exclusão de "${getDisplayName(item)}".`,
          prompt: {
            label: 'Motivo da exclusão (min. 15 caracteres):',
            required: 'O motivo é obrigatório.',
          },
          buttons: [
            { id: 'cancel', label: 'Cancelar', icon: "close", variant: 'outline' },
            { id: 'confirm', label: 'Confirmar Exclusão', icon: "delete", variant: 'red' },
          ],
        });
        
        if (confirmButton !== 'confirm' || !motivo) {
          return;
        }

        const texto = motivo.trim();
        
        if (texto.length < 15 || texto.length > 100) {
          toast({
            variant: 'error',
            title: 'Motivo Inválido',
            description: 'O motivo deve ter entre 15 e 100 caracteres.',
          });
          
        } else {
          motivoValido = true;
          motivoFinal = texto;
        }
      }
      
      try {
        await deleteService(item.id.toString(), { motivoExclusao: motivoFinal });
        toast({ variant: 'success', title: `${entityName} excluído(a) com sucesso!` });
        refetch();
      } catch (error) {
        console.error(`Erro ao excluir ${entityName}:`, error);
        toast({
          variant: 'error',
          title: `Erro ao excluir ${entityName}`,
          description: `Não foi possível excluir. Tente novamente.`,
        });
      }
    }
  };

  return { handleDelete };
}
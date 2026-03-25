import { ReactNode, useState } from 'react';
import { useToast } from "@front-end/ui";
import { DeleteFormValues } from "../schemas/delete.schema";

export function useDeleteConfirm<T extends { id: string | number | bigint }>(
  entityName: string,
  deleteService: (id: string, data: DeleteFormValues) => Promise<any>,
  refetch: () => void,
  getDisplayName: (item: T) => string,
  customMessage?: (name: T) => ReactNode | string
) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [item, setItem] = useState<T | null>(null);

  const openDeleteModal = (item: T) => {
    setItem(item);
    setIsOpen(true);
  };

  const handleConfirm = async (data: DeleteFormValues) => {
    if (!item) return;
    try {
      await deleteService(item.id.toString(), data);
      setIsOpen(false);
      refetch();
      toast({ variant: "success", title: `${entityName} excluído(a) com sucesso!` });
    } catch (error) {
      toast({ variant: "error", title: "Erro ao excluir" });
    }
  };

  return {
    deleteProps: {
      isOpen,
      onClose: () => setIsOpen(false),
      onConfirm: handleConfirm,
      entityName,
      itemName: item ? getDisplayName(item) : "",
      message: item && customMessage ? customMessage(item) : undefined
    },
    openDeleteModal
  };
}
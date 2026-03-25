import { ActionContainer, Button, Icon } from "@front-end/ui";
import { ReactNode } from "react";

export interface TableActionsProps<T = any> {
  data: T;
  onView?: (data: T) => void;
  onEdit?: (data: T) => void;
  onDelete?: (data: T) => void;
  onSave?: (data: T) => void; // Nova propriedade adicionada
  perms?: { view?: boolean; edit?: boolean; delete?: boolean; save?: boolean };
  children?: ReactNode;
}

export function TableActions<T>({
  data,
  onView,
  onEdit,
  onDelete,
  onSave,
  perms = { view: true, edit: true, delete: true, save: true },
  children,
}: TableActionsProps<T>) {
  return (
    <ActionContainer>
      {/* Botões customizados entram aqui no começo (ex: Ativar Licença) */}
      {children}

      {onSave && (
        <Button
          colorScheme="ghost"
          size="icon"
          tooltip="Salvar Alterações"
          onClick={() => onSave(data)}
          hasPermission={perms.save ?? true}
        >
          <Icon icon="check" color="green" />
        </Button>
      )}

      {onView && (
        <Button
          colorScheme="ghost"
          size="icon"
          tooltip="Visualizar"
          onClick={() => onView(data)}
          hasPermission={perms.view}
        >
          <Icon icon="view" color="gray" />
        </Button>
      )}

      {onEdit && (
        <Button
          colorScheme="ghost"
          size="icon"
          tooltip="Editar"
          onClick={() => onEdit(data)}
          hasPermission={perms.edit}
        >
          <Icon icon="edit" color="yellow" />
        </Button>
      )}

      {onDelete && (
        <Button
          colorScheme="ghost"
          size="icon"
          tooltip="Excluir"
          onClick={() => onDelete(data)}
          hasPermission={perms.delete}
        >
          <Icon icon="delete" color="red" />
        </Button>
      )}
    </ActionContainer>
  );
}
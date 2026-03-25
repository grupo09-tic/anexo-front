import { ActionContainer, Button, Icon } from "@front-end/ui";
import { UsuarioDTO } from "../../schemas";

interface UsuarioListTableActionsProps {
  data: UsuarioDTO;
  onView: (data: UsuarioDTO) => void;
  onEdit: (data: UsuarioDTO) => void;
  onDelete: (data: UsuarioDTO) => void;
  perms: { view: boolean; edit: boolean; delete: boolean };
}

export const UsuarioListTableActions = ({
  data,
  onView,
  onEdit,
  onDelete,
  perms,
}: UsuarioListTableActionsProps) => {
  return (
    <ActionContainer>
      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Visualizar"
        onClick={() => onView(data)}
        hasPermission={perms.view}
      >
        <Icon icon="view" color="gray" />
      </Button>

      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Editar"
        onClick={() => onEdit(data)}
        hasPermission={perms.edit}
      >
        <Icon icon="edit" color="yellow" />
      </Button>

      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Deletar"
        onClick={() => onDelete(data)}
        hasPermission={perms.delete}
      >
        <Icon icon="delete" color="red" />
      </Button>
    </ActionContainer>
  );
};
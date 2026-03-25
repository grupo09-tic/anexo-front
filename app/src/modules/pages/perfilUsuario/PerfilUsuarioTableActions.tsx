import { ActionContainer, Button, Icon } from "@front-end/ui";
import { PerfilUsuarioDTO } from "../../schemas";

interface PerfilUsuarioListTableActionsProps {
  data: PerfilUsuarioDTO;
  onView: (data: PerfilUsuarioDTO) => void;
  onEdit: (data: PerfilUsuarioDTO) => void;
  onDelete: (data: PerfilUsuarioDTO) => void;
  onClone: (data: PerfilUsuarioDTO) => void;
  perms: { view: boolean; edit: boolean; delete: boolean; clone: boolean };
}

export const PerfilUsuarioListTableActions = ({
  data,
  onView,
  onEdit,
  onDelete,
  onClone,
  perms,
}: PerfilUsuarioListTableActionsProps) => {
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

      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Clonar"
        onClick={() => onClone(data)}
        hasPermission={!perms.clone}
      >
        <Icon icon="copy" />
      </Button>
    </ActionContainer>
  );
};
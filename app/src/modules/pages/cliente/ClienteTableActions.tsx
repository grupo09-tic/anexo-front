import { ActionContainer, Button, Icon } from "@front-end/ui";
import { ClienteDTO } from "../../schemas";

interface ClienteTableActionsProps {
  data: ClienteDTO;
  onView: (data: ClienteDTO) => void;
  onEdit: (data: ClienteDTO) => void;
  onDelete: (data: ClienteDTO) => void;
  perms: { view: boolean; edit: boolean; delete: boolean };
}

export const ClienteTableActions = ({
  data,
  onView,
  onEdit,
  onDelete,
  perms,
}: ClienteTableActionsProps) => (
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
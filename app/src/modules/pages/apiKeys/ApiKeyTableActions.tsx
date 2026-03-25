import { ActionContainer, Button, Icon } from "@front-end/ui";
import { ApiKeyDTO } from "../../schemas";

interface ApiKeyTableActionsProps {
  data: ApiKeyDTO;
  onView: (data: ApiKeyDTO) => void;
  onDelete: (data: ApiKeyDTO) => void; 
  perms: { view: boolean; delete: boolean; };
}

export const ApiKeyTableActions = ({
  data,
  onView,
  onDelete, 
  perms,
}: ApiKeyTableActionsProps) => {
  return (
    <ActionContainer>
      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Visualizar Detalhes"
        onClick={() => onView(data)}
        hasPermission={perms.view}
      >
        <Icon icon="view" color="gray" />
      </Button>
      <Button
        colorScheme="ghost"
        size="icon"
        tooltip="Revogar / Excluir"
        onClick={() => onDelete(data)}
        hasPermission={perms.delete}
      >
        <Icon icon="delete" color="red" />
      </Button>
    </ActionContainer>
  );
};
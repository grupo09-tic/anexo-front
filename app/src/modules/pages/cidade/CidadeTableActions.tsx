import { ActionContainer, Button, Icon } from '@front-end/ui'; 
import { CidadeDTO } from '../../schemas';

interface CidadeTableActionsProps {
  data: CidadeDTO;
  onView: (data: CidadeDTO) => void;
  onEdit: (data: CidadeDTO) => void;
  onDelete: (data: CidadeDTO) => void;
  perms: { view: boolean; edit: boolean; delete: boolean };
}

export const CidadeTableActions = ({
  data,
  onView,
  onEdit,
  onDelete,
  perms,
}: CidadeTableActionsProps) => {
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
        tooltip="Excluir"
        onClick={() => onDelete(data)}
        hasPermission={perms.delete}
      >
        <Icon icon="delete" color="red" />
      </Button>
    </ActionContainer>
  );
};
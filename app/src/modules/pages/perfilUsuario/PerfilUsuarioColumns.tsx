import { TableColumn, FindTableAction } from '@front-end/ui';
import type { PerfilUsuarioDTO } from '../../schemas';

export const getPerfilUsuarioListColumns = (): TableColumn<PerfilUsuarioDTO>[] => [
  {
    key: 'id',
    header: 'Código',
    width: '10%',
    align: 'right',
    render: (data) => data.id,
    sortable: true,
  },  
  {
    key: 'nome',
    header: 'Nome',
    render: (data) => data.nome,
    sortable: true,
  },
];

export const getPerfilUsuarioFindColumns = (
  onSelect: (item: PerfilUsuarioDTO) => void,
  onClose: () => void
): TableColumn<PerfilUsuarioDTO>[] => [
  ...getPerfilUsuarioListColumns(),
  {
    key: "action",
    header: "",
    width: "100px",
    render: (row) => (
      <FindTableAction 
        data={row} 
        onSelect={onSelect} 
        onClose={onClose} 
      />
    )
  }
];
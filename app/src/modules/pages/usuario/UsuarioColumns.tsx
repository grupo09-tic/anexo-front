import { ColumnBadge, TableColumn } from '@front-end/ui';
import { formatDateTime } from '@front-end/common/src/utils';
import type { UsuarioDTO } from '../../schemas';

export const getUsuarioListColumns = (): TableColumn<UsuarioDTO>[] => [
  {
    key: 'id',
    header: 'Código',
    width: '10%',
    align: 'right',
    render: (row) => row.id,
    sortable: true,
  },  
  {
    key: 'ativo',
    header: 'Status',
    width: '10%',
    align: 'center',
    sortable: true,
    render: (row) => (
      <ColumnBadge
        value={String(row.ativo)}
        mapping={{
          "true": { label: "Ativo", color: "green" },
          "false": { label: "Inativo", color: "red" }
        }}
      />
    ),
  },
  {
    key: 'nome',
    header: 'Nome',
    render: (row) => row.nome,
    sortable: true,
  },
  {
    key: 'email',
    header: 'Email',
    render: (row) => row.email,
    sortable: true,
  },
  {
    key: 'ultimoAcesso',
    header: 'Último Acesso',
    render: (row) => formatDateTime(row.ultimoAcesso),
    sortable: true,
  },
  {
    key: 'perfilUsuario.nome',
    header: 'Perfil de Usuário',
    render: (row) => row.perfilUsuario?.nome,
    sortable: true,
  },
];
import { TableColumn } from '@front-end/ui';
import { formatDateTimeSeconds } from '@front-end/common';
import type { LogDTO } from '../../schemas';

export const getLogListColumns = (): TableColumn<LogDTO>[] => [
  {
    key: 'usuario.nome',
    header: 'Usuário',
    render: (row) => row.usuario?.nome ?? '-',
    sortable: true,
  },
  {
    key: 'acao.nome',
    header: 'Ação',
    width: '10%',
    render: (row) => row.acao?.nome ?? '-',
    sortable: true,
  },
  {
    key: 'rotina.nome',
    header: 'Rotina',
    width: '10%',
    render: (row) => row.rotina?.nome ?? '-',
    sortable: true,
  }, 
  {
    key: 'createdAt',
    header: 'Data/Hora',
    width: '10%',
    render: (row) => formatDateTimeSeconds(row.createdAt),
    sortable: true,
  },
  {
    key: 'descricao',
    header: 'Descrição',
    render: (row) => row.descricao,
    sortable: true,
  },
];
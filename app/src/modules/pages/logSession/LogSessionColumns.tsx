import { formatDateTimeSeconds } from "@front-end/common";
import { ColumnBadge, TableColumn } from "@front-end/ui";
import { LogSessionDTO } from "../../schemas";

export const getLogSessionColumns = (): TableColumn<LogSessionDTO>[] => [
  {
    key: "usuario.nome", 
    width: "25%",
    header: "Usuário",
    sortable: true, 
    render: (row) => row.usuario?.nome || "Desconhecido",
  },
  {
    key: "usuario.email", 
    width: "25%",
    header: "E-mail",
    render: (row) => row.usuario?.email || "-",
    sortable: true,
  },
  {
    key: "acao",
    header: "Ação",
    align: "center",
    width: "20%",
    sortable: true,
    render: (row) => (
      <ColumnBadge 
        value={row.acao} 
        mapping={{
          login: { label: 'Login', color: 'green' },
          logout: { label: 'Logout', color: 'gray' },
          refresh: { label: 'Refresh', color: 'blue' },
        }} 
      />
    ),
  },
  {
    key: "createdAt",
    header: "Data/Hora",
    width: "30%",
    sortable: true,
    render: (row) => formatDateTimeSeconds(row.createdAt),
  },
];
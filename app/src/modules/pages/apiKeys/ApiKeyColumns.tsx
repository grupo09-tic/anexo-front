import { TableColumn, ColumnBadge } from "@front-end/ui";
import { ApiKeyDTO } from "../../schemas";

export const getApiKeyColumns = (): TableColumn<ApiKeyDTO>[] => [
  {
    key: "nome",
    header: "Nome",
    width: "25%",
    sortable: true,
  },
  {
    key: "projeto.nome", 
    header: "Projeto",
    width: "20%",
    render: (row) => row.projeto?.nome || String(row.projetoId),
    sortable: true, 
  },
  {
    key: "ativo",
    header: "Situação",
    width: "100px",
    align: "center",
    sortable: true,
    render: (row) => (
      <ColumnBadge
        value={String(row.ativo)}
        mapping={{
          "true": { label: "Ativa", color: "green" },
          "false": { label: "Inativa", color: "red" }
        }}
      />
    ),
  },
  {
    key: "prefix",
    header: "Prefixo",
    width: "15%",
    render: (row) => <ColumnBadge value={row.prefix} />,
    sortable: false,
  },
  {
    key: "expiresAt",
    header: "Validade",
    width: "15%",
    render: (row) => (
      <ColumnBadge
        value={row.expiresAt}
        isDate
        dateValidColor="blue"
      />
    ),
    sortable: true,
  },
];

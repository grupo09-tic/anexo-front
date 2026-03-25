import { TableColumn, FindTableAction, ColumnBadge } from "@front-end/ui";
import { formatDocument } from "@front-end/common";
import { ClienteDTO } from "../../schemas";

export const getClienteListColumns = (): TableColumn<ClienteDTO>[] => [
  {
    key: "id",
    header: "Cód.",
    width: "80px",
    align: "right",
    sortable: true,
  },
  {
    key: "idAnexo",
    header: "ID Anexo",
    width: "100px",
    align: "right",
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
          "true": { label: "Ativo", color: "green" },
          "false": { label: "Inativo", color: "red" }
        }}
      />
    ),
  },
  {
    key: "cnpjCpf",
    header: "CPF / CNPJ",
    width: "160px",
    sortable: true,
    render: (row) => formatDocument(String(row.cnpjCpf)),
  },
  {
    key: "razaoSocial",
    header: "Nome / Razão Social",
    sortable: true,
    render: (row) => (
      <>
        {row.razaoSocial}
        {!!row.revenda && " (REVENDA)"}
      </>
    ),
  },
  {
    key: "cidade.nome", 
    header: "Cidade / UF",
    render: (row) => (row.cidade ? `${row.cidade.nome}/${row.cidade.uf}` : ""),
    sortable: true,
  }
];

export const getClienteFindColumns = (
  onSelect: (item: ClienteDTO) => void,
  onClose: () => void
): TableColumn<ClienteDTO>[] => [
  ...getClienteListColumns(),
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
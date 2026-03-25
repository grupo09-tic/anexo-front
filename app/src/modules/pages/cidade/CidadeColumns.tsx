import { TableColumn, FindTableAction } from "@front-end/ui";
import { CidadeDTO } from "../../schemas";

export const getCidadeListColumns = (): TableColumn<CidadeDTO>[] => [
  {
    key: "id",
    header: "Cód. IBGE",
    width: "15%",
    sortable: true,
  },
  {
    key: "nome",
    header: "Cidade",
    sortable: true,
  },
  {
    key: "uf",
    header: "UF",
    width: "10%",
    align: "center",
    sortable: true,
  },
];

export const getCidadeFindColumns = (
  onSelect: (item: CidadeDTO) => void,
  onClose: () => void
): TableColumn<CidadeDTO>[] => [
  ...getCidadeListColumns(),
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
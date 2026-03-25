import { useMemo } from "react"; 
import { useApiList } from "@front-end/common";
import { Modal, Table, Button, Card, Icon } from "@front-end/ui";

import { CidadeService } from "../../services";
import { CidadeDTO, FindCidadeInput, EmptyFilterCidade } from "../../schemas";
import CidadeFilter from "./CidadeFilter";
import { getCidadeFindColumns } from "./CidadeColumns";

interface CidadeFindProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (cidade: CidadeDTO) => void;
}

export default function CidadeFind({
  isOpen,
  onClose,
  onSelect,
}: CidadeFindProps) {
  const { list, loading, pagination, filters, setFilters, onSearch } =
    useApiList<CidadeDTO, FindCidadeInput>(CidadeService.getAll, {
      initialFilters: EmptyFilterCidade,
      paginationOptions: {
        initialSortField: "nome",
        initialSortDirection: "asc",
      },
      initialPageSize: 10,
      showPageSizeSelector: false,
      fetchOnMount: true,
    });

  const columns = useMemo(() => getCidadeFindColumns(onSelect, onClose), [onSelect, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <Modal.Header>
        <Modal.Title>Selecionar Cidade</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Card>
          <CidadeFilter
            mode="find"
            filters={filters}
            setFilters={setFilters}
            onSearch={onSearch}
          />

          <Table<CidadeDTO>
            data={list}
            columns={columns}
            isLoading={loading}
            keyExtractor={(item) => item.id}
            sortConfig={{
              key: pagination.sortField,
              direction: pagination.sortDirection,
            }}
            onSort={pagination.handleSort}
            pagination={pagination}
          />
        </Card>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={onClose} colorScheme="outline">
          <Icon icon="close" /> Fechar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
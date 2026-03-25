import { useMemo } from "react";
import { useApiList } from "@front-end/common";
import { Modal, Table, Button, Card, Icon } from "@front-end/ui";

import { ClienteService } from "../../services";
import { ClienteDTO, EmptyFilterCliente, FindClienteInput } from "../../schemas";
import ClienteFilter from "./ClienteFilter";
import { getClienteFindColumns } from "./ClienteColumns"; 

interface ClienteFindProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (cliente: ClienteDTO) => void;
  filterRevenda?: boolean;
}

export default function ClienteFind({
  isOpen,
  onClose,
  onSelect,
  filterRevenda
}: ClienteFindProps) {
  const { list, loading, pagination, filters, setFilters, onSearch } =
    useApiList<ClienteDTO, FindClienteInput>(ClienteService.getAll, {
      initialFilters: {
        ...EmptyFilterCliente, 
        revenda: filterRevenda
      },
      paginationOptions: {
        initialSortField: "razaoSocial",
        initialSortDirection: "asc",
      },
      initialPageSize: 10,
      showPageSizeSelector: false,
      fetchOnMount: true,
    });

  const columns = useMemo(() => getClienteFindColumns(onSelect, onClose), [onSelect, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <Modal.Header>
        <Modal.Title>Selecionar Cliente</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Card>
          <ClienteFilter
            mode="find"
            filters={filters}
            setFilters={setFilters}
            onSearch={onSearch}
          />

          <Table<ClienteDTO>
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
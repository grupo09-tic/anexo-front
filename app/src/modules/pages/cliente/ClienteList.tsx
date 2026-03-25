import { useState, useMemo } from 'react';
import { useApiList, usePermissions, PERMISSIONS, formatDocument, useDeleteConfirm, DeleteConfirmModal } from '@front-end/common'; 
import { Table, Card, CardTitle, Button, Icon, Grid, useToast } from '@front-end/ui';

import ClienteModal from './ClienteModal';
import ClienteFilter from './ClienteFilter';
import { ClienteService } from '../../services';
import { ClienteDTO, EmptyFilterCliente, FindClienteInput } from '../../schemas';
import { getClienteListColumns } from './ClienteColumns';
import { ClienteTableActions } from './ClienteTableActions';

export default function ClienteList() {
  const perms = usePermissions({
    create: PERMISSIONS.CLIENTE.CREATE,
    edit:   PERMISSIONS.CLIENTE.UPDATE,
    delete: PERMISSIONS.CLIENTE.DELETE,
    view:   PERMISSIONS.CLIENTE.VIEW,
    export: PERMISSIONS.CLIENTE.EXPORT,
  });

  const [appliedFilters, setAppliedFilters] = useState<FindClienteInput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("view");
  const [selectedItem, setSelectedItem] = useState<ClienteDTO | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);
  const { toast } = useToast();

  const handleSearch = (overriddenFilters?: FindClienteInput) => {
    setAppliedFilters({ ...(overriddenFilters || filters) }); 
    onSearch(overriddenFilters); 
  };

  const { 
    list, 
    loading, 
    filters, 
    setFilters, 
    pagination, 
    onSearch, 
    refetch, 
    hasSearched 
  } = useApiList<ClienteDTO, FindClienteInput>(ClienteService.getAll, {
    initialFilters: EmptyFilterCliente,
    paginationOptions: { 
      initialSortField: 'razaoSocial', 
      initialSortDirection: 'asc' 
    },
    fetchOnMount: false,
  });

  const openCreateModal = () => {
    setSelectedItem(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const openViewModal = (data: ClienteDTO) => {
    setSelectedItem(data);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const openEditModal = (data: ClienteDTO) => {
    setSelectedItem(data);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const closeModal = (idToHighlight?: string | number) => {
    setIsModalOpen(false);
    if (idToHighlight) {
      refetch();
      setHighlightedId(idToHighlight);
    }
  };

  const { deleteProps, openDeleteModal } = useDeleteConfirm<ClienteDTO>(
    "Cliente",
    ClienteService.deleteCliente,
    refetch,
    (item) => item.razaoSocial || "Cliente",
    (cliente) => { 
      const isPJ = cliente.tipoInscricao === 1;
      const clientLabel = isPJ ? "a empresa" : "o cliente";
      const docLabel = isPJ ? "CNPJ" : "CPF";

      return `Deseja excluir ${clientLabel} **${cliente.razaoSocial}** de ${docLabel}: **${formatDocument(cliente.cnpjCpf)}** ?`;
    }
  );

  const columns = useMemo(() => {
    const baseColumns = getClienteListColumns();
    return baseColumns.map((col: any) => {
      if (col.key === 'cnpjCpf') {
        return {
          ...col,
          render: (row: any) => formatDocument(row.cnpjCpf),
        };
      }
      return col;
    });
  }, []);

  const handleExport = async () => {
    if (!hasSearched || !appliedFilters || list.length === 0) {
      toast({ 
        variant: "warning", 
        title: "Search first", 
        description: "Perform a search before exporting." 
      });
      return;
    }

    const cleanFilters = Object.fromEntries(
      Object.entries(appliedFilters).filter(([_, v]) => v !== "")
    );

    try {
      toast({ title: "Exporting..." });
      await ClienteService.exportCsv(cleanFilters as FindClienteInput);
    } catch (error) {
      toast({ variant: "error", title: "Export failed" });
    }
  };

  return (
    <Card>
      <CardTitle>Clientes</CardTitle>

      <ClienteFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
        onAdd={openCreateModal}
        canCreate={perms.create}
      />

      <Table<ClienteDTO>
        isLoading={loading}
        columns={columns}
        data={list}
        keyExtractor={(item) => item.id}
        highlightedId={highlightedId}
        onSort={pagination.handleSort}
        sortConfig={{
          key: pagination.sortField,
          direction: pagination.sortDirection,
        }}
        pagination={pagination}
        emptyStateMessage={!hasSearched ? "Utilize os filtros para pesquisar." : "Nenhum registro encontrado."}
        actions={(item) => (
          <ClienteTableActions
            data={item}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            perms={perms}
          />
        )}
      />

      <Grid.Row variant="flex" align="end">
        <Grid.Col cols={3}> 
          <Button colorScheme="outline" onClick={handleExport} hasPermission={perms.export}>
            <Icon icon="download" /> Exportar CSV
          </Button>
        </Grid.Col>
      </Grid.Row>

      {isModalOpen && (
        <ClienteModal
          isOpen={isModalOpen}
          onClose={closeModal}
          item={selectedItem}
          mode={modalMode}
        />
      )}
      <DeleteConfirmModal {...deleteProps} />
    </Card>
  );
}
import { useState, useMemo } from 'react';
import { useApiList, usePermissions, PERMISSIONS, DeleteConfirmModal, useDeleteConfirm } from '@front-end/common'; 
import { Table, Card, CardTitle } from '@front-end/ui';

import { CidadeService } from "../../services";
import { CidadeDTO, EmptyFilterCidade, FindCidadeInput } from "../../schemas";
import CidadeModal from "./CidadeModal";
import CidadeFilter from "./CidadeFilter";
import { getCidadeListColumns } from "./CidadeColumns";
import { CidadeTableActions } from "./CidadeTableActions";


export default function CidadeList() {
  const perms = usePermissions({
    create: PERMISSIONS.CIDADE.CREATE,
    edit:   PERMISSIONS.CIDADE.UPDATE,
    delete: PERMISSIONS.CIDADE.DELETE,
    view:   PERMISSIONS.CIDADE.VIEW,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("view");
  const [selectedItem, setSelectedItem] = useState<CidadeDTO | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);

  const { list, loading, filters, setFilters, pagination, onSearch, refetch, hasSearched } =
    useApiList<CidadeDTO, FindCidadeInput>(CidadeService.getAll, {
      initialFilters: EmptyFilterCidade,
      paginationOptions: {
        initialSortField: "nome",
        initialSortDirection: "asc",
      },
      fetchOnMount: false,
    });

  const openCreateModal = () => {
    setSelectedItem(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const openEditModal = (data: CidadeDTO) => {
    setSelectedItem(data);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const openViewModal = (data: CidadeDTO) => {
    setSelectedItem(data);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const { deleteProps, openDeleteModal } = useDeleteConfirm<CidadeDTO>(
    "Cidade",
    CidadeService.deleteCidade,
    refetch,
    (item) => `${item.nome} - ${item.uf}`,
    
  );

  const closeModal = (idToHighlight?: string | number) => {
    setIsModalOpen(false);
    if (idToHighlight) {
      refetch();
      setHighlightedId(idToHighlight);
    }
  };

  const columns = useMemo(() => getCidadeListColumns(), []);

  return (
    <Card>
      <CardTitle>Cidades</CardTitle>

      <CidadeFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={onSearch}
        onAdd={openCreateModal}
        canCreate={perms.create}
      />

      <Table<CidadeDTO>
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
          <CidadeTableActions
            data={item}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            perms={perms}
          />
        )}
      /> 

      {isModalOpen && (
        <CidadeModal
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


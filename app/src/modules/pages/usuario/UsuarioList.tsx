import { useState, useMemo } from 'react';
import { useApiList, usePermissions, PERMISSIONS, useDeleteConfirm, DeleteConfirmModal } from '@front-end/common';
import { Table, Card, CardTitle, Button, Icon, useToast, Grid } from '@front-end/ui';

import UsuarioModal from './UsuarioModal';
import UsuarioFilter from './UsuarioFilter';
import { UsuarioService } from '../../services';
import { type UsuarioDTO, type FindUsuarioInput, EmptyFilterUsuario } from '../../schemas';
import { getUsuarioListColumns } from './UsuarioColumns';
import { UsuarioListTableActions } from './UsuarioTableActions';

export default function UsuarioList() {
  const { toast } = useToast();

  const perms = usePermissions({
    create: PERMISSIONS.USUARIO.CREATE,
    edit:   PERMISSIONS.USUARIO.UPDATE,
    delete: PERMISSIONS.USUARIO.DELETE,
    view:   PERMISSIONS.USUARIO.VIEW,
  });

  const [appliedFilters, setAppliedFilters] = useState<FindUsuarioInput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("view");
  const [selectedItem, setSelectedItem] = useState<UsuarioDTO | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);

  const { list, loading, filters, setFilters, pagination, onSearch, refetch, hasSearched } =
    useApiList<UsuarioDTO, FindUsuarioInput>(UsuarioService.getAll, {
      initialFilters: EmptyFilterUsuario,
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

  const openEditModal = (data: UsuarioDTO) => {
    setSelectedItem(data);
    setModalMode("edit");
    setIsModalOpen(true);
  };

  const openViewModal = (data: UsuarioDTO) => {
    setSelectedItem(data);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const closeModal = (idToHighlight?: string | number) => {
    setIsModalOpen(false);
    if (idToHighlight) {
      refetch();
      setHighlightedId(idToHighlight);
    }
  };

  const { deleteProps, openDeleteModal } = useDeleteConfirm<UsuarioDTO>(
    "Usuário",
    UsuarioService.deleteUsuario,
    refetch,
    (item) => {
      return `o usuário "**${item.nome}**"`;
    }
  );

  const handleSearch = (overriddenFilters?: FindUsuarioInput) => {
    setAppliedFilters({ ...(overriddenFilters || filters) }); 
    onSearch(overriddenFilters);
  };

  const columns = useMemo(() => getUsuarioListColumns(), []);

  return (
    <Card>
      <CardTitle>Usuários</CardTitle>

      <UsuarioFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
        onAdd={openCreateModal}
        canCreate={perms.create}
      />

      <Table<UsuarioDTO>
        isLoading={loading}
        columns={columns}
        data={list}
        keyExtractor={(data) => data.id}
        highlightedId={highlightedId}
        actions={(data) => (
          <UsuarioListTableActions
            data={data}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            perms={perms}
          />
        )}
        onSort={pagination.handleSort}
        sortConfig={{
          key: pagination.sortField,
          direction: pagination.sortDirection,
        }}
        pagination={pagination}
        emptyStateMessage={!hasSearched ? "Utilize os filtros para pesquisar." : "Nenhum registro encontrado."}
      />

      {isModalOpen && (
        <UsuarioModal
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
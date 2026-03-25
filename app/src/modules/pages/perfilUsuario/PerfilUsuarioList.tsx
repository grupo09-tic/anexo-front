import { useState, useMemo } from "react";
import { useApiList, usePermissions, PERMISSIONS, useDeleteConfirm, DeleteConfirmModal, } from "@front-end/common";
import { Table, Card, CardTitle, Button, Icon, useToast, Grid } from "@front-end/ui";

import PerfilUsuarioModal from "./PerfilUsuarioModal";
import PerfilUsuarioFilter from "./PerfilUsuarioFilter";
import { PerfilUsuarioService } from "../../services";
import { EmptyFilterPerfilUsuario, type FindPerfilUsuarioInput, type PerfilUsuarioDTO } from "../../schemas";
import { getPerfilUsuarioListColumns } from "./PerfilUsuarioColumns";
import { PerfilUsuarioListTableActions } from "./PerfilUsuarioTableActions";

export default function PerfilUsuarioList() {
  const [appliedFilters, setAppliedFilters] = useState<FindPerfilUsuarioInput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("view");
  const [selectedItem, setSelectedItem] = useState<PerfilUsuarioDTO | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);
  const { toast } = useToast();

  const perms = usePermissions({
    create: PERMISSIONS.PERFIL_USUARIO.CREATE,
    edit: PERMISSIONS.PERFIL_USUARIO.UPDATE,
    delete: PERMISSIONS.PERFIL_USUARIO.DELETE,
    view: PERMISSIONS.PERFIL_USUARIO.VIEW,
    clone: PERMISSIONS.PERFIL_USUARIO.CLONE,
  });

  const { list, loading, filters, setFilters, pagination, onSearch, refetch, hasSearched } =
    useApiList<PerfilUsuarioDTO, FindPerfilUsuarioInput>(
      PerfilUsuarioService.getAll,
      {
        initialFilters: EmptyFilterPerfilUsuario,
        paginationOptions: {
          initialSortField: "nome",
          initialSortDirection: "asc",
        },
        fetchOnMount: false,
      }
    );

  const openCreateModal = () => {
    setSelectedItem(null);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const openViewModal = (data: PerfilUsuarioDTO) => {
    setSelectedItem(data);
    setModalMode("view");
    setIsModalOpen(true);
  };

  const openEditModal = (data: PerfilUsuarioDTO) => {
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

  const { deleteProps, openDeleteModal } = useDeleteConfirm<PerfilUsuarioDTO>(
    "Perfil de Usuário",
    PerfilUsuarioService.deletePerfilUsuario,
    refetch,
    (item) => {
      return `o perfil de usuário "**${item.nome}**"`;
    }
  );

  const columns = useMemo(() => getPerfilUsuarioListColumns(), []);

  const handleClone = (item: PerfilUsuarioDTO) => {
    setSelectedItem(item);
    setModalMode("create");
    setIsModalOpen(true);
  };

  const handleSearch = (overriddenFilters?: FindPerfilUsuarioInput) => {
    const filtersToApply = overriddenFilters || filters;
    setAppliedFilters({ ...filtersToApply }); 
    onSearch(overriddenFilters); 
  };

return (
    <Card>
      <CardTitle>Perfil de Usuário</CardTitle>

      <PerfilUsuarioFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
        onAdd={openCreateModal}
        canCreate={perms.create}
      />

      <Table<PerfilUsuarioDTO>
        isLoading={loading}
        columns={columns}
        data={list}
        keyExtractor={(data) => data.id}
        highlightedId={highlightedId}
        onSort={pagination.handleSort}
        sortConfig={{
          key: pagination.sortField,
          direction: pagination.sortDirection,
        }}
        pagination={pagination}
        emptyStateMessage={!hasSearched ? "Utilize os filtros para pesquisar." : "Nenhum registro encontrado."}
        actions={(data) => (
          <PerfilUsuarioListTableActions
            data={data}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onClone={handleClone}
            perms={perms}
          />
        )}
      />

      {isModalOpen && (
        <PerfilUsuarioModal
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
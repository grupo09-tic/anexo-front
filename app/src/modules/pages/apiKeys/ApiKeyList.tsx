import { useState, useMemo } from "react";
import { useApiList, usePermissions, PERMISSIONS, useDeleteConfirm, DeleteConfirmModal } from "@front-end/common"; 
import { Table, Card, CardTitle } from "@front-end/ui";

import { ApiKeyService } from "../../services";
import { ApiKeyDTO, FindApiKeyInput, CreateApiKeyInput, EmptyFilterApiKey } from "../../schemas";
import { getApiKeyColumns } from "./ApiKeyColumns";
import { ApiKeyTableActions } from "./ApiKeyTableActions";
import ApiKeyFilter from "./ApiKeyFilter";
import ApiKeyModal from "./ApiKeyModal";

export default function ApiKeyList() {
  const perms = usePermissions({
    view: PERMISSIONS.API_KEY.VIEW, 
    list: PERMISSIONS.API_KEY.LIST,
    create: PERMISSIONS.API_KEY.CREATE,
    delete: PERMISSIONS.API_KEY.DELETE,
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ApiKeyDTO | null>(null);
  const [createdKey, setCreatedKey] = useState<string | null>(null); 
  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);
  
  const { list, loading, filters, setFilters, pagination, onSearch, refetch, hasSearched } =
    useApiList<ApiKeyDTO, FindApiKeyInput>(
      ApiKeyService.getAll,
      {
        initialFilters: EmptyFilterApiKey,
        paginationOptions: {
          initialSortField: "createdAt",
          initialSortDirection: "desc",
        },
        fetchOnMount: false,
      }
    );
    
  const openViewModal = (data: ApiKeyDTO) => {
    setSelectedItem(data);
    setCreatedKey(null);
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setSelectedItem(null);
    setCreatedKey(null);
    setIsModalOpen(true);
  };

  const { deleteProps, openDeleteModal } = useDeleteConfirm<ApiKeyDTO>(
    "Chave de API",
    ApiKeyService.deleteApiKey,
    refetch,
    (item) => {
      return `a chave de API "**${item.nome}**" do projeto "**${item.projeto?.nome}**"`;
    }
  );

  const closeModal = () => {
    setIsModalOpen(false);
    setCreatedKey(null);
    setSelectedItem(null);
    if (createdKey) refetch();
  };

  const handleCreate = async (data: CreateApiKeyInput) => {
    const result = await ApiKeyService.createApiKey(data);
    
    if (result) {
      setCreatedKey(result.key || "Chave não retornada"); 
      setHighlightedId(result.id);
    }
  };

  const columns = useMemo(() => getApiKeyColumns(), []);

  return (
    <Card>
      <CardTitle>Chaves de API</CardTitle>

      <ApiKeyFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={onSearch}
        onAdd={openCreateModal}
        canCreate={perms.create} 
      />

      <Table<ApiKeyDTO>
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
          <ApiKeyTableActions
            data={item}
            onView={openViewModal}
            onDelete={openDeleteModal}
            perms={perms}
          />
        )}
      />

      {isModalOpen && (
        <ApiKeyModal
          isOpen={isModalOpen}
          onClose={closeModal}
          onSubmit={handleCreate}
          item={selectedItem}
          createdKey={createdKey}
        />
      )}

      <DeleteConfirmModal {...deleteProps} />
    </Card>
  );
}
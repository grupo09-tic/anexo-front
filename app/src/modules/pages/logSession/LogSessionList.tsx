import { useMemo, useState } from 'react';
import { useApiList, usePermissions, PERMISSIONS } from '@front-end/common';
import { Table, Card, CardTitle, Button, Icon, useToast, Grid } from '@front-end/ui';

import LogSessionFilter from './LogSessionFilter';
import { LogSessionService } from '../../services';
import { LogSessionDTO, FindLogSessionInput, EmptyFilterLogSession } from '../../schemas';
import { getLogSessionColumns } from './LogSessionColumns';

export default function LogSessionList() {

  const perms = usePermissions({
    list: PERMISSIONS.LOG_SESSAO.LIST,
  });

  const { toast } = useToast();

  const {
    list,
    loading,
    filters,
    setFilters,
    pagination,
    onSearch,
    hasSearched
  } = useApiList<LogSessionDTO, FindLogSessionInput>(LogSessionService.getAll, {
    initialFilters: EmptyFilterLogSession, 
    paginationOptions: {
      initialSortField: 'createdAt',
      initialSortDirection: 'desc'
    },
    fetchOnMount: false,
  });

  const [appliedFilters, setAppliedFilters] = useState<FindLogSessionInput | null>(null);

  const columns = useMemo(() => getLogSessionColumns(), []);

  const handleSearch = (overriddenFilters?: FindLogSessionInput) => {
    const filtersToApply = overriddenFilters || filters;
    setAppliedFilters({ ...filtersToApply });
    onSearch(overriddenFilters);
  };

  const handleExport = async () => {
    if (!hasSearched || !appliedFilters || list.length === 0) {
      toast({
        variant: "warning",
        title: "Export bloqueado",
        description: "Por favor, realize uma pesquisa com resultados antes de exportar.",
      });
      return;
    }

    try {
      toast({
        title: "Exportando...",
        description: "Seu download irá começar em breve."
      });
      await LogSessionService.exportCsv(appliedFilters);
    } catch (error) {
      toast({
        variant: "error",
        title: "Error",
        description: "Falha ao exportar CSV."
      });
    }
  };

  return (
    <Card>
      <CardTitle>Logs de Sessões</CardTitle>

      <LogSessionFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
      />

      <Table<LogSessionDTO>
        isLoading={loading}
        columns={columns}
        data={list}
        keyExtractor={(item) => String(item.id)}
        onSort={pagination.handleSort}
        sortConfig={{
          key: pagination.sortField,
          direction: pagination.sortDirection
        }}
        pagination={pagination}
        emptyStateMessage={!hasSearched ? "Utilize os filtros para pesquisar." : "Nenhum registro encontrado."}
      />

      <Grid.Row variant="flex" align="end">
        <Grid.Col cols={3}> 
          <Button
            colorScheme="outline"
            onClick={handleExport}
            hasPermission={perms.list}
          >
            <Icon icon="download" /> 
            Exportar CSV
          </Button>
        </Grid.Col>
      </Grid.Row>
    </Card>
  );
}

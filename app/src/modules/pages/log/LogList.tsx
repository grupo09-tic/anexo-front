import { useState, useMemo, useEffect, useCallback } from 'react';
import { useApiList, usePermissions, PERMISSIONS } from '@front-end/common';
import { useToast, Table, CardTitle, Card, Button, Icon, Grid } from '@front-end/ui';

import LogFilter from './LogFilter';
import { getLogListColumns } from './LogColumns';
import { getRowClassName } from './LogTableActions';
import { LogService, UsuarioService } from '../../services';
import type { AcaoDTO, FindLogInput, LogDTO, RotinaDTO } from '../../schemas';
import { EmptyFilterLog, UsuarioDTO } from '../../schemas';

export default function LogList() {
  const perms = usePermissions({
    list: PERMISSIONS.LOG.LIST,
  });

  const [appliedFilters, setAppliedFilters] = useState<FindLogInput | null>(null);
  const [listUsuario, setListUsuario] = useState<{ value: string, label: string }[]>([]);
  const [listAcao, setListAcao] = useState<{ value: string, label: string }[]>([]);
  const [listRotina, setListRotina] = useState<{ value: string, label: string }[]>([]);
  const { toast } = useToast();

  const { list, loading, filters, setFilters, pagination, onSearch, hasSearched } =
    useApiList<LogDTO, FindLogInput>(LogService.getAll, {
      initialFilters: EmptyFilterLog, 
      paginationOptions: { 
        initialSortField: 'createdAt', 
        initialSortDirection: 'desc' 
      },
      fetchOnMount: false,
    });
  
  const handleLoad = useCallback(async () => {
    try {
      const [{ data: dataUsuario }, { data: dataAcao }, { data: dataRotina }] = await Promise.all([
        UsuarioService.getAll({}),
        LogService.getAllAcao(),
        LogService.getAllRotina(),
      ]);

      const usuarios = dataUsuario.map((u: UsuarioDTO) => ({ value: u.id.toString(), label: u.nome }));
      const acoes = dataAcao.map((a: AcaoDTO) => ({ value: a.id.toString(), label: a.nome }));
      const rotinas = dataRotina.map((r: RotinaDTO) => ({ value: r.id.toString(), label: r.nome }));

      setListUsuario(usuarios);
      setListAcao(acoes);
      setListRotina(rotinas);

    } catch (error) {
      toast({variant: 'error', title: 'Erro ao buscar dados'});
    }
  }, [toast]); 

  useEffect(() => {
    Promise.resolve().then(() => handleLoad());
  }, []); 

  const columns = useMemo(() => getLogListColumns(), []);

  const handleSearch = (overriddenFilters?: FindLogInput) => {
    const filtersToApply = overriddenFilters || filters;
    setAppliedFilters({ ...filtersToApply });
    onSearch(overriddenFilters);
  };

  const handleExport = async () => {
    if (!hasSearched || !appliedFilters || list.length === 0) {
      toast({
        variant: "warning",
        title: "Export bloqueado",
        description: "Realize uma pesquisa antes de exportar."
      });
      return;
    }

    try {
      toast({ title: "Exportando..." });
      await LogService.exportCsv(appliedFilters);
    } catch (error) {
      toast({ variant: "error", title: "Falha ao exportar CSV" });
    }
  };

  return (
    <Card>
      <CardTitle>Logs</CardTitle>

      <LogFilter
        filters={filters}
        setFilters={setFilters}
        onSearch={handleSearch}
        listUsuario={listUsuario}
        listAcao={listAcao}
        listRotina={listRotina}
      />

      <Table<LogDTO>
        isLoading={loading}
        columns={columns}
        data={list}
        keyExtractor={(log) => log.id}
        onSort={pagination.handleSort}
        sortConfig={{ key: pagination.sortField, direction: pagination.sortDirection }}
        pagination={pagination}
        emptyStateMessage={!hasSearched ? "Utilize os filtros para pesquisar." : "Nenhum registro encontrado."}
        rowClassName={(log) => getRowClassName(log)}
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
    </Card >
  );
}

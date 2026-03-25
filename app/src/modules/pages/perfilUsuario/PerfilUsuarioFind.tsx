import { useMemo } from 'react';
import { useApiList } from '@front-end/common';
import { Modal, Table, Button, Icon, Card } from '@front-end/ui'; 

import { EmptyFilterPerfilUsuario, type FindPerfilUsuarioInput, type PerfilUsuarioDTO } from '../../schemas';
import { PerfilUsuarioService } from '../../services';
import { getPerfilUsuarioFindColumns } from './PerfilUsuarioColumns';
import PerfilUsuarioFilter from './PerfilUsuarioFilter';

interface PerfilUsuarioFindProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: PerfilUsuarioDTO) => void;
}

export default function PerfilUsuarioFind({
  isOpen,
  onClose,
  onSelect,
}: PerfilUsuarioFindProps) {
  
  const { list, loading, pagination, filters, setFilters, onSearch } =
    useApiList<PerfilUsuarioDTO, FindPerfilUsuarioInput>(PerfilUsuarioService.getAll, {
      initialFilters: EmptyFilterPerfilUsuario,
      paginationOptions: { 
        initialSortField: 'nome', 
        initialSortDirection: 'asc',
      },
      fetchOnMount: true, 
      initialPageSize: 10,
      showPageSizeSelector: false, 
    });

  const columns = useMemo(() => getPerfilUsuarioFindColumns(onSelect, onClose), [onSelect, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="4xl">
      <Modal.Header>
        <Modal.Title>Buscar Perfil de Usuário</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Card>
          <PerfilUsuarioFilter
            mode="find"
            filters={filters}
            setFilters={setFilters}
            onSearch={onSearch}
          />

          <Table<PerfilUsuarioDTO>
            isLoading={loading}
            columns={columns}
            data={list}
            keyExtractor={(item) => item.id}
            onSort={pagination.handleSort}
            sortConfig={{ key: pagination.sortField, direction: pagination.sortDirection }}
            pagination={pagination}
          />
        </Card> 
      </Modal.Body>
      <Modal.Footer>
        <Button type="button" onClick={onClose} colorScheme="outline">
          <Icon icon="close" /> Fechar
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
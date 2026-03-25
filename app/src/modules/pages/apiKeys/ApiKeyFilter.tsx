import React, { useState, useEffect } from 'react';
import { Button, TextField, Icon, CardContent, Select, Grid, FilterRow } from '@front-end/ui';
import { FindApiKeyInput, EmptyFilterApiKey } from '../../schemas';

interface ApiKeyFilterProps {
  filters: FindApiKeyInput;
  setFilters: (filters: FindApiKeyInput) => void;
  onSearch: (overriddenFilters?: FindApiKeyInput) => void;
  onAdd?: () => void;
  canCreate?: boolean;
}

export default function ApiKeyFilter({
  filters,
  setFilters,
  onSearch,
  onAdd,
  canCreate = false
}: ApiKeyFilterProps) {
  const [localFilters, setLocalFilters] = useState<FindApiKeyInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setLocalFilters((previousFilters) => ({ ...previousFilters, [name]: value }));
  };

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement> | string) => {
    let value = '';
    let name = 'ativo';

    if (typeof event === 'string') {
      value = event;
    } else if (event && event.target) {
      value = event.target.value;
      if (event.target.name) {
        name = event.target.name;
      }
    }

    setLocalFilters((previousFilters) => ({ ...previousFilters, [name]: value }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterApiKey);
    onSearch(EmptyFilterApiKey);
  };

  const handleSearch = () => {
    onSearch(localFilters);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') handleSearch();
  };

  return (
    <CardContent>
      <Grid>
        <Grid.Row cols={12}>
          <Grid.Col cols={2}>
            <TextField
              label="Nome da Chave"
              name="nome"
              value={localFilters.nome || ''}
              onChange={handleInputChange}
              placeholder="Contendo..."
              onKeyDown={handleKeyDown}
            />
          </Grid.Col>
          <Grid.Col cols={2}>
            <Select
              label="Status"
              name="ativo"
              value={String(localFilters.ativo || '')}
              onChange={handleSelectChange}
              options={[
                { value: '', label: 'Ativas/Inativas' },
                { value: 'true', label: 'Somente Ativas' },
                { value: 'false', label: 'Somente Inativas' },
              ]}
            />
          </Grid.Col>
        </Grid.Row>

        <FilterRow>
          <Button type="button" colorScheme="outline" onClick={handleClearFilters}>
            <Icon icon="close" /> Limpar
          </Button>
          <Button onClick={handleSearch} colorScheme="blue">
            <Icon icon="search" /> Pesquisar
          </Button>

          {canCreate && onAdd && (
            <Button onClick={onAdd} colorScheme="green">
              <Icon icon="add" /> Nova Chave
            </Button>
          )}
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
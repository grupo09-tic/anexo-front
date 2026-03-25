import React, { useEffect, useState } from "react";
import { 
  Button, 
  TextField, 
  Select, 
  Icon, 
  Grid, 
  CardContent,
  ListUFs, 
  FilterRow
} from "@front-end/ui";
import { FindCidadeInput, EmptyFilterCidade } from "../../schemas";

interface CidadeFilterProps {
  filters: FindCidadeInput;
  setFilters: (filters: any) => void;
  onSearch: (overriddenFilters?: FindCidadeInput) => void;
  onAdd?: () => void;
  canCreate?: boolean;
  mode?: "list" | "find";
}

export default function CidadeFilter({
  filters,
  setFilters,
  onSearch,
  onAdd,
}: CidadeFilterProps) {

  const [localFilters, setLocalFilters] = useState<FindCidadeInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalFilters((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: any) => {
    
    const value = e.target ? e.target.value : e;
    const name = (e.target && e.target.name) ? e.target.name : 'uf';
    
    setLocalFilters((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterCidade);
    onSearch(EmptyFilterCidade);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearchClick();
  };

  const handleSearchClick = () => {
    onSearch(localFilters);
  };

  return (
    <CardContent>
      <Grid>
        <Grid.Row cols={12}> 
          <Grid.Col cols={2}>
            <TextField
              label="Cód. IBGE"
              name="id"
              type="number"
              inputMode="numeric"
              value={localFilters.id || ""}
              onChange={handleInputChange}
              placeholder="Igual a"
              onKeyDown={handleKeyDown}
            />
          </Grid.Col>

          <Grid.Col cols={3}>
            <TextField
              label="Nome da Cidade"
              name="nome"
              value={localFilters.nome || ""}
              onChange={handleInputChange}
              placeholder="Contendo..."
              onKeyDown={handleKeyDown}
            />
          </Grid.Col>

          <Grid.Col cols={3}> 
            <Select
              label="UF"
              name="uf"
              value={localFilters.uf || ""}
              onChange={handleSelectChange}
              options={ListUFs} 
              placeholder="Todas"
            />
          </Grid.Col>
        </Grid.Row>

        <FilterRow>
          <Button colorScheme="outline" onClick={handleClearFilters}>
            <Icon icon="close" /> Limpar
          </Button>
          <Button onClick={handleSearchClick} colorScheme="blue">
            <Icon icon="search" /> Pesquisar
          </Button>

          {onAdd && (
            <Button onClick={onAdd} colorScheme="green">
              <Icon icon="add" /> Nova Cidade
            </Button>
          )}
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
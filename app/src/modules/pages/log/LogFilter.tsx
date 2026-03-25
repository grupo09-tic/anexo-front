import React, { useState, useEffect } from "react";
import { 
  Button, 
  TextField, 
  MultiSelect, 
  Icon, 
  CardContent, 
  Grid, 
  FilterRow,
  FilterDateRange 
} from "@front-end/ui";
import { FindLogInput, EmptyFilterLog } from "../../schemas";

interface LogFilterProps {
  filters: FindLogInput;
  setFilters: (filters: FindLogInput) => void;
  onSearch: (overriddenFilters?: FindLogInput) => void;
  listUsuario: { value: string; label: string }[];
  listAcao: { value: string; label: string }[];
  listRotina: { value: string; label: string }[];
}

export default function LogFilter({
  filters,
  setFilters,
  onSearch,
  listUsuario,
  listAcao,
  listRotina,
}: LogFilterProps) {
  
  const [localFilters, setLocalFilters] = useState<FindLogInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (name: keyof FindLogInput, value: (string | number)[]) => {
    setLocalFilters((prev) => ({ ...prev, [name]: value as string[] }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterLog);
    onSearch(EmptyFilterLog);
  };

  const handleSearch = () => {
    onSearch(localFilters);
  };

  return (
    <CardContent>
      <Grid>
        <Grid.Row cols={12}>
          <Grid.Col cols={3}>
            <FilterDateRange
              label="Período"
              fromKey="dataInicio"
              toKey="dataTermino"
              filters={localFilters}
              setFilters={setLocalFilters}
            />
          </Grid.Col>
          
          <Grid.Col cols={3}>
            <MultiSelect
              label="Usuário"
              name="usuarioId"
              options={listUsuario}
              value={localFilters.usuarioId || []}
              onChange={(value) => handleMultiSelectChange("usuarioId", value)}
              placeholder="Todos"
            />
          </Grid.Col>

          <Grid.Col cols={2}>
            <MultiSelect
              label="Ação"
              name="acaoId"
              options={listAcao}
              value={localFilters.acaoId || []}
              onChange={(value) => handleMultiSelectChange("acaoId", value)}
              placeholder="Todas"
            />
          </Grid.Col>

          <Grid.Col cols={2}>
            <MultiSelect
              label="Rotina"
              name="rotinaId"
              options={listRotina}
              value={localFilters.rotinaId || []}
              onChange={(value) => handleMultiSelectChange("rotinaId", value)}
              placeholder="Todas"
            />
          </Grid.Col>

          <Grid.Col cols={2}>
            <TextField
              label="Descrição"
              name="descricao"
              value={localFilters.descricao || ""}
              onChange={handleInputChange}
              placeholder="Contendo..."
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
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
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
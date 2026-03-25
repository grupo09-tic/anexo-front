import React, { useState, useEffect } from "react";
import { Button, TextField, Icon, CardContent, Grid, FilterRow } from "@front-end/ui";
import { FindPerfilUsuarioInput, EmptyFilterPerfilUsuario } from "../../schemas";

interface PerfilUsuarioFilterProps {
  filters: FindPerfilUsuarioInput;
  setFilters: (filters: FindPerfilUsuarioInput) => void;
  onSearch: (overriddenFilters?: FindPerfilUsuarioInput) => void;
  onAdd?: () => void;
  canCreate?: boolean;
  mode?: "list" | "find";
}

export default function PerfilUsuarioFilter({
  filters,
  setFilters,
  onSearch,
  onAdd,
  canCreate = false,
  mode = "list",
}: PerfilUsuarioFilterProps) {
  const [localFilters, setLocalFilters] = useState<FindPerfilUsuarioInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterPerfilUsuario);
    onSearch(EmptyFilterPerfilUsuario);
  };

  const handleSearch = () => {
    onSearch(localFilters);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <CardContent>
      <Grid>
        <Grid.Row cols={12}>
          <Grid.Col cols={2}>
            <TextField
              label="Código"
              name="id"
              inputMode="numeric"
              type="number"
              value={localFilters.id || ""}
              onChange={handleInputChange}
              placeholder="Igual a"
              onKeyDown={handleKeyDown}
            />
          </Grid.Col>

          <Grid.Col cols={3}>
            <TextField
              label="Nome"
              name="nome"
              value={localFilters.nome || ""}
              onChange={handleInputChange}
              placeholder="Contendo..."
              onKeyDown={handleKeyDown}
            />
          </Grid.Col>
        </Grid.Row>

        <FilterRow>
          <Button type="button" colorScheme="outline" onClick={handleClearFilters} >
            <Icon icon="close" /> Limpar
          </Button>
          <Button onClick={handleSearch} colorScheme="blue">
            <Icon icon="search" /> Pesquisar
          </Button>

          {mode === "list" && onAdd && (
            <Button onClick={onAdd} colorScheme="green" disabled={!canCreate} hasPermission={canCreate}>
              <Icon icon="add" /> Novo Perfil
            </Button>
          )}
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
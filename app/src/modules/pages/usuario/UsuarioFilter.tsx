import React, { useState, useEffect } from "react";
import { Button, TextField, Select, Icon, CardContent, Grid, FilterRow } from "@front-end/ui";
import { FindUsuarioInput, EmptyFilterUsuario } from "../../schemas";

interface UsuarioFilterProps {
  filters: FindUsuarioInput;
  setFilters: (filters: FindUsuarioInput) => void;
  onSearch: (overriddenFilters?: FindUsuarioInput) => void;
  onAdd?: () => void;
  canCreate?: boolean;
  mode?: "list" | "find";
}

export default function UsuarioFilter({
  filters,
  setFilters,
  onSearch,
  onAdd,
  canCreate = false,
  mode = "list",
}: UsuarioFilterProps) {
  const [localFilters, setLocalFilters] = useState<FindUsuarioInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const novoAtivo = value === "" ? undefined : value === "true";
    setLocalFilters((prev) => ({ ...prev, ativo: novoAtivo }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterUsuario);
    onSearch(EmptyFilterUsuario);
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
          {mode === "list" && (
            <Grid.Col cols={3}>
              <Select
                label="Status"
                value={
                  localFilters.ativo === true ? "true" :
                  localFilters.ativo === false ? "false" : ""
                }
                onChange={handleSelectChange}
                options={[
                  { value: "", label: "Ativos/Inativos" },
                  { value: "true", label: "Somente Ativos" },
                  { value: "false", label: "Somente Inativos" },
                ]}
              />
            </Grid.Col>
          )}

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

          <Grid.Col cols={3}>
            <TextField
              label="E-mail"
              name="email"
              value={localFilters.email || ""}
              onChange={handleInputChange}
              placeholder="Contendo..."
              onKeyDown={handleKeyDown}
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

          {mode === "list" && onAdd && (
            <Button onClick={onAdd} colorScheme="green" disabled={!canCreate} hasPermission={canCreate}>
              <Icon icon="add" /> Novo Usuário
            </Button>
          )}
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
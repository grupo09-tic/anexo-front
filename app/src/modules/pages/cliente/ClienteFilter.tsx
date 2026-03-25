import React, { useState, useEffect } from "react";
import { Button, TextField, Icon, CardContent, Select, Grid, FilterRow } from "@front-end/ui";
import { FindClienteInput, EmptyFilterCliente } from "../../schemas";
import { formatDocument, unmask } from "@front-end/common";

interface ClienteFilterProps {
  filters: FindClienteInput;
  setFilters: (filters: FindClienteInput) => void;
  onSearch: (overriddenFilters?: FindClienteInput) => void;
  onAdd?: () => void;
  canCreate?: boolean;
  mode?: "list" | "find";
}

export default function ClienteFilter({
  filters,
  setFilters,
  onSearch,
  onAdd,
  canCreate = false,
  mode = "list",
}: ClienteFilterProps) {
  const [localFilters, setLocalFilters] = useState<FindClienteInput>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'cnpjCpf') {
      const rawValue = unmask(value); 
      setLocalFilters(prev => ({ ...prev, [name]: rawValue }));
    } else {
      setLocalFilters(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    let finalValue: boolean | undefined | string = value;
    if (value === "true") finalValue = true;
    if (value === "false") finalValue = false;
    if (value === "all" || value === "") finalValue = undefined;

    setLocalFilters((prev) => ({ ...prev, [name]: finalValue }));
  };

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterCliente);
    onSearch(EmptyFilterCliente);
  };

  const handleSearch = () => {
    onSearch(localFilters);
  };

  const getSelectValue = (val: any) => {
    if (val === true || val === "true") return "true";
    if (val === false || val === "false") return "false";
    return "";
  };

  const isList = mode === "list";

  return (
    <CardContent>
      <Grid>
        <Grid.Row cols={12}>
          <Grid.Col cols={2}>
            <TextField
              label="Código"
              name="id"
              type="number"
              inputMode="numeric"
              value={localFilters.id || ""}
              onChange={handleInputChange}
              placeholder="Igual a"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </Grid.Col>
          
          <Grid.Col cols={2}>
            <TextField
              label="ID Anexo"
              name="idAnexo"
              type="number"
              inputMode="numeric"
              value={localFilters.idAnexo || ""}
              onChange={handleInputChange}
              placeholder="Igual a"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
          </Grid.Col>

          {isList && (
            <>
              <Grid.Col cols={2}>
                <Select
                  label="Status"
                  name="ativo"
                  value={getSelectValue(localFilters.ativo)}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleSelectChange("ativo", e.target.value)}
                  options={[
                    { value: "", label: "Ativo/Inativo" },
                    { value: "true", label: "Somente Ativos" },
                    { value: "false", label: "Somente Inativos" },
                  ]}
                />
              </Grid.Col>

              <Grid.Col cols={3}>
                <Select
                  label="Revenda/Cliente Final"
                  name="revenda"
                  value={getSelectValue(localFilters.revenda)}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleSelectChange("revenda", e.target.value)}
                  options={[
                    { value: "", label: "Revenda/Cliente Final" },
                    { value: "true", label: "Revenda" },
                    { value: "false", label: "Cliente Final" },
                  ]}
                />
              </Grid.Col>
            </>
          )}

          <Grid.Col cols={3}>
            <TextField
              label="CNPJ / CPF"
              name="cnpjCpf"
              maxLength={18}
              value={formatDocument(String(localFilters.cnpjCpf)) || ""}
              onChange={handleInputChange}
              placeholder="Contendo..."
            />
          </Grid.Col>
          
          <Grid.Col cols={4}>
            <TextField
              label="Razão Social / Nome"
              name="razaoSocial"
              value={localFilters.razaoSocial || ""}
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

          {onAdd && (
            <Button onClick={onAdd} colorScheme="green" disabled={!canCreate}>
              <Icon icon="add" /> Novo Cliente
            </Button>
          )}
        </FilterRow>
      </Grid>
    </CardContent>
  );
}
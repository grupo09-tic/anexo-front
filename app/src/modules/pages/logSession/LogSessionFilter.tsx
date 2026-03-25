import { useEffect, useState } from "react";
import { Button, Icon, CardContent, Select, Grid, FilterRow, FilterDateRange } from "@front-end/ui";
import { EmptyFilterLogSession, FindLogSessionInput } from "../../schemas";
import { UsuarioService } from "../../services";

interface LogSessionFilterProps {
  filters: FindLogSessionInput;
  setFilters: (filters: FindLogSessionInput) => void;
  onSearch: (overriddenFilters?: FindLogSessionInput) => void;
}

export default function LogSessionFilter({
  filters,
  setFilters,
  onSearch,
}: LogSessionFilterProps) {
  const [localFilters, setLocalFilters] = useState<FindLogSessionInput>(filters);
  const [users, setUsers] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  useEffect(() => {
    UsuarioService.getAll({ limit: 100 }).then((res) => {
      const options = res.data.map((u) => ({
        value: u.id.toString(),
        label: u.nome,
      }));
      
      setUsers([{ value: "", label: "Todos Usuários" }, ...options]);
    });
  }, []); 

  const handleClearFilters = () => {
    setLocalFilters(EmptyFilterLogSession);
    onSearch(EmptyFilterLogSession); 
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
            <Select
              label="Usuário"
              name="usuarioId"
              value={localFilters.usuarioId || ""}
              options={users}
              onChange={(e) => {
                const newValue = e.target.value;
                setLocalFilters((prev) => ({
                  ...prev,
                  usuarioId: newValue
                }));
              }}
            />
          </Grid.Col>

          <Grid.Col cols={3}>
            <Select
              label="Ação"
              name="acao"
              value={localFilters.acao || ""}
              options={[
                { value: "", label: "Todas ações" },
                { value: "login", label: "Login" },
                { value: "logout", label: "Logout" },
                { value: "refresh", label: "Refresh" }
              ]}
              onChange={(e) => {
                const newValue = e.target.value;
                setLocalFilters((prev) => ({
                  ...prev,
                  acao: newValue
                }));
              }}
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
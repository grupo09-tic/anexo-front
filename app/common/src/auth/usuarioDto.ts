export interface UsuarioDto {
  id: string;
  nome: string;
  email: string;
  status: boolean;
  perfilUsuario: {
    id: number;
    nome: string;
  };
  createdAt: string;
  updatedAt: string;
  permissoes: [];
}


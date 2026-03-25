/**
 * Represents a single action (column) in the matrix.
 * Example: { id: "3", nome: "Criar", checked: false }
 */
export interface AcaoUI {
  id: string; // IDs vem como string do JSON
  nome: string;
  checked: boolean; // Indica se a ação está permitida ou não
}

export interface RotinaUI {
  id: string;
  nome: string;
  acoes: AcaoUI[];
}

export type PermissaoMatrixData = RotinaUI[];

export interface PermissaoPair {
  rotinaId: string;
  acaoId: string;
}
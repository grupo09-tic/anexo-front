import { z, filterParamString, filterParamStringArray, getDefaultLogDateRange } from "@front-end/common";
import {
  bigintField,
  createdAtField,
  FindBaseSchema,
  stringField,
  updatedAtField,
  versionField,
} from "@front-end/ui";

const logDates = getDefaultLogDateRange(7);

// Find Schema
export const FindLogSchema = FindBaseSchema.extend({
  dataInicio: filterParamString,
  dataTermino: filterParamString,
  
  usuarioId: filterParamStringArray,
  acaoId: filterParamStringArray,
  rotinaId: filterParamStringArray,
  
  descricao: filterParamString,

  masterId: filterParamString,
});

const AcaoSchema = z.object({
  id: bigintField({ fieldName: 'Código da Ação' }),
  nome: stringField({ fieldName: 'Nome da Ação' }),
});

const RotinaSchema = z.object({
  id: bigintField({ fieldName: 'Código da Rotina' }),
  nome: stringField({ fieldName: 'Nome da Rotina' }),
});

const LogSchema = z.object({
  id: bigintField({ fieldName: "Código" }), 
  descricao: stringField({ fieldName: "Descrição" }),
  
  // FKs
  usuarioId: bigintField({ fieldName: "Usuário" }),
  rotinaId: bigintField({ fieldName: "Rotina" }),
  acaoId: bigintField({ fieldName: "Ação" }),
  masterId: bigintField({ fieldName: "ID do Registro Alterado", optional: true }).nullable(),

  usuario: z.object({
      id: z.any(),
      nome: z.string(),
      email: z.string().optional()
  }).optional().nullable(),

  rotina: RotinaSchema.optional().nullable(),
  acao: AcaoSchema.optional().nullable(),

  version: versionField(),
  createdAt: createdAtField(),
  updatedAt: updatedAtField(),
});

export const CreateLogSchema = LogSchema.omit({
  id: true,
  version: true,
  createdAt: true,
  updatedAt: true,
  usuario: true,
  rotina: true,
  acao: true
});

export const EmptyFilterLog: FindLogInput = {
  dataInicio: logDates.dataInicio,
  dataTermino: logDates.dataTermino,
  usuarioId: [], 
  acaoId: [],
  rotinaId: [],
  descricao: '',
  masterId: '',
};

export type LogDTO = z.infer<typeof LogSchema>;
export type FindLogInput = z.infer<typeof FindLogSchema>;
export type CreateLogInput = z.infer<typeof CreateLogSchema>;
export type AcaoDTO = z.infer<typeof AcaoSchema>;
export type RotinaDTO = z.infer<typeof RotinaSchema>;

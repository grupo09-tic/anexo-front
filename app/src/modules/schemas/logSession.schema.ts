import { z, filterParamString, getDefaultLogDateRange } from "@front-end/common";
import {
  bigintField,
  createdAtField,
  FindBaseSchema,
} from "@front-end/ui";

const logDates = getDefaultLogDateRange(7);

export const FindLogSessionSchema = FindBaseSchema.extend({
  dataInicio: filterParamString,
  dataTermino: filterParamString,
  usuarioId: filterParamString,
  acao: filterParamString,
});

const LogSessionAcaoEnum = z.enum(["login", "logout", "refresh"]);

const LogSessionSchema = z.object({
  id: bigintField({ fieldName: "Código" }),
  usuarioId: bigintField({ fieldName: "Código do Usuário" }),
  acao: LogSessionAcaoEnum,
  createdAt: createdAtField(),

  usuario: z.object({
    id: bigintField({ fieldName: "Código" }),
    nome: z.string(),
    email: z.string(),
  }).optional().nullable(),
});

export const CreateLogSessionSchema = LogSessionSchema.pick({
  usuarioId: true,
  acao: true,
});

export const EmptyFilterLogSession: FindLogSessionInput = {
  dataInicio: logDates.dataInicio,
  dataTermino: logDates.dataTermino,
  usuarioId: '',
  acao: '',
};

export type LogSessionDTO = z.infer<typeof LogSessionSchema>;
export type FindLogSessionInput = z.infer<typeof FindLogSessionSchema>;
export type CreateLogSessionInput = z.infer<typeof CreateLogSessionSchema>;
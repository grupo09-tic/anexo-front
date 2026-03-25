import { z, filterParamString } from "@front-end/common";
import {
  bigintField,
  createdAtField,
  FindBaseSchema,
  numberField,
  stringField,
  updatedAtField,
  versionField
} from "@front-end/ui";

export const FindCidadeSchema = FindBaseSchema.extend({
  id: filterParamString,
  nome: filterParamString,
  uf: filterParamString,
});

const CidadeSchema = z.object({
  id: bigintField({ fieldName: "Código" }),
  nome: stringField({ fieldName: "Cidade", min: 2, max: 40 }),
  uf: stringField({ fieldName: "UF", min: 2, max: 2 }),

  cPais: numberField({ fieldName: "Cód. País" }).default(1058),
  pais: stringField({ fieldName: "País", min: 3, max: 60 }).default('BRASIL'),

  version: versionField(),
  createdAt: createdAtField(),
  updatedAt: updatedAtField(),
});

export const CreateCidadeSchema = CidadeSchema.omit({
  version: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateCidadeSchema = CidadeSchema.partial().omit({
  id: true,
  version: true,
  createdAt: true,
  updatedAt: true,
});

export const EmptyFilterCidade = {
  id: "",
  nome: "", 
  uf: ""
}

export const InitialValuesCidade: Partial<CreateCidadeInput> = {
  uf: 'RS',
  cPais: 1058,
  pais: 'Brasil',
};

export type CidadeDTO = z.infer<typeof CidadeSchema>;
export type FindCidadeInput = z.infer<typeof FindCidadeSchema>;
export type CreateCidadeInput = z.infer<typeof CreateCidadeSchema>;
export type UpdateCidadeInput = z.infer<typeof UpdateCidadeSchema>;
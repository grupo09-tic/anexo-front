import { z, filterParamString } from "@front-end/common";
import { createdAtField, dateField, FindBaseSchema, numberField, stringField, versionField } from "@front-end/ui";

export const FindApiKeySchema = FindBaseSchema.extend({
  id: filterParamString,
  nome: filterParamString,
  ativo: filterParamString,

  projetoId: z.number().optional(),
});

const ApiKeySchema = z.object({
  id: numberField({ fieldName: "Código" }),
  nome: stringField({ fieldName: "Nome", min: 3 }),
  prefix: stringField({ fieldName: "Prefixo", min: 4 }),
  key: z.string().optional(),
  ativo: z.boolean(),
  projetoId: numberField({ fieldName: "Projeto" }).min(1, "Projeto é obrigatório"),
  expiresAt: dateField({ fieldName: "Expira em" }),

  projeto: z.object({
    id: z.any(),
    nome: z.string(),
  }).optional(),

  version: versionField().optional(),
  createdAt: createdAtField(),
});

export const CreateApiKeySchema = ApiKeySchema.pick({
  nome: true,
  projetoId: true
});

export const UpdateApiKeySchema = ApiKeySchema.pick({
  nome: true,
});

export type ApiKeyDTO = z.infer<typeof ApiKeySchema>;

export const EmptyFilterApiKey = {
  id: '',
  nome: '',
  ativo: '',
};

export const InitialValuesApiKey: Partial<CreateApiKeyInput> = {
  nome: '',
  projetoId: undefined
}

export type FindApiKeyInput = z.infer<typeof FindApiKeySchema>;
export type CreateApiKeyInput = z.infer<typeof CreateApiKeySchema>;
export type UpdateApiKeyInput = z.infer<typeof UpdateApiKeySchema>;
import { z, filterParamString, filterParamBoolean, validatePhone, validateCEP } from "@front-end/common";
import {
  bigintField,
  booleanField,
  cnpjCpfField,
  createdAtField,
  emailField,
  FindBaseSchema,
  stringField,
  updatedAtField,
  versionField,
} from "@front-end/ui";

export const FindClienteSchema = FindBaseSchema.extend({
  id: filterParamString,
  idAnexo: filterParamString,
  razaoSocial: filterParamString,
  cnpjCpf: filterParamString,
  email: filterParamString,
  ativo: filterParamBoolean,
  revenda: filterParamBoolean,
});

const ClienteCommonFields = z.object({
  ativo: booleanField({ fieldName: "Ativo" }).default(true),
  revenda: booleanField({ fieldName: "É Revenda" }).default(false),
  
  nomeFantasia: stringField({ fieldName: "Nome Fantasia", min: 2, max: 60, optional: true, nullable: true }),
  
  fone: stringField({ fieldName: "Telefone", max: 15 })
    .refine(validatePhone, { message: "Telefone deve ter 10 ou 11 dígitos" }),

  email: emailField({ fieldName: "E-mail" }),
  
  obs: stringField({ fieldName: "Observação", max: 500, optional: true, nullable: true }),
  urlFoto: stringField({ fieldName: "Foto", optional: true, nullable: true }),

  cnpjCpf: cnpjCpfField({ fieldName: "CNPJ/CPF" }),

  endereco: stringField({ fieldName: "Endereço", min: 3, max: 60 }),
  num: stringField({ fieldName: "Número", min: 1, max: 60 }),
  comp: stringField({ fieldName: "Complemento", max: 60, optional: true, nullable: true }),
  
  cep: stringField({ fieldName: "CEP", max: 9 })
    .refine(validateCEP, { message: "CEP deve conter 8 números" }),

  bairro: stringField({ fieldName: "Bairro", min: 2, max: 60 }),

  idAnexo: z.preprocess((val) => {
    if (val === "" || val === null || val === undefined) return null;
    return Number(val);
  }, z.number().nullable().optional()),

  cidadeId: bigintField({ fieldName: "Cidade" }),
});

export const CreateClienteSchema = z.discriminatedUnion("tipoInscricao", [
  z.object({
    tipoInscricao: z.literal(0), 
    razaoSocial: stringField({ fieldName: "Nome", min: 3, max: 60 }), 
  }).merge(ClienteCommonFields),
  z.object({
    tipoInscricao: z.literal(1), 
    razaoSocial: stringField({ fieldName: "Razão Social", min: 3, max: 60 }), 
  }).merge(ClienteCommonFields),
]);

const UpdateCommonFields = ClienteCommonFields.partial();
export const UpdateClienteSchema = z.discriminatedUnion("tipoInscricao", [
  z.object({
    tipoInscricao: z.literal(0),
    razaoSocial: stringField({ fieldName: "Nome", min: 3, max: 60 }).optional(),
  }).merge(UpdateCommonFields),
  z.object({
    tipoInscricao: z.literal(1),
    razaoSocial: stringField({ fieldName: "Razão Social", min: 3, max: 60 }).optional(),
  }).merge(UpdateCommonFields),
]);

const SystemFields = z.object({
  id: bigintField({ fieldName: "Código" }),
  cidade: z.object({
    id: z.any(),
    nome: z.string(),
    uf: z.string()
  }).optional(),
  version: versionField(),
  createdAt: createdAtField(),
  updatedAt: updatedAtField(),
});

export const ClienteSchemaBase = z.discriminatedUnion("tipoInscricao", [
  z.object({
    tipoInscricao: z.literal(0),
    razaoSocial: stringField({ fieldName: "Nome", max: 60, optional: true, nullable: true }),
  }).merge(ClienteCommonFields).merge(SystemFields),
  z.object({
    tipoInscricao: z.literal(1),
    razaoSocial: stringField({ fieldName: "Razão Social", max: 60, optional: true, nullable: true }),
  }).merge(ClienteCommonFields).merge(SystemFields),
]);

export const EmptyFilterCliente = {
  id: '',
  idAnexo: '',
  razaoSocial: '',
  cnpjCpf: '',
  email: '', 
  ativo: undefined,
  revenda: undefined,
  page: 1,          
  sortField: "razaoSocial", 
}

export const InitialValuesCliente: Partial<CreateClienteInput> = {
  tipoInscricao: 1,
  ativo: true,
};

export type ClienteDTO = z.infer<typeof ClienteSchemaBase>;
export type FindClienteInput = z.infer<typeof FindClienteSchema>;
export type CreateClienteInput = z.infer<typeof CreateClienteSchema>;
export type UpdateClienteInput = z.infer<typeof UpdateClienteSchema>;
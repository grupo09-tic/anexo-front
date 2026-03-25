import { z, filterParam, filterParamBoolean } from "@front-end/common";
import {
  booleanField,
  createdAtField,
  dateField,
  emailField,
  FindBaseSchema,
  numberField,
  passwordField,
  stringField,
  updatedAtField,
  versionField,
  filterParamString
} from "@front-end/ui";

export const FindUsuarioSchema = FindBaseSchema.extend({
  id: filterParam,
  nome: filterParam,
  email: filterParam,
  ativo: filterParamBoolean,
});

const UsuarioSchema = z.object({
  id: stringField({ fieldName: "Código", min: 1 }), 
  ativo: booleanField({ fieldName: 'Ativo/Inativo' }).default(true),
  nome: stringField({ fieldName: 'Nome', min: 3, max: 100 }),
  email: emailField({ fieldName: 'Email' }), 
  senha: passwordField({ fieldName: 'Senha' }),
  avatar: stringField({fieldName: 'Avatar', max: 1024, optional: true, nullable: true }),
  
  perfilUsuarioId: numberField({ fieldName: "Perfil do Usuário" }).min(1, "Perfil é obrigatório"), 
  perfilUsuario: z.object({
      id: z.any(),
      nome: z.string().optional()
  }).optional().nullable(),

  revendaId: numberField({ fieldName: "Revenda", optional: true, nullable: true }),
  revenda: z.object({
    id: z.any(),
    razaoSocial: z.string().optional()
  }).optional().nullable(),
  
  cliente: z.object({
    id: z.any(),
    razaoSocial: z.string().optional()
  }).optional().nullable(),

  tenantId: numberField({ fieldName: 'Tenant', optional: true, nullable: true }),
  tokenResetSenha: stringField({ fieldName: 'tokenResetSenha', min: 1, optional: true, nullable: true }),
  expiraToken: dateField({ fieldName: 'expiraToken', optional: true }),
  ultimoIp: stringField({ fieldName: 'ultimoIp', min: 7, optional: true, nullable: true }),
  ultimoAcesso: dateField({ fieldName: 'ultimoAcesso', optional: true }),

  version: versionField(),
  createdAt: createdAtField(),
  updatedAt: updatedAtField(),
});
 
const BaseCreateSchema = UsuarioSchema.omit({
  id: true,
  tokenResetSenha: true,
  expiraToken: true,
  version: true,
  createdAt: true,
  updatedAt: true,
  perfilUsuario: true,
  revenda: true,   
  cliente: true   
});

export const CreateUsuarioSchema = BaseCreateSchema
  .extend({
    confirmacaoSenha: passwordField({ fieldName: 'Confirmação de Senha' }),
  })
  .superRefine(({ confirmacaoSenha, senha }, ctx) => {
    if (confirmacaoSenha !== senha) {
      ctx.addIssue({
        code: "custom",
        message: "As senhas não coincidem",
        path: ['confirmacaoSenha']
      });
    }
  });
 
export const UpdateUsuarioSchema = UsuarioSchema
  .omit({
    senha: true,
    perfilUsuario: true, 
    revenda: true,
    cliente: true,
    version: true,
    createdAt: true,
    updatedAt: true,
  })
  .partial() 
  .extend({
    id: z.preprocess(
      (val) => String(val), 
      z.string().min(1, "Código é obrigatório")
    ),
    senha: z
      .string()
      .min(6, "Senha deve ter pelo menos 6 caracteres")
      .optional()
      .or(z.literal("")),
    confirmacaoSenha: z
      .string()
      .optional()
      .or(z.literal("")),
  });

export const defaultCreateUsuarioValues = {
  nome: '',
  email: '',
  senha: '',
  confirmacaoSenha: '',
  ativo: true,
  perfilUsuarioId: 0, 
  revendaId: undefined,
  avatar: undefined,
};

export const EmptyFilterUsuario = {
  id: "",
  nome: "",
  email: "",
  ativo: undefined
}

export type UsuarioDTO = z.infer<typeof UsuarioSchema>;
export type CreateUsuarioInput = z.infer<typeof CreateUsuarioSchema>; 
export type UpdateUsuarioInput = z.infer<typeof UpdateUsuarioSchema>;
export type UsuarioFormData = CreateUsuarioInput;
export type FindUsuarioInput = z.infer<typeof FindUsuarioSchema>;
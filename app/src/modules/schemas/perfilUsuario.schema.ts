import { z, filterParamString } from "@front-end/common";
import { 
  booleanField, 
  createdAtField, 
  stringField, 
  updatedAtField, 
  versionField, 
  FindBaseSchema, 
  bigintField 
} from "@front-end/ui";

export const FindPerfilUsuarioSchema = FindBaseSchema.extend({
  id: filterParamString,
  nome: filterParamString,
});

const PerfilUsuarioSchema = z.object({
  id: bigintField({ fieldName: "Código" }),
  ativo: booleanField({ fieldName: 'Ativo/Inativo', defaultValue: true }),
  nome: stringField({ fieldName: 'Nome do Perfil', min: 3, max: 60 }),
  
  version: versionField(),
  createdAt: createdAtField(),
  updatedAt: updatedAtField(),
});

export const CreatePerfilUsuarioSchema = PerfilUsuarioSchema.omit({
  id: true, 
  version: true, 
  createdAt: true, 
  updatedAt: true
});

export const UpdatePerfilUsuarioSchema = PerfilUsuarioSchema.partial().omit({
  id: true, 
  version: true,
  createdAt: true, 
  updatedAt: true
});

export const EmptyFilterPerfilUsuario = {
  id: "",
  nome: ""
}

export const InitialValuesPerfilUsuario: Partial<CreatePerfilUsuarioInput> = {
  ativo: true,
};

export type PerfilUsuarioDTO = z.infer<typeof PerfilUsuarioSchema>;
export type FindPerfilUsuarioInput = z.infer<typeof FindPerfilUsuarioSchema>;
export type CreatePerfilUsuarioInput = z.infer<typeof CreatePerfilUsuarioSchema>;
export type UpdatePerfilUsuarioInput = z.infer<typeof UpdatePerfilUsuarioSchema>;

export const PermissaoSchema = z.object({
    id: bigintField({ fieldName: 'Código da Permissão' }),
    permissao: z.number().int().describe("1=Allow, 0=Deny"), 
    
    rotinaId: bigintField({ fieldName: 'Código da Rotina' }),
    acaoId: bigintField({ fieldName: 'Código da Ação' }),
});
export type PermissaoDTO = z.infer<typeof PermissaoSchema>;


export const PerfilUsuarioWithPermissoesSchema = PerfilUsuarioSchema.extend({
    permissoes: z.array(PermissaoSchema).optional(),
});
export type PerfilUsuarioWithPermissoesDTO = z.infer<typeof PerfilUsuarioWithPermissoesSchema>;


export const PerfilUsuarioPathParamsSchema = z.object({
    id: bigintField({fieldName: "Código do Perfil"}),
});
export type PerfilUsuarioPathParamsInput = z.infer<typeof PerfilUsuarioPathParamsSchema>;


export const ClonePerfilUsuarioSchema = z.object({
  nome: stringField({ fieldName: 'Nome do Novo Perfil', min: 3, max: 60 }),
});

export type ClonePerfilUsuarioInput = z.infer<typeof ClonePerfilUsuarioSchema>;
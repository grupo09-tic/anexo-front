import { z } from "zod";
import { isValidCNPJ, isValidCPF } from "@front-end/common";
import { TipoInscricaoEnumType } from "../types"; 

// @ts-ignore 
z.setErrorMap((issue: any, ctx: any) => {
  const fallbackMessage = ctx?.defaultError || "Valor inválido";

  if (fallbackMessage !== "Invalid input" && !fallbackMessage.includes("Expected") && fallbackMessage !== "Required") {
    return { message: fallbackMessage };
  }

  if (issue.code === z.ZodIssueCode.invalid_type) {
    if (
      issue.input === undefined || 
      issue.input === null || 
      issue.input === "" ||
      (issue.expected === "number" && (typeof issue.input !== "number" || isNaN(issue.input))) ||
      (issue.expected === "bigint" && (issue.input === undefined || issue.input === null || issue.input === ""))
    ) {
      return { message: "Este campo é obrigatório" };
    }
  }
  
  if (issue.code === z.ZodIssueCode.too_small && issue.minimum === 1) {
      return { message: "Este campo não pode ficar vazio" };
  }

  return { message: fallbackMessage };
});

export const FindBaseSchema = z.object({
  // coerce tenta converter string/number automaticamente
  page: z.coerce.number().optional(), 
  limit: z.coerce.number().optional(),
  sortField: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).optional(),
});

export type FieldParams = {
  fieldName: string;
  min?: number;
  max?: number;
  optional?: boolean;
  nullable?: boolean;
  defaultValue?: any;
};

type StringSchemaType<P extends FieldParams> = P["optional"] extends true
  ? P["nullable"] extends true
    ? z.ZodType<string | null | undefined>
    : z.ZodType<string | undefined>
  : P["nullable"] extends true
  ? z.ZodType<string | null>
  : z.ZodType<string>;

export const stringField = <P extends FieldParams>(
  params: P
): StringSchemaType<P> => {
  let schema: any = z.string({
    error: `${params.fieldName} é obrigatório`,
  }).trim(); // Trim centralizado

  if (!params.optional && !params.nullable) {
    schema = schema.min(1, `${params.fieldName} é obrigatório`);
  }

  if (params.min !== undefined && params.min > 1) {
    if (params.optional || params.nullable) {
      const minRegex = new RegExp(`^(.{${params.min},}|)$`, 's');
      schema = schema.regex(minRegex, {
        message: `${params.fieldName} deve ter pelo menos ${params.min} caracteres`,
      });
    } else {
      schema = schema.min(params.min, `${params.fieldName} deve ter pelo menos ${params.min} caracteres`);
    }
  }

  if (params.max !== undefined) {
    schema = schema.max(
      params.max,
      `${params.fieldName} deve ter no máximo ${params.max} caracteres`
    );
  }

  let finalSchema: z.ZodTypeAny = schema;
  if (params.nullable) finalSchema = finalSchema.nullable();
  if (params.optional) finalSchema = finalSchema.optional();

  return finalSchema as StringSchemaType<P>;
};

export const emailField = ({ 
  fieldName, 
  optional 
}: FieldParams) => {
  let schema: z.ZodString = z.string({
    error: `${fieldName} é obrigatório`
  }).trim(); 
  
  if (!optional) {
    schema = schema.min(1, `${fieldName} é obrigatório`);
  }
  
  return schema.email(`${fieldName} deve ser um email válido`);
};

export const uuidField = ({ 
  fieldName, 
  optional
}: FieldParams) => {
  let schema = z
    .string()
    .trim() // Adicionado trim
    .uuid(`${fieldName} deve ser um UUID válido`);
  if (!optional) {
    schema = schema.min(1, `${fieldName} é obrigatório`);
  }
  return schema;
};


type BigIntSchemaType<P extends FieldParams> = P["optional"] extends true
  ? P["nullable"] extends true
    ? z.ZodType<bigint | null | undefined>
    : z.ZodType<bigint | undefined>
  : P["nullable"] extends true
  ? z.ZodType<bigint | null>
  : z.ZodType<bigint>;

export const bigintField = <P extends FieldParams>(
  params: P
): BigIntSchemaType<P> => {
  const { optional, nullable, fieldName } = params;
  const schema = z.coerce.bigint({ 
    error: `${fieldName} é obrigatório` 
  });
  let finalSchema: z.ZodTypeAny = schema;
  if (nullable) finalSchema = finalSchema.nullable();
  if (optional) finalSchema = finalSchema.optional();
  return finalSchema as BigIntSchemaType<P>;
};

export const numberField = ({ 
  fieldName, 
  min, 
  max, 
  optional 
}: FieldParams) => {
  let schema = z.coerce.number({
    error: `${fieldName} é obrigatório`
  });
  if (min !== undefined)
    schema = schema.min(min, `${fieldName} deve ser no mínimo ${min}`);
  if (max !== undefined)
    schema = schema.max(max, `${fieldName} deve ser no máximo ${max}`);
  let finalSchema: z.ZodTypeAny = schema;
  if (optional) finalSchema = finalSchema.optional();
  return finalSchema as any;
};

export const dateField = ({ 
  fieldName, 
  optional 
}: FieldParams) => {
  const baseSchema = z
    .preprocess(
      (arg) => {
        if (arg == null || arg === "") return null;
        if (arg instanceof Date) return arg;
        const parsed = new Date(arg as string);
        return isNaN(parsed.getTime()) ? null : parsed;
      },
      z.date({ error: `${fieldName} deve ser uma data válida` }) 
    )
    .nullable();
  const refined = baseSchema.refine(
    (date) => date === null || (date instanceof Date && !isNaN(date.getTime())),
    { message: `${fieldName} deve ser uma data válida` }
  );
  return optional ? refined.optional() : refined;
};

export const booleanField = ({
  fieldName,
  optional,
  defaultValue,
}: FieldParams & { defaultValue?: boolean }): z.ZodType<boolean> => {
  let schema: z.ZodType<boolean> = z.coerce.boolean({
    message: `${fieldName} deve ser verdadeiro ou falso`,
  });
  if (defaultValue !== undefined) {
    schema = schema.default(defaultValue);
  }
  return schema;
};

export const versionField = () => {
  return z.number().int().min(1).default(1);
};

export const createdAtField = () => {
  return z.date().default(() => new Date());
};

export const updatedAtField = () => {
  return z.date().optional();
};

export const passwordField = ({ 
  fieldName
}: FieldParams) => {
  return z
    .string()
    .trim() 
    .min(6, `${fieldName} deve ter pelo menos 6 caracteres`)
    .max(60, `${fieldName} deve ter no máximo 60 caracteres`);
};

export const tipoInscricaoField = ({
  fieldName,
  optional
}: FieldParams) => {
  const schema = z
    .number()
    .int()
    .min(0, `${fieldName} deve ser no 0 ou 1`)
    .max(1, `${fieldName} deve ser no 0 ou 1`);

  return schema;
};

export const cnpjCpfField = (params: FieldParams) => {
  const schema = z
    .string({
      error: `${params.fieldName} é obrigatório`,
    })
    .trim();

  let baseValidation = schema;

  if (!params.optional && !params.nullable) {
    baseValidation = baseValidation.min(
      1, 
      `${params.fieldName} é obrigatório`
    );
  }

  const refined = baseValidation
    .transform((value) => value.replace(/\D/g, ""))
    .superRefine((val, ctx) => {
      const value = String(val);
      
      // Validação Real por dígito verificador (independente do tipoInscricao)
      if (value.length === 11) {
        if (!isValidCPF(value)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "CPF inválido",
            path: [],
          });
        }
      } else if (value.length === 14) {
        if (!isValidCNPJ(value)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "CNPJ inválido",
            path: [],
          });
        }
      } else if (value.length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Documento deve ter 11 (CPF) ou 14 (CNPJ) dígitos",
          path: [],
        });
      }
    });

  const finalSchema = refined as unknown as z.ZodType<string>;

  if (params.nullable) return finalSchema.nullable() as any;
  if (params.optional) return finalSchema.optional() as any;

  return finalSchema as any;
};


export const filterParamString = z.string().trim().optional();
export const filterParamStringArray = z.array(z.string().trim()).optional();
export const filterParamBigInt = z.coerce.bigint().optional();
export const filterParamBoolean = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((val) => {
    if (typeof val === "boolean") return val;
    if (val === "true") return true;
    if (val === "false") return false;
    return undefined;
  });
import { z } from "zod";

/**
 * Helper para parâmetros de filtro do tipo String.
 * Ex: nome, email, código.
 */
export const filterParamString = z.string().optional();

/**
 * Helper para parâmetros de filtro do tipo Array de Strings.
 * Ex: lista de IDs selecionados em um MultiSelect.
 */
export const filterParamStringArray = z.array(z.string()).optional();

/**
 * Helper para parâmetros de filtro do tipo Boolean que vêm via URL (Query String).
 * Transforma as strings "true" e "false" em booleanos reais.
 */
export const filterParamBoolean = z
  .string()
  .optional()
  .transform((val) => {
    if (val === "true") return true;
    if (val === "false") return false;
    return undefined;
  });

// Aliases para compatibilidade com o que ele pediu inicialmente ("filterParam", "filterParamArray")
export const filterParam = filterParamString;
export const filterParamArray = filterParamStringArray;
export const filterParamBigInt = z.coerce.bigint().optional();
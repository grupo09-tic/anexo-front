import { useForm as useReactHookForm, UseFormProps, FieldValues, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from '.';

/**
 * Um hook customizado que encapsula o `useForm` do `react-hook-form`
 * para integrar nativamente a validação com Zod.
 *
 * @param props - As opções de configuração do formulário, incluindo um `schema` Zod.
 * @returns As mesmas propriedades retornadas por `useReactHookForm`.
 */
export function useForm<
  TFieldValues extends FieldValues = FieldValues,
  TContext = any
>(props: UseFormProps<TFieldValues, TContext> & { schema: z.ZodType<any, any, any> }
): UseFormReturn<TFieldValues, TContext> {
  const { schema, ...formConfig } = props;
  return useReactHookForm<TFieldValues, TContext>({
    ...formConfig,
    resolver: zodResolver(schema),
  });
}
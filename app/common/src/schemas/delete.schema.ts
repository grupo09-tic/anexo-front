import { z } from 'zod';

export const DeleteSchema = z.object({
  motivoExclusao: z.string()
    .min(15, 'O motivo da exclusão deve ter no mínimo 15 caracteres')
    .max(100, 'O motivo da exclusão deve ter no máximo 100 caracteres')
});

const DeleteResponseSchema = z.object({
  id: z.bigint(),
});

export type DeleteInput = z.infer<typeof DeleteSchema>;
export type DeleteResponse = z.infer<typeof DeleteResponseSchema>;
export type DeleteFormValues = z.infer<typeof DeleteSchema>;
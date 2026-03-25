import { z } from 'zod';

// Schema para validação de login
export const loginSchema = z.object({
  email: z.email('Email inválido'),
  senha: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  rememberMe: z.boolean().optional(),
});
// Schema para validação de recuperação de senha
export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'O e-mail é obrigatório.').email('Email inválido'),
});

// Schema para validação de redefinição de senha
export const resetPasswordSchema = z.object({
  token: z.string().optional(), // min(1, 'Token inválido ou ausente.'),
  email: z.string().optional(), //('E-mail inválido ou ausente.'),

  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  confirmPassword: z.string().min(6, 'A confirmação de senha deve ter pelo menos 6 caracteres'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

export const updatePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'A senha atual é obrigatória'),
  newPassword: z.string().min(6, 'A nova senha deve ter pelo menos 6 caracteres'),
  confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmNewPassword'], 
});

// Tipos derivados dos schemas
export type LoginFormData = z.infer<typeof loginSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type UpdatePasswordFormData = z.infer<typeof updatePasswordSchema>;  
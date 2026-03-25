import { z } from 'zod';
import { unmask } from './formatters';

// Validadores comuns usando Zod


// Validação para garantir que uma string contém apenas números
export const onlyNumbersRegex = /^\d+$/;

export const onlyNumbersValidator = z
  .string()
  .regex(onlyNumbersRegex, { message: 'Este campo deve conter apenas números' });

// Validador de email
export const emailValidator = z
  .string()
  .min(1, { message: 'E-mail é obrigatório' })
  .email({ message: 'E-mail inválido' });

// Validador de senha
export const passwordValidator = z
  .string()
  .min(8, { message: 'Senha deve ter pelo menos 8 caracteres' })
  .regex(/[A-Z]/, { message: 'Senha deve conter pelo menos uma letra maiúscula' })
  .regex(/[a-z]/, { message: 'Senha deve conter pelo menos uma letra minúscula' })
  .regex(/[0-9]/, { message: 'Senha deve conter pelo menos um número' });

// Validador de nome
export const nameValidator = z
  .string()
  .min(3, { message: 'Nome deve ter pelo menos 3 caracteres' })
  .max(100, { message: 'Nome deve ter no máximo 100 caracteres' });

// Validador de CPF
export const cpfValidator = z
  .string()
  .min(11, { message: 'CPF inválido' })
  .max(14, { message: 'CPF inválido' })
  .refine((cpf) => validateCPF(cpf), { message: 'CPF inválido' });

// Validador de CNPJ
export const cnpjValidator = z
  .string()
  .min(14, { message: 'CNPJ inválido' })
  .max(18, { message: 'CNPJ inválido' })
  .refine((cnpj) => validateCNPJ(cnpj), { message: 'CNPJ inválido' });

// Validador de telefone
export const phoneValidator = z
  .string()
  .min(10, { message: 'Telefone inválido' })
  .max(15, { message: 'Telefone inválido' })
  .refine((phone) => validatePhone(phone), { message: 'Telefone inválido' });

// Validador de CEP
export function validateCEP(cep: string): boolean {
  return unmask(cep).length === 8;
}

// Função para validar CPF
export function validateCPF(cpf: string): boolean {
  cpf = cpf.replace(/[^\d]/g, '');

  if (cpf.length !== 11) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(cpf)) return false;

  // Validação do primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let remainder = sum % 11;
  let digit = remainder < 2 ? 0 : 11 - remainder;
  if (parseInt(cpf.charAt(9)) !== digit) return false;

  // Validação do segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i)) * (11 - i);
  }
  remainder = sum % 11;
  digit = remainder < 2 ? 0 : 11 - remainder;
  if (parseInt(cpf.charAt(10)) !== digit) return false;

  return true;
}

// Função para validar CNPJ
export function validateCNPJ(cnpj: string): boolean {
  cnpj = cnpj.replace(/[^\d]/g, '');

  if (cnpj.length !== 14) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(cnpj)) return false;

  // Validação do primeiro dígito verificador
  let size = cnpj.length - 2;
  let numbers = cnpj.substring(0, size);
  const digits = cnpj.substring(size);
  let sum = 0;
  let pos = size - 7;

  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }

  let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(digits.charAt(0))) return false;

  // Validação do segundo dígito verificador
  size += 1;
  numbers = cnpj.substring(0, size);
  sum = 0;
  pos = size - 7;

  for (let i = size; i >= 1; i--) {
    sum += parseInt(numbers.charAt(size - i)) * pos--;
    if (pos < 2) pos = 9;
  }

  result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
  if (result !== parseInt(digits.charAt(1))) return false;

  return true;
}

// Função para validar telefone
export function validatePhone(phone: string): boolean {
  const clean = unmask(phone);
  return clean.length >= 10 && clean.length <= 11;
}

// Esquemas de validação comuns

// Esquema de registro
export const registerSchema = z.object({
  name: nameValidator,
  email: emailValidator,
  password: passwordValidator,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

// Esquema de alteração de senha
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, { message: 'Senha atual é obrigatória' }),
  newPassword: passwordValidator,
  confirmNewPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmNewPassword'],
});

// Esquema de perfil de usuário
export const userProfileSchema = z.object({
  name: nameValidator,
  email: emailValidator,
  phone: phoneValidator.optional(),
});
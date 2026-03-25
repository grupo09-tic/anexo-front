// Função de validação de CPF com dígito verificador
export const isValidCPF = (cpf: string): boolean => {
  if (cpf.length !== 11) return false;

  // Remove CPF com todos os dígitos iguais (invalido)
  if (/^(\d)\1*$/.test(cpf)) return false;

  // Cálculo do primeiro dígito verificador
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf[i]) * (10 - i);
  }
  let firstVerifier = 11 - (sum % 11);
  if (firstVerifier >= 10) firstVerifier = 0;

  // Cálculo do segundo dígito verificador
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf[i]) * (11 - i);
  }
  let secondVerifier = 11 - (sum % 11);
  if (secondVerifier >= 10) secondVerifier = 0;

  // Verifica os dígitos verificadores calculados com os do CPF informado
  return firstVerifier === parseInt(cpf[9]) && secondVerifier === parseInt(cpf[10]);
};
// Função de validação de CNPJ com dígito verificador
export const isValidCNPJ = (cnpj: string): boolean => {
  if (cnpj.length !== 14) return false;

  // Remove CNPJ com todos os dígitos iguais (inválido)
  if (/^(\d)\1*$/.test(cnpj)) return false;

  // Cálculo do primeiro dígito verificador
  let sum = 0;
  let weight = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  for (let i = 0; i < 12; i++) {
    sum += parseInt(cnpj[i]) * weight[i];
  }
  const firstVerifier = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  // Cálculo do segundo dígito verificador
  sum = 0;
  weight = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  for (let i = 0; i < 13; i++) {
    sum += parseInt(cnpj[i]) * weight[i];
  }
  const secondVerifier = sum % 11 < 2 ? 0 : 11 - (sum % 11);

  // Verifica os dígitos verificadores calculados com os do CNPJ informado
  return firstVerifier === parseInt(cnpj[12]) && secondVerifier === parseInt(cnpj[13]);
};
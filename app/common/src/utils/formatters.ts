import React from "react";

// Formatar valor monetário
export const formatCurrency = (value: number, locale = 'pt-BR', currency = 'BRL'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(value);
};

// Formatar número com casas decimais
export const formatNumber = (value: number, locale = 'pt-BR', decimals = 2): string => {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
};

// Remove qualquer caractere que não seja número.
export const unmask = (val: any): string => String(val || '').replace(/\D/g, '');

// Formatar CPF (XXX.XXX.XXX-XX)
export const formatCPF = (cpf: string): string => {
  const cleaned = unmask(cpf);
  if (cleaned.length !== 11) return cpf;
  return cleaned.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
};

// Formatar CNPJ (XX.XXX.XXX/XXXX-XX)
export const formatCNPJ = (cnpj: string): string => {
  const cleaned = unmask(cnpj);
  if (cleaned.length !== 14) return cnpj;
  return cleaned.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
};

// Formatar telefone ((XX) XXXXX-XXXX)
export const formatPhone = (phone: string): string => {
  const cleaned = unmask(phone);
  if (cleaned.length < 10 || cleaned.length > 11) return phone;
  if (cleaned.length === 10) {
    return cleaned.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
  }
  return cleaned.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
};

// Formatar CEP (XXXXX-XXX)
export const formatCEP = (cep: string): string => {
  const cleaned = unmask(cep);
  if (cleaned.length !== 8) return cep;
  return cleaned.replace(/^(\d{5})(\d{3})$/, '$1-$2');
};

// Truncar texto com ellipsis
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

// Converter string para slug
export const slugify = (text: string): string => {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
};

// Converter string para numero
export const parseCurrency = (value: string | number): number => {
  if (typeof value === 'number') return value;
  if (!value) return 0;

  // Garante que é string antes de fazer replace para evitar crash
  const stringValue = String(value);

  const cleanValue = stringValue
    .replace(/\./g, '')    // Remove pontos de milhar
    .replace(',', '.');    // Troca vírgula por ponto

  const numberString = cleanValue.replace(/[^0-9.-]+/g, "");

  const result = parseFloat(numberString);
  
  // Se der NaN (ex: valor inválido), retorna 0 para não quebrar o backend
  return isNaN(result) ? 0 : result;
};

export const maskCPFCNPJ = (value: string, isPJ: boolean): string => {
  let clean = unmask(value);
  
  if (isPJ) {
    clean = clean.substring(0, 14);
    
    return clean
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  clean = clean.substring(0, 11);
  
  return clean
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
};

export const maskPhone = (value: string): string => {
  const clean = unmask(value);
  if (clean.length > 10) {
    // Celular: (99) 99999-9999
    return clean
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .substring(0, 15);
  }
  // Fixo: (99) 9999-9999
  return clean
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{4})(\d)/, "$1-$2")
    .substring(0, 14);
};

export const maskCEP = (value: string): string => {
  return value
    .replace(/\D/g, "")
    .replace(/^(\d{5})(\d)/, "$1-$2")
    .substring(0, 9);
};

export const getInitials = (name: string = ""): string => {
  if (!name) return "";
  const names = name.trim().split(" ");
  if (names.length === 1) return names[0].substring(0, 2).toUpperCase();
  
  const firstInitial = names[0][0];
  const lastInitial = names[names.length - 1][0];
  return (firstInitial + lastInitial).toUpperCase();
};

export const formatLastLogin = (date: string | Date | null | undefined): string => {
  if (!date) return "Primeiro acesso";
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) return "-";

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(dateObj);
};

export const formatDocument = (value: string): string => {
  if (!value) return '';
  const cleanValue = unmask(value);
  
  // CPF
  if (cleanValue.length <= 11) {
    return cleanValue
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  
  // CNPJ
  return cleanValue
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
};

export const parseBold = (text: any, isFullMessage: boolean = false): React.ReactNode => {
  if (typeof text !== 'string') return text;

  const hasCustomBold = /\*\*.*?\*\*/.test(text);

  const getParsedParts = (str: string) => {
    return str.split(/(\*\*.*?\*\*)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return React.createElement('strong', { key: i }, part.slice(2, -2));
      }
      return part;
    });
  };

  if (isFullMessage) {
    if (!hasCustomBold) return text;
    const parts = getParsedParts(text);
    return React.createElement(React.Fragment, null, ...parts);
  }

  // --- LOGICA "ESPERTA" PARA O ITEMNAME ---
  if (!hasCustomBold) {
    return React.createElement('strong', null, `"${text}"`);
  }

  const parts = getParsedParts(text);

  // Se o texto começar com "**", significa que é um nome direto, então pomos aspas.
  // Se começar com outra coisa (ex: "o módulo"), assumimos que você já formatou a frase.
  const startsWithBold = text.trim().startsWith('**');

  if (startsWithBold) {
    return React.createElement(React.Fragment, null, '"', ...parts, '"');
  }

  // Retorna sem aspas externas porque você começou com texto comum (ex: "o módulo...")
  return React.createElement(React.Fragment, null, ...parts);
};
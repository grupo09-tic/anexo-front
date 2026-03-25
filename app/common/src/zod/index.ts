import { z } from 'zod';

const customErrorMap = (issue: any, ctx: any) => {
  let message = ctx?.defaultError || 'Valor inválido';

  if (issue.code === 'invalid_type') {
    if (issue.expected === 'string') message = 'Este campo deve ser um texto.';
    else if (issue.expected === 'number') message = 'Este campo deve ser um número.';
    else if (issue.expected === 'date') message = 'Data inválida.';
    else message = `Esperado ${issue.expected}, recebido ${issue.received || 'nada'}`;
  } 
  
  else if (issue.code === 'invalid_string') {
    if (issue.validation === 'email') message = 'Email inválido.';
    else if (issue.validation === 'url') message = 'URL inválida.';
    else if (issue.validation === 'uuid') message = 'UUID inválido.';
  } 
  
  else if (issue.code === 'too_small') {
    const typeSmall = issue.type === 'string' ? 'caracteres' : 'itens';
    message = issue.exact 
      ? `Deve conter exatamente ${issue.minimum} ${typeSmall}.` 
      : `Deve conter pelo menos ${issue.minimum} ${typeSmall}.`;
  } 
  
  else if (issue.code === 'too_big') {
    const typeBig = issue.type === 'string' ? 'caracteres' : 'itens';
    message = issue.exact 
      ? `Deve conter exatamente ${issue.maximum} ${typeBig}.` 
      : `Deve conter no máximo ${issue.maximum} ${typeBig}.`;
  } 
  
  else if (issue.code === 'unrecognized_keys') {
    message = `Chaves não reconhecidas no objeto: ${issue.keys.join(', ')}`;
  }

  return { message };
};

z.setErrorMap(customErrorMap as z.ZodErrorMap);

export { z };
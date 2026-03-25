import { format, parseISO, isValid, isToday as isTodayFns} from 'date-fns';
import { addDays as addDaysFns, addMonths as addMonthsFns, addYears as addYearsFns} from 'date-fns';

/**
 * Formata uma data no formato 'dd/MM/yyyy'.
 * @param date A data a ser formatada (string, Date ou número).
 * @returns A data formatada ou uma string vazia se a data for inválida.
 */
export function formatDate(date: string | Date | number | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return '';
  return format(dateObj, 'dd/MM/yyyy');
}

/**
 * Formata uma data e hora no formato 'dd/MM/yyyy HH:mm'.
 * @param date A data a ser formatada (string, Date ou número).
 * @returns A data e hora formatadas ou uma string vazia se a data for inválida.
 */
export function formatDateTime(date: string | Date | number | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return '';
  return format(dateObj, 'dd/MM/yyyy HH:mm');
}

/**
 * Formata uma data e hora com segundos no formato 'dd/MM/yyyy HH:mm:ss'.
 * @param date A data a ser formatada (string, Date ou número).
 * @returns A data e hora formatadas ou uma string vazia se a data for inválida.
 */
export function formatDateTimeSeconds(date: string | Date | number | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return '';
  return format(dateObj, 'dd/MM/yyyy HH:mm:ss');
}

/**
 * Formata uma data no formato 'yyyy-MM-dd' para uso em APIs.
 * @param date A data a ser formatada (string, Date ou número).
 * @returns A data formatada ou uma string vazia se a data for inválida.
 */
export function formatDateForApi(date: string | Date | number | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return '';
  return format(dateObj, 'yyyy-MM-dd');
}

/**
 * Verifica se uma data corresponde ao dia de hoje.
 * @param date A data a ser verificada.
 * @returns `true` se a data for hoje, `false` caso contrário.
 */
export function isToday(date: string | Date | number | null | undefined): boolean {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return false;
  return isTodayFns(dateObj);
}

/**
 * Adiciona dias a uma data.
 * @param date A data para a qual os dias serão adicionados.
 * @param amount O número de dias a serem adicionados.
 * @returns Um novo objeto Date com os dias adicionados, ou null se a data for inválida.
 */
export function addDays(date: string | Date | number | null | undefined, amount: number): Date | null {
  if (!date || amount === undefined || amount === null) return null;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return null;
  return addDaysFns(dateObj, amount);
}

/**
 * Adiciona meses a uma data.
 * @param date A data para a qual os meses serão adicionados.
 * @param amount O número de meses a serem adicionados.
 * @returns Um novo objeto Date com os meses adicionados, ou null se a data for inválida.
 */
export function addMonths(date: string | Date | number | null | undefined, amount: number): Date | null {
  if (!date || amount === undefined || amount === null) return null;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return null;
  return addMonthsFns(dateObj, amount);
}

/**
 * Adiciona anos a uma data.
 * @param date A data para a qual os anos serão adicionados.
 * @param amount O número de anos a serem adicionados.
 * @returns Um novo objeto Date com os anos adicionados, ou null se a data for inválida.
 */
export function addYears(date: string | Date | number | null | undefined, amount: number): Date | null {
  if (!date || amount === undefined || amount === null) return null;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return null;
  return addYearsFns(dateObj, amount);
}

export function formatDateTimeInput(date: string | Date | number | null | undefined): string {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  if (!isValid(dateObj)) return '';
  return format(dateObj, "yyyy-MM-dd'T'HH:mm");
}

/**
 * Retorna um intervalo de datas padrão para filtros de Log no formato API (yyyy-MM-dd).
 * @param days Quantidade de dias para retroceder (padrão 7).
 */
export function getDefaultLogDateRange(days: number = 7) {
  const today = new Date();
  const startDate = addDaysFns(today, -days);
  
  return {
    dataInicio: formatDateForApi(startDate),
    dataTermino: formatDateForApi(today)
  };
}

/**
 * Converte para objeto Date ou undefined se for inválido.
 * @param date A data a ser convertida.
 * @returns Date ou undefined.
 */
export function parseDate(date: string | Date | number | null | undefined): Date | undefined {
  if (!date) return undefined;
  const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
  return isValid(dateObj) ? dateObj : undefined;
}
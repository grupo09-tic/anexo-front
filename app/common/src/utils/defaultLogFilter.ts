import { addDays, formatDate } from "."; 

export const getDefaultLogFilters = () => {
  const todayDate = new Date();
  const today = formatDate(todayDate);
  
  const sevenDaysAgoDate = addDays(todayDate, -6);
  const sevenDaysAgo = sevenDaysAgoDate ? formatDate(sevenDaysAgoDate) : today;

  return {
    dataInicio: sevenDaysAgo,
    dataFim: today,
    modulo: '',
    acao: '',
    usuario: '',
  };
};
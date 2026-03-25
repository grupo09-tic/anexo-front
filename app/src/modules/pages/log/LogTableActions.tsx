import { isToday } from '@front-end/common';
import { LogDTO } from '../../schemas';

export const getRowClassName = (log: LogDTO) => {
  if (log.createdAt && isToday(log.createdAt)) {
    return 'bg-green-200/50 even:bg-green-200/50 hover:bg-green-300/50';
  }
  return '';
}; 
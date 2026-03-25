import * as React from 'react';
import { cn } from '../../utils';
import { Icon } from '../Icon'; 

export interface LabelErrorProps extends React.HTMLAttributes<HTMLSpanElement> {
  error?: string;
}

export function LabelError({ error, className, ...props }: LabelErrorProps) {
  if (!error) return null;

  return (
    <span 
      className={cn(
        "flex items-center gap-1 mt-1 text-xs font-medium text-red-600 dark:text-red-400", 
        className
      )} 
      {...props}
    >
      <Icon icon="alerta" className="w-3 h-3 flex-shrink-0" />
      {error}
    </span>
  );
}
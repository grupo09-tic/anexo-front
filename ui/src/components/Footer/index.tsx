import React from 'react';
import { cn } from '../../utils';

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  version?: string;
}

export const Footer = ({ className, version, ...props }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        'p-3 bg-white border-t border-gray-200 dark:bg-gray-800 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 shrink-0',
        'flex justify-between items-center',
        className
      )}
      {...props}>
      <span>&copy; {currentYear} Anexo Tecnologia. Todos os direitos reservados.</span>
      {version && <span>Versão: {version}</span>}
    </footer>
  );
};

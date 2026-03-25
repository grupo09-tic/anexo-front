import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';
import { Icon } from '../Icon';

const loadingSpinnerVariants = cva('animate-spin text-primary-500', {
  variants: {
    size: {
      sm: 'h-5 w-5',
      md: 'h-8 w-8',
      lg: 'h-12 w-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export interface LoadingProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof loadingSpinnerVariants> {
  /**
   * A variante visual do indicador de carregamento.
   * @default 'spinner'
   */
  variant?: 'spinner' | 'dots';
  /**
   * Texto opcional a ser exibido ao lado do indicador.
   */
  text?: string;
}

/**
 * Um componente para indicar visualmente que um processo está em andamento.
 */
export const Loading = React.forwardRef<HTMLDivElement, LoadingProps>(
  ({ className, variant = 'spinner', size, text, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        className={cn('flex flex-col items-center justify-center gap-2', className)}
        {...props}
      >
        {variant === 'spinner' && (
          <Icon
            icon="loading"
            className={cn(loadingSpinnerVariants({ size }))}
          />
        )}
        {variant === 'dots' && (
          <div className="flex items-center justify-center space-x-2">
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary-500 [animation-delay:-0.3s]"></div>
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary-500 [animation-delay:-0.15s]"></div>
            <div className="h-2.5 w-2.5 animate-bounce rounded-full bg-primary-500"></div>
          </div>
        )}
        {text && <span className="text-sm text-muted-foreground">{text}</span>}
      </div>
    );
  }
);
Loading.displayName = 'Loading';
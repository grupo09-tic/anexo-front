import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
  {
    variants: {
      colorScheme: {
        blue: "bg-blue-600 hover:bg-blue-700 text-white dark:bg-gray-900 dark:text-blue-600 dark:hover:bg-zinc-700 dark:border dark:border-zinc-700", 
        green: "bg-green-600 hover:bg-green-700 text-white dark:bg-gray-900 dark:text-green-400 dark:border dark:border-zinc-700 dark:hover:bg-zinc-700",
        red: 'bg-red-600 text-white hover:bg-red-700 dark:bg-red-900/30 dark:text-red-200 dark:hover:bg-red-900/50',
        yellow: 'bg-yellow-500 text-black hover:bg-yellow-600 dark:bg-yellow-900/40 dark:text-yellow-200 dark:hover:bg-yellow-900/60',
        purple: 'bg-purple-600 text-white hover:bg-purple-700 dark:bg-zinc-700 dark:text-purple-300 dark:hover:bg-zinc-600',
        orange: 'bg-orange-500 text-white hover:bg-orange-600 dark:bg-zinc-700 dark:text-orange-300 dark:hover:bg-zinc-600',
        gray: 'bg-gray-600 text-white hover:bg-gray-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700',
        ghost: 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-blue-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100',
        outline: 'border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 dark:border-zinc-700 dark:text-zinc-400 dark:bg-gray-900 dark:hover:bg-zinc-700',
        link: 'underline-offset-4 hover:underline text-blue-600 dark:text-blue-400',
        iconGreen: 'bg-transparent text-green-600 hover:bg-green-100 dark:text-green-400 dark:hover:bg-green-900/30 border-none shadow-none',
        iconRed: 'bg-transparent text-red-600 hover:bg-red-100 dark:text-red-400 dark:hover:bg-red-900/30 border-none shadow-none',
      },
      size: {
        default: 'min-w-32 h-10 py-2 px-4',
        sm: 'min-w-32 h-9 px-3 rounded-md',
        lg: 'min-w-32 h-11 px-8 rounded-md',
        icon: 'h-10 w-10',
        input: 'h-[38px] px-4',
        action: 'min-w-0 w-7 h-7 p-0 rounded-md align-middle',
      },
    },
    defaultVariants: {
      colorScheme: 'blue',
      size: 'default',
    },
  }
);

const marginTopMap: Record<number, string> = {
  0: 'mt-0', 1: 'mt-1', 2: 'mt-2', 3: 'mt-3', 4: 'mt-4', 6: 'mt-6', 8: 'mt-8'
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  hasPermission?: boolean;
  mt?: number;
  tooltip?: React.ReactNode;
  invisible?: boolean;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className,
    colorScheme,
    size,
    asChild = false,
    hasPermission = true,
    tooltip,
    mt,
    invisible,
    fullWidth,
    ...props 
  }, ref) => {

    const Comp = asChild ? Slot : 'button';

    const mtClass = mt !== undefined ? marginTopMap[mt] : '';

    const buttonElement = (
      <Comp
        className={cn(
          buttonVariants({ colorScheme, size }),
          mtClass,
          fullWidth && "w-full",
          !hasPermission && "opacity-30",
          className,
          invisible && "invisible",
        )}
        ref={ref}
        tabIndex={invisible ? -1 : props.tabIndex}
        aria-hidden={invisible ? true : props['aria-hidden']}
        {...props}
        onClick={!hasPermission ? undefined : props.onClick}
      />
    );

    if (tooltip || !hasPermission) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>{buttonElement}</TooltipTrigger>
          <TooltipContent>
            {!hasPermission ? "Você não tem permissão para essa ação!" : tooltip}
          </TooltipContent>
        </Tooltip>
      );
    }

    return buttonElement;
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };

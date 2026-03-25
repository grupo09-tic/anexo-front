import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      colorScheme: {
        gray: 'border-transparent bg-gray-100 text-gray-800 dark:bg-zinc-800 dark:text-zinc-300',
        blue: 'border-transparent bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
        green: 'border-transparent bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        red: 'border-transparent bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',       
        yellow: 'border-transparent bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        outline: 'text-foreground',
      },
      size: {
        sm: 'px-2 py-0.5 text-[10px]',
        md: 'px-2.5 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
      fullWidth: {
        true: 'w-full flex justify-center rounded-md h-8 text-sm px-3 items-center',
        false: 'inline-flex',
      },
    },
    defaultVariants: {
      colorScheme: 'gray',
      size: 'md',
      fullWidth: false,
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, colorScheme, size, fullWidth, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ colorScheme, size, fullWidth }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
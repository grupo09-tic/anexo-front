import React from 'react';
import { cn } from '../../utils';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  color?: 'primary' | 'secondary';
  customSize?: 'sm' | 'md' | 'lg';
  alignWithInputs?: boolean; 
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, color = 'primary', customSize = 'md', alignWithInputs, ...props }, ref) => {
    const sizeClasses = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
    };

    const colorClasses = {
      primary: 'text-primary-600 focus:ring-primary-500 dark:text-primary-400 dark:focus:ring-primary-400',
      secondary: 'text-secondary-600 focus:ring-secondary-500 dark:text-secondary-400 dark:focus:ring-secondary-400',
    };

    return (
      <div className={cn("flex items-center", alignWithInputs && "mt-7")}>
        <input
          type="checkbox"
          className={cn(
            'rounded border-gray-300 focus:ring-2 focus:ring-offset-2',
            sizeClasses[customSize],
            colorClasses[color],
            className
          )}
          ref={ref}
          {...props}
        />
        {label && (
          <label
            htmlFor={props.id}
            className="ml-2 block text-sm text-gray-900 dark:text-gray-100"
          >
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';
import { LabelError } from '../LabelError';

const textFieldVariants = cva(
  'block w-full rounded-md border shadow-sm transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100 dark:disabled:bg-gray-700/50 dark:text-white dark:placeholder-gray-400 [&:-webkit-autofill]:bg-transparent',
  {
    variants: {
      colorScheme: {
        blue: 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:ring-blue-500 focus:border-blue-500 text-gray-900',
        red: 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:ring-red-500 focus:border-red-500 text-gray-900',
        green: 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:ring-green-500 focus:border-green-500 text-gray-900',
        yellow: 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900',
      },
      error: {
        true: 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-500/50 text-red-900 dark:text-red-200',
        false: '',
      },
      size: {
        sm: 'h-6 p-2 text-xs',
        md: 'h-8 p-2 text-sm',
        lg: 'h-10 p-2 text-base',
      },
      align: {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
      }
    },
    defaultVariants: {
      colorScheme: 'blue',
      size: 'md',
      align: 'left',
    },
  }
);

const colSpans = {
  1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4',
  5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8',
  9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12',
  full: 'col-span-full'
};

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    Omit<VariantProps<typeof textFieldVariants>, 'error'> {
  label?: string;
  error?: string;
  prefixIcon?: React.ReactNode; 
  suffixIcon?: React.ReactNode;
  onSuffixIconClick?: () => void;
  cols?: keyof typeof colSpans;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({
    className,
    colorScheme,
    size,
    align, 
    error,
    label,
    id,
    required,
    prefixIcon,
    suffixIcon,
    onSuffixIconClick,
    cols,
    onKeyDown,
    onPaste,
    type,
    ...props
  }, ref) => {    
    const colClass = cols ? colSpans[cols] : '';

    const isNumericInput = props.inputMode === 'numeric' || type === 'number';

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (isNumericInput) {
        const isNumber = /^[0-9]$/.test(e.key);
        const isControlKey = [
          'Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 
          'Tab', 'Enter', 'Escape'
        ].includes(e.key);
        const isCommand = e.ctrlKey || e.metaKey;

        if (!isNumber && !isControlKey && !isCommand) {
          e.preventDefault();
        }
      }
      onKeyDown?.(e);
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      if (isNumericInput) {
        const pasteData = e.clipboardData.getData('text');
        if (!/^\d+$/.test(pasteData)) {
          e.preventDefault();
        }
      }
      onPaste?.(e);
    };

    return (
      <div className={cn("w-full", colClass)}>
        {label && (
          <Label htmlFor={id || props.name}>
            {label}
            {required && <span className="text-red-500 dark:text-red-400 ml-1">*</span>}
          </Label>
        )}
        <div className="relative">
          
          {prefixIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-1 pointer-events-none text-gray-500 dark:text-gray-400 border-r border-gray-300 dark:border-gray-600">
              {prefixIcon}
            </div>
          )}

          <input
            id={id || props.name}
            type={type}
            className={cn(
              textFieldVariants({ colorScheme, size, align, error: !!error }),
              { 
                'pl-10': !!prefixIcon,
                'pr-10': !!suffixIcon,
                // These specific tailwind classes kill the up/down arrows on type="number"
                '[&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]': type === 'number'
              },
              className
            )}
            ref={ref}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            {...props}
          />
          
          {suffixIcon && (
            <div 
              className="absolute inset-y-0 right-0 flex items-center px-1 cursor-pointer text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors border-l border-gray-300 dark:border-gray-600"
              onClick={onSuffixIconClick}>
              {suffixIcon}
            </div>
          )}
        </div>
        <LabelError error={error} />
      </div>
    );
  }
);

TextField.displayName = 'TextField';
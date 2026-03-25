import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { useController, type Control } from 'react-hook-form';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';
import { LabelError } from '../LabelError';

const selectVariants = cva(
  'appearance-none block w-full rounded-md border shadow-sm transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-gray-100 dark:bg-gray-900 dark:disabled:bg-gray-600 text-gray-900 dark:text-gray-400',
  {
    variants: {
      colorScheme: {
        blue: 'border-gray-300 dark:border-gray-600 focus:ring-blue-500',
        red: 'border-gray-300 dark:border-gray-600 focus:ring-red-500',
        green: 'border-gray-300 dark:border-gray-600 focus:ring-green-500',
        yellow: 'border-gray-300 dark:border-gray-600 focus:ring-yellow-500',
      },
      error: {
        true: 'border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400',
        false: '',
      },
      size: {
        sm: 'h-6 px-2 text-xs',
        md: 'h-8 px-2 text-sm',
        lg: 'h-10 px-2 text-base',
      },
    },
    defaultVariants: {
      colorScheme: 'blue',
      size: 'md',
    },
  }
);

const colSpans = {
  1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4',
  5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8',
  9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12',
  full: 'col-span-full'
};

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'>,
  Omit<VariantProps<typeof selectVariants>, 'error'> {
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  suffixIcon?: React.ReactNode;
  onSuffixIconClick?: () => void;
  cols?: keyof typeof colSpans;
  name?: string;
  control?: Control<any>;
}

const SelectBase = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({
    className,
    options,
    label,
    placeholder,
    error,
    required,
    colorScheme,
    size,
    suffixIcon,
    onSuffixIconClick,
    cols,
    control,
    name,
    ...props
  }, ref) => {

    const colClass = cols ? colSpans[cols] : '';

    return (
      <div className={cn("w-full", colClass)}>
        {label && (
          <Label htmlFor={props.id || name}>
            {label}
            {required && <span className="text-red-500 ml-1 font-bold">*</span>}
          </Label>
        )}
        <div className="relative">
          <select
            className={cn(
              selectVariants({ colorScheme, size, error: !!error }),
              { 'pr-10': !suffixIcon, 'pr-20': !!suffixIcon },
              className
            )}
            required={required}
            ref={ref}
            id={props.id || name}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className={cn("pointer-events-none absolute inset-y-0 right-0 flex items-center", { "pr-3": !suffixIcon, "pr-14": !!suffixIcon })}>
            <Icon icon="chevronDown" className="h-4 w-4 text-gray-400" />
          </div>
          {suffixIcon && (
            <div
              className={cn(
                'absolute inset-y-0 right-0 flex items-center justify-center px-3 border-l border-gray-300 dark:border-gray-600',
                { 'cursor-pointer': !!onSuffixIconClick, }
              )}
              onClick={onSuffixIconClick}
            >
              {suffixIcon}
            </div>
          )}
        </div>
        <LabelError error={error} />
      </div>
    );
  }
);
SelectBase.displayName = 'SelectBase';

const SelectController = ({ control, name, ...props }: SelectProps) => {

  const { field, fieldState } = useController({
    name: name!,
    control,
    rules: { required: props.required },
    defaultValue: props.defaultValue,
  });

  return (
    <SelectBase
      {...props}
      {...field}
      error={fieldState.error?.message}
    />
  );
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (props, ref) => {

    if (props.control && props.name) {
      return <SelectController {...props} />;
    }

    return <SelectBase {...props} ref={ref} />;
  }
);

Select.displayName = 'Select';
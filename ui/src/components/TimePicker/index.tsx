import React, { forwardRef } from 'react';
import ReactDatePicker, { DatePickerProps, registerLocale } from 'react-datepicker';
import { ptBR } from 'date-fns/locale/pt-BR';
import 'react-datepicker/dist/react-datepicker.css';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import '../DatePicker/DatePicker.css';
import { LabelError } from '../LabelError';

registerLocale('pt-BR', ptBR);

export interface TimePickerProps
  extends Omit<DatePickerProps, 'onChange' | 'customInput'> {
  label?: string;
  error?: string;
  containerClassName?: string;
  onChange: (
    date: Date | null,
    event: React.SyntheticEvent<any> | undefined
  ) => void;
}

export const TimePicker = forwardRef<ReactDatePicker, TimePickerProps>(
  (
    {
      label,
      selected,
      onChange,
      error,
      disabled,
      containerClassName,
      className,
      ...props
    },
    ref
  ) => {
    const inputId = React.useId();

    return (
      <div className={cn('w-full', containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <ReactDatePicker
            ref={ref}
            id={inputId}
            selected={selected as Date | null}
            onChange={onChange as any}
            disabled={disabled}
            locale="pt-BR"
            showTimeSelect
            showTimeSelectOnly
            timeIntervals={15}
            timeCaption="Hora"
            dateFormat="p"
            className={cn(
              'w-full rounded-md border border-gray-300 bg-white p-2 pr-10 text-sm shadow-sm placeholder-gray-400',
              'focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500',
              'dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400',
              'dark:focus:border-primary-500 dark:focus:ring-primary-500',
              { 'border-red-500': error },
              { 'bg-gray-100 dark:bg-gray-800': disabled },
              className
            )}
            /* Force casting props to any to avoid TypeScript overload mismatch 
              with properties like showMonthYearDropdown which may not apply to this mode 
            */
            {...(props as any)}
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <Icon icon="clock" className="h-5 w-5 text-gray-400" />
          </div>
        </div>
        <LabelError error={error} />
      </div>
    );
  }
);

TimePicker.displayName = 'TimePicker';
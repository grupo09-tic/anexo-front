import React, { forwardRef, useRef, useImperativeHandle } from 'react';
import ReactDatePicker, { DatePickerProps as LibraryDatePickerProps, registerLocale } from 'react-datepicker';
import { cva, VariantProps } from 'class-variance-authority';
import { ptBR } from 'date-fns/locale';
import { parse, isValid, isSameDay } from 'date-fns';

import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';
import 'react-datepicker/dist/react-datepicker.css';
import './DatePicker.css';
import { LabelError } from '../LabelError';

registerLocale('pt-BR', ptBR);

const datePickerVariants = cva(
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

export interface DatePickerProps
  extends Omit<LibraryDatePickerProps, 'onChange' | 'customInput' | 'selectsRange' | 'selectsMultiple'>,
  Omit<VariantProps<typeof datePickerVariants>, 'error'> {
  label?: string;
  error?: string;
  containerClassName?: string;
  required?: boolean;
  showTime?: boolean;
  onChange: (
    date: Date | null,
    event?: React.SyntheticEvent<any> | undefined
  ) => void;
}

export const DatePicker = forwardRef<ReactDatePicker, DatePickerProps>(
  ({
    label,
    showTime,
    selected,
    onChange,
    error,
    required,
    colorScheme,
    size,
    disabled,
    containerClassName,
    className,
    onKeyDown,
    ...props
  }, ref) => {
    const inputId = React.useId();
    const pickerRef = useRef<ReactDatePicker>(null);
    const prevValueRef = useRef("");
    const defaultFormat = showTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy";

    useImperativeHandle(ref, () => pickerRef.current!, []);

    const handleIconClick = () => {
      if (!disabled && pickerRef.current) {
        pickerRef.current.setOpen(true);
        pickerRef.current.setFocus();
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      const isNumber = /^[0-9]$/.test(e.key);
      const isControlKey = [
        'Backspace', 'ArrowLeft', 'ArrowRight', 'Delete', 
        'Tab', 'Enter', 'Escape', '/'
      ].includes(e.key);
      const isCommand = e.ctrlKey || e.metaKey;

      if (!isNumber && !isControlKey && !isCommand) {
        e.preventDefault();
      }
      onKeyDown?.(e);
    };

    const handleRawChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e || !e.target || typeof e.target.value !== 'string') return;

      const input = e.target;
      let val = input.value.replace(/[^\d/]/g, '');
      const cursor = input.selectionStart || 0;
      
      const nativeEvent = e.nativeEvent as any;
      const isDeleting = nativeEvent && (
        nativeEvent.inputType === 'deleteContentBackward' || 
        nativeEvent.inputType === 'deleteContentForward'
      );

      if (!isDeleting && cursor === val.length) {
        if (val.length === 2 || val.length === 5) {
          val += '/';
        } else if (val.length === 3 && val[2] !== '/') {
          val = val.slice(0, 2) + '/' + val.slice(2);
        } else if (val.length === 6 && val[5] !== '/') {
          val = val.slice(0, 5) + '/' + val.slice(5);
        }
      }

      if (val.length > 10) val = val.slice(0, 10);
      input.value = val;
      prevValueRef.current = val;

      if (val.length === 10) {
        const parsedDate = parse(val, 'dd/MM/yyyy', new Date());
        if (isValid(parsedDate) && parsedDate.getFullYear() > 1900) {
          if (!selected || parsedDate.getTime() !== selected.getTime()) {
            onChange(parsedDate, e);
            
            // Forces the calendar view to pan to the newly typed date
            if (pickerRef.current) {
              const picker = pickerRef.current as any;
              picker.setState({
                preSelection: parsedDate,
                monthDate: parsedDate,
              });
            }
          }
        }
      } else if (val.length === 0 && selected) {
        onChange(null, e);
      }
    };

    return (
      <div className={cn('w-full', containerClassName)}>
        {label && (
          <Label htmlFor={inputId} >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </Label>
        )}
        <div className="relative w-full">
          <ReactDatePicker
            ref={pickerRef}
            id={inputId}
            selected={selected}
            disabled={disabled}
            required={required}
            locale="pt-BR"
            portalId="root"
            timeIntervals={15}
            timeCaption={showTime ? "Horário" : undefined}
            
            autoComplete="off"
            shouldCloseOnSelect={false}
            onKeyDown={handleKeyDown}
            onChangeRaw={handleRawChange}
            placeholderText={defaultFormat.toLowerCase()}

            {...(props as any)}

            showTimeSelect={showTime || props.showTimeSelect}
            dateFormat={props.dateFormat || defaultFormat}

            wrapperClassName="w-full"
            className={cn(
              datePickerVariants({ colorScheme, size }),
              { 'border-red-500': error },
              { 'bg-gray-100 dark:bg-gray-800': disabled },
              className
            )}
            
            dayClassName={(date) => {
              const isToday = isSameDay(date, new Date());
              const isSelected = selected && isSameDay(date, selected);
              
              if (isToday && !isSelected) {
                return "bg-blue-50 text-blue-600 font-bold border border-blue-300 rounded-md";
              }
              return props.dayClassName ? props.dayClassName(date) : "";
            }}

            onChange={(date, e) => {
              onChange(date as Date | null, e);
            }}
          />

          <div
            className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer z-10"
            onClick={handleIconClick}
          >
            <Icon icon="calendar" className="h-5 w-5 text-gray-400" />
          </div>
        </div>
        <LabelError error={error} />
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';
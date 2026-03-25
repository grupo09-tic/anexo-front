import React, { useState, useRef, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';
import { LabelError } from '../LabelError';

const multiSelectVariants = cva(
  `w-full flex items-center justify-between rounded-md border text-left shadow-sm focus:ring-1 disabled:cursor-not-allowed disabled:bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-white dark:disabled:bg-gray-600`,
  {
    variants: {
      colorScheme: {
        blue: 'border-gray-300 dark:border-gray-600 focus:ring-blue-500',
        red: 'border-gray-300 dark:border-gray-600 focus:ring-red-500',
        green: 'border-gray-300 dark:border-gray-600 focus:ring-green-500',
        yellow: 'border-gray-300 dark:border-gray-600 focus:ring-yellow-500',
      },
      size: {
        sm: 'h-6 p-2 text-sm',
        md: 'h-8 p-2 text-sm',
        lg: 'h-10 p-2 text-base',
      },
    },
    defaultVariants: {
      colorScheme: 'blue',
      size: 'md',
    },
  }
);

export interface MultiSelectProps extends VariantProps<typeof multiSelectVariants> {
  label?: string;
  name?: string;
  options: { value: string; label: string }[];
  value: string[];
  error?: string;
  required?: boolean;
  onChange: (selectedValues: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({ 
  label,
  name,
  options,
  value = [],
  error,
  required,  
  onChange, 
  placeholder = "Selecione...",
  colorScheme, 
  disabled,
  size, 
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const toggleOption = (optionValue: string) => {
    let newSelectedValues;
    if (value.includes(optionValue)) {
      newSelectedValues = value.filter((v) => v !== optionValue);
    } else {
      newSelectedValues = [...value, optionValue];
    }
    onChange(newSelectedValues);
  };

  const handleSelectAll = () => {
    const allValues = options.map(option => option.value);
    onChange(allValues);
  };

  const handleClearAll = () => {
    onChange([]);
  };

  return (
    <div className="relative block w-full rounded-md" ref={wrapperRef}>
      {label && (
        <Label>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </Label>
      )}      
      <button
        type="button"
        className={cn(multiSelectVariants({ colorScheme, size, className }))}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}>
        <span className="truncate">
          {value.length > 0
            ? options.filter(option => value.includes(option.value)).map(option => option.label).join(', ')
            : placeholder}
        </span>
        <Icon icon={isOpen ? 'chevronUp' : 'chevronDown'} className="h-4 w-4 opacity-50" />
      </button>
      {isOpen && (
        <div className="absolute z-10 mt-1 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="flex justify-between border-b p-2">
            <button type="button" onClick={handleSelectAll} className="text-xs text-blue-600 cursor-pointer focus:outline-none">
              Selecionar Todos
            </button>
            <button type="button" onClick={handleClearAll} className="text-xs text-red-600 cursor-pointer focus:outline-none">
              Limpar Seleção
            </button>
          </div>

          <ul className="py-1 text-sm text-gray-700 max-h-60 overflow-y-auto">
            {options.map((option) => (
              <li key={option.value} className="flex items-center">
                <label className="block w-full px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <input
                    type="checkbox"
                    value={option.value} 
                    checked={value.includes(option.value)} 
                    onChange={() => toggleOption(option.value)}
                    className="mr-2"
                  />
                  {option.label}
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
      <LabelError error={error} />
    </div>
  );
};

export { MultiSelect };
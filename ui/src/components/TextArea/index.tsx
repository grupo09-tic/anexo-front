import * as React from 'react';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';
import { LabelError } from '../LabelError';

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, id, error, required, maxLength, ...props }, ref) => {
    const [charCount, setCharCount] = React.useState(
      props.defaultValue?.toString().length ?? 0
    );

    const hasError = !!error;

    const handleOnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (props.onChange) {
        props.onChange(e);
      }
      setCharCount(e.target.value.length);
    };

    return (
      <div className={cn('w-full', className)}>
        {label && (
          <Label htmlFor={id || props.name}>
            {label}
            {required && <span className="text-red-500 dark:text-red-400 ml-1">*</span>}
          </Label>
        )}
        <div className="relative">
          <textarea
            id={id}
            ref={ref}
            required={required}
            maxLength={maxLength}
            className={cn(
              'p-1 text-sm block w-full rounded-md border shadow-sm transition-colors focus:outline-none focus:ring-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-blue-500 focus:ring-blue-500 sm:text-sm',
              {
                'border-red-500 focus:border-red-500 focus:ring-red-500':
                  hasError,
              },
              // Adiciona padding na parte inferior se o contador for exibido
              maxLength ? 'pb-7' : ''
            )}
            {...props}
            onChange={handleOnChange}
          />
          {maxLength && (
            <div className="absolute bottom-2 right-2 text-xs text-gray-400 dark:text-gray-500 pointer-events-none">
              {charCount} / {maxLength}
            </div>
          )}
        </div>
        <LabelError error={error} />
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

export { TextArea };
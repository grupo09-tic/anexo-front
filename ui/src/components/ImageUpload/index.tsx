import React, { useState, useRef, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { formatBytes } from '../../utils/format';
import { Button } from '../Button';

const imageUploadVariants = cva(
  'relative group flex items-center justify-center border-2 border-dashed rounded-md cursor-pointer transition-colors hover:border-primary dark:hover:border-primary-dark',
  {
    variants: {
      variant: {
        common: 'w-full aspect-[16/9]',
        avatar: 'w-32 h-32 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'common',
    },
  }
);

export interface ImageUploadProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onError'>, 
    VariantProps<typeof imageUploadVariants> {
  label?: string;
  value?: File | string | null;
  required?: boolean;
  onChange?: (file: File | null) => void; 
  maxSize?: number;
  onError?: (message: string | null) => void; 
  progress?: number;
}

export const ImageUpload = React.forwardRef<
  HTMLInputElement,
  ImageUploadProps
>(
  (
    {
      className,
      variant,
      value,
      required,
      onChange,
      label = 'Enviar imagem',
      maxSize = 2 * 1024 * 1024, // 2MB
      progress,
      onError,
    },
    ref
  ) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const internalRef = useRef<HTMLInputElement>(null);

    // Permite que o ref externo seja usado, se fornecido
    React.useImperativeHandle(ref, () => internalRef.current as HTMLInputElement);

    useEffect(() => {
      if (typeof value === 'string') {
        setPreview(value);
      } else if (value instanceof File) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result as string);
        reader.readAsDataURL(value);
      } else {
        setPreview(null);
      }
    }, [value]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      setError(null); // Limpa erros anteriores
      onError?.(null);

      if (file) {
        // Validação de tamanho
        if (maxSize && file.size > maxSize) {
          const errorMessage = `Arquivo muito grande. O tamanho máximo é ${formatBytes(maxSize)}.`;
          setError(errorMessage);
          onError?.(errorMessage);
          // Limpa o valor do input para permitir nova seleção do mesmo arquivo
          if (internalRef.current) {
            internalRef.current.value = '';
          }
          return;
        }

        onChange?.(file);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation(); // Impede que o clique acione a seleção de arquivo
      setError(null);
      onError?.(null);
      onChange?.(null);
      if (internalRef.current) {
        internalRef.current.value = ''; // Limpa o valor do input
      }
    };

    const triggerFileSelect = () => internalRef.current?.click();

    return (
      <div>
        <div
          className={cn(
            imageUploadVariants({ variant, className }),
            error && 'border-red-500'
          )}
          onClick={triggerFileSelect}
        >
          <input
            type="file"
            ref={internalRef}
            required={required}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/gif"
          />
          {preview ? (
            <>
              <img
                src={preview}
                alt="Pré-visualização"
                className={cn(
                  'object-cover w-full h-full',
                  variant === 'avatar' ? 'rounded-full' : 'rounded-md'
                )}
              />
              {progress !== undefined && progress > 0 && progress < 100 ? (
                <div className={cn('absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white', variant === 'avatar' ? 'rounded-full' : 'rounded-md')}>
                  <div className="w-3/4 bg-gray-600 rounded-full h-2.5">
                    <div
                      className="bg-blue-500 h-2.5 rounded-full"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="mt-2 text-sm font-semibold">{`${Math.round(progress)}%`}</span>
                </div>
              ) : (
                <div className={cn('absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity', variant === 'avatar' ? 'rounded-full' : 'rounded-md')}>
                  <Button colorScheme="ghost" size="icon" onClick={handleClear} className="text-white hover:bg-white/20 absolute top-1 right-1 z-10">
                    <Icon icon="close" />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-500">
              <Icon icon="upload" className="w-8 h-8 mb-2" />
              <span className="text-sm text-center">{label}{required && <span className="text-red-500 ml-1">*</span>}</span>
            </div>
          )}
        </div>
        {error && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

ImageUpload.displayName = 'ImageUpload';
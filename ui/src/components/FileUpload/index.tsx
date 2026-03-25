import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils';
import { formatBytes } from '../../utils/format';
import { Icon } from '../Icon';
import { Button } from '../Button';

export interface FileUploadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'onError'> {
  value?: File | null;
  onChange?: (file: File | null) => void;
  label?: string;
  maxSize?: number;
  accept?: string;
  onError?: (message: string | null) => void;
  progress?: number;
}

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      className,
      value,
      onChange,
      label = 'Clique para enviar ou arraste e solte',
      maxSize = 2 * 1024 * 1024, // 2MB
      accept,
      progress,
      onError,
      ...props
    },
    ref
  ) => {
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const internalRef = useRef<HTMLInputElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const inputId = React.useId();

    React.useImperativeHandle(ref, () => internalRef.current as HTMLInputElement);

    const rawProgress = Math.round(progress ?? 0);
    const safeProgress = Number.isFinite(rawProgress)
      ? Math.min(100, Math.max(0, rawProgress))
      : 0;

    useEffect(() => {
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${safeProgress}%`;
      }
    }, [safeProgress]);

    const handleFile = (file: File | undefined | null) => {
      setError(null);
      onError?.(null);

      if (file) {
        if (maxSize && file.size > maxSize) {
          const errorMessage = `Arquivo muito grande. O tamanho máximo é ${formatBytes(maxSize)}.`;
          setError(errorMessage);
          onError?.(errorMessage);
          onChange?.(null);
          if (internalRef.current) {
            internalRef.current.value = '';
          }
          return;
        }
        onChange?.(file);
      } else {
        onChange?.(null);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      setError(null);
      onError?.(null);
      handleFile(null);
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      handleFile(event.target.files?.[0]);
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      const droppedFile = e.dataTransfer.files?.[0];
      if (droppedFile) {
        handleFile(droppedFile);
        if (internalRef.current) {
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(droppedFile);
          internalRef.current.files = dataTransfer.files;
        }
      }
    };

    const triggerFileSelect = () => internalRef.current?.click();
    const isUploading = progress !== undefined && progress >= 0 && progress < 100;

    return (
      <div className={cn('w-full', className)}>
        <div
          title="Área de upload de arquivos"
          className={cn(
            'relative group flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-md cursor-pointer transition-colors',
            'border-gray-300 hover:border-primary dark:border-gray-600 dark:hover:border-primary-dark',
            isDragging && 'border-primary bg-primary/10',
            error && !isDragging && 'border-red-500 hover:border-red-500',
            (value || isUploading) && 'p-4'
          )}
          onClick={triggerFileSelect}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          {...props}
        >
          <input
            id={inputId}
            type="file"
            title="Selecionar arquivo"
            ref={internalRef}
            onChange={handleFileChange}
            className="hidden"
            accept={accept}
          />
          {value && !isUploading ? (
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-3">
                <Icon icon="file" className="h-6 w-6 text-gray-500" />
                <div className="text-sm">
                  <p className="font-medium text-gray-800 dark:text-gray-200">{value.name}</p>
                  <p className="text-gray-500 dark:text-gray-400">{formatBytes(value.size)}</p>
                </div>
              </div>
              <Button colorScheme="ghost" size="icon" onClick={handleClear} className="text-gray-500 hover:text-red-500">
                <Icon icon="close" />
              </Button>
            </div>
          ) : isUploading ? (
            <div className="w-full text-center">
              <p className="mb-2 text-sm font-medium">Enviando: {value?.name}</p>
              <div
                role="progressbar"
                aria-label="Progresso do envio"
                aria-valuetext={`${safeProgress}%`}
                aria-valuenow={safeProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700"
              >
                <div
                  ref={progressBarRef}
                  className="h-2.5 rounded-full bg-blue-600 transition-all duration-300"
                />
              </div>
              <span className="mt-1 text-xs font-semibold">{`${safeProgress}%`}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400">
              <Icon icon="file" className="mb-3 h-10 w-10" />
              <span className="font-semibold">{label}</span>
              <span className="mt-1 text-xs">Tamanho máximo: {formatBytes(maxSize)}</span>
            </div>
          )}
        </div>
        {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
      </div>
    );
  }
);

FileUpload.displayName = 'FileUpload';


import React, { useState, useEffect } from 'react';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Loading } from '../Loading';

type ImageStatus = 'loading' | 'loaded' | 'error';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | string;
  shape?: 'rounded' | 'circle';
  fallback?: React.ReactNode;
  className?: string;
  lazy?: boolean;
}

const sizeClasses = {
  sm: 'h-10 w-10',
  md: 'h-16 w-16',
  lg: 'h-24 w-24',
  xl: 'h-32 w-32',
};

const shapeClasses = {
  rounded: 'rounded-md',
  circle: 'rounded-full',
};

export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  size = 'md',
  shape = 'rounded',
  fallback,
  className,
  lazy = true,
  ...props
}) => {
  const [status, setStatus] = useState<ImageStatus>('loading');

  useEffect(() => {
    Promise.resolve().then(() => {
      if (!src) {
        setStatus(prev => prev !== 'error' ? 'error' : prev);
      } else {
        setStatus(prev => prev !== 'loading' ? 'loading' : prev);
      }
    });
  }, [src]);

  const handleLoad = () => {
    setStatus('loaded');
  };

  const handleError = () => {
    setStatus('error');
  }; 

  const finalSizeClass = sizeClasses[size as keyof typeof sizeClasses] ?? size;
  const finalShapeClass = shapeClasses[shape];

  const containerClasses = cn(
    'flex items-center justify-center bg-gray-200 dark:bg-gray-700 overflow-hidden',
    finalSizeClass,
    finalShapeClass,
    className
  );

  if (status === 'error') {
    return (
      <div className={containerClasses}>
        {fallback || <Icon icon="image" className="h-1/2 w-1/2 text-gray-400" />}
      </div>
    );
  }
  
  return (
    <div className={containerClasses}>
      {status === 'loading' && <Loading size="sm" />}
      <img
        src={src}
        alt={alt}
        loading={lazy ? 'lazy' : 'eager'}
        onLoad={handleLoad}
        onError={handleError}
        className={cn('object-cover', finalSizeClass, finalShapeClass, {
          'hidden': status !== 'loaded',
        })}
        {...props}
      />
    </div>
  );
};

Image.displayName = 'Image';
import React, { useCallback, useMemo } from 'react';
import { toast as toastify, type ToastOptions } from 'react-toastify';

type ToastVariant = 'success' | 'error' | 'warning' | 'info' | 'default';

interface ToastProps {
  variant?: ToastVariant;
  title: React.ReactNode;
  description?: React.ReactNode;
  duration?: number;
}

const toast = (props: ToastProps) => {
  const { variant = 'default', title, description, duration } = props;

  const titleStr = typeof title === 'string' ? title : '';
  const descStr = typeof description === 'string' ? description : '';

  const customToastId = `${variant}-${titleStr}-${descStr}`;

  const content = description ? (
    <div>
      <div style={{ fontWeight: 'bold' }}>{title}</div>
      <div>{description}</div>
    </div>
  ) : (
    title
  );

  const options: ToastOptions = {
    autoClose: duration ?? 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    // 🚨 A MÁGICA ACONTECE AQUI:
    toastId: customToastId,
  };

  switch (variant) {
    case 'success':
      toastify.success(content, options);
      break;
    case 'error':
      toastify.error(content, options);
      break;
    case 'warning':
      toastify.warn(content, options);
      break;
    case 'info':
      toastify.info(content, options);
      break;
    default:
      toastify(content, options);
      break;
  }
};

export function useToast() {
  const stableToast = useCallback((props: ToastProps) => toast(props), []);
  return useMemo(() => ({ toast: stableToast }), [stableToast]);
}
import React, { useState, useEffect } from 'react';

import { Icon, StandardIconName } from '../Icon';
import { Button, ButtonProps } from '../Button';
import { Modal } from '../Modal';
import { cn } from '../../utils';
import { TextArea } from '../TextArea';
import { Label } from '../Label';

export interface MessageBoxButtonConfig {
  id: string;
  label: string;
  variant?: ButtonProps['colorScheme'];
  icon?: StandardIconName;
}

export interface MessageBoxPromptConfig {
  label: string;
  required?: string | boolean;
}

export interface MessageBoxOptions {
  title: string;
  message: React.ReactNode;
  buttons: MessageBoxButtonConfig[];
  icon?: StandardIconName;
  iconVariant?: 'success' | 'error' | 'warning' | 'info';
  prompt?: MessageBoxPromptConfig;
}

interface MessageBoxProps extends MessageBoxOptions {
  isOpen: boolean;
  onClose: (result: { button: string | null; value: string | null }) => void;
}

const iconColorMap = {
  success: 'text-green-500',
  error: 'text-red-600',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
};

export const MessageBox: React.FC<MessageBoxProps> = ({
  isOpen,
  onClose,
  title,
  message,
  buttons,
  icon,
  iconVariant = 'info',
  prompt,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      Promise.resolve().then(() => {
        setInputValue(prev => prev !== '' ? '' : prev);
        setError(prev => prev !== null ? null : prev);
      });
    }
  }, [isOpen]);

  const handleClose = () => onClose({ button: null, value: null });

  return (
    <Modal isOpen={isOpen} onClose={handleClose} className="max-w-md" closeButton={false}>
      <Modal.Header>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="flex items-start space-x-4">
          {icon && (
            <div className="mx-auto flex h-12 w-12 flex-0 items-center justify-center rounded-full sm:mx-0 sm:h-10 sm:w-10">
              <Icon
                icon={icon}
                size="lg"
                className={cn(iconColorMap[iconVariant])}
                aria-hidden="true"
              />
            </div>
          )}
          <div className="flex-1 text-lg text-gray-600 dark:text-gray-400">
            {message}
          </div>
        </div>
        {prompt && (
          <div className="mt-4">
            <Label htmlFor="message-box-prompt" required={!!prompt.required}>
              {prompt.label}
            </Label>
            <TextArea
              id="message-box-prompt"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="mt-1"
            />
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
          </div>
        )}
      </Modal.Body>
      <Modal.Footer>
        {buttons.map(({ id, label, variant = 'outline', icon }) => (
          <Button
            key={id}
            colorScheme={variant}
            onClick={() => {
              if (prompt?.required && !inputValue.trim() && id !== 'cancel') {
                setError(typeof prompt.required === 'string' ? prompt.required : 'Este campo é obrigatório.');
                return;
              }
              onClose({ button: id, value: inputValue });
            }}>
            {icon && <Icon icon={icon} />}
            <span>{label}</span>
          </Button>
        ))}
      </Modal.Footer>
    </Modal>
  );
};
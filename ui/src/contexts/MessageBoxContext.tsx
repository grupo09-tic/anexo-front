import { useState, useCallback, createContext, useContext } from 'react';
import { BaseProviderProps } from '@front-end/common';
import { MessageBox, MessageBoxOptions } from '../components/MessageBox';

type MessageBoxResult = { button: string | null; value: string | null };
type ShowMessageBoxFn = (options: MessageBoxOptions) => Promise<MessageBoxResult>;

// 1. Criamos o contexto explicitamente tipado
const MessageBoxContext = createContext<ShowMessageBoxFn | undefined>(undefined);

export const MessageBoxProvider = ({ children }: BaseProviderProps) => {
  const [messageBoxState, setMessageBoxState] = useState<MessageBoxOptions | null>(null);
  const [resolver, setResolver] = useState<{
    resolve: (value: MessageBoxResult) => void;
  } | null>(null);

  const showMessageBox: ShowMessageBoxFn = useCallback((options) => {
    return new Promise((resolve) => {
      setMessageBoxState(options);
      setResolver({ resolve });
    });
  }, []);

  const handleClose = (result: MessageBoxResult) => {
    if (resolver) {
      resolver.resolve(result);
    }
    setMessageBoxState(null);
    setResolver(null);
  };

  return (
    <MessageBoxContext.Provider value={showMessageBox}>
      {children}
      {messageBoxState && (
        <MessageBox
          isOpen={!!messageBoxState}
          onClose={handleClose}
          {...messageBoxState}
        />
      )}
    </MessageBoxContext.Provider>
  );
};

// 2. Criamos o hook manualmente para garantir a tipagem e segurança
export const useMessageBox = () => {
  const context = useContext(MessageBoxContext);
  if (!context) {
    throw new Error('useMessageBox deve ser usado dentro de um MessageBoxProvider');
  }
  return context;
};
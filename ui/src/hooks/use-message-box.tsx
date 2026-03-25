import { useState, createContext, useContext, useCallback, ReactNode } from 'react';
import { MessageBox, MessageBoxOptions } from '../components/MessageBox';

type ShowMessageBoxFn = (
  options: MessageBoxOptions
) => Promise<string | null>;

const MessageBoxContext = createContext<ShowMessageBoxFn | undefined>(
  undefined
);

export const MessageBoxProvider = ({ children }: { children: ReactNode }) => {
  const [messageBoxState, setMessageBoxState] =
    useState<MessageBoxOptions | null>(null);
  const [resolver, setResolver] = useState<{
    resolve: (value: string | null) => void;
  } | null>(null);

  const showMessageBox: ShowMessageBoxFn = useCallback((options) => {
    return new Promise((resolve) => {
      setMessageBoxState(options);
      setResolver({ resolve });
    });
  }, []);

  const handleClose = (result: { button: string | null; value: string | null }) => {
    const buttonId = result.button;
    if (resolver) {
      resolver.resolve(buttonId);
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

export const useMessageBox = () => {
  const context = useContext(MessageBoxContext);
  if (context === undefined) {
    throw new Error(
      'useMessageBox deve ser usado dentro de um MessageBoxProvider'
    );
  }
  return context;
};
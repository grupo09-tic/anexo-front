import { createContext, useContext, ReactNode } from 'react';

export interface BaseProviderProps {
  children: ReactNode;
}

export function createContextWithHook<T>(contextName: string) {
  // Salva o *contexto* no objeto global para que ele não seja recriado quando o Vite recarregar o arquivo durante o desenvolvimento
  const globalKey = `__ANEXO_CONTEXT_${contextName}__`;
  
  if (!(globalKey in globalThis)) {
    (globalThis as any)[globalKey] = createContext<T | undefined>(undefined);
  }

  const Context = (globalThis as any)[globalKey];
  Context.displayName = contextName;

  // Cria o hook personalizado para o contexto
  const useContextHook = () => {
    const context = useContext(Context);
    if (context === undefined) {
      throw new Error(`use${contextName} deve ser usado dentro de um ${contextName}Provider`);
    }
    return context;
  };

  return {
    Context,
    useContextHook,
    Provider: Context.Provider,
  };
}
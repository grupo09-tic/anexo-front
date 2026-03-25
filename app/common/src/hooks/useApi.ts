import { useState, useCallback } from 'react';

interface UseApiReturn<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  request: (...args: any[]) => Promise<T | undefined>;
}

/**
 * Um hook customizado para encapsular a lógica de chamadas de API.
 * Ele gerencia os estados de carregamento, erro e dados, simplificando os componentes.
 *
 * @template T O tipo de dado esperado da resposta da API.
 * @param apiFunc A função assíncrona que realiza a chamada à API.
 * @returns Um objeto com o estado da chamada (`data`, `error`, `isLoading`) e a função `request` para dispará-la.
 */
export const useApi = <T>(
  apiFunc: (...args: any[]) => Promise<T>
): UseApiReturn<T> => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const request = useCallback(async (...args: any[]) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiFunc(...args);
      setData(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro inesperado.');
    } finally {
      setIsLoading(false);
    }
  }, [apiFunc]);

  return { data, error, isLoading, request };
};
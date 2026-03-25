import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Hook para debounce de valores
 * @param value Valor a ser debounced
 * @param delay Tempo de delay em milissegundos (padrão: 500ms)
 * @returns Valor após o debounce
 */
export function useDebounce<T>(value: T, delay = 500): T {
  // Estado para armazenar o valor debounced
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Configura o timeout para atualizar o valor debounced após o delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpa o timeout se o valor ou delay mudar antes do timeout ser acionado
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Hook para debounce de funções
 * @param fn Função a ser debounced
 * @param delay Tempo de delay em milissegundos (padrão: 500ms)
 * @param deps Dependências para recalcular a função (opcional)
 * @returns Função debounced
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  fn: T,
  delay = 500,
  _deps: any[] = []
): (...args: Parameters<T>) => void {
  const current = useRef<{
    fn: T;
    timer: ReturnType<typeof setTimeout> | null;
  }>({ fn, timer: null });

  // Memoriza a função mais recente
  useEffect(() => {
    current.current.fn = fn;
  }, [fn]);

   
  return useCallback(
    (...args: Parameters<T>) => {
      // Limpa o timeout anterior
      if (current.current.timer) {
        clearTimeout(current.current.timer);
      }

      // Configura um novo timeout
      current.current.timer = setTimeout(() => {
        current.current.fn(...args);
      }, delay);
    },
    [delay]
  );
}
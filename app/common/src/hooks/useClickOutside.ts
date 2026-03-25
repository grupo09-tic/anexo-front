import { useEffect, RefObject } from 'react';

/**
 * Hook para detectar cliques fora de um elemento
 * @param ref Referência do elemento a ser monitorado
 * @param handler Função a ser chamada quando ocorrer um clique fora do elemento
 * @param exceptionalRefs Referências de elementos que devem ser ignorados (opcional)
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T>,
  handler: (event: MouseEvent | TouchEvent) => void,
  exceptionalRefs: RefObject<HTMLElement>[] = []
): void {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      
      // Se o clique foi dentro do elemento de referência, não faz nada
      if (!ref.current || ref.current.contains(target)) {
        return;
      }
      
      // Se o clique foi dentro de algum dos elementos excepcionais, não faz nada
      for (const exceptionalRef of exceptionalRefs) {
        if (exceptionalRef.current && exceptionalRef.current.contains(target)) {
          return;
        }
      }
      
      // Chama o handler
      handler(event);
    };
    
    // Adiciona os event listeners
    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);
    
    // Remove os event listeners quando o componente é desmontado
    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, exceptionalRefs]);
}
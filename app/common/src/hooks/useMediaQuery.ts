import { useState, useEffect } from 'react';

/**
 * Hook para verificar se um media query corresponde
 * @param query Media query a ser verificada (ex: '(max-width: 768px)')
 * @returns boolean indicando se o media query corresponde
 */
export function useMediaQuery(query: string): boolean {
  // Estado para armazenar se o media query corresponde
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    // Cria o media query
    const media = window.matchMedia(query);
    
    // Função para atualizar o estado quando o media query muda
    const listener = (event: MediaQueryListEvent) => {
      setMatches(prev => prev !== event.matches ? event.matches : prev);
    };

    // Adiciona o listener para o evento change
    media.addEventListener('change', listener);

    // Remove o listener quando o componente é desmontado
    return () => {
      media.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
}

/**
 * Hook para verificar se a tela é mobile
 * @param breakpoint Breakpoint para considerar mobile (padrão: 768px)
 * @returns boolean indicando se a tela é mobile
 */
export function useIsMobile(breakpoint = 768): boolean {
  return useMediaQuery(`(max-width: ${breakpoint}px)`);
}

/**
 * Hook para verificar se a tela é tablet
 * @param minBreakpoint Breakpoint mínimo para considerar tablet (padrão: 768px)
 * @param maxBreakpoint Breakpoint máximo para considerar tablet (padrão: 1024px)
 * @returns boolean indicando se a tela é tablet
 */
export function useIsTablet(minBreakpoint = 768, maxBreakpoint = 1024): boolean {
  return useMediaQuery(
    `(min-width: ${minBreakpoint}px) and (max-width: ${maxBreakpoint}px)`
  );
}

/**
 * Hook para verificar se a tela é desktop
 * @param breakpoint Breakpoint para considerar desktop (padrão: 1024px)
 * @returns boolean indicando se a tela é desktop
 */
export function useIsDesktop(breakpoint = 1024): boolean {
  return useMediaQuery(`(min-width: ${breakpoint}px)`);
}

/**
 * Hook para verificar se o usuário prefere o tema escuro
 * @returns boolean indicando se o usuário prefere o tema escuro
 */
export function usePrefersDarkMode(): boolean {
  return useMediaQuery('(prefers-color-scheme: dark)');
}

/**
 * Hook para verificar se o usuário prefere reduzir o movimento
 * @returns boolean indicando se o usuário prefere reduzir o movimento
 */
export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
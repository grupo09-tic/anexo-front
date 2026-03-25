import React, { useState, useEffect } from 'react';
import { createContextWithHook, BaseProviderProps } from '@front-end/common';

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

// Criando o contexto e hook usando a função utilitária
const { Context: ThemeContext, useContextHook: useTheme } = createContextWithHook<ThemeContextType>('Theme');

interface ThemeProviderProps extends BaseProviderProps {
  defaultTheme?: Theme;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'light',
}) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // Verificar se há um tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    return savedTheme || defaultTheme;
  });

  useEffect(() => {
    // Salvar tema no localStorage quando mudar
    localStorage.setItem('theme', theme);
    
    // Aplicar classe ao elemento html
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Exportando o hook para uso nos componentes
export { useTheme };
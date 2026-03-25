import React from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { useTheme } from '../../contexts/ThemeContext';
import { ThemeContextType } from '../../contexts/ThemeContext';

export const ThemeToggle = () => {

  const { toggleTheme, theme } = useTheme() as ThemeContextType;

  return (
    <Button colorScheme="ghost" size="icon" aria-label="Trocar tema" onClick={toggleTheme}>
      <Icon icon={theme === 'light' ? "dark" : "light"} className="h-5 w-5" />
    </Button>
  );
};
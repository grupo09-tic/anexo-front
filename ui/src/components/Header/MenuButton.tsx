import React from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { useLayout } from "../../contexts/LayoutContext";
import { cn } from '../../utils';

export const MenuButton = () => {
  const { isSidebarCollapsed, toggleSidebar } = useLayout();
  const isSidebarOpen = !isSidebarCollapsed;

  return (
    <Button 
      colorScheme="ghost" 
      size="icon" 
      onClick={toggleSidebar}
      aria-label={isSidebarOpen ? "Fechar menu" : "Abrir menu"}
    >
      <div className={cn("transition-transform duration-200", isSidebarOpen && "rotate-90")}>
        <Icon icon="menu" className="h-6 w-6" />
      </div>
    </Button>
  );
};

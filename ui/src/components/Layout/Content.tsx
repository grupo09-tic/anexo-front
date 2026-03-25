import { ReactNode } from "react";
import { cn } from "../../utils";
import { useLayout } from "../../contexts/LayoutContext";

interface ContentProps {
  children: ReactNode;
  className?: string;
}

/**
 * Componente que envolve o conteúdo principal da página.
 * Ele se ajusta automaticamente com base no estado do sidebar (recolhido ou expandido).
 */
export const Content = ({ children, className }: ContentProps) => {
  const { isSidebarCollapsed } = useLayout();

  return (
    <div
      className={cn(
        'relative flex-1 transition-all duration-300',
        isSidebarCollapsed ? 'ml-20' : 'ml-64', // Ajusta a margem com base no estado do sidebar
        className
      )}>
      {children}
    </div>
  );
};

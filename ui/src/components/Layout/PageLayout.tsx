import { ReactNode } from "react";
import { cn } from "../../utils";
import { LayoutProvider } from "../../contexts/LayoutContext";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * Componente principal de layout que orquestra o Sidebar, Header e Content.
 * Ele gerencia o estado de recolhimento do sidebar e o fornece via contexto.
 */
export const PageLayout = ({ children, className }: PageLayoutProps) => {
  return (
    <LayoutProvider>
      <div className={cn('flex h-screen bg-gray-100 dark:bg-gray-900', className)}>
        {children}
      </div>
    </LayoutProvider>
  );
};

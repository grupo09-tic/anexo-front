import { ReactNode } from "react";
import { cn } from "../../utils";

interface ActionContainerProps {
  children: ReactNode;
  className?: string;
}

export const ActionContainer = ({ children, className }: ActionContainerProps) => {
  return (
    <div className={cn("flex items-center space-x-1", className)}>
      {children}
    </div>
  );
};
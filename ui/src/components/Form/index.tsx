import React from "react";
import { cn } from "../../utils";

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  fullHeight?: boolean;
}

export const Form = ({ children, className, fullHeight, ...props }: FormProps) => {
  return (
    <form
      className={cn(
        fullHeight && "flex flex-col flex-1 h-full min-h-0", 
        className
      )}
      {...props}
    >
      {children}
    </form>
  );
};
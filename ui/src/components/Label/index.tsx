import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../utils";

const labelVariants = cva(
  "mb-1 leading-none tracking-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
    colorScheme: {
        blue: "text-blue-600 dark:text-blue-600", 
        green: "text-green-600 dark:text-green-400",
        red: "text-red-600 dark:text-red-200",
        yellow: "text-yellow-500 dark:text-yellow-200",
        purple: "text-purple-600 dark:text-purple-300",
        orange: "text-orange-500 dark:text-orange-300",
        gray: "text-gray-700 dark:text-gray-300",
        link: "underline-offset-4 hover:underline text-blue-600 dark:text-blue-400",
      },
      size: {
        sm: "text-sm font-medium",
        md: "text-md font-medium",
        lg: "text-lg font-medium",
        xl: "text-3xl font-bold",
      },
    },
    defaultVariants: {
      colorScheme: "gray",
      size: "sm",
    },
  },
);

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants> & {
      required?: boolean; // Nova prop para indicar campo obrigatório
    }
>(({ className, required, children, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  >
    {children}
    {required && (
      <span className="ml-1 text-red-500 dark:text-red-400" aria-hidden="true">
        *
      </span>
    )}
  </LabelPrimitive.Root>
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };

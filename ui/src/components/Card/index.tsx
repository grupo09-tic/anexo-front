import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../utils";

const cardVariants = cva("text-gray-900 dark:text-gray-100 space-y-4", {
  variants: {
    variant: {
      default: "",
      subtle: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  mt?: number;
  mb?: number;
}

const marginTopMap: Record<number, string> = {
  0: 'mt-0', 1: 'mt-1', 2: 'mt-2', 3: 'mt-3', 4: 'mt-4', 6: 'mt-6', 8: 'mt-8',
};

const marginBottomMap: Record<number, string> = {
  0: 'mb-0', 1: 'mb-1', 2: 'mb-2', 3: 'mb-3', 4: 'mb-4', 6: 'mb-6', 8: 'mb-8',
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, mt, mb, ...props }, ref) => {

    const mtClass = mt !== undefined ? marginTopMap[mt] : '';
    const mbClass = mb !== undefined ? marginBottomMap[mb] : '';

    return (
      <div
        ref={ref}
        className={cn(
          cardVariants({ variant }),
          mtClass,
          mbClass,
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const cardTitleVariants = cva(
  "text-3xl p-4 font-semibold leading-none tracking-tight rounded-lg border shadow-sm",
  {
    variants: {
      variant: {
        default:
          "bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800",
        subtle: 
          "bg-gray-50 dark:bg-gray-900/50 border-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof cardTitleVariants> {}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, variant, ...props }, ref) => (
    <div>
      <h3 ref={ref} className={cn(cardTitleVariants({ variant, className }))} {...props}>
        {children}
      </h3>
    </div>
  )
);
CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "p-2 space-y-4 rounded-lg border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800",
      className
    )}
    {...props}
  />
));
CardContent.displayName = "CardContent";

const cardColVariants = cva("", {
  variants: {
    span: {
      1: "col-span-1", 2: "col-span-2", 3: "col-span-3", 
      4: "col-span-4", 5: "col-span-5", 6: "col-span-6",
    },
    defaultVariants: {
      span: 1, 
    },
  },
});

export interface CardColProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardColVariants> {}

const CardCol = React.forwardRef<HTMLDivElement, CardColProps>(
  ({ className, span, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardColVariants({ span }), className)}
      {...props}
    />
  )
);
CardCol.displayName = "CardCol";

export { Card, CardHeader, CardTitle, CardContent, CardCol };
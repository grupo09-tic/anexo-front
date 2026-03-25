import React, { useEffect, useRef } from "react";
import { Modal as ResponsiveModal } from "react-responsive-modal";
import { cva, type VariantProps } from "class-variance-authority";
import "react-responsive-modal/styles.css";
import { cn } from "../../utils";

const modalVariants = cva(
  "bg-white dark:bg-gray-800 text-left transition-all relative z-[100] rounded-lg shadow-2xl outline-none", 
  {
    variants: {
      size: {
        sm: "!max-w-sm",
        md: "!max-w-md",
        lg: "!max-w-lg",
        xl: "!max-w-xl",
        "2xl": "!max-w-2xl",
        "3xl": "!max-w-3xl",
        "4xl": "!max-w-4xl",
        "5xl": "!max-w-5xl",
        "6xl": "!max-w-6xl",
        "7xl": "!max-w-7xl",
        "8xl": "!max-w-8xl",
        "9xl": "!max-w-9xl",
        "10xl": "!max-w-10xl",
        "11xl": "!max-w-11xl",
        "12xl": "!max-w-12xl",
        full: "!h-full !max-w-none !rounded-none !m-0",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  },
);

export interface ModalProps extends VariantProps<typeof modalVariants> {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  hasTabs?: boolean;
  closeButton?: boolean;
  fixedTop?: boolean;
  topOffset?: string;
  closeIconColor?: string;
}

const Modal = ({
  isOpen,
  onClose,
  children,
  className,
  size,
  hasTabs = false,
  closeButton = true,
  fixedTop = false,
  topOffset = "80px",
  closeIconColor = "currentColor"
}: ModalProps) => {
  return (
    <ResponsiveModal
      open={isOpen}
      onClose={onClose}
      center={!fixedTop}
      closeOnOverlayClick={false}
      showCloseIcon={closeButton}
      animationDuration={200}
      styles={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          zIndex: 50,
          display: "flex",
          justifyContent: "center",
          alignItems: fixedTop ? "flex-start" : "center",
          padding: "20px",
          overflow: "hidden", 
        },
        modal: {
          display: "flex",
          flexDirection: "column",
          maxHeight: "90vh", 
          margin: 0,
          marginTop: fixedTop ? topOffset : 0,
          padding: 0,
          width: "100%", 
          backgroundColor: "transparent", 
          boxShadow: "none",
          borderRadius: "0.5rem",
        },
        modalContainer: {
            display: "flex",
            justifyContent: "center",
            alignItems: fixedTop ? "flex-start" : "center",
            height: "100%", 
            overflow: "hidden"
        },
        closeIcon: {
          stroke: closeIconColor, 
          fill: closeIconColor,   
        }
      }}
      classNames={{
        modal: cn(modalVariants({ size, className })),
      }}
    >
      {children}
    </ResponsiveModal>
  );
};

const ModalHeader = ({
  children,
  className,
}: React.HTMLAttributes<HTMLDivElement>) => (
  
  <div
    className={cn(
      "flex items-stretch shrink-0 justify-between rounded-t-lg border-b",
      "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800",
      className,
    )}
  >
    {children}
  </div>
);


const modalBodyVariants = cva(
  "w-full p-2 bg-white dark:bg-gray-800 flex flex-col flex-auto overflow-y-auto min-h-0", 
  {
    variants: {
      minHeight: {
        auto: "h-auto",
        sm: "h-[150px]", 
        md: "h-[300px]",  
        mdLg: "h-[440px]",   
        lg: "h-[600px]",      
        xl: "h-[720px]", 
        "2xl": "h-[850px]",   
        screen: "h-[80vh]",
      },
      scrollable: {
        true: "", 
        false: "!overflow-hidden",       
      }
    },
    defaultVariants: {
      minHeight: "auto",
      scrollable: true,
    },
  },
);

interface ModalBodyProps 
  extends React.HTMLAttributes<HTMLDivElement>, 
  VariantProps<typeof modalBodyVariants> {}

const ModalBody = ({
  children,
  className,
  minHeight,
  scrollable, 
  ...props
}: ModalBodyProps) => {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [children]);

  return (
    <div
      ref={bodyRef}
      className={cn(modalBodyVariants({ minHeight, scrollable, className }))}
      {...props}
    >
      {children}
    </div>
  );
};

const ModalFooter = ({
  children,
  className,
}: React.HTMLAttributes<HTMLDivElement>) => (
  
  <div
    className={cn(
      "p-2 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-2 shrink-0 bg-gray-50 dark:bg-gray-800 rounded-b-lg z-10",
      className,
    )}
  >
    {children}
  </div>
);


const modalTitleVariants = cva(
  "",
  {
    variants: {
      colorScheme: {
        blue: "text-white bg-blue-600 dark:bg-blue-700",
        green: "text-white bg-green-600 dark:bg-green-700",
        red: "text-white bg-red-600 dark:bg-red-700",
        yellow: "text-black bg-yellow-400 dark:bg-yellow-500",
        gray: "text-gray-800 bg-gray-50 dark:text-gray-100 dark:bg-gray-800",
      },
    },
    defaultVariants: { colorScheme: "blue" },
  },
);

const ModalTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement> &
    VariantProps<typeof modalTitleVariants>
>(({ className, colorScheme, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("uppercase flex-1 text-2xl p-4 font-semibold", modalTitleVariants({ colorScheme, className }))}
    {...props}
  />
));
ModalTitle.displayName = "ModalTitle";

Modal.Header = ModalHeader;
Modal.Title = ModalTitle;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export { Modal };
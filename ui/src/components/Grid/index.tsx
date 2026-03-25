import * as React from 'react';
import { cn } from '../../utils';

const gridColsMap: Record<number, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 7: 'lg:grid-cols-7', 8: 'lg:grid-cols-8',
  9: 'lg:grid-cols-9', 10: 'lg:grid-cols-10', 11: 'lg:grid-cols-11', 12: 'lg:grid-cols-12',
};

const colSpanMap: Record<number, string> = {
  1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4',
  5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 8: 'lg:col-span-8',
  9: 'lg:col-span-9', 10: 'lg:col-span-10', 11: 'lg:col-span-11', 12: 'lg:col-span-12',
};

const colAlignMap = {
  start: 'flex flex-col justify-start items-start',
  center: 'flex flex-col justify-center items-center',
  end: 'flex flex-col justify-end items-end',
};

const gapMap: Record<number, string> = {
  0: 'gap-0', 1: 'gap-1', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 6: 'gap-6', 8: 'gap-8',
};

const marginTopMap: Record<number, string> = {
  0: 'mt-0', 1: 'mt-1', 2: 'mt-2', 3: 'mt-3', 4: 'mt-4', 6: 'mt-6', 8: 'mt-8',
};

const marginBottomMap: Record<number, string> = {
  0: 'mb-0', 1: 'mb-1', 2: 'mb-2', 3: 'mb-3', 4: 'mb-4', 6: 'mb-6', 8: 'mb-8',
};

// --- INTERFACES ---

export interface GridMainProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  mt?: number;
  mb?: number;
}

export interface GridRowProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  variant?: 'grid' | 'flex';
  align?: 'start' | 'center' | 'end' | 'stretch';
  cols?: number;
  gap?: number;
  mt?: number;
  mb?: number;
}

export interface GridColsProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  cols?: number;
  align?: 'start' | 'center' | 'end';
}

// --- COMPONENTES ---

const GridMain = ({ children, className, mt, mb, ...props }: GridMainProps) => {
  const mtClass = mt !== undefined ? marginTopMap[mt] : '';
  const mbClass = mb !== undefined ? marginBottomMap[mb] : '';

  return (
    <div
      className={cn('w-full', mtClass, mbClass, className)}
      {...props}
    >
      {children}
    </div>
  );
};

const GridRow = React.forwardRef<HTMLDivElement, GridRowProps>(
  ({ className, variant = 'grid', align = 'start', cols, gap = 2, mt, mb, children, ...props }, ref) => {
    const gapClass = gapMap[gap] || 'gap-2';
    const mtClass = mt !== undefined ? marginTopMap[mt] : '';
    const mbClass = mb !== undefined ? marginBottomMap[mb] : '';

    const layoutClasses = variant === 'flex'
      ? 'flex flex-wrap'
      : `grid grid-cols-1 ${gridColsMap[cols || 12] || "lg:grid-cols-12"}`;

    const alignClass = variant === 'flex'
      ? (align === 'center' ? 'justify-center' : align === 'end' ? 'justify-end' : 'justify-start items-center')
      : (align === 'start' ? 'items-start' : align === 'center' ? 'items-center' : align === 'end' ? 'items-end' : 'items-stretch');

    return (
      <div
        ref={ref}
        className={cn(
          "w-full",
          layoutClasses,
          alignClass,
          gapClass,
          mtClass,
          mbClass,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
GridRow.displayName = 'GridRow';

const GridCols = React.forwardRef<HTMLDivElement, GridColsProps>(
  ({ className, cols = 1, align = 'start', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'col-span-1',
        colSpanMap[cols] || 'lg:col-span-1',
        align ? colAlignMap[align] : '',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
GridCols.displayName = 'GridCols';

export const Grid = Object.assign(GridMain, {
  Row: GridRow,
  Col: GridCols,
});
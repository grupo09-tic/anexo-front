import React from 'react';
import { cn } from '../../utils';

interface HeaderLayoutProps {
  className?: string;
  leftSlot?: React.ReactNode;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const HeaderLayout = ({ className, leftSlot, centerSlot, rightSlot }: HeaderLayoutProps) => {
  return (
    <header className={cn('sticky top-0 z-30 h-16 w-full border-b bg-white dark:bg-gray-950', className)}>
      <div className="flex h-full items-center justify-between px-4">
        <div className="flex items-center gap-4">{leftSlot}</div>
        <div className="flex items-center">{centerSlot}</div>
        <div className="flex items-center gap-4">{rightSlot}</div>
      </div>
    </header>
  );
};
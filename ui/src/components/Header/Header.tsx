import React from 'react';
import { HeaderLayout } from './HeaderLayout';
import { MenuButton } from './MenuButton';
import { HeaderLogo } from './HeaderLogo';
import { HeaderNotifications, NotificationItem } from './HeaderNotifications';
import { ThemeToggle } from './ThemeToggle'; 
import { HeaderProfile } from './HeaderProfile';

interface HeaderProps {
  className?: string;
  leftSlot?: React.ReactNode;
  centerSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  notifications?: NotificationItem[];
  isLoadingNotifications?: boolean;
}

export const Header = ({
  className,
  leftSlot,
  centerSlot,
  rightSlot,
  notifications = [],
  isLoadingNotifications = false,
}: HeaderProps) => {
  return (
    <HeaderLayout
      className={className}
      leftSlot={
        leftSlot ?? (
          <>
            <MenuButton />
            <HeaderLogo />
          </>
        )
      }
      centerSlot={centerSlot}
      rightSlot={
        rightSlot ?? (
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              <HeaderNotifications items={notifications} isLoading={isLoadingNotifications} />
              <ThemeToggle />
            </div>
            <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 hidden sm:block mx-2" />
            <HeaderProfile />
          </div>
        )
      }
    />
  );
};

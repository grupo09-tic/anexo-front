import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header, TooltipProvider, LayoutProvider } from '@front-end/ui'; 
import TenantSidebar from './TenantSidebar';

export default function TenantLayout() {
  return (
    <LayoutProvider>
      <TooltipProvider>
        <div className="flex flex-col h-screen w-full overflow-hidden bg-gray-50 dark:bg-gray-900">
          <Header />

          <div className="flex flex-1 overflow-hidden">
            <aside className="flex-none h-full"><TenantSidebar /></aside>
            <main className="flex-1 overflow-y-auto p-4 md:p-6"><Outlet /></main>
          </div>
        </div>
      </TooltipProvider>
    </LayoutProvider>
  );
}

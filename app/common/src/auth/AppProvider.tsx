import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, MessageBoxProvider, LayoutProvider } from '@front-end/ui';
import { AuthProvider } from './AuthContext';

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MessageBoxProvider>
          <LayoutProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </LayoutProvider>
        </MessageBoxProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}


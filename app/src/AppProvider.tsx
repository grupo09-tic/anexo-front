import { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, MessageBoxProvider, LayoutProvider } from "@front-end/ui";
import { AuthProvider } from "@front-end/common/src/auth/AuthContext";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <MessageBoxProvider>
          <AuthProvider>
            <LayoutProvider>{children}</LayoutProvider>
          </AuthProvider>
        </MessageBoxProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

import { 
  useEffect 
} from 'react';
import { 
  createContextWithHook, 
  BaseProviderProps 
} from '../contexts/BaseContext';
import { 
  useAuthStore 
} from './authStore';
import { 
  ApiErrorNavigator 
} from '../api/ApiErrorNavigator';

// Interface para o contexto de autenticação
interface AuthContextType {
  user: any;
  isAuthenticated: boolean;
  isLoading: boolean;
  permissions: string[];
  hasPermission: (permission: string) => boolean;
  login: (credentials: any) => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (credentials: any) => Promise<void>;
  updatePassword: (credentials: any) => Promise<void>;
};

// Criando o contexto e hook usando a função utilitária
const { 
  Context, 
  useContextHook, 
  Provider 
} = createContextWithHook<AuthContextType>('Auth');

export const AuthProvider = ({ children }: BaseProviderProps) => {
  const authState = useAuthStore();
  
  useEffect(() => {
    authState.initializeAuth();
  }, []);

  const contextValue: AuthContextType = {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading: authState.isLoading,
    permissions: authState.permissions,
    hasPermission: authState.hasPermission,
    login: authState.login,
    logout: authState.logout,
    forgotPassword: authState.forgotPassword,
    resetPassword: authState.resetPassword,
    updatePassword: authState.updatePassword,
  };

  return (
    <Provider value={contextValue}>
      <ApiErrorNavigator/>
      {children}
    </Provider>
  );
};

/**
 * Hook para acessar o contexto de autenticação.
 * Aqui injetamos a tipagem correta para sumir com o erro de "{} | null".
 */
export const useAuth = () => {
  const context = useContextHook();
  
  // Se o contexto for vazio ou nulo, forçamos a tipagem. 
  // Isso resolve o erro no ContratoFilter e em qualquer outro lugar.
  return context as AuthContextType;
};

/**
 * Hook legado para compatibilidade.
 */
export function useAuthActions() {
  // Agora que useAuth() retorna AuthContextType, esse destructuring funciona.
  const { 
    login, 
    logout, 
    forgotPassword, 
    resetPassword, 
    updatePassword 
  } = useAuth();

  return { 
    login, 
    logout, 
    forgotPassword, 
    resetPassword, 
    updatePassword 
  };
}
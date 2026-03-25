import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useAuth, findFirstAllowedRoute } from '@front-end/common';
import { loginSchema, type LoginFormData } from '@front-end/common';
import { Button, TextField, Icon, useMessageBox, Link, Checkbox, Card, CardTitle, CardContent, useToast } from '@front-end/ui';
import { tenantNavItems } from '../modules/layouts/TenantSidebar';
const logoPath = '/logos/logo_anexo.png';

interface AuthContextProps {
  login: (data: LoginFormData) => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

export default function LoginPage() {
  const auth = useAuth();

  if (!auth) {
    return null;
  }

  const { 
    login, 
    hasPermission 
  } = auth as AuthContextProps;

  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const showMessageBox = useMessageBox();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    schema: loginSchema,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('expired') === 'true') {
      showMessageBox({
        title: 'Sessão Expirada',
        message: 'Seu tempo de acesso acabou. Por favor, faça login novamente para continuar.',
        icon: 'info',
        iconVariant: 'warning',
        buttons: [{ id: 'ok', label: 'Entendi' }],
      });
      
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [showMessageBox]);

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);   

    const finalPayload = {
      ...data,
      rememberMe: rememberMe 
    };
    
    try {
      await login(finalPayload);
      
      const firstAllowedRoute = findFirstAllowedRoute(
        tenantNavItems, 
        hasPermission
      );

      navigate(firstAllowedRoute || '/tenant');

    } catch (error: any) {
      const isInactive = 
        error.code === 'INACTIVE_USER' || 
        error.message === 'Usuário inativo';
      
      const displayMessage = isInactive
        ? 'Sua conta está inativa. Por favor, contate o administrador do sistema.'
        : error.message || 'E-mail ou senha incorretos. Por favor, tente novamente.';

      showMessageBox({
        title: isInactive 
          ? 'Acesso Bloqueado' 
          : 'Falha na Autenticação',
        message: displayMessage,
        icon: 'error',
        iconVariant: 'error',
        buttons: [{ id: 'ok', label: 'OK' }],
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#006db0] via-[#00334f] to-[#001a29] py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="mb-10 w-full flex justify-center">
        <img 
          src={logoPath} 
          alt="Anexo Tecnologia Logo" 
          className="h-32 w-auto drop-shadow-2xl" 
        />
      </div>

      <Card className="w-full max-w-md shadow-2xl border-none border-t-4 border-b-4 border-[#ff1822] bg-transparent backdrop-blur-sm">        
        <CardTitle className="text-center text-2xl">
          SCQ Sistema de Controle de Questão
        </CardTitle>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <TextField
              id="email"
              label="E-mail"
              type="email"
              placeholder="Informe o seu e-mail"
              prefixIcon={<Icon icon="user" className="text-[#ff1822]" />}
              error={errors.email?.message}
              disabled={isLoading}
              {...register('email')}
            />
            
            <TextField
              id="password"
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              placeholder="Informe a sua senha"
              prefixIcon={<Icon icon="lock" className="text-[#ff1822]" />}
              suffixIcon={<Icon icon={showPassword ? 'eyeOff' : 'eye'} className="cursor-pointer text-gray-400 hover:text-[#00334f]" />}
              onSuffixIconClick={() => setShowPassword((prev) => !prev)}
              error={errors.senha?.message}
              disabled={isLoading}
              {...register('senha')}
            />
            
            <div className="flex items-center justify-between">
              <Checkbox
                id="rememberMe"
                label="Manter conectado"
                disabled={isLoading}
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <div className="text-sm">
                <Link 
                  to="/forgot-password" 
                  className="font-bold text-[#ff1822] hover:text-[#d3141d] transition-colors"
                >
                  Esqueceu sua senha?
                </Link>
              </div>
            </div>

            <Button
              type="submit"
              colorScheme={'red'}
              className="w-full" 
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <Icon icon="loading" className="mr-2 animate-spin" />
                  Autenticando...
                </div>
              ) : (
                'ENTRAR NO SISTEMA'
              )}
            </Button>
          </form>
        </CardContent>        
      </Card>

      <div className="mt-8 text-center space-y-2">
        <p className="text-[#d8d8d8] text-[10px] tracking-[0.3em] uppercase">
          © 2026 Anexo Tecnologia
        </p>
        <div className="h-1 w-12 bg-[#ff1822] mx-auto rounded-full opacity-50"></div>
      </div>
      
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form'; 
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, TextField, Icon, useToast } from '@front-end/ui';
import { Card, CardHeader, CardTitle, CardContent } from '@front-end/ui';

import { useAuthActions } from '../auth/AuthContext';
import { ResetPasswordFormData, resetPasswordSchema } from '../schemas';

export function ResetPasswordPage() {
  const { resetPassword } = useAuthActions();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(3); 
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get('token') || '';
  const email = queryParams.get('email') || '';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token,
      email,
    },
  });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (isSuccess && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (isSuccess && countdown === 0) {
      navigate('/login');
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isSuccess, countdown, navigate]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    setIsLoading(true);
    try {
      await resetPassword(data);
      setIsSuccess(true);
      toast({
        variant: 'success',
        title: 'Senha redefinida!',
        description: 'Sua senha foi alterada com sucesso.',
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro inesperado';
      toast({
        variant: 'error',
        title: 'Erro ao redefinir senha',
        description: message,
      });
      setIsLoading(false); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            Redefinir sua senha
          </CardTitle>
        </CardHeader>
        
        <div className="px-6 mb-4 text-center">
            {isSuccess ? (
                <div className="flex flex-col items-center space-y-2">
                    <div className="h-10 w-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <Icon icon="check" />
                    </div>
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">
                        Sucesso! Redirecionando em {countdown}s...
                    </p>
                </div>
            ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Crie uma nova senha para sua conta.
                </p>
            )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <TextField
              id="password"
              label="Nova Senha"
              type={showPassword ? 'text' : 'password'}
              placeholder="********"
              prefixIcon={<Icon icon="lock" />}
              suffixIcon={<Icon icon={showPassword ? 'eyeOff' : 'eye'} />}
              onSuffixIconClick={() => setShowPassword((prev) => !prev)}
              error={errors.password?.message}
              disabled={isLoading || isSuccess}
              {...register('password')}
            />

            <TextField
              id="confirmPassword"
              label="Confirme a Nova Senha"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="********"
              prefixIcon={<Icon icon="lock" />}
              suffixIcon={<Icon icon={showConfirmPassword ? 'eyeOff' : 'eye'} />}
              onSuffixIconClick={() => setShowConfirmPassword((prev) => !prev)}
              error={errors.confirmPassword?.message}
              disabled={isLoading || isSuccess} 
              {...register('confirmPassword')}
            />

            <Button 
                type="submit" 
                disabled={isLoading || isSuccess} 
                className="w-full"
                colorScheme={isSuccess ? "gray" : "green"}
            >
              {isLoading && <Icon icon="loading" className="mr-2 animate-spin" />}
              {isSuccess ? (
                'Senha Alterada'
              ) : isLoading ? (
                'Salvando...'
              ) : (
                'Salvar nova senha'
              )}
            </Button>
          </CardContent>
        </form>
      </Card>
    </div>
  );
}
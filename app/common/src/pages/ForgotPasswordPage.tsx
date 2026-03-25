import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, TextField, Card, CardTitle, CardContent, Icon, useToast } from '@front-end/ui';

import { useAuthActions } from '../auth/AuthContext';
import { ForgotPasswordFormData, forgotPasswordSchema } from '../schemas';

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuthActions();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    try {
      await forgotPassword(data.email);
      setIsSuccess(true);
      toast({
        variant: 'success',
        title: 'E-mail enviado',
        description: 'Se este e-mail estiver cadastrado, você receberá um link em breve.',
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Não foi possível enviar o e-mail.';
      toast({
        variant: 'error',
        title: 'Erro no processo',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Card className="w-full max-w-lg">
        <div className="text-center pt-6">
          <CardTitle>Recuperar Senha</CardTitle>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 px-6">
            {isSuccess 
              ? 'Verifique sua caixa de entrada' 
              : 'Digite seu e-mail para receber o link de redefinição.'}
          </p>
        </div>
        
        <CardContent>
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="flex justify-center">
                <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <Icon icon="check" />
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enviamos as instruções de recuperação para o seu e-mail. Não esqueça de verificar a pasta de spam.
              </p>
              <Button 
                onClick={() => navigate('/login')} 
                className="w-full" 
                colorScheme="blue"
              >
                Voltar para o Login
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-4">
              <TextField
                id="email"
                label="E-mail"
                type="email"
                placeholder="seu@email.com"
                autoComplete="email"
                error={errors.email?.message}
                disabled={isLoading}
                {...register('email')}
              />

              <Button 
                type="submit" 
                className="w-full" 
                colorScheme="green"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Icon icon="loading" className="mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  'Enviar Link'
                )}
              </Button>
              
              <div className="text-center text-sm">
                <Link 
                  to="/login" 
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:underline transition-colors font-medium"
                >
                  Voltar para o Login
                </Link>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, TextField, Icon, useToast, Card, CardTitle, CardContent } from '@front-end/ui';
import { useForm } from '../zod/useForm';
import { useAuthActions } from '../auth/AuthContext';
import { UpdatePasswordFormData, updatePasswordSchema } from '../schemas';

export function ChangePasswordPage() {
  const { updatePassword } = useAuthActions();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdatePasswordFormData>({
    schema: updatePasswordSchema,
  });

  const onSubmit = async (data: UpdatePasswordFormData) => {
    setIsLoading(true);

    try {
      await updatePassword(data);

      toast({
        variant: 'success',
        title: 'Senha alterada com sucesso!',
      });
      setTimeout(() => navigate('/tenant'), 2000);
    } catch (error: any) {
      toast({
        variant: 'error',
        title: 'Erro ao alterar senha',
        description: error.message || 'A senha atual pode estar incorreta. Tente novamente.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardTitle>
        Alterar sua Senha
      </CardTitle>

      <CardContent className="w-1/2">
        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="text-center text-gray-500 px-8 mt-2 text-sm">
            Para sua segurança, confirme sua senha atual.
          </div>

          <TextField
            id="currentPassword"
            label="Senha Atual"
            type={showCurrentPassword ? 'text' : 'password'}
            placeholder="Digite sua senha atual"
            prefixIcon={<Icon icon="lock" />}
            suffixIcon={<Icon icon={showCurrentPassword ? 'eyeOff' : 'eye'} className="cursor-pointer" />}
            onSuffixIconClick={() => setShowCurrentPassword((prev) => !prev)}
            error={errors.currentPassword?.message}
            disabled={isLoading}
            {...register('currentPassword')}
          />

          <TextField
            id="newPassword"
            label="Nova Senha"
            type={showNewPassword ? 'text' : 'password'}
            placeholder="Digite a nova senha"
            prefixIcon={<Icon icon="lock" />}
            suffixIcon={<Icon icon={showNewPassword ? 'eyeOff' : 'eye'} className="cursor-pointer" />}
            onSuffixIconClick={() => setShowNewPassword((prev) => !prev)}
            error={errors.newPassword?.message}
            disabled={isLoading}
            {...register('newPassword')}
          />

          <TextField
            id="confirmNewPassword"
            label="Confirme a Nova Senha"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Digite a nova senha novamente"
            prefixIcon={<Icon icon="lock" />}
            suffixIcon={<Icon icon={showConfirmPassword ? 'eyeOff' : 'eye'} className="cursor-pointer" />}
            onSuffixIconClick={() => setShowConfirmPassword((prev) => !prev)}
            error={errors.confirmNewPassword?.message}
            disabled={isLoading}
            {...register('confirmNewPassword')}
          />

          <Button
            type="submit"
            className="w-full mt-4"
            colorScheme="green"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <Icon icon="loading" className="mr-2 animate-spin" />
                Salvando...
              </div>
            ) : (
              'Salvar nova senha'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
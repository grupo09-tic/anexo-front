import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, getInitials, formatLastLogin } from '@front-end/common';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../DropdownMenu'; 
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Image } from '../Image';

export const HeaderProfile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button colorScheme="ghost" size="icon" className="relative h-10 w-10 rounded-full p-0">
          <Image
            src={user.avatar || undefined} 
            alt={user.nome} 
            shape="circle"
            size="h-10 w-10"
            fallback={
              <div className="flex h-full w-full items-center justify-center rounded-full bg-muted text-muted-foreground font-bold">
                {getInitials(user.nome)}
              </div>
            }
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 mt-2" align="end" forceMount>                      
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium leading-none">
              <span className="font-bold">Usuário:</span> {user.nome}
            </p>
            <p className="text-sm leading-none text-muted-foreground">
              <span className="font-bold">E-mail: </span>{user.email}
            </p>
            <p className="text-sm leading-none text-muted-foreground">
              <span className="font-semibold">Perfil:</span> {user.perfilUsuario?.nome || 'Sem perfil'}
            </p>
            <p className="text-sm leading-none text-muted-foreground">
              <span className="font-semibold">Último login:</span> {formatLastLogin(user.ultimoAcesso)}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 focus:text-red-600">
          <Icon icon="logout" className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
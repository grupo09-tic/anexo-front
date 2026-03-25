import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../DropdownMenu'; 
import { Button } from '../Button';
import { Icon } from '../Icon';

export interface NotificationItem {
  id: bigint | string | number;
  mensagem: string;
  dtInicio?: string | Date | null;
  dtTermino?: string | Date | null; 
}

interface Props {
  items: NotificationItem[];
  isLoading?: boolean;
}

export const HeaderNotifications = ({ items, isLoading }: Props) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button colorScheme="ghost" size="icon" className="relative">
        <Icon icon="notifications" />
        {!isLoading && items.length > 0 && (
          <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-950">
            {items.length > 9 ? '9+' : items.length}
          </span>
        )}
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-80 mt-2" align="end">
      <DropdownMenuLabel>Alertas</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <div className="max-h-[300px] overflow-y-auto">
        {isLoading ? (
          <div className="p-4 text-center text-sm text-gray-500">Carregando...</div>
        ) : items.length === 0 ? (
          <div className="p-4 text-center text-sm text-gray-500">Nenhum alerta ativo.</div>
        ) : (
          items.map((item) => (
            <DropdownMenuItem key={String(item.id)} className="flex flex-col items-start p-3 border-b last:border-0">
              <span className="text-xs text-muted-foreground mt-1">
                {item.dtInicio ? new Date(item.dtInicio).toLocaleDateString() : '-'}
              </span>
              <span className="font-medium text-sm">{item.mensagem}</span>
            </DropdownMenuItem>
          ))
        )}
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
);
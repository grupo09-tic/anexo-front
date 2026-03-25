import { useEffect, useState } from 'react';
import { Card, CardTitle, Label, MetricCard } from '@front-end/ui';
import { useAuth, PERMISSIONS } from '@front-end/common';
const logoPath = '/logos/logo_anexo.png';

import { DashboardService } from '../services/dashboard.service';
import { ClienteService } from '../services/cliente.service';
import { CidadeService, UsuarioService, ApiKeyService } from '../services';

export default function TenantHome() {
  const authContext = useAuth() as any;
  const hasPermission = authContext?.hasPermission || (() => false);

  // Permissões apenas para os cards que existem no menu atual
  const canViewClientes = hasPermission(PERMISSIONS.CLIENTE.LIST);
  const canViewCidades = hasPermission(PERMISSIONS.CIDADE.LIST);
  const canViewUsuarios = hasPermission(PERMISSIONS.USUARIO.LIST);
  const canViewApiKeys = hasPermission(PERMISSIONS.API_KEY.LIST);

  const canViewAny = [canViewClientes, canViewCidades, canViewUsuarios, canViewApiKeys].some(Boolean);

  const [stats, setStats] = useState({
    clients: 0,
    licenses: 0,
    projects: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await DashboardService.getSummary();
        if (response.success) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Erro ao carregar estatísticas:", error);
      } finally {
        setLoading(false);
      }
    };

    if (canViewAny) {
      fetchStats();
    } else {
      setLoading(false);
    }
  }, [canViewAny]);

  return (
    <Card>
      <CardTitle>
        <div className="flex items-center space-x-4">
          <img src={logoPath} alt="Anexo Tecnologia" className="h-20 w-auto" />
          <div>
            <Label size={"xl"}>Painel de Gestão</Label><br/>
            <Label size={"xl"}>Overview do sistema</Label>
          </div>
        </div>
      </CardTitle>

      {!canViewAny ? (
        // Se não tem permissão para nenhum card, mostra a mensagem de boas-vindas
        <div className="p-12 text-center text-slate-500 flex flex-col items-center">
          <Label size="lg" className="mb-2 font-medium">Bem-vindo ao Sistema</Label>
          <span className="text-sm">Utilize o menu lateral para navegar pelas rotinas disponíveis para o seu perfil.</span>
        </div>
      ) : (
        // Se tem permissão para pelo menos um, mostra o grid com os cards permitidos
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {canViewClientes && (
            <MetricCard label="Clientes" value={stats.clients} icon="user" color="blue" loading={loading} />
          )}
          {canViewApiKeys && (
            <MetricCard label="Chaves API" value={stats.licenses} icon="key" color="purple" loading={loading} />
          )}
          {canViewAny && (
             <MetricCard label="Projetos" value={stats.projects} icon="cidade" color="green" loading={loading} />
          )}
        </div>
      )}
    </Card>
  );
}

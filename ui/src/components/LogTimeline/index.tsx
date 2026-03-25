import { formatDateTime } from '@front-end/common';
import { PlusCircle, Edit, Trash2, Clock, User, Loader2 } from 'lucide-react';

export interface LogTimelineItem {
  key: bigint;
  acao?: string;
  dataHora: Date;
  descricao: string;
  usuario?: string;
}

export interface LogTimelineProps {
  data?: LogTimelineItem[];
  isLoading?: boolean;
  loadingText?: string;
}

const LogTimeline = ({ 
  data = [], 
  isLoading = false, 
  loadingText = "Carregando histórico...",
}: LogTimelineProps) => {
  
  const actionStyles: Record<string, any> = {
    inserir: {
      icon: PlusCircle,
      bg: 'bg-green-100 dark:bg-green-900/30',
      text: 'text-green-600 dark:text-green-400',
      label: 'Inserção',
    },
    editar: {
      icon: Edit,
      bg: 'bg-yellow-100 dark:bg-yellow-900/30',
      text: 'text-yellow-600 dark:text-yellow-400',
      label: 'Alteração',
    },
    excluir: {
      icon: Trash2,
      bg: 'bg-red-100 dark:bg-red-900/30',
      text: 'text-red-600 dark:text-red-400',
      label: 'Exclusão',
    },
    default: {
      icon: Clock,
      bg: 'bg-gray-100 dark:bg-gray-800',
      text: 'text-gray-600 dark:text-gray-400',
      label: 'Evento',
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12 gap-3 text-gray-500">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm font-medium">{loadingText}</span>
      </div>
    );
  }
 
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-gray-400">
        <Clock className="w-8 h-8 mb-2 opacity-20" />
        <p className="text-sm">Nenhuma alteração registrada até o momento.</p>
      </div>
    );
  }

  return (
    <div className="relative border-l-2 border-gray-200 dark:border-slate-700 ml-4">
      {data.map((item) => {
        const acaoKey = item.acao?.toLowerCase() || 'default';
        const style = actionStyles[acaoKey] || actionStyles.default;
        const Icon = style.icon;

        return (
          <div key={item.key.toString()} className="mb-4 ml-8 last:mb-2 relative group">
            <span className={`absolute -left-[45px] flex items-center justify-center w-8 h-8 rounded-full ring-4 ring-white dark:ring-slate-900 transition-all shadow-sm ${style.bg}`}>
              <Icon className={`w-4 h-4 ${style.text}`} />
            </span>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${style.bg} ${style.text}`}>
                {style.label}
              </span>
              <time className="text-xs font-medium text-gray-400 dark:text-slate-500">
                {formatDateTime(item.dataHora)}
              </time>
              <div className="p-1 bg-gray-100 dark:bg-slate-700 rounded-full">
                <User className="w-3 h-3 text-gray-500 dark:text-slate-400" />
              </div>
              <span className="text-xs font-semibold text-gray-600 dark:text-slate-400">
                {item.usuario || 'Sistema'}
              </span>
            </div>

            <div className="bg-white dark:bg-slate-800/40 p-2 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm group-hover:border-gray-200 dark:group-hover:border-slate-700 transition-all">
              <p className="text-sm text-gray-700 dark:text-slate-300 leading-relaxed">
                {item.descricao}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export { LogTimeline };
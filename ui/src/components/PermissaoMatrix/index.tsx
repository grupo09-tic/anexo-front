import { useState, useEffect } from 'react';
import { Icon, cn, SplitTable } from '@front-end/ui'; 
import { PermissaoMatrixData, RotinaUI } from '@front-end/common';

interface PermissaoMatrixProps {
  data: PermissaoMatrixData;
  onToggle: (rotinaId: string, acaoId: string) => void;
  disabled?: boolean;
}

export function PermissaoMatrix({ data, onToggle, disabled = false }: PermissaoMatrixProps) {
  const [selectedRotinaId, setSelectedRotinaId] = useState<string | null>(null);

  useEffect(() => {
    if (data && data.length > 0) {
      const firstId = data[0].id.toString();
      Promise.resolve().then(() => {
        setSelectedRotinaId(prev => prev !== firstId && !prev ? firstId : prev);
      });
    }
  }, [data]);

  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-gray-500 text-center border border-gray-200 rounded-lg bg-gray-50">
        Nenhuma permissão disponível para configuração.
      </div>
    );
  }

  return (
    <SplitTable<RotinaUI>
      items={data}
      keyExtractor={(r) => r.id}
      selectedId={selectedRotinaId}
      onSelect={(r) => setSelectedRotinaId(r.id)}
      masterTitle="Rotinas / Módulos"
      className="min-h-[400px]"
      
      renderMasterItem={(rotina, isSelected) => {
        const activeCount = rotina.acoes.filter(a => a.checked).length;
        return (
          <div className="flex justify-between items-center w-full">
            <span className={cn(isSelected ? "text-blue-700" : "")}>{rotina.nome}</span>
            {activeCount > 0 && (
              <span className={cn(
                "ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full",
                isSelected ? "bg-blue-100 text-blue-800" : "bg-gray-200 text-gray-600"
              )}>
                {activeCount}
              </span>
            )}
          </div>
        );
      }}

      renderDetailHeader={() => (
        <>
          <div className="w-24 px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider border-r border-gray-200 text-center">
            Status
          </div>
          <div className="flex-1 px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
            Descrição da Permissão
          </div>
        </>
      )}

      renderDetailContent={(activeRotina) => {
        if (!activeRotina) return <EmptyState />;
        if (activeRotina.acoes.length === 0) return <NoActionsState />;

        return (
          <table className="min-w-full divide-y divide-gray-200">
            <tbody className="divide-y divide-gray-200">
              {activeRotina.acoes.map((acao) => (
                <tr 
                  key={`${activeRotina.id}-${acao.id}`}
                  onClick={() => !disabled && onToggle(activeRotina.id, acao.id)}
                  className={cn(
                    "transition-colors cursor-pointer group",
                    disabled ? "cursor-not-allowed opacity-60" : "hover:bg-blue-50"
                  )}
                >
                  <td className="w-24 px-4 py-3 whitespace-nowrap text-center border-r border-gray-100 bg-gray-50/30 group-hover:bg-blue-50/50">
                    <div className="flex justify-center items-center">
                      {acao.checked ? (
                        <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
                          <Icon icon="check" className="w-5 h-5 text-green-600" />
                        </div>
                      ) : (
                        <div className="h-8 w-8 rounded-full bg-gray-100 group-hover:bg-white flex items-center justify-center">
                          <Icon icon="close" className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                  </td>
                  
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 font-medium group-hover:text-blue-700">
                    {acao.nome}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        );
      }}
    />
  );
}

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-2 py-20">
    <Icon icon="settings" className="w-6 h-6" />
    <span>Selecione uma rotina ao lado para configurar.</span>
  </div>
);

const NoActionsState = () => (
  <div className="px-6 py-8 text-center text-sm text-gray-400 italic">
    Nenhuma ação configurável para esta rotina.
  </div>
);
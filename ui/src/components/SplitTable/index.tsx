import React from 'react';
import { cn } from '../../utils';

export interface SplitTableProps<T> {
  items: T[]; 
  keyExtractor: (item: T) => string; 
  
  masterTitle: string;
  renderMasterItem: (item: T, isSelected: boolean) => React.ReactNode;
  onSelect: (item: T) => void;
  selectedId: string | null;

  renderDetailHeader: () => React.ReactNode;
  renderDetailContent: (selectedItem: T | undefined) => React.ReactNode;
  
  className?: string;
}

export function SplitTable<T>({
  items,
  keyExtractor,
  masterTitle,
  renderMasterItem,
  onSelect,
  selectedId,
  renderDetailHeader,
  renderDetailContent,
  className
}: SplitTableProps<T>) {
  
  // Encontra o item selecionado baseado no ID
  const activeItem = items.find(item => keyExtractor(item) === selectedId);

  return (
    <div className={cn("flex h-[500px] border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm", className)}>
      
      {}
      <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
        <div className="px-4 py-3 border-b border-gray-200 bg-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
          {masterTitle}
        </div>
        
        <div className="overflow-y-auto flex-1">
          <table className="min-w-full">
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => {
                const id = keyExtractor(item);
                const isSelected = id === selectedId;

                return (
                  <tr 
                    key={id} 
                    onClick={() => onSelect(item)}
                    className={cn(
                      "cursor-pointer transition-colors",
                      isSelected 
                        ? "bg-white border-l-4 border-l-blue-600 shadow-sm" 
                        : "border-l-4 border-l-transparent hover:bg-gray-100 hover:border-l-gray-300"
                    )}
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-700 w-full">
                      {renderMasterItem(item, isSelected)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {}
      <div className="w-2/3 flex flex-col bg-white">
        <div className="border-b border-gray-200 bg-gray-100 flex shrink-0">
           {renderDetailHeader()}
        </div>
        
        <div className="p-0 overflow-y-auto flex-1">
           {renderDetailContent(activeItem)}
        </div>
      </div>
    </div>
  );
}
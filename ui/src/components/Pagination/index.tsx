import React, { useEffect } from 'react';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Select } from '../Select';
import { cn } from '../../utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
  showPageSizeSelector?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  showPageSizeSelector = true,
}) => {
  // Ajuste de segurança: Se a página atual estourar o limite após filtrar/mudar tamanho, voltamos pra 1
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      onPageChange(1);
    }
  }, [currentPage, totalPages, onPageChange]);

  // Cálculo protegido para não mostrar "Mostrando 11 a 5 de 5" se a página estiver desincronizada
  const safeCurrentPage = Math.min(currentPage, totalPages > 0 ? totalPages : 1);
  
  const startItem = totalItems > 0 
    ? Math.min((safeCurrentPage - 1) * pageSize + 1, totalItems) 
    : 0;
    
  const endItem = Math.min(safeCurrentPage * pageSize, totalItems);

  if (totalItems === 0) {
    return null;
  }

  const hasPrevPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  return (
    <div className="flex items-center justify-between border-gray-200 bg-white p-2 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-1 items-center justify-between">
        
        {/* Texto de Informação */}
        <div>
          <p className="text-sm text-gray-700 dark:text-gray-300 p-1">
            Mostrando <span className="font-medium">{startItem}</span> a{' '}
            <span className="font-medium">{endItem}</span> de{' '}
            <span className="font-medium">{totalItems}</span> resultados
          </p>
        </div>

        {/* Controles da Direita */}
        <div className="flex items-center space-x-2">

          {/* Seletor de Itens por Página */}
          {showPageSizeSelector && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
                Itens por página:
              </span>
              {/* Adicionado width fixo (w-[70px]) para garantir que o Select não colapse no Flex */}
              <div className="w-[80px]">
                <Select
                  name="pageSize"
                  value={pageSize.toString()}
                  onChange={(e) => {
                    const newSize = Number(e.target.value);
                    onPageSizeChange(newSize);
                    // Opcional: Forçar volta para página 1 ao mudar tamanho, 
                    // caso o useEffect acima não seja suficiente ou o backend exija.
                    if (currentPage !== 1) onPageChange(1);
                  }}
                  options={pageSizeOptions.map((size) => ({
                    value: size.toString(),
                    label: size.toString(),
                  }))}
                />
              </div>
            </div>
          )}

          {/* Botões de Navegação md: 'h-8 px-2 text-sm', */}
          <nav
            className="relative h-8 z-0 inline-flex -space-x-px rounded-md shadow-sm"
            aria-label="Pagination"
          >
            <Button
              colorScheme="outline"
              size="icon"
              className={cn("h-8 rounded-l-md rounded-r-none", hasPrevPage ? "cursor-pointer" : "opacity-50 cursor-not-allowed")}
              onClick={() => hasPrevPage && onPageChange(currentPage - 1)}
              disabled={!hasPrevPage}
            >
              <Icon icon="chevronLeft" />
            </Button>
            
            <span className="relative inline-flex items-center border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300">
              {currentPage} / {totalPages}
            </span>
            
            <Button
              colorScheme="outline"
              size="icon"
              className={cn("h-8 rounded-l-none rounded-r-md", hasNextPage ? "cursor-pointer" : "opacity-50 cursor-not-allowed")}
              onClick={() => hasNextPage && onPageChange(currentPage + 1)}
              disabled={!hasNextPage}
            >
              <Icon icon="chevronRight" />
            </Button>
          </nav>
        </div>
      </div>
    </div>
  );
};
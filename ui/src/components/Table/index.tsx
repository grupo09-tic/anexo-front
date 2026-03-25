import React, { useState, useEffect } from "react";
import { Icon } from "../Icon";
import { Loading } from "../Loading";
import { cn } from "../../utils";
import { Pagination } from "../Pagination";

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  render?: (item: T) => React.ReactNode;
  sortable?: boolean;
  width?: string | number;
  className?: string;
}

export interface SortConfig {
  key: string;
  direction: "asc" | "desc";
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number | bigint;
  actions?: (item: T) => React.ReactNode;
  onSort?: (key: string) => void;
  sortConfig?: SortConfig;
  isLoading?: boolean;
  loadingText?: string;
  emptyStateMessage?: string;
  pagination?: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    goToPage: (page: number) => void;
    setPageSize: (size: number) => void;
    showPageSizeSelector: boolean;
  };
  highlightedId?: string | number | null;
  rowClassName?: (item: T) => string;
  scrollable?: boolean;
}

export function Table<T extends { id: string | number | bigint }>({
  columns,
  data,
  keyExtractor,
  actions,
  onSort,
  sortConfig,
  isLoading = false,
  loadingText = "Carregando...",
  emptyStateMessage = "Nenhum dado encontrado.",
  pagination,
  highlightedId,
  rowClassName,
  scrollable = false,
}: TableProps<T>) {
  const [internalHighlightedId, setInternalHighlightedId] = useState<string | number | null | undefined>(null);

  const getAlignmentClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "center": return "text-center";
      case "right": return "text-right";
      default: return "text-left";
    }
  };

  useEffect(() => {
    if (highlightedId) {
      Promise.resolve().then(() => {
        setInternalHighlightedId(prev => prev !== highlightedId ? highlightedId : prev);
      });

      const timer = setTimeout(() => {
        setInternalHighlightedId(prev => prev !== null ? null : prev);
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [highlightedId, data]);

  return (
    <div className="min-w-full h-max bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden flex flex-col border border-gray-200 dark:border-gray-700">
      <div
        className={cn(
          "overflow-x-auto flex-grow w-full",
          scrollable && "max-h-[450px] overflow-y-auto custom-scrollbar"
        )}
      >
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 table-auto border-collapse">
          <thead className={cn(
            "bg-gray-50 dark:bg-gray-900/50",
            scrollable && "sticky top-0 z-20"
          )}>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  style={{ width: col.width }}
                  className={cn(
                    "px-3 py-2 text-xs font-semibold uppercase tracking-wider",
                    "text-gray-600 dark:text-gray-400",
                    "bg-gray-300 dark:bg-gray-900",
                    getAlignmentClass(col.align),
                    col.sortable && "cursor-pointer hover:bg-gray-400 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-colors",
                    col.className
                  )}
                  onClick={() => col.sortable && onSort && onSort(col.key)}
                >
                  <div className={cn(
                    "flex items-center gap-2",
                    col.align === "center" && "justify-center",
                    col.align === "right" && "justify-end"
                  )}>
                    {col.header}
                    {col.sortable && sortConfig?.key === col.key && (
                      <span className="text-gray-400 dark:text-gray-500">
                        <Icon icon={sortConfig.direction === "asc" ? "up" : "down"} className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                </th>
              ))}
              {actions && (
                <th
                  scope="col"
                  className="px-4 py-2 w-24 sticky right-0 top-0 z-30 bg-gray-300 dark:bg-gray-900"
                ></th>
              )}
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="h-32 text-center">
                  <Loading text={loadingText} />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="h-32 text-center text-sm text-gray-500 dark:text-gray-400">
                  {emptyStateMessage}
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={keyExtractor(item).toString()}
                  className={cn(
                    'transition-colors duration-200 group border-b border-gray-200 dark:border-gray-700',
                    internalHighlightedId == item.id
                      ? 'bg-blue-50 dark:bg-blue-900/30'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700',
                    rowClassName && rowClassName(item)
                  )}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        "px-3 py-1 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300",
                        getAlignmentClass(col.align)
                      )}
                    >
                      {col.render ? col.render(item) : (item as any)[col.key]}
                    </td>
                  ))}
                  {actions && (
                    <td className="sticky right-0 z-10 p-0 align-middle w-px whitespace-nowrap border-b border-gray-200 dark:border-gray-700">
                      <div className={cn(
                        "flex items-center justify-end h-full min-h-[inherit] px-2 py-1 gap-1 duration-200",
                        "transition-all",
                        "bg-white dark:bg-gray-800",
                        "group-hover:bg-gray-100 dark:group-hover:bg-gray-700",
                        "shadow-[-12px_0_15px_-4px_rgba(255,255,255,1)] dark:shadow-[-12px_0_15px_-4px_rgba(31,41,55,1)]",
                        "group-hover:shadow-[-12px_0_15px_-4px_#f3f4f6] dark:group-hover:shadow-[-12px_0_15px_-4px_#374151]"
                      )}>
                        {actions(item)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <Pagination
            {...pagination}
            onPageChange={pagination.goToPage}
            onPageSizeChange={pagination.setPageSize}
          />
        </div>
      )}
    </div>
  );
}
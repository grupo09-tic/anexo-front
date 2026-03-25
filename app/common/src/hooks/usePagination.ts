import { useState, useMemo, useCallback } from 'react';

export interface UsePaginationOptions {
  initialPage?: number;
  initialPageSize?: number;
  initialSortField?: string;
  initialSortDirection?: 'asc' | 'desc';
  showPageSizeSelector?: boolean;
}

export function usePagination({
  initialPage = 1,
  initialPageSize = 20,
  initialSortField = 'id',
  initialSortDirection = 'asc',
  showPageSizeSelector = true,
}: UsePaginationOptions = {}) {
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSizeState] = useState(initialPageSize);
  const [sortField, setSortField] = useState(initialSortField);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(initialSortDirection);

  const totalPages = useMemo(() => {
    return Math.ceil(totalItems / pageSize);
  }, [totalItems, pageSize]);

  const goToPage = useCallback((page: number) => {
    const newPage = Math.max(1, Math.min(page, totalPages || 1));
    setCurrentPage(newPage);
  }, [totalPages]);

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setCurrentPage(1); // Reset to first page when page size changes
  }, []);

  const handleSort = useCallback((field: string) => {
    const isAsc = sortField === field && sortDirection === 'asc';
    setSortDirection(isAsc ? 'desc' : 'asc');
    setSortField(field);
    setCurrentPage(1); // Reset to first page when sorting changes
  }, [sortField, sortDirection]);

  return {
    // Pagination state
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    // Pagination setters
    setTotalItems,
    goToPage,
    setPageSize,
    showPageSizeSelector,
    // Sort state
    sortField,
    sortDirection,
    // Sort setters
    handleSort,
  };
}
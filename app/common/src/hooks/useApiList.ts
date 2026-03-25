import { useState, useCallback, useEffect, useRef } from 'react';
import { usePagination } from './usePagination';
import type { UsePaginationOptions } from './usePagination';

interface PaginatedResponse<T> {
  data: T[];
  pagination?: {
    totalItems: number;
  };
}

type ApiService<T, P> = (params: P) => Promise<PaginatedResponse<T>>;

interface UseApiListOptions<F> {
  initialFilters: F;
  paginationOptions?: UsePaginationOptions & { initialPageSize?: number };
  fetchOnMount?: boolean;
  initialPageSize?: number;       
  showPageSizeSelector?: boolean; 
}

interface ApiParams {
  page?: number;
  limit?: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: any;
}

export function useApiList<T, F extends object>(
  apiService: ApiService<T, ApiParams>,
  options: UseApiListOptions<F>
) {
  const { 
    initialFilters, 
    paginationOptions, 
    fetchOnMount = true,
    initialPageSize,      
    showPageSizeSelector  
  } = options;

  const [list, setList] = useState<T[]>([]);
  const [loading, setLoading] = useState(fetchOnMount);
  const [filters, _setFilters] = useState<F>(initialFilters);
  const filtersRef = useRef<F>(initialFilters);

  const setFilters = useCallback((newFilters: F | ((prev: F) => F)) => {
    _setFilters((prev) => {
      const next = typeof newFilters === 'function' 
        ? (newFilters as (prev: F) => F)(prev) 
        : newFilters;
      filtersRef.current = next; 
      return next;
    });
  }, []);

  const [hasSearched, setHasSearched] = useState(fetchOnMount);

  const pagination = usePagination({
    ...paginationOptions,
    initialPageSize: initialPageSize ?? paginationOptions?.initialPageSize ?? 20
  });

  const fetchData = useCallback(async (overrideFilters?: F) => {
    setLoading(true);
    try {
      const filtersToUse = overrideFilters || filtersRef.current;

      const cleanedFilters = Object.entries(filtersToUse).reduce((acc, [key, value]) => {
        if (value !== '' && value !== undefined && value !== null && (!Array.isArray(value) || value.length > 0)) {
          acc[key] = value;
        }
        return acc;
      }, {} as Record<string, any>);

      const params: ApiParams = {
        ...cleanedFilters,
        page: pagination.currentPage,
        limit: pagination.pageSize,
        sortField: pagination.sortField,
        sortOrder: pagination.sortDirection,
      };

      const response = await apiService(params);
      setList(response.data);

      if (response.pagination && typeof response.pagination.totalItems === 'number') {
        pagination.setTotalItems(response.pagination.totalItems);
      }
    } catch (error) {
      console.error('Falha ao buscar dados da API:', error);
      setList([]);
      pagination.setTotalItems(0);
    } finally {
      setLoading(false);
    }
  }, [
    apiService,
    pagination.currentPage,
    pagination.pageSize,
    pagination.sortField,
    pagination.sortDirection,
  ]);

  useEffect(() => {
    if (!hasSearched) return;
    fetchData();
  }, [hasSearched, fetchData]);

  const onSearch = (newFilters?: F) => { 
    if (newFilters) {
        filtersRef.current = newFilters;
        _setFilters(newFilters);
    }

    setHasSearched(true);
    
    if (pagination.currentPage !== 1) {
      pagination.goToPage(1); 
    } else {
      fetchData(newFilters); 
    }
  };

  return { 
      list, 
      loading, 
      filters, 
      setFilters, 
      pagination: {
        ...pagination,
        showPageSizeSelector: showPageSizeSelector ?? true 
      }, 
      onSearch, 
      refetch: fetchData,
      hasSearched 
  };
}
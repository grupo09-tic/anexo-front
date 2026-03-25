export interface ApiListResponse<T> {
  status: string;
  message: string;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;  
  };
  erros: {
    code: string;
    message: string;
    details: string;
  }
}

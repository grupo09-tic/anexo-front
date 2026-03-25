export interface ApiError {
  response?: {
    data?: {
      error?: {
        message?: string;
      };
    };
  };
}
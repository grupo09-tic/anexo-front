import type { AxiosProgressEvent } from 'axios';

// Define o tipo para a função de callback de progresso de upload da API.
export type ApiUploadProgress = (progressEvent: AxiosProgressEvent) => void;

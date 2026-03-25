import { apiClient } from '../api/apiClient'; 

export interface EnderecoViaCep {
    cep: string;
    logradouro: string;
    bairro: string;
    cidade: string;
    uf: string;
    ibge: string; 
}

export interface DadosCnpj {
    cnpj: string;
    razaoSocial: string;
    nomeFantasia: string | null;
    cep: string;
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    uf: string;
    email?: string | null;
    telefone?: string | null;
    cidadeIbge?: number | string;
}

export const UtilsService = {
    async getCep(cep: string): Promise<EnderecoViaCep | null> {
        try {
            const cleanCep = cep.replace(/\D/g, '');
            if (cleanCep.length !== 8) return null;

            const response = await apiClient.get<any>(`/utils/cep/${cleanCep}`);
            return response.data?.data || response.data; 
        } catch (error) {
            return null;
        }
    },

    async getCnpj(cnpj: string): Promise<DadosCnpj | null> {
        try {
            const cleanCnpj = cnpj.replace(/\D/g, '');
            if (cleanCnpj.length !== 14) return null;

            const response = await apiClient.get<any>(`/utils/cnpj/${cleanCnpj}`);
            return response.data?.data || response.data;
        } catch (error) {
            return null;
        }
    }
};
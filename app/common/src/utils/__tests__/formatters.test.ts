import { maskCPFCNPJ } from '../formatters'; 

describe('maskCPFCNPJ', () => {
    
    // Case 1: CPF
    it('should format a valid CPF correctly', () => {
        // Arrange
        const input = '12345678900';
        const isPJ = false;

        // Act
        const result = maskCPFCNPJ(input, isPJ);

        // Assert
        expect(result).toBe('123.456.789-00');
    });

    // Case 2: CNPJ
    it('should format a valid CNPJ correctly', () => {
        const result = maskCPFCNPJ('12345678000199', true);
        expect(result).toBe('12.345.678/0001-99');
    });
});
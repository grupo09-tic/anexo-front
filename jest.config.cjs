/* global module */
/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  // Use o preset específico para ESM (import/export)
  preset: 'ts-jest/presets/default-esm', 
  
  testEnvironment: 'node',
  
  // Avisa o Jest para tratar arquivos .ts como módulos ESM
  extensionsToTreatAsEsm: ['.ts'],

  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        useESM: true, // <--- OBRIGATÓRIO para seu projeto
        isolatedModules: true,
      },
    ],
  },

  // Isso ajuda se você tiver imports de CSS/Imagens que quebram o teste
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  
  // Ignora lixo
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
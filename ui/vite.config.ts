import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Mantendo a sincronia de instâncias também no pacote UI
    dedupe: ['react', 'react-dom', '@front-end/common'],
    alias: {
      '@front-end/ui': path.resolve(__dirname, '../ui/src/index.ts'),
      '@front-end/common': path.resolve(__dirname, '../../common/src/index.ts'),
    },
  },

  server: {
    watch: {
      usePolling: true, 
    },
  },
  optimizeDeps: {
    // Adicionei o common aqui para que ambos sejam tratados da mesma forma pelo Vite
    exclude: ['@front-end/ui', '@front-end/common'],
  },
  build: {
    commonjsOptions: {
      include: [/@front-end\/ui/, /node_modules/],
    },
  },
});
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import packageJson from './package.json';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    dedupe: ['react', 'react-dom', '@front-end/common', '@front-end/ui', 'react-hook-form', 'react-router-dom'],
    alias: [
      {
        find: /^@front-end\/common\/src\/(.*)/,
        replacement: path.resolve(__dirname, './common/src/$1')
      },
      {
        find: /^@front-end\/common$/,
        replacement: path.resolve(__dirname, './common/src/index.ts')
      },
      {
        find: /^@front-end\/ui$/,
        replacement: path.resolve(__dirname, '../ui/src/index.ts')
      },
      {
        find: /^@front-end\/ui\/(.*)/,
        replacement: path.resolve(__dirname, '../ui/src/$1')
      }
    ],
  },
  optimizeDeps: {
    include: ['react-hook-form', 'react-router-dom', 'react', 'react-dom'],
  },
  define: {
    '__APP_VERSION__': JSON.stringify(process.env.VITE_APP_VERSION || packageJson.version),
  },
  server: {
    port: 3033,  
    host: true,   
    open: true   
  }
});

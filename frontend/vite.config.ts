import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    strictPort: false, // If 5174 is busy, it will try 5175, etc.
    host: true,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

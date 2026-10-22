
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,
    strictPort: true,

    proxy: {
      '/api': {
        target: 'http://localhost:5150',
        changeOrigin: true,
      },

      '/auth': {
        target: 'http://localhost:5160',
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/auth/, '/api/auth'),
      },
    },
  },
});

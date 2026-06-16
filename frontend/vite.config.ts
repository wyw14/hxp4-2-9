import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 42016,
    proxy: {
      '/api': {
        target: 'http://localhost:42017',
        changeOrigin: true,
      },
    },
  },
});

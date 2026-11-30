import { fileURLToPath, URL } from 'node:url';

export default {
  root: 'web',
  publicDir: 'public',
  base: '/',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    target: 'es2020',
    sourcemap: false,
  },
  server: {
    port: 5174,
    proxy: { '/api': { target: process.env.API_TARGET || 'http://127.0.0.1:8789', changeOrigin: true } },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./web/src', import.meta.url)) },
  },
};

/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// La API de iTunes no envía cabeceras CORS: el servidor de Vite hace de proxy
const itunesProxy = {
  '/itunes': {
    target: 'https://itunes.apple.com',
    changeOrigin: true,
    rewrite: (path: string) => path.replace(/^\/itunes/, ''),
  },
}

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: { proxy: itunesProxy },
  preview: { proxy: itunesProxy },
  build: {
    // development: bundle concatenado sin minificar · production: concatenado y minificado
    minify: mode === 'production',
    sourcemap: mode !== 'production',
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
}))

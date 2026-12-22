/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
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

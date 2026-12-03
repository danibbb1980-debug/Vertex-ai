import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    cssMinify: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        projetos: resolve(import.meta.dirname, 'projetos/index.html'),
      },
    },
  },
})

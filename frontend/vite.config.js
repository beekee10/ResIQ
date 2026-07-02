import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
optimizeDeps: {
    exclude: ['@tailwindcss/vite'],
    force: true,
  },
})
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 11130,
    proxy: {
      '/api': {
        target: 'http://localhost:11230',
        changeOrigin: true,
      },
    },
  },
})
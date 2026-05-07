import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 11125,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:11225',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

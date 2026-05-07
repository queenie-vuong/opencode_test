import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 11123,
    proxy: {
      '/api': {
        target: 'http://localhost:11223',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})

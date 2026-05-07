import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 11127,
    host: true
  },
  preview: {
    port: 11127
  }
})

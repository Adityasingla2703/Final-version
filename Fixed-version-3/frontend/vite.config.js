import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The normal frontend dev server proxies API calls to the Node backend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false
      }
    }
  }
})

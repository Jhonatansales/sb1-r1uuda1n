import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/process_payment': 'http://localhost:3001',
      '/create_pix_payment': 'http://localhost:3001',
      '/payment_status': 'http://localhost:3001',
      '/webhook': 'http://localhost:3001',
      '/health': 'http://localhost:3001'
    }
  }
})
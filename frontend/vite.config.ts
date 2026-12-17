import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In development, calls to /api go to the NestJS server, so the site and the API share one address.
    proxy: { '/api': 'http://localhost:3000' },
  },
})

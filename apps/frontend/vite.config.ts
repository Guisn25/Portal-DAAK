import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://backend:3000',
        cahngeOrigin: true,
      },
    },
  },
  plugins: [react()],
})

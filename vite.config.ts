import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/coptic-app/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['.loca.lt'],
  },
}))

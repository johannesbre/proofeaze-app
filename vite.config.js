import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relativ base, så appen virker både lokalt og på testlenka under /proofeaze-app/
  base: './',
  plugins: [react()],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps the built site working from any path (GitHub Pages project sites included).
export default defineConfig({
  plugins: [react()],
  base: './',
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// VITE_BASE is set by the GitHub Pages workflow (for example
// "/vikrant-agarwal-site/"). Locally and on Netlify/Vercel it stays "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})

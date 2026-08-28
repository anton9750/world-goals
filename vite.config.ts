import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // On GitHub Pages a project site is served from /<repo-name>/, so the
  // workflow sets BASE_PATH accordingly during build. Locally it falls
  // back to "/" so `npm run dev` / `npm run build` still work as before.
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})

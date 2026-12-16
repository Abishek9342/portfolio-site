import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `npm run dev` has no /api/buddy, so Buddy gives its built-in fallback answer there.
// Use `npm run preview:cf` to run the site with the real Pages Function.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

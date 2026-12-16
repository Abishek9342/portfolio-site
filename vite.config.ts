import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `npm run dev` has no /api/stats, so download counts stay hidden there.
// Use `npm run preview:cf` to run the site with the Pages Function.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

import { readFileSync, writeFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const SITE = 'https://abisheksridharan.pages.dev'

// 404.html makes Cloudflare answer unknown addresses with a real "not found".
function pages(): Plugin {
  return {
    name: 'pages',
    apply: 'build',
    closeBundle() {
      const home = readFileSync('dist/index.html', 'utf8')
      writeFileSync('dist/404.html', home.replace(/<title>.*?<\/title>/, '<title>Page not found | Abishek S</title>'))
      writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}/</loc></url>\n</urlset>\n`)
      writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

// `npm run dev` has no Pages Function, so it reads the download counts from the live site.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pages()],
  server: { proxy: { '/api': { target: SITE, changeOrigin: true } } },
})

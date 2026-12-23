import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { routes } from './src/data/routes.ts'

const SITE = 'https://abisheksridharan.pages.dev'
const attr = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// One HTML file per page, all loading the same app, so every page has its own title, description and link preview.
// 404.html makes Cloudflare answer unknown addresses with a real "not found".
function pages(): Plugin {
  return {
    name: 'pages',
    apply: 'build',
    closeBundle() {
      const home = readFileSync('dist/index.html', 'utf8')
      const all = [...routes, { path: '/404', title: 'Page not found | Abishek S', description: 'This page does not exist.' }]
      for (const { path, title, description } of all) {
        const html = home
          .replace(/<title>.*?<\/title>/, () => `<title>${attr(title)}</title>`)
          .replace(/(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*/g, (_, a) => a + attr(title))
          .replace(/(<meta (?:property|name)="(?:og:|twitter:)?description" content=")[^"]*/g, (_, a) => a + attr(description))
          .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + SITE + path)
          .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + SITE + path)
        const file = `dist${path}.html`
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
      const urls = ['/', ...routes.map((r) => r.path)].map((path) => `  <url><loc>${SITE}${path}</loc></url>`)
      writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
      writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`)
    },
  }
}

// `npm run dev` has no /api/stats, so download counts stay hidden there.
// Use `npm run preview:cf` to run the site with the Pages Function.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pages()],
})

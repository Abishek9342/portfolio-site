# Portfolio — Abishek S

Personal portfolio site, live at **[abisheksridharan.pages.dev](https://abisheksridharan.pages.dev/)**.

Built with React 19, TypeScript, and Vite. Design system (warm cream background, single
terracotta accent, Inter/Sora/IBM Plex Mono typography) mirrors.

## Stack

- React 19 + TypeScript
- Vite
- [`simple-icons`](https://simpleicons.org/) for brand-accurate skill tiles

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
```

## Deployment

Hosted on Cloudflare Pages (see `wrangler.jsonc`). Pushing to `main` does not publish; run:

```bash
npm run deploy       # build and publish to Cloudflare
npm run preview:cf   # run locally with the /api/stats function
npm run deploy:stats # publish the job that refreshes download counts every 30 minutes
```

The old Netlify address only redirects here (`netlify.toml`, `netlify-redirect/`).

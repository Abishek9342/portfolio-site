# Portfolio of Abishek S

Live at **[abisheksridharan.pages.dev](https://abisheksridharan.pages.dev/)**.

What is on the page:

- **First screen:** the tagline, a small working terminal ([`src/components/Terminal.tsx`](src/components/Terminal.tsx)) that takes typed
  commands or plain questions, and four shipped projects.
- **Speech and translation demos:** real recordings with the saved output of my published models, next to bigger models.
- **Code scanner:** the patterns of [truScanner](https://pypi.org/project/truscanner), running in the browser.
- **Job post matcher:** paste a job post and see which skills match and which do not. Nothing leaves the browser.
- **Download counts:** refreshed every 30 minutes by a small Cloudflare Worker ([`stats-worker/`](stats-worker)).

Company screens are rebuilt with made-up data.

## Stack

React 19, TypeScript and Vite. Plain CSS. Cloudflare Pages, Workers and KV. React and `simple-icons` are the only runtime
dependencies.

## Run it

```bash
npm install
npm run dev          # development server
npm run build        # production build, one HTML page for each project, sitemap
npm run preview:cf   # local copy with the /api/stats function
```

## Publish

Pushing to `main` does not publish.

```bash
npm run deploy       # build and publish to Cloudflare Pages
npm run deploy:stats # publish the job that refreshes the download counts
node scripts/check-live.mjs https://abisheksridharan.pages.dev   # 80+ checks on the published site
```

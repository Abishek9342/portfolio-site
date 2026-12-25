# Portfolio of Abishek S

Live at **[abisheksridharan.pages.dev](https://abisheksridharan.pages.dev/)**.

What is on the page:

- **First screen:** the tagline and a small working terminal ([`src/components/Terminal.tsx`](src/components/Terminal.tsx)) that takes typed commands.
- **Experience and projects:** each with a short summary, the stack and a "Details" fold.
- **Publications:** the paper, Hugging Face collections, PyPI packages and Kaggle datasets.
- **Download counts:** refreshed every 30 minutes by a small Cloudflare Worker ([`stats-worker/`](stats-worker)).

## Stack

React 19, TypeScript and Vite. Plain CSS. Cloudflare Pages, Workers and KV. React and `simple-icons` are the only runtime
dependencies.

## Run it

```bash
npm install
npm run dev          # development server
npm run build        # production build, with sitemap and 404 page
npm run preview:cf   # local copy with the /api/stats function
```

## Publish

Pushing to `main` does not publish.

```bash
npm run deploy       # build and publish to Cloudflare Pages
node scripts/kaggle-views.mjs # before a publish: read the Kaggle notebook and model views
npm run deploy:stats # publish the job that refreshes the download counts
node scripts/check-live.mjs https://abisheksridharan.pages.dev   # checks on the published site
```

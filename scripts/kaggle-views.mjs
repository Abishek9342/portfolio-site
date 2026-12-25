// Writes src/data/kaggleViews.json: the public views of all Kaggle notebooks, models and datasets. Kaggle's API gives them only for
// datasets (stats-worker keeps those fresh on the live site), so notebooks and models are read from their pages.
// Views only go up, so an old number is still true with a "+". Each run adds one view to every page it opens: run it only before a publish.
// Usage: node scripts/kaggle-views.mjs
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
const require = createRequire(new URL('../../site-templates/package.json', import.meta.url));
const puppeteer = require('puppeteer-core');
const USER = 'abishek9324';

const browser = await puppeteer.launch({ executablePath: join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe'), headless: true });
async function open(url, ready) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1300, height: 5000 }); // tall: the model's numbers load only when in view
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForFunction(ready, { timeout: 25000, polling: 400 });
  return page;
}
const links = (page, kind) => page.$$eval(`a[href*="/${kind}/${USER}/"]`, (as) => [...new Set(as.map((a) => a.href.split(/[?#]/)[0]))].filter((h) => new URL(h).pathname.split('/').length === 4));

try {
  const [code, modelTab] = await Promise.all([
    open(`https://www.kaggle.com/${USER}/code`, () => /Public Notebooks \(\d+\)/.test(document.body.innerText)),
    open(`https://www.kaggle.com/${USER}/models`, () => /Models \(\d+\)/.test(document.body.innerText) && document.querySelector('a[href*="/models/abishek9324/"]')),
  ]);
  const notebooks = await links(code, 'code');
  const models = await links(modelTab, 'models');
  const expected = Number((await code.evaluate(() => document.body.innerText)).match(/Public Notebooks \((\d+)\)/)[1]);
  if (notebooks.length !== expected) throw new Error(`found ${notebooks.length} of ${expected} notebooks`);

  const views = {};
  const read = async (url, kind, pattern) => {
    const page = await open(url, `(${pattern}).test(document.body.innerText)`);
    const text = await page.evaluate(() => document.body.innerText);
    views[`${kind}:${url.split('/').pop()}`] = Number(text.match(pattern)[1].replaceAll(',', ''));
    await page.close();
  };
  // Three pages at a time.
  const jobs = [...notebooks.map((u) => [u, 'notebook', /([\d,]+) views?\b/i]), ...models.map((u) => [u, 'model', /\bviews?\s+([\d,]+)/i])];
  await Promise.all([0, 1, 2].map(async () => { for (let j; (j = jobs.shift()); ) await read(...j); }));

  for (const d of await (await fetch(`https://www.kaggle.com/api/v1/datasets/list?user=${USER}`)).json()) views[`dataset:${d.ref.split('/')[1]}`] = d.viewCount;

  const out = { readOn: new Date().toISOString().slice(0, 10), views: Object.fromEntries(Object.entries(views).sort()) };
  writeFileSync(new URL('../src/data/kaggleViews.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
  console.log(out, 'total', Object.values(views).reduce((a, b) => a + b, 0));
} finally {
  await browser.close();
}

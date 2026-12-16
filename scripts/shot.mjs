// Full-page screenshots. Usage: node scripts/shot.mjs <baseUrl> <outDir> [width...]
import { createRequire } from 'node:module';
import { join } from 'node:path';
const puppeteer = createRequire(new URL('../../site-templates/package.json', import.meta.url))('puppeteer-core');
const [base, out, ...widths] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe'), headless: true });
for (const width of (widths.length ? widths : ['1440', '390']).map(Number)) {
  const p = await browser.newPage();
  await p.setViewport({ width, height: 900, isMobile: width < 500, hasTouch: width < 500 });
  await p.goto(base, { waitUntil: 'networkidle0' });
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) { await p.evaluate((v) => window.scrollTo(0, v), y); await new Promise((r) => setTimeout(r, 100)); }
  await p.evaluate(() => window.scrollTo(0, 0));
  console.log(width, 'page height', h);
  console.log(await p.$$eval('section', (s) => s.map((e) => `${e.id}:${Math.round(e.getBoundingClientRect().height)}`).join(' ')));
  await p.screenshot({ path: join(out, `full-${width}.png`), fullPage: true });
}
await browser.close();

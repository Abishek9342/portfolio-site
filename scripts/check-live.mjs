// Checks a deployed portfolio: download counts, page content, links, resume, screenshots.
// Usage: node scripts/check-live.mjs <baseUrl> [screenshotDir]
import { createRequire } from 'node:module';
import { join } from 'node:path';
const require = createRequire(new URL('../../site-templates/package.json', import.meta.url));
const puppeteer = require('puppeteer-core');
const base = (process.argv[2] || '').replace(/\/$/, '');
const out = process.argv[3];
if (!base) throw new Error('usage: node scripts/check-live.mjs <baseUrl> [screenshotDir]');

const problems = [];
const check = (label, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`); if (!ok) problems.push(label); };

const stats = await (await fetch(`${base}/api/stats`)).json();
for (const site of ['huggingface', 'kaggle', 'pypi']) {
  const age = (Date.now() - Date.parse(stats[site]?.updatedAt)) / 60000;
  check(`${site} counts are under 40 minutes old (${Math.round(age)} min)`, age < 40);
}

check('PyPI total includes ada-translate', stats.pypi?.counts['package:ada-translate'] > 0);

const pdf = await fetch(`${base}/Abishek-resume.pdf`);
check('resume is a PDF', pdf.ok && (pdf.headers.get('content-type') || '').includes('pdf'));

for (const f of ['ada/pyramid.mp3', 'ada/smoke.mp3', 'ada/lions.mp3', 'playroom/poster.webp', 'truscanner/patterns.json']) {
  const r = await fetch(`${base}/demo/${f}`);
  check(`demo file ${f}`, r.ok && !(r.headers.get('content-type') || '').includes('html'));
}

const missing = await fetch(`${base}/projects/no-such-page`);
check('unknown page answers 404', missing.status === 404);

const browser = await puppeteer.launch({ executablePath: join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe'), headless: true });
for (const width of [1440, 360]) {
  const p = await browser.newPage();
  p.on('console', (m) => m.type() === 'error' && problems.push(`console@${width}: ${m.text()} ${p.url()}`));
  p.on('pageerror', (e) => problems.push(`pageerror@${width}: ${e.message} ${p.url()}`));
  await p.setViewport({ width, height: 900, isMobile: width < 500, hasTouch: width < 500 });
  const facts = () => p.evaluate(() => ({
    title: document.title, h1: document.querySelectorAll('h1').length,
    sideways: document.documentElement.scrollWidth > window.innerWidth, contact: !!document.querySelector('#contact a[href="https://huggingface.co/abishek-aiml"]'),
    banned: document.body.innerText.match(/buddy|freelance|counts updated/i)?.[0] ?? (document.documentElement.outerHTML.includes('netlify.app') ? 'netlify.app' : undefined),
  }));
  const good = (r) => r.h1 === 1 && !r.sideways && r.contact && !r.banned;
  const at = () => p.evaluate(() => location.pathname);

  await p.goto(base, { waitUntil: 'load' });
  await p.waitForSelector('.pub-total strong');
  const home = await facts();
  check(`${width}: home ${good(home) ? '' : JSON.stringify(home)}`, good(home));
  check(`${width}: menu order matches page order`, await p.evaluate(() => { const tops = [...document.querySelectorAll('#site-nav a')].map((a) => document.getElementById(a.hash.slice(1))?.offsetTop ?? -1); return tops.length === 6 && tops.every((t, i) => t >= 0 && (i === 0 || t > tops[i - 1])); }));
  const pubs = await p.evaluate(() => ({ rows: document.querySelectorAll('.pub-items li').length, packages: document.querySelectorAll('.pkg').length, totals: [...document.querySelectorAll('.pub-total strong')].map((e) => e.textContent) }));
  check(`${width}: published work and 3 rounded totals (${JSON.stringify(pubs)})`, pubs.rows === 7 && pubs.packages === 3 && pubs.totals.length === 3 && pubs.totals.every((t) => /^[\d,]+0\+$/.test(t)));
  if (out) await p.screenshot({ path: join(out, `home-${width}.png`), fullPage: true });
  check(`${width}: Playroom is only a small row after Experience`, await p.evaluate(() => { const fun = document.querySelector('#fun'); return fun.offsetTop > document.querySelector('#experience').offsetTop && !/playroom/i.test(document.querySelector('#projects').innerText) && !document.querySelector('.phone'); }));

  // The terminal lists every project; each link opens the story over the page and Back returns to the same spot.
  await p.type('.terminal-input', 'projects');
  await p.keyboard.press('Enter');
  const slugs = await p.$$eval('.terminal-out a[href^="/projects/"]', (as) => as.map((a) => a.getAttribute('href')));
  check(`${width}: 11 projects listed`, new Set(slugs).size === 11);
  for (const slug of slugs) {
    await p.evaluate((s) => document.querySelector(`.terminal-out a[href="${s}"]`).click(), slug);
    await p.waitForSelector('.panel[open]');
    const r = await p.evaluate(() => { const s = document.querySelector('.panel-scroll'); return { sideways: s.scrollWidth > s.clientWidth, results: s.querySelectorAll('.story-results dd').length, demo: s.querySelector('.story-demo').offsetHeight > 200 }; });
    const path = await at();
    await p.goBack();
    await p.waitForFunction(() => !document.querySelector('.panel'));
    check(`${width}: panel ${slug}`, path === slug && !r.sideways && r.results > 1 && r.demo && (await at()) === '/');
  }
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('.fit-proof a').scrollIntoView({ block: 'center' }); });
  const before = await p.evaluate(() => scrollY);
  await p.click('.fit-proof a');
  await p.waitForSelector('.panel[open]');
  await p.click('.story-next');
  await p.click('.panel-close');
  await p.waitForFunction(() => !document.querySelector('.panel'));
  await new Promise((r) => setTimeout(r, 300));
  const after = await p.evaluate(() => scrollY);
  check(`${width}: closing after two projects returns to the same spot (${before} -> ${after})`, Math.abs(before - after) < 3 && (await at()) === '/');

  const titles = new Set([home.title]);
  for (const slug of slugs) {
    await p.goto(base + slug, { waitUntil: 'load' });
    const r = { ...(await facts()), demo: await p.$eval('.story-demo', (d) => d.offsetHeight > 200) };
    titles.add(r.title);
    check(`${width}: page ${slug}${good(r) && r.demo ? '' : ' ' + JSON.stringify(r)}`, good(r) && r.demo);
  }
  check(`${width}: every page has its own title`, titles.size === 12);
  await p.goto(`${base}/experience`, { waitUntil: 'load' });
  check(`${width}: /experience leads to the section`, await p.evaluate(() => location.pathname + location.hash === '/#experience'));
  await p.close();
}
await browser.close();
console.log(problems.length ? `\nPROBLEMS:\n${problems.join('\n')}` : '\nALL OK');
process.exitCode = problems.length ? 1 : 0;

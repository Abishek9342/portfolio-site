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
// What a link preview reads, without running the page.
const shared = await (await fetch(`${base}/projects/work-agent`)).text();
check('a shared project link has its own title and text', shared.includes('<meta property="og:title" content="End-to-End Work Automation Agent | Abishek S"') && shared.includes('54 tools'));
check('sitemap lists every page', ((await (await fetch(`${base}/sitemap.xml`)).text()).match(/<loc>/g) ?? []).length === 12);

for (const f of ['ada/pyramid.mp3', 'ada/smoke.mp3', 'ada/lions.mp3', 'playroom/poster.webp', 'truscanner/patterns.json']) {
  const r = await fetch(`${base}/demo/${f}`);
  check(`demo file ${f}`, r.ok && !(r.headers.get('content-type') || '').includes('html'));
}

const og = await fetch(`${base}/og.png`);
check('link preview image', og.ok && (og.headers.get('content-type') || '').includes('image/png'));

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
  check(`${width}: menu order matches page order`, await p.evaluate(() => { const tops = [...document.querySelectorAll('#site-nav a[href*="#"]')].map((a) => document.getElementById(a.hash.slice(1))?.offsetTop ?? -1); return tops.length === 6 && tops.every((t, i) => t >= 0 && (i === 0 || t > tops[i - 1])); }));
  const pubs = await p.evaluate(() => ({ rows: document.querySelectorAll('.pub-items li').length, packages: document.querySelectorAll('.pkg').length, totals: [...document.querySelectorAll('.pub-total strong')].map((e) => e.textContent) }));
  check(`${width}: published work and 3 rounded totals (${JSON.stringify(pubs)})`, pubs.rows === 7 && pubs.packages === 3 && pubs.totals.length === 3 && pubs.totals.every((t) => /^[\d,]+0\+$/.test(t)));
  if (out) await p.screenshot({ path: join(out, `home-${width}.png`), fullPage: true });
  check(`${width}: Playroom is only a small row after Experience`, await p.evaluate(() => { const fun = document.querySelector('#fun'); return fun.offsetTop > document.querySelector('#experience').offsetTop && !/playroom/i.test(document.querySelector('#projects').innerText) && !document.querySelector('.phone'); }));

  // The hero: tagline, name and role, no Tamil; nothing moves for the cursor; a question types its command and is answered.
  check(`${width}: the first screen says who he is, in English only`, await p.evaluate(() => { const t = document.querySelector('.hero').innerText.replace(/\s+/g, ' '); return /Abishek S/.test(t) && /AI Engineer/.test(t) && /ship, not just demos/.test(t) && !/[\u0B80-\u0BFF]/.test(t); }));
  await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 0); });
  const places = () => p.$$eval('.hero *:not(.hero-sub *)', (es) => es.map((e) => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(); }).join('|'));
  await p.waitForFunction(() => document.querySelector('.terminal-input').placeholder, { timeout: 15000 }); // its introduction is typed
  const still = await places();
  for (const [x, y] of [[0.2, 0.3], [0.8, 0.3], [0.8, 0.5], [0.3, 0.6]]) await p.mouse.move(width * x, 700 * y, { steps: 8 });
  await new Promise((r) => setTimeout(r, 250));
  check(`${width}: nothing in the first screen moves for the cursor`, still === (await places()));
  check(`${width}: four shipped projects under the tagline`, (await p.$$('.hero-shipped a[href^="/projects/"]')).length === 4);
  await p.evaluate(() => [...document.querySelectorAll('.terminal-chip')].find((b) => /private/.test(b.textContent)).click());
  const answered = await p.waitForFunction(() => /truscanner: Passport Number/.test(document.querySelector('.terminal-body').innerText), { timeout: 8000 }).then(() => true, () => false);
  check(`${width}: a question in the terminal gets its answer`, answered);

  // Every attack in "Four ways to trick my AI" ends with the rule that stops it.
  const rules = await p.evaluate(async () => { const out = []; for (const b of document.querySelectorAll('.trust-list button')) { b.click(); await new Promise((r) => setTimeout(r, 60)); out.push(document.querySelector('.trust-rule').innerText); } return out; });
  check(`${width}: four attacks, four different rules`, rules.length === 4 && new Set(rules).size === 4);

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

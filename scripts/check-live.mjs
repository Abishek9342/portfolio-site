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
  check(`${site} counts are under 20 minutes old (${Math.round(age)} min)`, age < 20);
}

check('PyPI total includes ada-translate', stats.pypi?.counts['package:ada-translate'] > 0);

const pdf = await fetch(`${base}/Abishek-resume.pdf`);
check('resume is a PDF', pdf.ok && (pdf.headers.get('content-type') || '').includes('pdf'));

const browser = await puppeteer.launch({ executablePath: join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium-1248', 'chrome-win64', 'chrome.exe'), headless: true });
for (const width of [1440, 360]) {
  const p = await browser.newPage();
  p.on('console', (m) => m.type() === 'error' && problems.push(`console@${width}: ${m.text()}`));
  p.on('pageerror', (e) => problems.push(`pageerror@${width}: ${e.message}`));
  await p.setViewport({ width, height: 900, isMobile: width < 500, hasTouch: width < 500 });
  await p.goto(base, { waitUntil: 'networkidle0' });
  check(`${width}: ADA card shown`, await p.evaluate(() => document.body.innerText.includes('ADA: Tamil and English Speech Models')));
  check(`${width}: ADA-Translate card shown`, await p.evaluate(() => document.body.innerText.includes('ADA-Translate Paalam: Tamil and English Translation')));
  check(`${width}: ADA Text Fixer card shown`, await p.evaluate(() => document.querySelector('#projects').innerText.includes('ADA Text Fixer: Readable Tamil and English')));
  check(`${width}: speech-to-speech and voices cards shown`, await p.evaluate(() => { const t = document.querySelector('#projects').innerText; return t.includes('ADA Speech-to-Speech: Speak Tamil, Hear English') && t.includes('ADA Text-to-Speech: Tamil and English Voices'); }));
  check(`${width}: 5 links to the ADA Playground`, await p.evaluate(() => document.querySelectorAll('#projects a[href="https://huggingface.co/spaces/abishek-aiml/ada-playground"]').length === 5));
  check(`${width}: no Playroom code link`, await p.evaluate(() => !document.documentElement.innerHTML.includes('github.com/Abishek9342/Playroom')));
  check(`${width}: truScanner under Experience only`, await p.evaluate(() => /truScanner/.test(document.querySelector('#experience').innerText) && !/truscanner/i.test(document.querySelector('#publications').innerText)));
  check(`${width}: CRM project shown`, await p.evaluate(() => document.querySelector('#experience').innerText.includes('CRM Call Summarization')));
  check(`${width}: no netlify.app link`, await p.evaluate(() => !document.documentElement.outerHTML.includes('netlify.app')));
  check(`${width}: no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  check(`${width}: no freelance section`, await p.evaluate(() => !document.querySelector('#freelance') && !/freelance/i.test(document.body.innerText)));
  if (out) {
    await p.screenshot({ path: join(out, `top-${width}.png`) });
    await (await p.$('#projects')).screenshot({ path: join(out, `projects-${width}.png`) });
    for (const id of ['skills', 'publications']) { const el = await p.$(`#${id}`); if (el) await el.screenshot({ path: join(out, `${id}-${width}.png`) }); }
    await p.evaluate(() => window.scrollTo(0, 0));
  }
  const opened = await p.$$eval('.proj-details', (ds) => ds.map((d) => { d.querySelector('summary').click(); return d.open && d.querySelector('p').offsetHeight > 20; }));
  check(`${width}: all ${opened.length} Details open`, opened.length === 15 && opened.every(Boolean));
  const pubs = await p.evaluate(() => ({ groups: document.querySelectorAll('.pub-total strong').length, rows: document.querySelectorAll('.pub-items li').length, totals: [...document.querySelectorAll('.pub-total strong')].map((e) => e.textContent), hf: !!document.querySelector('#contact a[href="https://huggingface.co/abishek-aiml"]') }));
  check(`${width}: 17 published lines, 4 rounded totals, Hugging Face in contact (${JSON.stringify(pubs)})`, pubs.rows === 17 && pubs.totals.every((t) => /^[\d,]+0\+$/.test(t)) && pubs.groups === 4 && pubs.hf);
  check(`${width}: nav order matches page order`, await p.evaluate(() => { const ids = [...document.querySelectorAll('#site-nav a[href^="#"]')].map((a) => a.hash.slice(1)); const tops = ids.map((id) => document.getElementById(id)?.offsetTop ?? -1); return tops.every((t, i) => t >= 0 && (i === 0 || t > tops[i - 1])); }));
  check(`${width}: Blog in the menu`, await p.evaluate(() => !!document.querySelector('#site-nav a[href="https://ada-blog.pages.dev/"]')));
  check(`${width}: no "updated" tag`, await p.evaluate(() => !/counts updated/i.test(document.body.innerText)));
  check(`${width}: Buddy is gone`, await p.evaluate(() => !/buddy/i.test(document.body.innerText)));
  await p.close();
}
await browser.close();
console.log(problems.length ? `\nPROBLEMS:\n${problems.join('\n')}` : '\nALL OK');
process.exitCode = problems.length ? 1 : 0;

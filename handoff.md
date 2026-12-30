# Portfolio Site — Handoff Log

Newest entry first. Add an entry for every change session: what changed, where it was
checked, and whether it is live.

## 2026-12-30: "Blog" in the menu (LIVE)

- Last entry of the menu opens the new blog, https://ada-blog.pages.dev, in a new tab. `check-live.mjs` expects it.
- Checked on localhost at 1440, 800 and 360: no errors, no sideways scroll, types fine.

## 2026-12-29: "Try it live" on the five ADA cards (LIVE)

- Projects: the first, filled button on each ADA card opens the ADA Playground on Hugging Face. One constant, `TRY_ADA` in `content.ts`. `check-live.mjs` expects 5 of these links.
- Checked on localhost at 1440 and 360: no errors, no sideways scroll, types fine. Then deployed and checked live with `check-live.mjs`.

## 2026-12-29: speech-to-speech and voices added (LIVE)

- Projects: two new cards, ADA Speech-to-Speech (first) and ADA Text-to-Speech (both voice models). Numbers are from the public model cards.
- Publications: three new Hugging Face collections and two PyPI lines (`ada-speech[s2s]`, `ada-speech[tts]`). `check-live.mjs` expects 17 lines and 15 Details.

## 2026-12-29: new resume PDF, shorter and crisper (LIVE)

- `public/Abishek-resume.pdf` replaced. The finance platform text says "more than 800 automated tests", same as the resume.

## 2026-12-29: GGA Game Gym in the Kaggle list (LIVE)

- First line of the Kaggle card, newest first like the others. `check-live.mjs` now expects 12 published lines.
- Checked live: `check-live.mjs` all OK at 1440 and 360.

## 2026-12-29: Kaggle count was too low (fixed, worker deployed 13:15)

- Kaggle's public list feed can be hours old: 245 downloads for GGA Game Gym when its page said 471. `stats-worker/index.js` now reads each dataset's own
  address (`datasets/view/<owner>/<name>`). Tested locally: total 1,607. Hugging Face and PyPI were right.
- Later the same day: the worker runs every 10 minutes instead of 30 (deployed 13:21), so a deploy shows on the site at its next run. `check-live.mjs` checks only the age of the counts, not whether they are right.

## 2026-12-26: new resume and the huggingface.js line (LIVE, commit a7e83f7)

- Resume PDF now has CRM call summarization, ADA Text Fixer and the huggingface.js contribution. This closes the open point of 25 December.
- Publications, Hugging Face: one new line, "huggingface.js, Contribution" (pull request 3132, merged).
- Checked live: `check-live.mjs` all OK at 1440 and 360 (11 published lines), and the live PDF is the same file as the local one.

## 2026-12-25: back to the plain design, new Publications section (LIVE)

- Design of 22 December midday again (`e8e824b`): projects as text with "Details", no demo screens or story panel. Fonts, sitemap, 404 page and resume
  PDF from 23 December are kept. Old `/projects/<name>` links redirect to `/#projects`.
- Added: CRM Call Summarization (Pothys) and ADA Text Fixer (Projects).
- Publications: cream cards like Projects. One line per launch: 3 Hugging Face collections, 3 PyPI packages, 4 Kaggle datasets. truScanner is under
  Experience only, and its downloads are not in the PyPI total (`notCounted` in `content.ts`). Playroom has no code link.
- Kaggle views: datasets come from `stats-worker/` every 30 minutes; notebooks and models from `src/data/kaggleViews.json`, written by
  `node scripts/kaggle-views.mjs` before a publish (each run adds a view per page).
- `npm run dev` reads `/api` from the live site, so the counts show on localhost.
- Not used by the page any more, still in `public/`: `demo/`, `mic-worklet.js`, `resume-page.webp`.
- Checked live: `check-live.mjs` all OK at 1440 and 360, old links redirect. Not tested: a real phone, Firefox, Safari.
- OPEN: the resume PDF has neither of the two new projects.

## 2026-12-23 (later): the old tagline is back (LIVE 2026-12-23)

- Owner did not like "Messy work in. Finished work out." nor its panel of sorting work, and likes "I build AI systems that ship, not
  just demos." very much. The rest of the site is "too good": leave it.
- First screen now: that tagline (larger), the lines that stream in, the terminal beside it (moved up from Contact, same colours), and
  four shipped projects that open their stories. The terminal types its introduction once; its chips are plain questions.
- `scenes.ts` and `mess.ts` are gone; entries below about the messy-work scenes are history. Contact has the email on the right.
- Still true: nothing on the first screen reacts to the cursor passing over it.

## 2026-12-23 (morning): calm first screen, resume section, how-it-works rows (LIVE 2026-12-23)

- Owner liked the night's version except one thing: pieces flying about when the cursor passes. Rule now: nothing on the first
  screen reacts to the cursor. Knocking apart, pushing and spinning are gone from `mess.ts`; pieces only sort themselves or
  turn over when a button is pressed. The black button is now Pause / Play all five, and the scenes wait while the cursor is
  on the work. `check-live.mjs` fails if anything moves for the cursor.
- Legal scene: pressing a source number marks the line it came from. Drawn buttons have a hover state.
- New `Resume.tsx` before Contact: the page itself, Read it now, Download PDF. New resume PDF (see the Resume project) and its
  picture `public/resume-page.webp`: replace both together, and `resumeDate` in `content.ts`.
- Every project story has a "How it works" row (`flow` in `stories.ts`); filled stops are checks. Same rule as the rest of
  that file: nothing that is not in the resume, model cards or code.
- Two fresh reviews (hiring manager, designer). Fixed: the job matcher said "3 of the 3" while hiding skills it did not know
  (now about 200 known names, and it says so), matched "a great speech" and "lambda expressions", and missed OAuth, EventBridge
  and others from the resume. truScanner is "offline by default", not "fully offline" (its AI pass can use hosted models).
  Made-up bill totals are called matched bills, not tax credit. Pressing a risk now changes the code line too.
- The two ADA stories have "The hardest call" (`decision`, from the model cards). OPEN: the owner could give one real decision and
  how ~40% and ~60% were measured for the work projects; hiring managers will ask.
- Loading: the page below the first screen is built one section at a time, and the matcher rules words out before making patterns.
  Longest freeze on a 6x slowed phone: 1.9 s to 0.6 s.
- Last look by a fresh visitor, fixed: chart names overlapped for English to Tamil; the matcher now knows computer vision (the
  YOLO-ASCA paper), "Go" as a language and "unit testing", and says "and 2 more"; terminal `experience`, `help` and `skills`.
- `vite.config.ts` also writes the canonical links, sitemap and robots.txt.
- Fonts are served from this site (`public/fonts`, `src/fonts.css`), not from Google: one server fewer to wait for. `public/_headers`
  caches them for 30 days, so give a changed font file a new name.
  Structured data, canonical link and a no-JavaScript message in `index.html`. README rewritten.
- Kaggle card shows three benchmark results (from the datasets' own pages). The translate demo no longer waits as an empty block.

## 2026-12-23: new first screen and work section (LIVE 2026-12-23, except its first screen, which was replaced before going live)

- Owner: the site still feels "mid", make it one of the finest. A first try with a Tamil recording as the hero was
  rejected: not every recruiter reads Tamil. Rule now: plain English and something to touch on the first screen.
- Hero "Messy work in. Finished work out.": pieces of messy work fly in and sort into five finished screens (tasks,
  bills, documents, speech, code). `src/data/scenes.ts` holds the pieces (phones have their own set), `src/lib/mess.ts`
  moves them (plain 2D canvas). Real buttons lie over the drawn ones for keyboards and screen readers.
- First-screen text claims fewer Tamil mistakes than Whisper large-v3: true on every Tamil test in the public model card.
- Phones: the five choices are a swipe row above the work; closed work projects have a plus and "See it work".
- Job-post matcher fixed: "the rest of the team" counted as REST and Node.js as JavaScript; LLM, NLP, machine learning
  and vector databases were ignored. Weak matches now lead with what does match.
- Work: each job opens with its main project and one big number, the others around it. Results are the headlines.
- New "Four ways to trick my AI" (`Trust.tsx`): four scripted attacks and the rule that stops each. Every rule comes from the
  stories; do not add one that does not.
- Order: Tamil models, work, tricks, for fun, skills, research, contact. The terminal moved to Contact, colours as before.
- Speed: the first screen is drawn before the rest of the page is built. In a 6x slowed phone test, first content came
  at 1.7 s instead of 5.4 s. `content-visibility` was tried and removed: menu jumps landed in the wrong place.
- Reload and Back return to the same place (App.tsx). Terminal no longer traps Tab. Focus returns after a story closes.
- Link preview image `public/og.png` is a picture of the hero: make a new one if the hero changes.
- Checked on the preview with `check-live.mjs`: all 80 checks pass at 1440 and 360. Also Firefox and Safari's engine (Playwright,
  desktop and iPhone size), keyboard only, reduced motion, and an axe audit (only the terminal's own colours are slightly
  low in contrast, kept on purpose). The hidden mic version still works. Not tested: a real phone.
- OPEN for the owner: OK to commit, push and deploy live.

## 2026-12-22 (night): Playroom to "Projects for fun", live voice demo built (page order LIVE, mic hidden until its server exists)

- Playroom is out of the main projects: one quiet row after Experience, no link to the live app, the game only inside
  its story panel. Order: two ADA projects, work, for fun.
- "Your voice" + "type my own sentence": `src/lib/ada.ts`, `demos/YourVoice.tsx`, `TranslateDemo.tsx`. The server is
  `live-demo/` (Gradio, the published 244M speech model and both translation models, int8 on CPU). Shown only when the
  build has `VITE_ADA_API` (put it in `.env.production`); without it the saved clips show as before.
- Measured locally on 2 threads with TTS training running: 7 s of speech in 3 to 4 s, 15 s in 6 s, translation under
  0.3 s. Same text as the saved outputs. temperature=0 because retries took 32 s. Silence, noise, junk, long: handled.
- Hosting: free accounts may host 2 Gradio Spaces on ZeroGPU only if older than 30 days (account made 2026-11-27, so
  from 2026-12-27). Not yet known: whether a CPU-only app is accepted there. Else PRO (9 USD a month) or Cloud Run.
- Owner saw only "server is busy" in VS Code's built-in browser. The same message covered an undecodable recording, so
  the mic now captures raw samples (`public/mic-worklet.js`, no MediaRecorder) and each failure has its own message.
  Retested in Edge and Chromium (Tamil, English, 15 s auto-stop, quick tap, silent mic). Not tested: VS Code's browser,
  Firefox, a real phone.
- DECIDED by the owner 2026-12-22: wait for the free Space, create it on or after 2026-12-27 (no PRO). If the free
  hardware refuses a CPU-only app, go back to the owner with the options. The mic was retested in the page locally: OK.
- To go live (owner's OK needed, it is a public Space): create it, set VITE_ADA_API, test on a real phone, update the
  ADA card text ("Listen to a clip" -> try your voice).

## 2026-12-22 (later): "work speaks" version with project panels (LIVE, owner approved: "fully satisfied")

- Owner asked for cozy/rich/premium, saw 3 recolours and said no: keep the terminal colours, show the work instead.
- Projects comes first, each shown working (`src/components/demos/`): ADA = 3 real FLEURS clips with the saved model
  output (`src/data/adaClips.json`, `public/demo/ada`); ADA-Translate = translate a sentence, then see what bigger
  models said (`src/data/translations.json`, both from the public bench datasets); Playroom = its practice build in a
  phone frame (`public/demo/playroom`, copied from games/playroom `dist-demo`, manifest link removed).
- The owner rejected the bill-matching tile ("waste of time"): removed.
- Experience: every project has a working view (`src/components/work/`). Rebuilt with made-up data, never company data
  or screenshots. truScanner is real: its patterns (`public/demo/truscanner/patterns.json`, from 0.2.12) run in the
  browser, compared with the Python package on 8 files, 52 findings, no differences. Terminal has `scan <code>` too.
- Publications: models only. Datasets are ONE row linking to the profile's dataset page (owner: do not list them).
  PyPI packages show real output; the paper has a gist, its published results and a drawing.
- Skills: paste a job post, the skills it asks for light up with links to the projects that show them
  (`src/data/skillProof.ts`, checked against the real codebases; Docker, TensorFlow, ChromaDB, GitHub Actions and Git
  have no project to link). It also says plainly what is not on the list. New skill = add it to `proof` too.
- Layout, final form (owner tried multi-page, liked its content but preferred one scroll): one page again, and "How I
  built it" opens the project's full story in a panel over it (`ProjectPanel.tsx`), with its address in the bar. Opening
  `/projects/<slug>` directly gives the same story as a full page, for sharing. Story text: `src/data/stories.ts`; it
  replaced the old "Details". `/projects`, `/experience`, `/publications` redirect to the sections (`public/_redirects`).
- Checked with `check-live.mjs` (every section, panel and project page at 1440 and 360) and by hand at 390 and 820.
- Open: live translation of typed text needs a public Hugging Face Space (owner's OK). Resume lacks ADA-Translate.
  The rejected recolours are still on the look-a/b/c previews.

## 2026-12-22: ADA-Translate Paalam added, download tracker checked and fixed (LIVE)

- Tracker audit: every stored count matched Hugging Face, Kaggle and pypistats exactly, and the 30-minute job runs.
  One gap: the PyPI package `ada-translate` (live since 18 Dec, 121 downloads) was not counted. Added to
  `PYPI_PACKAGES` and deployed (`npm run deploy:stats`). Hugging Face and Kaggle find new items by themselves;
  **PyPI does not: every new package must be added to that list.**
- New project card ADA-Translate Paalam (numbers from the public model cards). Publications: 2 models and 2 datasets
  on Hugging Face, `ada-translate` on PyPI. "Now training: one small model" line removed (Paalam is two models).
  Hero line now says "open Tamil speech and translation models, PyPI tools".
- Desktop layout: Hugging Face beside Kaggle, PyPI full width below (Kaggle was stretched by the longer list).
- Checked on a preview with `check-live.mjs` (1440, 360) and screenshots (360, 390, 960, 1440).
- Open: resume does not have ADA-Translate yet. Left off until the owner OKs: ADA voice (TTS, not released),
  ADA Lab, Balance Beyond client site.

## 2026-12-16 (evening): Buddy removed, Publications by platform with live download counts (LIVE, owner approved: this is the main version)

- Buddy removed completely on the owner's request ("answers only prebuilt stuff"): UI, FAQ, /api/buddy, AI binding.
  Its KV store `buddy-usage` was deleted after the deploy.
- Publications is now one dark section: IEEE paper banner, then Kaggle, Hugging Face and PyPI panels (`platforms` and
  `paper` in content.ts). Hugging Face profile added to Contact.
- **Scheduled job (already running):** Worker `portfolio-stats` (`stats-worker/`, `npm run deploy:stats`), cron every
  30 min, reads public counts (no keys) into KV `portfolio-stats`; `functions/api/stats.ts` serves them. A site that is
  down keeps its last good numbers. First run on Cloudflare verified for all three sites.
- Resume (2026-12-16) with ADA, Playroom and Hugging Face is LIVE on both the old live layout and the preview.
- Owner's rule: no "updated x min ago" tag.
- Owner's rule: NO counts on individual items, only one rounded total per platform (210+, 1,000+, 4,500+).
- Count meanings: Hugging Face and Kaggle datasets = all time; PyPI = last 180 days (PyPI has no all-time figure). Kaggle
  has no public count for models. A NEW model/dataset is counted in the totals by itself but needs a line in content.ts.

## 2026-12-16 (later): page restructured, freelance removed (LIVE)

- Went live the same day after the owner's OK. Steps for next time: commit, push, `npm run deploy`,
  `node scripts/check-live.mjs https://abisheksridharan.pages.dev`.
- Order is now Experience (jobs only) > Projects (new: ADA, Playroom) > Research and datasets > Skills > Contact.
- `content.ts`: every project has `summary` (always visible) and `description` (behind "Details", also Buddy's source).
  Own projects moved to `ownProjects` with facts + links. ADA/truScanner no longer repeated under publications.
- Freelance section removed on the owner's request (component, data, nav, Buddy FAQ, hero line). The sample sites in
  public/work/ are still served at /work/<name>/ so links already sent keep working; their "All samples" link now just
  opens the portfolio. site-templates `check-portfolio.mjs` expects the old section, so it no longer applies here.
- Page height at 390px: 12,672 -> 7,330. Checked at 360/390/820/1440 with `check-live.mjs` + `scripts/shot.mjs`.
- LIVE already: resume PDF with the new portfolio link (commit pushed). Links also updated in portfolio-v3,
  site-templates gallery and ada-speech dashboard (uncommitted there).

## 2026-12-16: moved from Netlify to Cloudflare Pages, ADA added

- Hosting: Cloudflare Pages project `abisheksridharan` -> https://abisheksridharan.pages.dev (direct upload).
  **A push to GitHub no longer publishes: run `npm run deploy`.** Preview: `npx wrangler pages deploy --branch preview`.
- Netlify now only 301-redirects the old address, path kept (`netlify.toml`, `netlify-redirect/_redirects`). Keep that
  site: the resume PDF links to it. To roll back, restore the previous `netlify.toml` and `netlify/` from git.
- Buddy's AI: the Netlify function used Claude through Netlify's AI Gateway, which does not exist on Cloudflare.
  Now `functions/api/buddy.ts` on Workers AI (Llama 3.3 70B, free daily allowance, no key). Limits in KV `buddy-usage`:
  60 answers a day, 6 a minute per visitor. FAQ answers are unchanged and still come first. `npm run dev` has no AI.
- Content: ADA (Tamil/English speech model) in Personal projects, Publications, Buddy FAQ `ada`, hero line; skills add
  Whisper, Hugging Face, Cloudflare Workers. Numbers are from the public Hugging Face card. Links go to Hugging Face and
  PyPI because github.com/Abishek9342/ada-speech is 404 to the public.
- Terminal "building prpl" -> "building finance automation". Buddy launcher moved down (no Netlify badge now).
- Checks: new `scripts/check-live.mjs <url> [shots]` plus site-templates `check-portfolio.mjs`.
- Open: ADA is not on the resume; resume link still the old address; ADA Lab and the Balance Beyond client site are
  left off until the owner OKs them; when ADA-Translate ships, update the "Now training" sentence.


## 2026-11-26: scrollbar, Pothys rewrite, rotating intro, new resume (PUSHED, LIVE)

- `src/index.css`: html `scrollbar-width: none` + `::-webkit-scrollbar { display: none }` on html/body.
  Scrolling unchanged; the Hero's own thin inner scrollbar (Hero.css) left as is.
- Checked on dev server :5185: scrollbar gutter 0 px, page still scrolls, no page errors.
- Hero pill: "Currently building PRPL at Pothys Retail" -> "Building finance automation at Pothys Retail"
  (user: PRPL is just Pothys Retail Private Limited, not a product). Fits one line at 360/390/1440.
- PRPL renamed everywhere (user OK): title "Finance Operations Platform", FAQ questions/answers say "finance
  platform". FAQ id `prpl` and keyword 'prpl' kept so old questions still match.
- Pothys content refreshed from a survey of the Finance-Ops codebase + the company Bot (capabilities only, no
  company data, no model names): platform stats now 13 finance areas / ~20 recon engines / ~245 endpoints /
  ~1,000 tests; GST card adds GSTR-1 and Form 26AS/26Q; NEW cards Inter-Company Reconciliation Engine, Payment
  Settlement Validation, End-to-End Work Automation Agent (the company bot, 54 tools, approval cards, sandbox;
  NOT named "Buddy" here because the portfolio's own chat widget is Buddy), Production Engineering and
  Security; LLM card adds "AI explains, code calculates" + eval suite. FAQ: new work-agent, intercompany,
  settlement, prod-eng entries; agents/security/testing/stack answers updated.
- Checked: tsc + build clean, 0 console errors, Experience screenshot at 1440 reviewed, no sideways scroll at 360.
- Then user: 11 Pothys cards felt like "blabbering / showing off" -> clubbed into 4: Finance Operations Platform
  (+ production/security + M365 email), Reconciliation and Compliance Engines (GST ITC + inter-company +
  bank/payment-channel validation), LLM Finance Assistant and Agents, End-to-End Work Automation Agent.
  AP Accountant Analytics dropped from the page. FAQ answers for the merged/dropped items are now plain strings
  (not project() lookups), so Ask Buddy still answers them. Re-checked build, 1440 + 360, 0 errors.
- (later) User: hide the 04/20 counter (removed) and make the lines about HIM, not Pothys features. Now 12
  lines about who he is (experience, focus, stack, approach, side work), line 1 unchanged.
- Hero intro now rotates through 20 one-liners (`LINES` in Hero.tsx): each streams in ("generating"), holds 5 s
  ("response"), fades out; counter 01/20 top-right. Box height fixed by an invisible copy of the longest line,
  so the buttons never move (checked: same top at 1440 and 360 across 3 lines). Reduced motion: line 1, static.
  aria-label = line 1 only. Lines restate facts already on the site (no new claims, no company data).
- Resume updated to match (4 Pothys bullets, see ../Resume/handoff.md) and copied to public/Abishek-resume.pdf;
  hero line 3 now says "A year and a half" to match the resume's 1.5 years.
- User said push: committed + pushed to main (Netlify).

## 2026-11-18 — Freelance section + 5 sample sites merged in (PUSHED 89ae645, LIVE)

- New section 02 "Explore freelance projects" (`src/components/Freelance.tsx/.css`, data
  `freelanceProjects` + `freelanceWhatsappUrl` in content.ts): bento of 5 browser-frame cards (screenshot
  pans the full page on hover; phone screenshot on small screens) + dark "Your business could be next"
  WhatsApp card. Nav link "Freelance". Skills/Publications/Contact eyebrows renumbered 03/04/05.
- `public/work/<cafe|clinic|foodcart|nursery|shop>/` + `public/work/thumbs/`: BUILT output exported from
  ../site-templates (`npm run export:portfolio` there). Do not edit by hand; ~15 MB.
- App.tsx: scrolls to `location.hash` after first render (the samples' "← All samples" link is /#freelance).
- Buddy FAQ `freelance` ("Does he build websites for businesses?").
- Not on the resume (user wants it on the site). Netlify `/*` SPA redirect is fine: real files win.
- Checked: tsc + build clean; preview on :5185 (5174 is taken by Playroom); site-templates
  `scripts/check-portfolio.mjs` ALL OK (360/390/820/1440 no sideways scroll, cards/screens load,
  every /work page renders, back link lands on #freelance); section screenshots reviewed.
- Pushed on the user's "push it now"; live check against https://abisheksridharan.netlify.app with check-portfolio.mjs: ALL OK (24 checks).

## 2026-11-06 — Playroom added (pushed, Netlify auto-deploy)

- `src/data/content.ts`: new experience entry "Personal projects" (Independent, Oct 2026 – Present) with
  "Playroom: Multiplayer Games App" (live link https://playroom.vibezone-games.workers.dev). Not on the
  resume yet (user asked for it on the site).
- `src/data/faq.ts`: Buddy FAQ entry `playroom` (live + GitHub links). The AI fallback picks it up from
  content.ts automatically.
- Checked: `npm run build` clean; preview at 1440 and 390: card renders, no sideways scroll, link right;
  Buddy answers "does he have any side projects like a game?" with the Playroom entry; 0 console errors.
- Separate new site: `../portfolio-v2` (saai.pro style), pushed to github.com/Abishek9342/Funky-portfolio.

## 2026-10-28 — Pothys wording matched to the new 1-page resume (NOT pushed)

- `src/data/content.ts`: rewrote the 6 Pothys project descriptions in the resume's professional tone.
  Removed raw operational counts (3.9 lakh, ~2,000 vendors, ~92/~98 accountants, ~58K items, 54 PhonePe
  files) and the module-name list; kept ~20 modules and 500+ tests. CobuildX, skills, publications and
  dataset cards unchanged (site keeps per-project and per-dataset cards on purpose).
- `public/Abishek-resume.pdf` replaced with the new 1-page resume.
- Checked: `tsc -b` clean; desktop screenshot of localhost:5174 looks right. 360/390px check not done
  (no Playwright; headless Edge can't go that narrow), text-only change so low risk.
- Navbar fix: after clicking a nav link and scrolling, the sticky navbar disappeared. Cause:
  `overflow-x: hidden` on both `html` and `body` in `src/index.css`. Changed both to `overflow-x: clip`
  and added `scroll-padding-top: 72px` so anchored sections land below the bar. Verified with a scripted
  headless Edge run (click Skills, scroll 1200px): navbar stays at top 0, active link follows.
- **Buddy, the AI assistant** (user asked for one named Buddy):
  - Server: `netlify/functions/buddy.mts` (Netlify Function, `@anthropic-ai/sdk`), routed by the
    `/api/buddy` redirect in `netlify.toml` (must stay above the SPA `/*` rule). Model `claude-opus-5-5`,
    effort `low`, max_tokens 1024, server-side refusal fallback (`fallbacks: "default"`), auto prompt caching.
    System prompt is built from `src/data/content.ts` (+ education line), so Buddy stays in sync with the site.
    Input capped at 12 turns x 1000 chars. No key -> returns a friendly "not switched on yet" reply.
  - Local dev: `vite.config.ts` plugin serves `/api/buddy` from the same function; key from `.env.local`
    (`ANTHROPIC_API_KEY=...`, gitignored via `*.local`).
  - UI: `src/components/Buddy.tsx/.css` floating "Ask Buddy" launcher + chat panel (face whose eyes follow
    the cursor, streamed replies, suggestion chips, links clickable). Also opened by terminal `ask <q>` /
    `buddy` and Ctrl+K "Ask Buddy" (`buddyEvent.ts`).
  - Checked: tsc (incl. function + vite config), oxlint, API route (no-key reply, 400 on bad input), browser
    run at 1440/390 (open, suggestion, terminal `ask`), 0 console errors. **NOT yet tested with a real key**,
    so real Claude answers are unverified.
  - **Changed same day: Buddy now answers from a predefined FAQ, no AI, no key, free.** User has only a
    claude.ai subscription (no API credits) and the only GCP access on this machine is the employer's
    project, which shouldn't be billed or credentialed for a personal site without approval. Answer bank: `src/data/faq.ts` (general FAQs + one per project, built from `content.ts`);
    matcher: `src/components/buddyBrain.ts` (keyword scoring, stopwords, weak words, project bonus).
    Replies are typed out word by word. 33 sample questions checked: all on-topic ones match, off-topic ones
    get the fallback (email/LinkedIn). Labels say "Abishek's assistant" (not "AI").
  - **Ctrl+K command palette removed entirely** on request (CommandPalette.tsx/.css, paletteEvent.ts deleted;
    Nav.tsx/Nav.css back to the committed version). Buddy now opens only from its launcher and the terminal.
  - Free LLM options researched for later (user has no API credits): Groq free tier recommended (no card,
    fast, OpenAI-compatible); Gemini Flash free tier as alternative (free-tier prompts used by Google).
  - **2026-10-29: Buddy FAQ expanded to 57 entries (54 suggestible) + 3 follow-up chips after every reply.**
    `src/data/faq.ts` now has id/topic/q/keywords/answer/next per entry, grouped: about, Pothys, CobuildX,
    AI, skills, education & research, open source & Kaggle, contact, small talk (never suggested). Answers use
    only facts on record (content.ts + resume); no module names, no promises on Abishek's behalf.
    `buddyBrain.ts`: `match()` (exact-question shortcut, keywords weight 1, own-question words 0.75, weak
    words half, filler words ignored) and `suggest()` (entry's `next` -> same topic -> STARTERS, never an
    already-asked question). Chip taps answer the exact entry by id.
    Tests: all 54 suggested questions match themselves when typed; 43 natural questions all land right;
    off-topic -> fallback; browser run at 1440/390: 3 new chips after each reply, hidden while typing, no
    repeats, chat auto-scrolls to them, 0 console errors.
  - Same day, small talk + WhatsApp: entries can carry `patterns` (regex) checked before keywords, and
    stretched letters collapse ("Hiii" -> "hi"). Small-talk entries: hello, how-are-you, what-can-you-do,
    buddy, who-made-you, ack (ok/cool/lol), thanks, bye. Every contact-sharing answer (contact, hire,
    personal, thanks, bye, fallback) lists Email / LinkedIn / WhatsApp; `whatsappUrl` now lives in
    `content.ts` (shared with Contact.tsx) and Buddy renders wa.me links as a green "Chat on WhatsApp"
    button. Tested: 31 casual messages route right; browser run at 390px shows the button, href = DM with prefill.
  - **2026-10-29: pushed (a0f9cdd), Netlify auto-deployed within ~1 min.** Found that `/api/buddy` already
    returned real Claude answers live: Netlify AI Gateway injects ANTHROPIC_API_KEY/BASE_URL and bills the
    Netlify account's credits (same credits as hosting). User chose to turn AI on properly:
    `AI_FALLBACK = true` (FAQ first, AI only for unmatched questions); function routed by `config.path`
    (old netlify.toml redirect removed) with Netlify rate limit 6 req/60 s per IP; site-wide DAILY_LIMIT 150
    AI answers per UTC day counted in Netlify Blobs store `buddy-usage` (fails closed on Netlify; local dev
    skips via BUDDY_LOCAL); prompt says no emoji + share Email/LinkedIn/WhatsApp lines, and emoji are also
    stripped server-side; max_tokens 600, effort low, claude-opus-5-5.
  - Buddy launcher raised (bottom 76px desktop / 66px phone, panel above it) because the live site shows a
    "Powered by Netlify" badge in the bottom-right corner that covered it. Pushed e6316ad, checked live:
    launcher clickable at 390 and 1440 widths.
  - **Open:** user should check Netlify credit usage (dashboard -> usage / AI Gateway) after a few days and
    lower DAILY_LIMIT or switch to FAQ-only (`AI_FALLBACK = false`) if credits run low.
  - When adding facts to the site, add/adjust the matching FAQ entry in `faq.ts` and re-run a self-match check.
 get an Anthropic API key, set `ANTHROPIC_API_KEY` on Netlify (and in
    `.env.local`), set `AI_FALLBACK = true` in `Buddy.tsx`; unmatched questions then go to `/api/buddy`.
    Set a monthly spend limit in the Anthropic Console first (public endpoint). The function code stays in repo.
- **The motion pass below was REJECTED by the user** ("older one is better", hated the wave emoji and
  the effect overload). Fully reverted: components restored from git, motion/ease/Marquee files deleted,
  `framer-motion` uninstalled. Lesson: user wants novelty (ideas), not decoration on every section.
- Replaced with 3 focused ideas on top of the ORIGINAL design (nothing else visually changed):
  1. `Terminal.tsx`: the hero terminal is a real shell. Commands: help, about, projects, skills, papers,
     resume (downloads PDF), contact, open <github|linkedin|kaggle|pypi>, goto <section>, clear,
     `sudo hire abishek` (opens mail). History with up/down, Tab completes, Ctrl+L clears, suggestion chips
     until first use. Answers come from `content.ts`.
  2. Hero intro line streams in token by token like an LLM reply, with caret and a "generating → response"
     label (words pre-rendered hidden, so no layout shift; reduced-motion shows it instantly).
  3. `CommandPalette.tsx` (+ `paletteEvent.ts`): Ctrl/Cmd+K menu (sections, download resume, email, copy
     email, profiles), arrow keys + enter, Esc closes; "Ctrl K" button in the nav (hidden on phones).
- Checked by scripted headless Edge at 1440 and 390: commands typed and answered, goto scrolls correctly,
  palette search/close/open-by-button work, 0 console errors, no horizontal overflow; tsc + oxlint clean.
- Old (rejected) motion pass, for reference only: New `src/components/motion.tsx`
  (Reveal, TiltCard with cursor spotlight, Magnetic, ScrollProgress), `ease.ts`, `Marquee.tsx`.
  Nav = floating pill capsule that shrinks on scroll, sliding `layoutId` active pill, mobile menu as
  floating panel + blurred scrim with staggered links. Hero = word-by-word rise, gradient shimmer on
  "ship", self-typing terminal (fixed min-height, no layout jump), terminal tilt, drifting colour orbs,
  scroll parallax, magnetic buttons, scroll cue. Stack ticker between hero and Experience. Experience =
  scroll-filled timeline rail + nodes, staggered projects, hover accent bar. Skills = dark contrast band,
  2-col group cells, spring-pop tiles with brand-colour hover glow. Publications = staggered tilt cards.
  Contact = bigger title + waving hand, soft rotating glow, magnetic links. `MotionConfig reducedMotion="user"`
  plus the existing CSS reduced-motion override.
- Checked with a scripted headless Edge (CDP) run at 1440x900 and 390x844: scrolled through, screenshots of
  each section, mobile menu opens/closes, 0 console errors/warnings, no horizontal overflow; tsc + oxlint clean.
- **Not committed or pushed** (user asked to review on localhost first). Push when user approves.

## Where things are

| What | Where |
|---|---|
| Live site | https://abisheksridharan.pages.dev/ |
| Source repo | https://github.com/Abishek9342/portfolio-site (branch `main`) |
| Hosting | Cloudflare Pages, published with `npm run deploy` (`wrangler.jsonc`); Netlify only redirects the old address |
| Local copy | `C:\Users\ai_en\OneDrive\Documents\Finance\Personal\portfolio-site` |
| Resume source | `C:\Users\ai_en\OneDrive\Documents\Finance\Personal\Resume\Abishek-resume.pdf` (copied to `public/Abishek-resume.pdf` for the download button) |

## How to see changes

- **Live:** open https://abisheksridharan.netlify.app/ a minute or two after a push. Netlify's
  deploy log is in the Netlify dashboard for this site.
- **Locally before pushing:** `npm install` (first time), then `npm run dev` and open the URL it
  prints (usually http://localhost:5173/). For the production build: `npm run build` then
  `npm run preview`.
- **Phone view:** in Chrome/Edge press F12, then the device toolbar (Ctrl+Shift+M), and pick an
  iPhone or a 360px Android width.

## Where content lives

- All text (experience projects, skills, publications, Kaggle datasets, links, resume path):
  `src/data/content.ts`. In project descriptions, `**text**` is shown in bold.
- Skill tile icons: `src/data/techIcons.ts` (from `simple-icons`; a skill without an entry shows
  two-letter initials).
- Sections, in page order: Hero, Experience (01), Skills (02), Publications (03), Contact (04),
  wired in `src/App.tsx`; nav links in `src/components/Nav.tsx`.

## Updating the resume

1. Replace `public/Abishek-resume.pdf` with the new PDF (keep the file name, or update
   `profile.resumeUrl` in `src/data/content.ts`).
2. Mirror any wording changes in `src/data/content.ts` so the site and the PDF match.
3. Commit and push to `main`.

## Known issues

- `npm run lint` (oxlint) fails with "Cannot find native binding" — a broken optional-dependency
  install that predates 2026-10-07. Fix: delete `node_modules` and `package-lock.json`, run
  `npm install`. TypeScript checking still runs as part of `npm run build`.

---

## 2026-10-07 — Matched the October 2026 resume + mobile menu

- **Experience:** each company now lists separate projects (title, tech tags, description with
  bold results) instead of bullet points. Pothys Retail: PRPL Finance Operations Platform, GST
  Input Tax Credit Reconciliation, Enterprise Email Integration, LLM Finance Assistant and
  Agents, AP Accountant Performance Analytics, Bank Statement Processing Engine. CobuildX.ai:
  Lead Management MCP Server, truAI, truScanner, WarpX. No Gemini mentions, no "Onsite".
- **Removed:** the OCR featured-project section and the "More projects" section (college
  projects), with their components, CSS and nav link.
- **Publications:** YOLO-ASCA paper and truScanner, plus a Kaggle datasets row with the 4
  datasets actually published on the account (Agent Failure Atlas 2026, Fuzzy Invoice
  Reconciliation, Vendor Subset-Sum Matching, Student Performance & Placement Prediction;
  checked with `kaggle datasets list --user abishek9324`). The old "Bank Statement Multi-Format
  Parsing" link pointed to a dataset that is not published, so it was removed.
- **Skills:** same trimmed list as the resume; added Ollama, Pytest, Locust, Linux, SAP OData;
  Vertex AI now uses the Google Cloud icon.
- **Resume download:** `public/resume.pdf` replaced by `public/Abishek-resume.pdf`.
- **Location removed** from the footer and the hero terminal (matches the resume).
- **Mobile:** below 640px the nav collapses into a menu button with a dropdown (the five links
  overflowed at 360-390px and cut off Contact).
- **Checked:** `npm run build` passes; full-page renders at 360, 390 and 768px wide via headless
  Edge with device emulation showed no horizontal overflow; desktop at 1440px; resume link
  returns the PDF.
- **Pushed** to `main` on GitHub (Netlify deploys it).

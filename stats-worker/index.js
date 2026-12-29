// Cloudflare Worker `portfolio-stats`: every 30 minutes (cron in wrangler.jsonc) it reads the public download
// counts from Hugging Face, Kaggle and PyPI and stores them in KV. The site reads them through /api/stats
// (functions/api/stats.ts). No API keys. It has no public URL. Deploy: npm run deploy:stats

const HF_USER = 'abishek-aiml';
const KAGGLE_USER = 'abishek9324';
const PYPI_PACKAGES = ['ada-speech', 'ada-translate', 'truscanner'] /* add every new package here */;

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-stats/1.0', Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

// New models and datasets on the accounts are picked up by themselves. Keys are "<kind>:<id>".
async function huggingface() {
  const out = {};
  for (const kind of ['models', 'datasets']) {
    const items = await getJson(`https://huggingface.co/api/${kind}?author=${HF_USER}&expand[]=downloadsAllTime`);
    for (const x of items) out[`${kind.slice(0, -1)}:${x.id.split('/')[1]}`] = x.downloadsAllTime ?? 0;
  }
  return out;
}

// The public list can be hours old (29 Dec 2026: 245 downloads when the page said 471), so it only names the datasets;
// the numbers come from each dataset's own address. If one fails, the list's number is used for it.
async function kaggle(views) {
  const out = {};
  const listed = await getJson(`https://www.kaggle.com/api/v1/datasets/list?user=${KAGGLE_USER}`);
  const fresh = await Promise.all(listed.map((d) => getJson(`https://www.kaggle.com/api/v1/datasets/view/${d.ref}`).catch((error) => {
    console.error('kaggle', String(error));
    return d;
  })));
  for (const [i, d] of fresh.entries()) {
    const key = `dataset:${listed[i].ref.split('/')[1]}`;
    out[key] = d.downloadCount ?? 0;
    views[key] = d.viewCount ?? 0;
  }
  return out;
}

// PyPI publishes no all-time total; pypistats.org keeps the last 180 days (mirrors excluded).
async function pypi() {
  const out = {};
  for (const name of PYPI_PACKAGES) {
    const { data } = await getJson(`https://pypistats.org/api/packages/${name}/overall?mirrors=false`);
    out[`package:${name}`] = data.reduce((sum, day) => sum + day.downloads, 0);
  }
  return out;
}

export async function collect(previous) {
  const sources = { huggingface, kaggle, pypi };
  const next = {};
  for (const [name, read] of Object.entries(sources)) {
    try {
      const views = {}; // only Kaggle fills this
      const counts = await read(views);
      if (!Object.keys(counts).length) throw new Error('empty answer');
      next[name] = { counts, ...(Object.keys(views).length && { views }), updatedAt: new Date().toISOString() };
    } catch (error) {
      // One site being down must not wipe its numbers: keep the last good ones, with their own date.
      console.error(name, String(error));
      if (previous?.[name]) next[name] = previous[name];
    }
  }
  return next;
}

export default {
  async scheduled(_event, env) {
    const next = await collect(await env.STATS.get('downloads', 'json'));
    await env.STATS.put('downloads', JSON.stringify(next));
    console.log('stored', JSON.stringify(next));
  },
};

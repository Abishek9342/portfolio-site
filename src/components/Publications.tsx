import { useEffect, useState } from 'react';
import { siHuggingface, siPypi } from 'simple-icons';
import { paper, platforms, type Platform } from '../data/content';
import kaggleViews from '../data/kaggleViews.json';
import { ArrowUpRightIcon, KaggleIcon } from './Icons';
import { SectionEyebrow } from './SectionEyebrow';
import './Projects.css';
import './Publications.css';

const paths = { huggingface: siHuggingface.path, pypi: siPypi.path };

function Logo({ id }: { id: Platform['id'] }) {
  return (
    <span className={`pub-logo pub-logo-${id}`}>
      {id === 'kaggle' ? (
        <KaggleIcon size={20} /> // simple-icons only has the wordmark, unreadable this small
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d={paths[id]} />
        </svg>
      )}
    </span>
  );
}

// Written every 30 minutes by stats-worker/, served by functions/api/stats.ts.
type Stats = Partial<Record<Platform['id'], { counts: Record<string, number>; views?: Record<string, number>; updatedAt: string }>>;

function useStats(): Stats {
  const [stats, setStats] = useState<Stats>({});
  useEffect(() => {
    const stop = new AbortController();
    fetch('/api/stats', { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : {}))
      .then((s) => setStats(s as Stats))
      .catch(() => {}); // no counts is fine: the list still reads well without them
    return () => stop.abort();
  }, []);
  return stats;
}

// 214 -> "210+", 1004 -> "1,000+", 4561 -> "4,500+": rounded down to two leading digits, so it is always true.
function rounded(n: number): string {
  const step = 10 ** Math.max(0, String(n).length - 2);
  return `${(Math.floor(n / step) * step).toLocaleString('en-IN')}+`;
}

const sum = (counts: Record<string, number>) => Object.values(counts).reduce((a, b) => a + b, 0);

function Total({ value, label }: { value: number; label: string }) {
  return (
    <p className="pub-total">
      <strong>{rounded(value)}</strong>
      <span>{label}</span>
    </p>
  );
}

function PlatformCard({ platform, stats }: { platform: Platform; stats?: Stats[Platform['id']] }) {
  const counts = Object.fromEntries(Object.entries(stats?.counts ?? {}).filter(([key]) => key !== platform.notCounted));
  // The API gives fresh views for datasets only; notebooks and models come from the file (scripts/kaggle-views.mjs).
  const views = platform.id === 'kaggle' && sum({ ...kaggleViews.views, ...stats?.views });
  return (
    <article className={`pub card pub-${platform.id}`}>
      <header className="pub-side">
        <a href={platform.url} target="_blank" rel="noreferrer" className="pub-brand">
          <Logo id={platform.id} />
          <h3>{platform.name}</h3>
          <ArrowUpRightIcon size={12} />
        </a>
        <div className="pub-totals">
          {views && <Total value={views} label="views on datasets, models and notebooks" />}
          {stats && <Total value={sum(counts)} label={platform.countLabel} />}
        </div>
      </header>
      <ul className="pub-items">
        {platform.items.map((item) => (
          <li key={item.title + item.kind}>
            <a href={item.link} target="_blank" rel="noreferrer">
              <span className="pub-item-title">
                {item.title}&nbsp;<ArrowUpRightIcon size={11} />
              </span>
              <span className="pub-item-kind">{item.kind}</span>
              <span className="pub-item-note">{item.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Publications() {
  const stats = useStats();
  return (
    <section id="publications" className="section">
      <div className="container">
        <SectionEyebrow num="03" label="Published work" />
        <h2 className="section-title">Publications</h2>

        <article className="pub card">
          <header className="pub-side">
            <div className="pub-brand">
              <span className="pub-logo pub-logo-ieee" aria-hidden="true">
                IEEE
              </span>
              <h3>IEEE Xplore</h3>
            </div>
            <p className="pub-venue">{paper.venue}</p>
          </header>
          <div className="pub-paper">
            <span className="own-kind">Research paper</span>
            <h3 className="own-title">
              {paper.name}: {paper.title}
            </h3>
            <div className="own-links">
              <a href={paper.link} target="_blank" rel="noreferrer">
                Read the paper
                <ArrowUpRightIcon size={11} />
              </a>
            </div>
          </div>
        </article>
        {platforms.map((p) => (
          <PlatformCard platform={p} stats={stats[p.id]} key={p.id} />
        ))}
      </div>
    </section>
  );
}

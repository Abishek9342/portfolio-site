import { useEffect, useState } from 'react';
import { siHuggingface, siPypi } from 'simple-icons';
import { paper, platforms, type Platform } from '../data/content';
import { ArrowUpRightIcon, KaggleIcon } from './Icons';
import { PackageRun } from './PackageRun';
import { PaperScene } from './PaperScene';
import './Publications.css';

function PlatformIcon({ id }: { id: Platform['id'] }) {
  if (id === 'kaggle') return <KaggleIcon size={22} />; // simple-icons only has the wordmark, unreadable this small
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d={(id === 'pypi' ? siPypi : siHuggingface).path} />
    </svg>
  );
}

// Written every 30 minutes by stats-worker/, served by functions/api/stats.ts.
type Stats = Partial<Record<Platform['id'], { counts: Record<string, number>; updatedAt: string }>>;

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

function PlatformPanel({ platform, stats }: { platform: Platform; stats?: Stats[Platform['id']] }) {
  const total = stats && Object.values(stats.counts).reduce((a, b) => a + b, 0);
  return (
    <article className={`pub-panel pub-${platform.id}`}>
      <header className="pub-head">
        <a href={platform.url} target="_blank" rel="noreferrer" className="pub-brand">
          <span className="pub-logo">
            <PlatformIcon id={platform.id} />
          </span>
          <h3>{platform.name}</h3>
          <ArrowUpRightIcon size={12} />
        </a>
        <p className="pub-total">
          {total !== undefined && (
            <>
              <strong>{rounded(total)}</strong>
              <span>{platform.countLabel}</span>
            </>
          )}
        </p>
      </header>
      {platform.id === 'pypi' ? (
        <div className="pkgs">
          {platform.items.map((item) => item.run && <PackageRun item={{ ...item, run: item.run }} key={item.title} />)}
        </div>
      ) : (
        <ul className="pub-items">
          {platform.items.map((item) => (
            <li key={item.title + item.kind}>
              <a href={item.link} target="_blank" rel="noreferrer">
                <span className="pub-item-title">{item.title}</span>
                <span className="pub-item-kind">{item.kind}</span>
                <span className="pub-item-note">{item.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {platform.facts && (
        <dl className="pub-facts">
          {platform.facts.map((f) => (
            <div key={f.value}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

export function Publications() {
  const stats = useStats();
  return (
    <section id="publications" className="section pub-section">
      <div className="container">
        <h2 className="section-title">Research and free tools</h2>

        <div className="pub-mosaic">
          <article className="pub-panel pub-paper">
            <div>
              <span className="pub-paper-kind">Research paper, IEEE Xplore</span>
              <h3>
                <strong>{paper.name}</strong>
                {paper.title}
              </h3>
              <p>{paper.gist}</p>
              <dl>
                {paper.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
              <span className="pub-paper-foot">
                Against YOLOv11. {paper.venue}
                <a href={paper.link} target="_blank" rel="noreferrer" className="pub-paper-link">
                  Read the paper <ArrowUpRightIcon size={12} />
                </a>
              </span>
            </div>
            <PaperScene />
          </article>
          {platforms.map((p) => (
            <PlatformPanel platform={p} stats={stats[p.id]} key={p.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

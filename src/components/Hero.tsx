import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { projectUrl } from '../data/stories';
import { useMedia } from '../lib/useMedia';
import { ArrowUpRightIcon, DownloadIcon } from './Icons';
import { Terminal } from './Terminal';
import './Hero.css';

// The intro streams in like an AI's answer, waits to be read, and the next one follows. Screen readers get the first.
const LINES = [
  "Production LLM platforms, agentic tools and full-stack applications, from a Claude-integrated MCP server to a finance platform used daily by a retailer's finance team.",
  'I own what I build end to end: architecture, backend, frontend, tests, deployment and keeping it running.',
  'I build AI that can be trusted with real numbers. Code does the calculating, the model does the explaining.',
  'Agentic AI is my focus: agents that use tools, ask before they act, and have a second model checking the first.',
  'Beyond the day job: open Tamil speech and translation models, PyPI tools and Kaggle datasets.',
];
const WORDS = LINES.map((l) => l.split(/(?<= )/));
const LONGEST = LINES.reduce((a, b) => (b.length > a.length ? b : a)); // holds the height, so nothing below moves
const HOLD_MS = 5500;
const FADE_MS = 350;

// The proof under the tagline. Each opens its story.
const SHIPPED = [
  { value: 'Used daily', name: 'Finance platform', fact: 'One place for 13 finance areas', project: 'Finance Operations Platform' },
  { value: '54 tools', name: 'Work agent', fact: 'Does office tasks, asks before it sends', project: 'End-to-End Work Automation Agent' },
  { value: '4.67%', name: 'Tamil speech AI', fact: "Error rate, against Whisper's 11.33%", project: 'ADA: Tamil and English Speech Models' },
  { value: '300+', name: 'Code scanner', fact: 'Kinds of private data found, free on PyPI', project: 'truScanner (open source, PyPI)' },
];

function useStream(still: boolean) {
  const [{ line, shown, leaving }, set] = useState({ line: 0, shown: 0, leaving: false });
  const total = WORDS[line].length;
  useEffect(() => {
    if (still) return;
    const wait = shown < total ? (shown ? 38 + Math.random() * 50 : 500) : leaving ? FADE_MS : HOLD_MS;
    const t = window.setTimeout(
      () => set((s) => (s.shown < total ? { ...s, shown: s.shown + 1 } : s.leaving ? { line: (s.line + 1) % LINES.length, shown: 0, leaving: false } : { ...s, leaving: true })),
      wait,
    );
    return () => clearTimeout(t);
  }, [shown, total, leaving, still]);
  return { line, leaving, shown: still ? total : shown, streaming: !still && shown < total };
}

export function Hero() {
  const { line, shown, leaving, streaming } = useStream(useMedia('(prefers-reduced-motion: reduce)'));

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-who">
            <i aria-hidden="true" />
            <strong>{profile.name}</strong> {profile.role} at Pothys Retail
          </p>
          <h1 className="hero-title">
            I build AI systems that <span className="accent-em">ship</span>, <span className="hero-whole">not just demos.</span>
          </h1>
          <p className="sr-only">{LINES[0]}</p>
          <div className="hero-sub" aria-hidden="true">
            <span className="hero-sub-sizer">{LONGEST}</span>
            <span key={line} className={leaving ? 'hero-sub-line is-leaving' : 'hero-sub-line'}>
              {WORDS[line].map((word, i) => (
                <span key={i} className={i < shown ? 'tok tok-on' : 'tok'}>
                  {word}
                  {i === shown - 1 && streaming && <span className="tok-caret" />}
                </span>
              ))}
            </span>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href={profile.resumeUrl} download>
              <DownloadIcon size={15} />
              Download resume
            </a>
            <a className="btn btn-secondary" href="#projects">
              Try my work
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </div>
        <Terminal />
      </div>

      <ul className="container hero-shipped" aria-label="Shipped work">
        {SHIPPED.map((s) => (
          <li key={s.name}>
            <a href={projectUrl(s.project)}>
              <strong>{s.value}</strong>
              <b>
                {s.name}
                <ArrowUpRightIcon size={13} />
              </b>
              <span>{s.fact}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

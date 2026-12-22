import { useEffect, useRef, useState } from 'react';
import translations from '../../data/translations.json';
import { adaIsLive, translateLive, wakeAda, type Translated } from '../../lib/ada';
import { TranslateChart } from './TranslateChart';

// Sentences and every model's output come from the public ada-tamil-translate-bench dataset, unchanged.
export type Direction = 'ta-en' | 'en-ta';
const LANG = { 'ta-en': { from: 'ta', to: 'en' }, 'en-ta': { from: 'en', to: 'ta' } } as const;

export function TranslateDemo() {
  const [direction, setDirection] = useState<Direction>(adaIsLive ? 'en-ta' : 'ta-en'); // typing English needs no Tamil keyboard
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0); // words of ADA's answer on screen; 0 = not started
  const [typed, setTyped] = useState<string | null>(adaIsLive ? '' : null); // the visitor's own sentence; null = a saved one
  const [answer, setAnswer] = useState<Translated>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const job = useRef<AbortController>(undefined);
  const live = typed !== null;
  const set = translations[direction];
  const { source, person, outputs } = set[index];
  const [ada, ...others] = outputs;
  const words = (live ? (answer?.translation ?? '') : ada.text).split(' ');
  const done = shown >= words.length;

  useEffect(() => {
    if (!shown || done) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setShown(still ? words.length : shown + 1), 90);
    return () => clearTimeout(t);
  }, [shown, done, words.length]);

  useEffect(() => () => job.current?.abort(), []);

  function clear(next: string | null) {
    job.current?.abort();
    setTyped(next);
    setAnswer(undefined);
    setBusy(false);
    setFailed(false);
    setShown(0);
  }

  async function run() {
    if (!live) return setShown(1);
    clear(typed);
    const task = new AbortController();
    job.current = task;
    setBusy(true);
    try {
      await translateLive(typed, LANG[direction].to, setAnswer, task.signal);
      setShown(1);
    } catch {
      if (!task.signal.aborted) setFailed(true);
    }
    if (!task.signal.aborted) setBusy(false);
  }

  function pick(d: Direction, i: number) {
    clear(live ? '' : null);
    setDirection(d);
    setIndex(i);
    setShown(0);
  }

  return (
    <div className="stage ada-demo tr-demo">
      <div className="ada-player">
        <div className="ada-clips" role="group" aria-label="Direction">
          <button type="button" aria-pressed={direction === 'ta-en'} onClick={() => pick('ta-en', 0)}>
            Tamil to English
          </button>
          <button type="button" aria-pressed={direction === 'en-ta'} onClick={() => pick('en-ta', 0)}>
            English to Tamil
          </button>
        </div>
        {live ? (
          <textarea
            className="tr-source tr-typed"
            lang={LANG[direction].from}
            value={typed}
            maxLength={300}
            rows={2}
            placeholder={direction === 'ta-en' ? 'உங்கள் வாக்கியத்தை இங்கே எழுதுங்கள்' : 'Type any sentence in English'}
            aria-label="Your sentence"
            spellCheck={false}
            onFocus={wakeAda}
            onChange={(e) => clear(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
              e.preventDefault();
              if (typed.trim()) void run();
            }}
          />
        ) : (
          <p className="tr-source" lang={LANG[direction].from}>
            {source}
          </p>
        )}
        <div className="tr-actions">
          <button type="button" className="tr-go" onClick={() => void run()} disabled={busy || shown > 0 || typed?.trim() === ''}>
            {busy ? 'Translating' : 'Translate'}
          </button>
          <button
            type="button"
            className="tr-next"
            onClick={() => {
              const next = live ? index : (index + 1) % set.length;
              clear(null);
              setIndex(next);
            }}
          >
            {live ? 'Compare with bigger models' : 'Next sentence'}
          </button>
          {adaIsLive && !live && (
            <button type="button" className="tr-next" onClick={() => clear('')}>
              Type my own
            </button>
          )}
        </div>
        {live && failed && <p className="ada-hint">The model server is busy or waking up. Give it a few seconds and try again.</p>}
        <dl className="ada-output">
          <div className={shown ? 'ada-english on' : 'ada-english'}>
            <dt>ADA-Translate, 200M{live && answer ? `, in ${answer.translated} s` : ''}</dt>
            <dd lang={LANG[direction].to}>
              {words.map((w, i) => (
                <span key={i} className={i < shown ? 'tr-word on' : 'tr-word'}>
                  {w}{' '}
                </span>
              ))}
            </dd>
          </div>
          {!live && <div className={done ? 'ada-person tr-others on' : 'ada-person tr-others'}>
            {others.map((o) => (
              <div key={o.name}>
                <dt>
                  {o.name}, {o.size}
                </dt>
                <dd lang={LANG[direction].to}>{o.text}</dd>
              </div>
            ))}
            <div>
              <dt>A human translator</dt>
              <dd lang={LANG[direction].to}>{person}</dd>
            </div>
          </div>}
        </dl>
      </div>
      <TranslateChart direction={direction} />
    </div>
  );
}

import { useEffect, useState } from 'react';
import translations from '../../data/translations.json';
import { TranslateChart } from './TranslateChart';

// Sentences and every model's output come from the public ada-tamil-translate-bench dataset, unchanged.
export type Direction = 'ta-en' | 'en-ta';
const LANG = { 'ta-en': { from: 'ta', to: 'en' }, 'en-ta': { from: 'en', to: 'ta' } } as const;

export function TranslateDemo() {
  const [direction, setDirection] = useState<Direction>('ta-en');
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0); // words of ADA's answer on screen; 0 = not started
  const set = translations[direction];
  const { source, person, outputs } = set[index];
  const [ada, ...others] = outputs;
  const words = ada.text.split(' ');
  const done = shown >= words.length;

  useEffect(() => {
    if (!shown || done) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setShown(still ? words.length : shown + 1), 90);
    return () => clearTimeout(t);
  }, [shown, done, words.length]);

  function pick(d: Direction, i: number) {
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
        <p className="tr-source" lang={LANG[direction].from}>
          {source}
        </p>
        <div className="tr-actions">
          <button type="button" className="tr-go" onClick={() => setShown(1)} disabled={shown > 0}>
            Translate
          </button>
          <button type="button" className="tr-next" onClick={() => pick(direction, (index + 1) % set.length)}>
            Next sentence
          </button>
        </div>
        <dl className="ada-output">
          <div className={shown ? 'ada-english on' : 'ada-english'}>
            <dt>ADA-Translate, 200M</dt>
            <dd lang={LANG[direction].to}>
              {words.map((w, i) => (
                <span key={i} className={i < shown ? 'tr-word on' : 'tr-word'}>
                  {w}{' '}
                </span>
              ))}
            </dd>
          </div>
          <div className={done ? 'ada-person tr-others on' : 'ada-person tr-others'}>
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
          </div>
        </dl>
      </div>
      <TranslateChart direction={direction} />
    </div>
  );
}

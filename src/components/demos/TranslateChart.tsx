import type { Direction } from './TranslateDemo';

// chrF++ on IN22-Gen, speech-style input (public model cards). Size in billions of parameters.
type Point = { name: string; size: number; place: 'below' | 'above' | 'left' | 'end' | 'top-end'; own?: boolean };
const MODELS: Point[] = [
  { name: 'ADA-Translate', size: 0.2, place: 'above', own: true },
  { name: 'IndicTrans2, its base', size: 0.2, place: 'above' },
  { name: 'NLLB-200', size: 0.6, place: 'below' },
  { name: 'NLLB-200', size: 1.3, place: 'left' },
  { name: 'SeamlessM4T v2', size: 2.3, place: 'end' },
  { name: 'MADLAD-400', size: 3, place: 'top-end' },
];
const TESTS: Record<Direction, { scores: number[]; from: number; to: number }> = {
  'ta-en': { scores: [56.15, 53.5, 48.21, 51.86, 50.59, 51.85], from: 46, to: 58 },
  'en-ta': { scores: [47.25, 44.62, 39.24, 42.45, 41.73, 37.86], from: 36, to: 49 },
};

const sizeLabel = (b: number) => (b < 1 ? `${b * 1000}M` : `${b}B`);
const xOf = (b: number) => (Math.log(b / 0.14) / Math.log(3.6 / 0.14)) * 100;

export function TranslateChart({ direction }: { direction: Direction }) {
  const { scores, from, to } = TESTS[direction];
  return (
    <figure className="tr-chart">
      <figcaption>
        Accuracy against model size
      </figcaption>
      <div className="tr-plot">
        {[0.25, 0.5, 0.75].map((g) => (
          <i className="tr-grid" key={g} style={{ bottom: `${g * 100}%` }} />
        ))}
        <span className="tr-axis-y">More accurate</span>
        <span className="tr-axis-x">Bigger model</span>
        {MODELS.map((m, i) => (
          <div
            // English to Tamil: NLLB-200 600M sits just above MADLAD-400, so its name goes on top
            className={`tr-point tr-${direction === 'en-ta' && m.size === 0.6 ? 'above' : m.place}${m.own ? ' tr-own' : ''}`}
            key={m.name + m.size}
            style={{ left: `${xOf(m.size)}%`, bottom: `${((scores[i] - from) / (to - from)) * 100}%` }}
          >
            <span>
              <b>{m.name}</b> {sizeLabel(m.size)}, {scores[i].toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <p className="stage-note">
        chrF++ score on IN22-Gen with speech-style text. The scale starts at {from}. All outputs are public.
      </p>
    </figure>
  );
}

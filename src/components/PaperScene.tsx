import { useState } from 'react';
import { useSteps } from './work/useSteps';

// A drawing of the paper's idea, from its published abstract: detect, put into words, compare with the safety rules.
const STEPS = ['Find small things, even half hidden', 'Compare with the safety rules', 'Flag the risk'];

export function PaperScene() {
  const { ref, step } = useSteps<HTMLDivElement>(3, 1300);
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? step;

  return (
    <div className="scene" ref={ref}>
      <svg viewBox="72 44 288 142" role="img" aria-label="Two workers on a scaffold. One has no helmet and is flagged.">
        <g stroke="#e9c3ae" strokeWidth="3" fill="none" opacity="0.75">
          <path d="M80 40v150M214 40v150M352 40v150M70 178h292M80 178L214 112M214 178L352 112" />
        </g>
        {[
          { x: 120, helmet: true },
          { x: 306, helmet: false },
        ].map(({ x, helmet }) => (
          <g key={x}>
            <circle cx={x} cy={102} r={13} fill="#f7dfd2" />
            {helmet && <path d={`M${x - 18} 99a18 17 0 0 1 36 0z`} fill="#ffd21e" />}
            <path d={`M${x - 17} 176v-40a17 17 0 0 1 34 0v40z`} fill="#4a2413" />
            <path d={`M${x - 17} 143h34v8h-34z`} fill="#ffd21e" />
          </g>
        ))}
        <g className={at > 0 ? 'boxes is-on' : 'boxes'} fill="none" strokeWidth="2.5" stroke="#fff">
          <rect x="96" y="76" width="48" height="30" rx="3" />
          <rect x="282" y="82" width="48" height="34" rx="3" className={at > 2 ? 'risk' : undefined} />
        </g>
        <g className={at > 0 ? 'boxes is-on' : 'boxes'} fontSize="13" fontWeight="600" fill="#fff">
          <text x="96" y="69">helmet</text>
          <text x="282" y="75">{at > 1 ? 'no helmet' : 'head'}</text>
        </g>
      </svg>
      <ol>
        {STEPS.map((s, i) => (
          <li key={s}>
            <button type="button" aria-pressed={at === i + 1} onClick={() => setPicked(i + 1)}>
              {s}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

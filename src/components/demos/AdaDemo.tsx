import { useEffect, useRef, useState } from 'react';
import clips from '../../data/adaClips.json';
import { adaIsLive } from '../../lib/ada';
import { YourVoice } from './YourVoice';

// Real recordings from the Google FLEURS test set (CC BY 4.0) with the output ADA gave for them, taken from the
// public ada-tamil-translate-bench dataset. Nothing here was written by hand. The third clip has a mistake on purpose.
const LABELS = ['Pyramid', 'White smoke', 'Lions'];
const NOTES = ['', '', 'ADA heard every word, then translated "prides" as "braids". Rare words are still hard.'];

// Characters wrong on Kathbath, speakers not in training (public model card).
const ERRORS = [
  { name: 'ADA', size: '244M', value: 4.67, own: true },
  { name: 'Whisper large-v3', size: '1.55B', value: 11.33 },
  { name: 'Whisper small', size: '244M', value: 19.05 },
];

export function AdaDemo() {
  const [index, setIndex] = useState(0);
  const [own, setOwn] = useState(adaIsLive); // the visitor's voice instead of a saved clip
  const [state, setState] = useState<'idle' | 'playing' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const clip = clips[index];
  const words = clip.tamil.split(' ');

  useEffect(() => {
    if (state !== 'playing') return;
    let frame = 0;
    const tick = () => {
      const el = audio.current;
      if (el?.duration) setProgress(el.currentTime / el.duration);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [state]);

  function finish() {
    setState('done');
    setProgress(1);
  }

  function pick(i: number) {
    audio.current?.pause();
    setIndex(i);
    setOwn(false);
    setState('idle');
    setProgress(0);
  }

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (state === 'playing') {
      el.pause();
      finish();
      return;
    }
    el.currentTime = 0;
    setProgress(0);
    setState('playing');
    el.play().catch(finish); // no sound available: still show what ADA wrote
  }

  const shown = state === 'done' ? words.length : Math.ceil(words.length * progress);

  return (
    <div className="stage ada-demo">
      <div className="ada-player">
        <div className="ada-clips" role="group" aria-label="Choose a recording">
          {adaIsLive && (
            <button
              type="button"
              aria-pressed={own}
              onClick={() => {
                pick(index);
                setOwn(true);
              }}
            >
              Your voice
            </button>
          )}
          {clips.map((c, i) => (
            <button type="button" key={c.id} aria-pressed={!own && i === index} onClick={() => pick(i)}>
              {LABELS[i]}
            </button>
          ))}
        </div>
        {own ? <YourVoice /> : (
        <>
        <div className="ada-transport">
          <button type="button" className="ada-play" onClick={toggle} aria-label={state === 'playing' ? 'Stop' : 'Play the recording'}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d={state === 'playing' ? 'M7 6h10v12H7z' : 'M8 5.2v13.6L19 12z'} />
            </svg>
          </button>
          <div className="ada-wave" aria-hidden="true">
            {clip.peaks.map((p, i) => (
              <i key={i} className={i / clip.peaks.length < progress ? 'on' : undefined} style={{ height: `${Math.max(6, p * 100)}%` }} />
            ))}
          </div>
          <span className="ada-time">{clip.seconds} s</span>
        </div>
        <audio ref={audio} key={clip.id} src={`/demo/ada/${clip.id}.mp3`} preload="none" onEnded={finish} onPause={(e) => !e.currentTarget.ended && setState((s) => (s === 'playing' ? 'idle' : s))} />

        <dl className="ada-output">
          <div>
            <dt>What ADA heard</dt>
            <dd lang="ta" className="ada-tamil">
              {/* The full text always takes its space, so nothing jumps while the words appear. */}
              {words.map((w, i) => (
                <span key={i} className={i < shown ? 'on' : undefined}>
                  {w}{' '}
                </span>
              ))}
            </dd>
          </div>
          <div className={state === 'done' ? 'ada-english on' : 'ada-english'}>
            <dt>What ADA-Translate wrote</dt>
            <dd>{clip.english}</dd>
          </div>
          <div className={state === 'done' ? 'ada-person on' : 'ada-person'}>
            <dt>A human translator, for comparison</dt>
            <dd>{clip.person}</dd>
          </div>
        </dl>
        {state === 'idle' && <p className="ada-hint">Press play. The words appear as the speaker says them.</p>}
        {state === 'done' && NOTES[index] && <p className="ada-hint">{NOTES[index]}</p>}
        </>
        )}
      </div>

      <figure className="ada-chart">
        <figcaption>
          Characters wrong, new Tamil speakers <span>Lower is better</span>
        </figcaption>
        {ERRORS.map((e) => (
          <div className={e.own ? 'bar own-bar' : 'bar'} key={e.name}>
            <span className="bar-name">
              {e.name} <small>{e.size}</small>
            </span>
            <span className="bar-value">{e.value}%</span>
            <span className="bar-track">
              <i style={{ width: `${(e.value / 19.05) * 100}%` }} />
            </span>
          </div>
        ))}
        <p className="stage-note">
          Recordings: Google FLEURS test set. Output saved from the released models, not typed in.
        </p>
      </figure>
    </div>
  );
}

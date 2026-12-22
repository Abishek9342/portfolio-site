import { useEffect, useRef, useState } from 'react';
import { capture, listen, MAX_SECONDS, toPeaks, toWav, wakeAda, type Heard } from '../../lib/ada';

type State = 'idle' | 'recording' | 'working' | 'done' | 'failed';
const FLAT = Array<number>(64).fill(0);
const OTHER = { ta: 'English', en: 'Tamil' };

/** Speak, and the released models write it down and translate it. */
export function YourVoice() {
  const [language, setLanguage] = useState<'ta' | 'en'>('ta');
  const [state, setState] = useState<State>('idle');
  const [bars, setBars] = useState(FLAT);
  const [seconds, setSeconds] = useState(0);
  const [heard, setHeard] = useState<Heard>();
  const [problem, setProblem] = useState('');
  const stop = useRef<() => void>(undefined); // ends the recording now running
  const job = useRef<AbortController>(undefined);

  useEffect(() => {
    wakeAda();
    return () => {
      job.current?.abort();
      stop.current?.();
    };
  }, []);

  function fail(message: string) {
    setProblem(message);
    setState('failed');
  }

  function reset() {
    job.current?.abort();
    setState('idle');
    setBars(FLAT);
    setSeconds(0);
    setHeard(undefined);
  }

  async function record() {
    reset();
    const task = new AbortController();
    job.current = task;
    let mic: MediaStream;
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch {
      fail('No microphone. Allow it in your browser and try again.');
      return;
    }
    const began = performance.now();
    let finish: () => Promise<Float32Array>;
    try {
      finish = await capture(mic, (block) => {
        if (task.signal.aborted || !stop.current) return;
        const now = (performance.now() - began) / 1000;
        setBars((b) => [...b.slice(1), Math.min(1, block.reduce((m, s) => Math.max(m, Math.abs(s)), 0) * 1.6)]);
        setSeconds(now);
        if (now >= MAX_SECONDS) stop.current();
      });
    } catch (e) {
      console.warn('ADA: recording failed', e);
      fail('This browser could not record. Open the page in Chrome, Edge or Safari.');
      return;
    }
    if (task.signal.aborted) return void finish();

    stop.current = async () => {
      stop.current = undefined;
      const samples = await finish();
      if (task.signal.aborted) return;
      if (performance.now() - began < 700) return fail('That was too short. Tap, speak, then tap again.');
      if (!samples.some((s) => Math.abs(s) > 0.0005)) return fail('No sound came from your microphone. Check that it is not muted, or open this page in Chrome or Edge.');
      setState('working');
      setBars(toPeaks(samples));
      setSeconds(samples.length / 16_000);
      try {
        await listen(toWav(samples), language, setHeard, task.signal);
        setState('done');
      } catch (e) {
        if (task.signal.aborted) return;
        console.warn('ADA: server failed', e);
        fail('The model server is busy or waking up. Give it a few seconds and try again.');
      }
    };
    setState('recording');
  }

  function choose(l: 'ta' | 'en') {
    if (l === language) return;
    job.current?.abort();
    stop.current?.();
    reset();
    setLanguage(l);
  }

  const recording = state === 'recording';
  const hint = {
    idle: `Tap the microphone and say anything in ${language === 'ta' ? 'Tamil' : 'English'}, up to ${MAX_SECONDS} seconds.`,
    recording: 'Listening. Tap again when you are done.',
    working: heard ? 'Translating.' : 'ADA is writing down what you said.',
    done: heard?.text ? `Written in ${heard.heard} s${heard.translated ? `, translated in ${heard.translated} s` : ''}, with no GPU.` : 'ADA heard no speech. Try again, a little closer to the microphone.',
    failed: problem,
  }[state];

  return (
    <>
      <div className="voice-lang" role="group" aria-label="Language you will speak">
        <button type="button" aria-pressed={language === 'ta'} onClick={() => choose('ta')}>
          I speak Tamil
        </button>
        <button type="button" aria-pressed={language === 'en'} onClick={() => choose('en')}>
          I speak English
        </button>
      </div>
      <div className="ada-transport">
        <button
          type="button"
          className={recording ? 'ada-play is-recording' : 'ada-play'}
          onClick={() => (recording ? stop.current?.() : void record())}
          disabled={state === 'working'}
          aria-label={recording ? 'Stop recording' : 'Record your voice'}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d={recording ? 'M7 7h10v10H7z' : 'M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 1 0-7 0v5A3.5 3.5 0 0 0 12 15zm-1 3.4V21h2v-2.6a7 7 0 0 0 6-6.9h-2a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9z'} />
          </svg>
        </button>
        <div className="ada-wave" aria-hidden="true">
          {bars.map((p, i) => (
            <i key={i} className={state === 'idle' ? undefined : 'on'} style={{ height: `${Math.max(6, p * 100)}%` }} />
          ))}
        </div>
        <span className="ada-time">{seconds.toFixed(1)} s</span>
      </div>
      <p className="ada-hint voice-hint" role="status">
        {hint}
      </p>
      <dl className="ada-output voice-output">
        <div className={heard?.text ? 'ada-english on' : 'ada-english'}>
          <dt>What ADA heard</dt>
          <dd lang={language}>{heard?.text}</dd>
        </div>
        <div className={heard?.translation ? 'ada-english on' : 'ada-english'}>
          <dt>In {OTHER[language]}, by ADA-Translate</dt>
          <dd lang={language === 'ta' ? 'en' : 'ta'}>{heard?.translation}</dd>
        </div>
      </dl>
      <p className="stage-note">Your recording is read once and never saved.</p>
    </>
  );
}

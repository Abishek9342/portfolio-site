// The live ADA models, run by live-demo/ on a small server. Without the address the page shows the saved clips only.
const API = import.meta.env.VITE_ADA_API?.replace(/\/$/, '');
export const adaIsLive = Boolean(API);

const RATE = 16_000;
export const MAX_SECONDS = 15;

export type Heard = { text: string; heard: number; translation?: string; translated?: number };
export type Translated = { translation: string; translated: number };

/** Wakes the server if it is asleep, so the visitor does not wait for it after speaking. */
export function wakeAda() {
  if (API) void fetch(`${API}/gradio_api/info`).catch(() => {});
}

/** Calls the server and hands over each result as it arrives. */
async function call<T>(name: string, data: unknown[], onPart: (part: T) => void, signal: AbortSignal) {
  const url = `${API}/gradio_api/call/${name}`;
  const post = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }), signal });
  if (!post.ok) throw new Error(`ada ${post.status}`);
  const { event_id } = (await post.json()) as { event_id: string };
  const res = await fetch(`${url}/${event_id}`, { signal });
  if (!res.ok || !res.body) throw new Error(`ada ${res.status}`);

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) throw new Error('ada: ended early');
    buffer += value;
    const events = buffer.split('\n\n');
    buffer = events.pop() ?? '';
    for (const event of events) {
      const kind = /^event: (.*)$/m.exec(event)?.[1];
      const body = /^data: (.*)$/m.exec(event)?.[1];
      if (kind === 'error') throw new Error('ada: failed');
      if ((kind === 'generating' || kind === 'complete') && body && body !== 'null') onPart(JSON.parse(body)[0] as T);
      if (kind === 'complete') return;
    }
  }
}

export const listen = (wav: string, language: 'ta' | 'en', onPart: (p: Heard) => void, signal: AbortSignal) =>
  call('speak', [wav, language], onPart, signal);

export const translateLive = (text: string, to: 'ta' | 'en', onPart: (p: Translated) => void, signal: AbortSignal) =>
  call('translate', [text, to], onPart, signal);

/**
 * Raw samples from the microphone. Not MediaRecorder: some browsers hand back a file they cannot decode themselves.
 * `onBlock` gets each block as it arrives; `stop` ends the capture and returns everything heard, at 16 kHz.
 */
export async function capture(mic: MediaStream, onBlock: (block: Float32Array) => void) {
  const context = new AudioContext();
  const blocks: Float32Array[] = [];
  const close = () => {
    mic.getTracks().forEach((t) => t.stop());
    if (context.state !== 'closed') void context.close();
  };
  try {
    void context.resume(); // iPhones start it paused
    await context.audioWorklet.addModule('/mic-worklet.js');
    const node = new AudioWorkletNode(context, 'mic');
    node.port.onmessage = (e: MessageEvent<Float32Array>) => {
      blocks.push(e.data);
      onBlock(e.data);
    };
    context.createMediaStreamSource(mic).connect(node).connect(context.destination); // silent, but keeps it running
  } catch (e) {
    close();
    throw e;
  }
  return async (): Promise<Float32Array> => {
    const rate = context.sampleRate;
    close();
    const length = blocks.reduce((n, b) => n + b.length, 0);
    if (!length) return new Float32Array(0);
    const offline = new OfflineAudioContext(1, Math.min(Math.ceil((length / rate) * RATE), (MAX_SECONDS + 0.5) * RATE), RATE);
    const source = offline.createBufferSource();
    source.buffer = offline.createBuffer(1, length, rate);
    let at = 0;
    for (const b of blocks) {
      source.buffer.getChannelData(0).set(b, at);
      at += b.length;
    }
    source.connect(offline.destination);
    source.start();
    return (await offline.startRendering()).getChannelData(0);
  };
}

/** 16-bit WAV as base64, the one format the server reads. */
export function toWav(samples: Float32Array): string {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const view = new DataView(bytes.buffer);
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  text(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true));
  let binary = '';
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
}

/** The recording as bar heights, the same look as the saved clips. */
export function toPeaks(samples: Float32Array, bars = 64): number[] {
  const size = Math.max(1, Math.floor(samples.length / bars));
  const peaks = Array.from({ length: bars }, (_, i) => samples.subarray(i * size, (i + 1) * size).reduce((m, s) => Math.max(m, Math.abs(s)), 0));
  const top = Math.max(...peaks, 0.05);
  return peaks.map((p) => p / top);
}

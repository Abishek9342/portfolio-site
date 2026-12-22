"""ADA live demo: speech (or typed text) in, transcript and translation out. All three models are the published ones.

Recordings are read in memory, never written to disk and never logged.
Run locally: python app.py  (http://127.0.0.1:7860)
"""

import base64
import binascii
import io
import os
import time
import wave

import gradio as gr
import numpy as np
from ada_translate import Translator
from faster_whisper import WhisperModel

RATE = 16_000
MAX_SECONDS = 16
MAX_CHARS = 300
THREADS = int(os.environ.get("ADA_THREADS", "2"))

stt = WhisperModel("abishek-aiml/ada-stt-tamil-244m", device="cpu", compute_type="int8", cpu_threads=THREADS)
mt = Translator(threads=THREADS)
for warm in ("வணக்கம்", "hello"):  # load both directions now, not on the first visitor
    mt.translate(warm)


def read_wav(data: str) -> np.ndarray:
    """16 kHz mono 16-bit WAV, base64. The page always sends exactly this."""
    if len(data) > MAX_SECONDS * RATE * 2 * 4 / 3 + 1000:
        raise gr.Error("The recording is too long.")
    try:
        with wave.open(io.BytesIO(base64.b64decode(data, validate=True))) as w:
            if (w.getframerate(), w.getnchannels(), w.getsampwidth()) != (RATE, 1, 2):
                raise gr.Error("Expected 16 kHz mono audio.")
            pcm = w.readframes(w.getnframes())
    except (binascii.Error, wave.Error, EOFError) as e:
        raise gr.Error("The recording could not be read.") from e
    return np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768


def speak(audio: str, language: str):
    """Yields the transcript as soon as it is ready, then the same with its translation."""
    if language not in ("ta", "en"):
        raise gr.Error("Language must be ta or en.")
    samples = read_wav(audio)
    start = time.perf_counter()
    segments, _ = stt.transcribe(samples, language=language, beam_size=5, vad_filter=True, without_timestamps=True,
                                 condition_on_previous_text=False, temperature=0.0)  # no retries: they take 10 times longer
    text = " ".join(s.text.strip() for s in segments).strip()
    out = {"text": text, "heard": round(time.perf_counter() - start, 2)}
    yield out
    if text:
        start = time.perf_counter()
        translation = mt.translate(text, to="en" if language == "ta" else "ta")
        yield {**out, "translation": translation, "translated": round(time.perf_counter() - start, 2)}


def translate(text: str, to: str):
    text = " ".join(text.split())[:MAX_CHARS]
    if to not in ("ta", "en") or not text:
        raise gr.Error("Type a sentence first.")
    start = time.perf_counter()
    return {"translation": mt.translate(text, to=to), "translated": round(time.perf_counter() - start, 2)}


with gr.Blocks(title="ADA live demo") as demo:
    gr.Markdown("# ADA live demo\nTry it with your voice at [abisheksridharan.pages.dev](https://abisheksridharan.pages.dev).")
    audio, lang, sentence, to = (gr.Textbox(visible=False) for _ in range(4))
    out = gr.JSON(visible=False)
    gr.Button(visible=False).click(speak, [audio, lang], out, api_name="speak", concurrency_id="cpu", concurrency_limit=1)
    gr.Button(visible=False).click(translate, [sentence, to], out, api_name="translate", concurrency_id="cpu", concurrency_limit=1)

if __name__ == "__main__":
    demo.queue(max_size=12).launch()

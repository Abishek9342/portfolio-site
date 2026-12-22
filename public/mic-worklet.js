// Hands the microphone's raw samples to the page (src/lib/ada.ts), about 20 times a second.
registerProcessor(
  'mic',
  class extends AudioWorkletProcessor {
    block = new Float32Array(2048);
    filled = 0;
    process([[samples]]) {
      if (!samples) return true;
      this.block.set(samples, this.filled);
      this.filled += samples.length;
      if (this.filled >= this.block.length) {
        this.port.postMessage(this.block.slice());
        this.filled = 0;
      }
      return true;
    }
  },
);

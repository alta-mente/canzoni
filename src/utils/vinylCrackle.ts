// Web Audio API Analog Vinyl Crackle & Needle-Drop Synthesizer
// Zero external audio files — purely procedural analog warmth

class VinylCrackleSynthesizer {
  private ctx: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private masterGain: GainNode | null = null;
  private isRunning = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createCrackleBuffer(ctx: AudioContext): AudioBuffer {
    const durationSeconds = 5;
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * durationSeconds;
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;

      for (let i = 0; i < length; i++) {
        // Gentle pink-ish surface floor hiss
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.025;
        b1 = 0.985 * b1 + white * 0.04;
        b2 = 0.95 * b2 + white * 0.06;
        let sample = (b0 + b1 + b2) * 0.09;

        // Sparse vinyl dust pops (short impulses)
        const r = Math.random();
        if (r < 0.00055) {
          // Warm pop
          const popAmp = (0.35 + Math.random() * 0.55) * (Math.random() < 0.5 ? 1 : -1);
          sample += popAmp;
          if (i + 1 < length) data[i + 1] = popAmp * 0.55;
          if (i + 2 < length) data[i + 2] = -popAmp * 0.28;
        } else if (r < 0.0028) {
          // Subtle micro-crackle
          sample += (Math.random() * 2 - 1) * 0.18;
        }

        data[i] = Math.max(-0.95, Math.min(0.95, sample));
      }
    }

    return buffer;
  }

  public playNeedleDrop(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      // 1. Subtle stylus thump (low-end resonant bump ~65Hz -> 28Hz)
      const osc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(72, now);
      osc.frequency.exponentialRampToValueAtTime(26, now + 0.14);

      thumpGain.gain.setValueAtTime(0.001, now);
      thumpGain.gain.linearRampToValueAtTime(0.075, now + 0.012);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      osc.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);

      // 2. Short stylus friction brush on lead-in groove
      const scratchLen = Math.floor(ctx.sampleRate * 0.12);
      const scratchBuf = ctx.createBuffer(1, scratchLen, ctx.sampleRate);
      const scratchData = scratchBuf.getChannelData(0);
      for (let i = 0; i < scratchLen; i++) {
        const env = Math.sin((i / scratchLen) * Math.PI);
        scratchData[i] = (Math.random() * 2 - 1) * env * 0.25;
      }

      const scratchSrc = ctx.createBufferSource();
      scratchSrc.buffer = scratchBuf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1650, now);
      filter.Q.setValueAtTime(1.4, now);

      const scratchGain = ctx.createGain();
      scratchGain.gain.setValueAtTime(0.045, now);

      scratchSrc.connect(filter);
      filter.connect(scratchGain);
      scratchGain.connect(ctx.destination);
      scratchSrc.start(now + 0.015);
    } catch {
      // Ignore Web Audio autoplay restriction errors
    }
  }

  public start(withNeedleDrop = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (withNeedleDrop && !this.isRunning) {
      this.playNeedleDrop();
    }

    if (this.isRunning && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.075, now + 0.8);
      return;
    }

    try {
      const buffer = this.createCrackleBuffer(ctx);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      // High-pass to remove mud below 240Hz
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 240;

      // Warm presence peak around 2.1kHz
      const bp = ctx.createBiquadFilter();
      bp.type = 'peaking';
      bp.frequency.value = 2100;
      bp.Q.value = 0.9;
      bp.gain.value = 3.5;

      // Roll off harsh digital highs above 5.8kHz
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 5800;

      const gain = ctx.createGain();
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 1.1);

      source.connect(hp);
      hp.connect(bp);
      bp.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);

      source.start(0);
      this.noiseSource = source;
      this.masterGain = gain;
      this.isRunning = true;
    } catch {
      // Ignore Web Audio errors
    }
  }

  public stop(): void {
    if (!this.ctx || !this.isRunning || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);

      const srcToStop = this.noiseSource;
      this.noiseSource = null;
      this.masterGain = null;
      this.isRunning = false;

      setTimeout(() => {
        try {
          srcToStop?.stop();
          srcToStop?.disconnect();
        } catch {
          // ignore
        }
      }, 280);
    } catch {
      this.isRunning = false;
    }
  }
}

export const vinylCrackle = new VinylCrackleSynthesizer();

type SoundEvent =
  | 'click'
  | 'select'
  | 'shuffle'
  | 'deal'
  | 'drop'
  | 'capture'
  | 'hayya'
  | 'chkoba'
  | 'roundEnd'
  | 'win'
  | 'lose'
  | 'notify';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private volume = 0.75;

  constructor() {
    try {
      const savedMute = localStorage.getItem('chkoba_muted');
      const savedVol = localStorage.getItem('chkoba_volume');
      if (savedMute !== null) this.muted = savedMute === 'true';
      if (savedVol !== null) {
        const parsed = Number(savedVol);
        if (!Number.isNaN(parsed)) this.volume = Math.max(0, Math.min(1, parsed));
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private getContext(): AudioContext | null {
    if (this.muted || this.volume <= 0) return null;
    if (typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    try {
      localStorage.setItem('chkoba_muted', String(muted));
    } catch {
      // ignore
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    try {
      localStorage.setItem('chkoba_volume', String(this.volume));
    } catch {
      // ignore
    }
  }

  private playNoiseBurst(
    ctx: AudioContext,
    duration: number,
    filterFreq: number,
    filterType: BiquadFilterType,
    gainLevel: number,
    delay = 0
  ) {
    const start = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, start);

    const gain = ctx.createGain();
    const effective = gainLevel * this.volume;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, effective), start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(start);
    noise.stop(start + duration + 0.02);
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    duration: number,
    type: OscillatorType,
    gainLevel: number,
    delay = 0,
    slideToFreq?: number
  ) {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, start + duration);
    }

    const gain = ctx.createGain();
    const effective = gainLevel * this.volume;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(effective, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  public play(event: SoundEvent) {
    const ctx = this.getContext();
    if (!ctx) return;

    switch (event) {
      case 'click': {
        this.playTone(ctx, 640, 0.055, 'triangle', 0.14, 0, 420);
        break;
      }
      case 'select': {
        this.playNoiseBurst(ctx, 0.035, 2200, 'bandpass', 0.18);
        this.playTone(ctx, 520, 0.06, 'sine', 0.12, 0, 680);
        break;
      }
      case 'shuffle': {
        for (let i = 0; i < 6; i++) {
          this.playNoiseBurst(ctx, 0.045, 1900 + i * 240, 'bandpass', 0.17, i * 0.045);
        }
        break;
      }
      case 'deal': {
        this.playNoiseBurst(ctx, 0.06, 2600, 'highpass', 0.2);
        this.playTone(ctx, 320, 0.07, 'sine', 0.08, 0, 440);
        break;
      }
      case 'drop': {
        // Warm wooden table thud + soft card slide
        this.playNoiseBurst(ctx, 0.055, 1100, 'lowpass', 0.22);
        this.playTone(ctx, 165, 0.09, 'sine', 0.24, 0, 88);
        break;
      }
      case 'capture': {
        // Crisp double snap + positive chime
        this.playNoiseBurst(ctx, 0.045, 2400, 'bandpass', 0.24, 0);
        this.playNoiseBurst(ctx, 0.045, 2900, 'bandpass', 0.2, 0.055);
        this.playTone(ctx, 523.25, 0.14, 'triangle', 0.18, 0.02);
        this.playTone(ctx, 659.25, 0.18, 'triangle', 0.18, 0.08);
        break;
      }
      case 'hayya': {
        // Golden shimmer chord for capturing 7 of Dinari
        this.play( 'capture' );
        const notes = [587.33, 739.99, 880, 1174.66];
        notes.forEach((n, idx) => {
          this.playTone(ctx, n, 0.35, 'sine', 0.16, 0.06 + idx * 0.055);
        });
        break;
      }
      case 'chkoba': {
        // Celebratory Darbuka thump + ascending Oriental-inspired fanfare
        this.playTone(ctx, 130, 0.18, 'sine', 0.35, 0, 62);
        this.playNoiseBurst(ctx, 0.09, 3200, 'highpass', 0.26, 0.02);
        this.playTone(ctx, 145, 0.16, 'sine', 0.28, 0.13, 70);

        const fanfare = [523.25, 659.25, 783.99, 1046.5];
        fanfare.forEach((freq, i) => {
          this.playTone(ctx, freq, 0.28, 'triangle', 0.22, 0.06 + i * 0.075);
          this.playTone(ctx, freq * 1.5, 0.22, 'sine', 0.09, 0.08 + i * 0.075);
        });
        break;
      }
      case 'roundEnd': {
        const chord = [440, 554.37, 659.25];
        chord.forEach((f, idx) => {
          this.playTone(ctx, f, 0.35, 'triangle', 0.15, idx * 0.08);
        });
        break;
      }
      case 'win': {
        const victory = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        victory.forEach((f, idx) => {
          this.playTone(ctx, f, 0.34, 'triangle', 0.22, idx * 0.09);
        });
        break;
      }
      case 'lose': {
        const sad = [440, 392, 349.23, 293.66];
        sad.forEach((f, idx) => {
          this.playTone(ctx, f, 0.32, 'sine', 0.17, idx * 0.12);
        });
        break;
      }
      case 'notify': {
        this.playTone(ctx, 740, 0.1, 'sine', 0.14, 0);
        this.playTone(ctx, 987.77, 0.14, 'sine', 0.14, 0.08);
        break;
      }
    }
  }
}

export const soundEngine = new SoundEngine();

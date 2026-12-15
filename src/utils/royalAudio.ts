class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private tanpuraOsc1: OscillatorNode | null = null;
  private tanpuraOsc2: OscillatorNode | null = null;
  private melodyTimer: number | null = null;
  private externalAudio: HTMLAudioElement | null = null;
  private playing = false;
  private volume = 0.45;
  private sfxEnabled = true;
  private customUrl: string | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
    if (this.externalAudio) {
      this.externalAudio.volume = this.volume;
    }
  }

  public getVolume() {
    return this.volume;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public isSfxEnabled() {
    return this.sfxEnabled;
  }

  public setCustomAudioUrl(url: string | null) {
    if (url === this.customUrl) return;
    this.customUrl = url;
    if (this.playing) {
      this.pause();
      this.play();
    }
  }

  public isPlaying() {
    return this.playing;
  }

  public play() {
    if (this.playing) return;
    this.playing = true;

    if (this.customUrl && !this.customUrl.startsWith('synth://')) {
      try {
        if (!this.externalAudio || this.externalAudio.src !== this.customUrl) {
          this.externalAudio = new Audio(this.customUrl);
          this.externalAudio.loop = true;
        }
        this.externalAudio.volume = this.volume;
        void this.externalAudio.play().catch(() => {
          this.startSynth();
        });
        return;
      } catch {
        this.startSynth();
        return;
      }
    }

    this.startSynth();
  }

  public pause() {
    this.playing = false;
    if (this.externalAudio) {
      this.externalAudio.pause();
    }
    this.stopSynth();
  }

  private startSynth() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopSynth();

    // Warm Tanpura drone (Sa = D3 146.83 Hz, Pa = A3 220 Hz)
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.08;
    droneGain.connect(this.masterGain);

    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = 146.83;
    o1.connect(droneGain);
    o1.start();

    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = 220.0;
    const o2Gain = ctx.createGain();
    o2Gain.gain.value = 0.04;
    o2.connect(o2Gain);
    o2Gain.connect(this.masterGain);
    o2.start();

    this.tanpuraOsc1 = o1;
    this.tanpuraOsc2 = o2;

    // Raag Bhupali pentatonic notes (Sa Re Ga Pa Dha Sa'): D4, E4, F#4, A4, B4, D5
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 493.88, 440.0, 369.99, 329.63];
    let step = 0;

    const triggerSantoorAndBansuri = () => {
      if (!this.playing || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freq = scale[step % scale.length];
      step++;

      // Delicate Santoor pluck
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.9);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.0);

      // Gentle Bansuri breath swell every 2nd note
      if (step % 2 === 0) {
        const flute = this.ctx.createOscillator();
        const fGain = this.ctx.createGain();
        flute.type = 'sine';
        flute.frequency.setValueAtTime(freq * 2, now + 0.15);
        fGain.gain.setValueAtTime(0.001, now + 0.15);
        fGain.gain.linearRampToValueAtTime(0.06, now + 0.6);
        fGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);
        flute.connect(fGain);
        fGain.connect(this.masterGain);
        flute.start(now + 0.15);
        flute.stop(now + 2.5);
      }
    };

    triggerSantoorAndBansuri();
    this.melodyTimer = window.setInterval(triggerSantoorAndBansuri, 1150);
  }

  private stopSynth() {
    if (this.melodyTimer !== null) {
      clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    try {
      this.tanpuraOsc1?.stop();
      this.tanpuraOsc2?.stop();
    } catch {
      // ignore already stopped
    }
    this.tanpuraOsc1 = null;
    this.tanpuraOsc2 = null;
  }

  // Subtle Optional UI Sound Effects
  public playDoorOpenSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Resonant temple bell / royal gong shimmer
    [293.66, 440, 587.33, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11 / (i + 1), now + i * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.08 + 2.2);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 2.3);
    });
  }

  public playWaxSealSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.16);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  public playPaperUnfoldSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(392.0, now);
    osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.35);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }
}

export const royalAudio = new RoyalAudioEngine();

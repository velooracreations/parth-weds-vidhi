class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: DelayNode | null = null;
  private melodyTimer: number | null = null;
  private padTimer: number | null = null;
  private externalAudio: HTMLAudioElement | null = null;
  private playing = false;
  private volume = 0.22;
  private sfxEnabled = true;
  private userMuted = false;
  private customUrl: string | null = null;

  constructor() {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
      const stopOnBackground = () => {
        if (this.playing) {
          this.pause();
        }
      };

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          stopOnBackground();
        }
      });
      window.addEventListener('pagehide', stopOnBackground);
    }
  }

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

      // Warm stereo-like hall delay tail for emotional Bollywood strings & flute
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.34;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 2200;

      delay.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delay);
      wetFilter.connect(this.masterGain);

      this.reverbNode = delay;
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

  public isUserMuted() {
    return this.userMuted;
  }

  public play(fromUserAction = false) {
    if (fromUserAction) {
      this.userMuted = false;
    }
    if (this.userMuted || this.playing) return;

    if (this.customUrl && !this.customUrl.startsWith('synth://')) {
      try {
        if (!this.externalAudio || this.externalAudio.src !== this.customUrl) {
          this.externalAudio = new Audio(this.customUrl);
          this.externalAudio.loop = true;
        }
        this.externalAudio.muted = false;
        this.externalAudio.volume = this.volume;
        this.playing = true;
        void this.externalAudio.play().catch(() => {
          // Autoplay blocked by browser before user gesture — reset playing so first tap starts Wedding.mp3
          this.playing = false;
        });
        return;
      } catch {
        this.playing = false;
        return;
      }
    }

    this.playing = true;
    this.startRomanticBollywoodSynth();
  }

  public pause(fromUserAction = false) {
    if (fromUserAction) {
      this.userMuted = true;
    }
    this.playing = false;
    if (this.externalAudio) {
      this.externalAudio.pause();
    }
    this.stopSynth();
  }

  private playPadChord(freqs: number[], durationSec: number) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.reverbNode) return;
    const now = ctx.currentTime;

    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);
      filter.frequency.linearRampToValueAtTime(980, now + durationSec * 0.45);
      filter.frequency.linearRampToValueAtTime(520, now + durationSec);

      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 1.1);
      gain.gain.setValueAtTime(0.028, now + durationSec - 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain!);
      gain.connect(this.reverbNode!);

      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }

  private playFeltPianoNote(freq: number, delaySec = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.reverbNode) return;
    const start = ctx.currentTime + delaySec;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, start);
    filter.frequency.exponentialRampToValueAtTime(520, start + 1.8);

    gain.gain.setValueAtTime(0.0008, start);
    gain.gain.exponentialRampToValueAtTime(0.11, start + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0006, start + 2.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbNode);

    osc.start(start);
    osc.stop(start + 2.4);
  }

  private playExpressiveFlute(freq: number, durationSec: number) {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.reverbNode) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const vibrato = ctx.createOscillator();
    const vibGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.985, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.18); // gentle meend glide

    vibrato.type = 'sine';
    vibrato.frequency.value = 5.2;
    vibGain.gain.value = 3.2;
    vibrato.connect(vibGain);
    vibGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.35);
    gain.gain.setValueAtTime(0.065, now + durationSec * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + durationSec);

    osc.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbNode);

    osc.start(now);
    vibrato.start(now);
    osc.stop(now + durationSec + 0.05);
    vibrato.stop(now + durationSec + 0.05);
  }

  private startRomanticBollywoodSynth() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.stopSynth();

    // Heart-touching romantic progression in D Major (D -> Bm -> G -> A)
    const chords = [
      [146.83, 220.0, 293.66, 369.99], // Dmaj
      [123.47, 185.0, 246.94, 293.66], // Bm7
      [98.0, 196.0, 246.94, 293.66],   // Gmaj7
      [110.0, 220.0, 277.18, 329.63],  // Aadd9
    ];

    // Romantic expressive Bollywood-inspired Bansuri & Piano phrase
    const melodyPhrase = [
      { freq: 587.33, dur: 1.5, arp: [293.66, 369.99, 440.0] }, // D5
      { freq: 659.25, dur: 1.2, arp: [293.66, 369.99, 587.33] }, // E5
      { freq: 739.99, dur: 1.8, arp: [246.94, 293.66, 440.0] }, // F#5
      { freq: 659.25, dur: 1.3, arp: [246.94, 369.99, 493.88] }, // E5
      { freq: 587.33, dur: 1.6, arp: [196.0, 293.66, 369.99] }, // D5
      { freq: 493.88, dur: 1.4, arp: [196.0, 246.94, 392.0] },  // B4
      { freq: 554.37, dur: 1.5, arp: [220.0, 277.18, 329.63] }, // C#5
      { freq: 587.33, dur: 2.0, arp: [220.0, 329.63, 440.0] },  // D5
    ];

    let chordIdx = 0;
    let noteIdx = 0;

    const triggerPad = () => {
      if (!this.playing) return;
      this.playPadChord(chords[chordIdx % chords.length], 4.4);
      chordIdx++;
    };

    const triggerMelody = () => {
      if (!this.playing) return;
      const step = melodyPhrase[noteIdx % melodyPhrase.length];
      noteIdx++;

      // Soft felt piano arpeggio
      step.arp.forEach((f, i) => this.playFeltPianoNote(f, i * 0.28));
      // Expressive Bansuri flute lead
      this.playExpressiveFlute(step.freq, step.dur);
    };

    triggerPad();
    triggerMelody();
    this.padTimer = window.setInterval(triggerPad, 4200);
    this.melodyTimer = window.setInterval(triggerMelody, 1450);
  }

  private stopSynth() {
    if (this.melodyTimer !== null) {
      clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.padTimer !== null) {
      clearInterval(this.padTimer);
      this.padTimer = null;
    }
  }

  // Subtle Optional UI Sound Effects
  public playDoorOpenSfx() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    [293.66, 440, 587.33, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.1 / (i + 1), now + i * 0.08 + 0.05);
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

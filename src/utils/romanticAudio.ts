export type SoundtrackMood = 'normal' | 'gentle' | 'finale';

/**
 * Romantic Soundtrack Engine
 *
 * Uses a warm Web Audio API felt-piano, ambient pad, and subtle string harmonic
 * synthesis engine out-of-the-box so the soundtrack plays reliably with zero
 * broken external links.
 *
 * Also automatically supports a custom local MP3 if placed at `public/music.mp3`
 * (served at `/music.mp3`).
 */
class RomanticSoundtrackEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pianoGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private stringGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;

  private audioEl: HTMLAudioElement | null = null;
  private usingCustomMp3 = false;
  private checkedMp3 = false;

  private isPlaying = false;
  private isMuted = false;
  private volume = 0.36;
  private mood: SoundtrackMood = 'normal';

  private stepTimer: number | null = null;
  private stepIndex = 0;

  // Romantic nocturnal progression in F major / D minor (warm, cinematic, tender)
  // Frequencies in Hz
  private readonly chords: Array<{
    bass: number;
    pad: number[];
    arpeggio: number[];
    melody: Array<number | null>;
    violin: number;
  }> = [
    {
      // Fmaj9
      bass: 87.31, // F2
      pad: [174.61, 220.0, 261.63, 329.63], // F3 A3 C4 E4
      arpeggio: [174.61, 261.63, 329.63, 392.0, 329.63, 261.63],
      melody: [523.25, null, 659.25, null, 587.33, 523.25], // C5 E5 D5 C5
      violin: 659.25, // E5
    },
    {
      // Cmaj7 / E
      bass: 82.41, // E2
      pad: [164.81, 246.94, 261.63, 392.0], // E3 B3 C4 G4
      arpeggio: [164.81, 246.94, 329.63, 392.0, 329.63, 246.94],
      melody: [493.88, null, 523.25, null, 392.0, null], // B4 C5 G4
      violin: 783.99, // G5
    },
    {
      // Dm9
      bass: 73.42, // D2
      pad: [146.83, 220.0, 261.63, 329.63], // D3 A3 C4 E4
      arpeggio: [146.83, 220.0, 261.63, 329.63, 261.63, 220.0],
      melody: [440.0, null, 523.25, 587.33, 523.25, null], // A4 C5 D5 C5
      violin: 698.46, // F5
    },
    {
      // Bbmaj7
      bass: 116.54, // Bb2
      pad: [174.61, 220.0, 293.66, 349.23], // F3 A3 D4 F4
      arpeggio: [116.54, 220.0, 293.66, 349.23, 293.66, 220.0],
      melody: [587.33, null, 523.25, null, 440.0, 392.0], // D5 C5 A4 G4
      violin: 587.33, // D5
    },
  ];

  private async detectCustomMp3(): Promise<boolean> {
    if (this.checkedMp3) return this.usingCustomMp3;
    this.checkedMp3 = true;
    try {
      const res = await fetch('/music.mp3', { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && (contentType.includes('audio') || contentType.includes('mpeg') || contentType.includes('octet-stream'))) {
        this.usingCustomMp3 = true;
        return true;
      }
    } catch {
      // Fallback gracefully to Web Audio soundtrack
    }
    this.usingCustomMp3 = false;
    return false;
  }

  private ensureAudioContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Warm Stereo Delay Reverb
    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.42;

    const delayL = ctx.createDelay(1.0);
    delayL.delayTime.value = 0.34;
    const delayR = ctx.createDelay(1.0);
    delayR.delayTime.value = 0.48;

    const feedbackL = ctx.createGain();
    feedbackL.gain.value = 0.38;
    const feedbackR = ctx.createGain();
    feedbackR.gain.value = 0.36;

    const dampFilter = ctx.createBiquadFilter();
    dampFilter.type = 'lowpass';
    dampFilter.frequency.value = 1350;

    reverbSend.connect(delayL);
    reverbSend.connect(delayR);

    delayL.connect(dampFilter);
    delayR.connect(dampFilter);

    dampFilter.connect(feedbackL);
    dampFilter.connect(feedbackR);

    feedbackL.connect(delayR);
    feedbackR.connect(delayL);

    dampFilter.connect(master);
    this.reverbSend = reverbSend;

    // Sub-mix gains
    const pianoGain = ctx.createGain();
    pianoGain.gain.value = 0.72;
    pianoGain.connect(master);
    pianoGain.connect(reverbSend);
    this.pianoGain = pianoGain;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.24;
    padGain.connect(master);
    padGain.connect(reverbSend);
    this.padGain = padGain;

    const stringGain = ctx.createGain();
    stringGain.gain.value = 0.0001;
    stringGain.connect(master);
    stringGain.connect(reverbSend);
    this.stringGain = stringGain;
  }

  private getEffectiveGain(): number {
    if (this.isMuted || !this.isPlaying) return 0.0001;
    let multiplier = 1.0;
    if (this.mood === 'gentle') multiplier = 0.56;
    if (this.mood === 'finale') multiplier = 1.18;
    return Math.max(0.0001, Math.min(0.85, this.volume * multiplier));
  }

  private applyGainSmoothly(rampSeconds = 1.2) {
    const target = this.getEffectiveGain();

    if (this.usingCustomMp3 && this.audioEl) {
      this.audioEl.muted = this.isMuted;
      this.audioEl.volume = this.isMuted ? 0 : Math.min(1, target);
      return;
    }

    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, rampSeconds * 0.32);

    if (this.padGain && this.stringGain) {
      const padTarget = this.mood === 'gentle' ? 0.13 : this.mood === 'finale' ? 0.3 : 0.22;
      const stringTarget = this.mood === 'gentle' ? 0.0001 : this.mood === 'finale' ? 0.14 : 0.045;
      this.padGain.gain.setTargetAtTime(padTarget, now, 0.8);
      this.stringGain.gain.setTargetAtTime(stringTarget, now, 1.0);
    }
  }

  private playFeltPianoNote(freq: number, duration: number, velocity = 0.18) {
    if (!this.ctx || !this.pianoGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.028);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Warm fundamental + gentle 2nd harmonic for felt-piano timbre
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.22;

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);

    filter.connect(env);
    env.connect(this.pianoGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);
  }

  private playWarmPadChord(freqs: number[], bassFreq: number, duration: number) {
    if (!this.ctx || !this.padGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 1.1);
    env.gain.setValueAtTime(0.14, now + duration - 1.2);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    filter.connect(env);
    env.connect(this.padGain);

    const allFreqs = [bassFreq, ...freqs];
    allFreqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4, now);

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.35 : 0.18;

      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.15);
    });
  }

  private playViolinHarmonic(freq: number, duration: number) {
    if (!this.ctx || !this.stringGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1500;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.09, now + 1.3);
    env.gain.setValueAtTime(0.09, now + duration - 1.3);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle vibrato
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 4.5;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 3.2;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.stringGain);

    lfo.start(now);
    osc.start(now);
    lfo.stop(now + duration + 0.1);
    osc.stop(now + duration + 0.1);
  }

  private scheduleTick = () => {
    if (!this.isPlaying || !this.ctx) return;

    const stepsPerBar = 6;
    const chordIdx = Math.floor(this.stepIndex / stepsPerBar) % this.chords.length;
    const subStep = this.stepIndex % stepsPerBar;
    const chord = this.chords[chordIdx];

    // Bar length = 6 steps * 680ms = ~4.08 seconds per bar
    if (subStep === 0) {
      this.playWarmPadChord(chord.pad, chord.bass, 4.3);
      this.playFeltPianoNote(chord.bass * 2, 3.6, 0.13);
      if (this.mood !== 'gentle') {
        this.playViolinHarmonic(chord.violin, 4.1);
      }
    }

    const arpNote = chord.arpeggio[subStep];
    if (arpNote) {
      this.playFeltPianoNote(arpNote, 2.5, 0.11);
    }

    const melodyNote = chord.melody[subStep];
    if (melodyNote) {
      this.playFeltPianoNote(melodyNote, 3.1, 0.16);
    }

    this.stepIndex += 1;
    this.stepTimer = window.setTimeout(this.scheduleTick, 680);
  };

  public async start(): Promise<void> {
    if (this.isPlaying) return;
    this.isPlaying = true;

    const hasCustom = await this.detectCustomMp3();
    if (hasCustom) {
      if (!this.audioEl) {
        const el = new Audio('/music.mp3');
        el.loop = true;
        this.audioEl = el;
      }
      this.applyGainSmoothly(0.8);
      try {
        await this.audioEl.play();
        return;
      } catch {
        // Fallback to Web Audio synthesizer if audio file fails to decode
        this.usingCustomMp3 = false;
      }
    }

    this.ensureAudioContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.applyGainSmoothly(1.4);
    if (this.stepTimer === null) {
      this.scheduleTick();
    }
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.stepTimer !== null) {
      clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.usingCustomMp3 && this.audioEl) {
      this.audioEl.pause();
    }
    this.applyGainSmoothly(0.5);
  }

  public async togglePlay(): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
    } else {
      await this.start();
    }
    return this.isPlaying;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    this.applyGainSmoothly(0.4);
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    this.applyGainSmoothly(0.25);
  }

  public setMood(mood: SoundtrackMood): void {
    if (this.mood === mood) return;
    this.mood = mood;
    this.applyGainSmoothly(1.4);
  }

  public playBloomChime(): void {
    if (this.isMuted || !this.isPlaying || !this.ctx || !this.pianoGain) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playFeltPianoNote(freq, 2.8, 0.14);
      }, idx * 140);
    });
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      volume: this.volume,
      mood: this.mood,
      usingCustomMp3: this.usingCustomMp3,
    };
  }
}

export const romanticAudio = new RomanticSoundtrackEngine();

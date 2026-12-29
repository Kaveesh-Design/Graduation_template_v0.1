/**
 * K&D Moments — Warm Ambient Graduation Music Engine (Web Audio API)
 *
 * Plays a gentle, uplifting academic chord progression inspired by classic
 * convocation themes using soft piano-harp plucks and warm string pads with
 * a delicate hall reverb/delay feel. No external audio files required.
 */

const BPM = 68;
const BEAT = 60 / BPM; // seconds per beat

// Frequencies (Hz) in warm D major
const N = {
  D2: 73.42,
  E2: 82.41,
  Fs2: 92.5,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  Cs3: 138.59,
  D3: 146.83,
  E3: 164.81,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
};

// Prestigious, emotional graduation progression (8 bars × 4 beats)
const PROGRESSION = [
  { pad: [N.D3, N.A3, N.Fs4], arp: [N.D4, N.Fs4, N.A4, N.D5, N.Fs5, N.A4, N.D5, N.Fs4], bass: N.D2 },
  { pad: [N.Cs3, N.A3, N.E4], arp: [N.Cs4, N.E4, N.A4, N.Cs5, N.E5, N.Cs5, N.A4, N.E4], bass: N.A2 },
  { pad: [N.B2, N.Fs3, N.D4], arp: [N.B3, N.D4, N.Fs4, N.B4, N.D5, N.B4, N.Fs4, N.D4], bass: N.B2 },
  { pad: [N.Fs2, N.Cs3, N.A3], arp: [N.Fs3, N.A3, N.Cs4, N.Fs4, N.A4, N.Fs4, N.Cs4, N.A3], bass: N.Fs2 },
  { pad: [N.G2, N.D3, N.B3], arp: [N.G3, N.B3, N.D4, N.G4, N.B4, N.G4, N.D4, N.B3], bass: N.G2 },
  { pad: [N.Fs2, N.D3, N.A3], arp: [N.Fs3, N.A3, N.D4, N.Fs4, N.A4, N.D5, N.A4, N.Fs4], bass: N.D2 },
  { pad: [N.E2, N.B2, N.G3], arp: [N.G3, N.B3, N.E4, N.G4, N.B4, N.G4, N.E4, N.B3], bass: N.E2 },
  { pad: [N.A2, N.D3, N.E3], arp: [N.A3, N.D4, N.E4, N.A4, N.Cs5, N.A4, N.E4, N.Cs4], bass: N.A2 },
];

// Gentle soaring melody overlay played sparingly on beats
const MELODY_BARS = [
  [N.Fs5, null, N.E5, N.D5],
  [N.E5, null, N.Cs5, N.A4],
  [N.D5, null, N.B4, N.Fs4],
  [N.Cs5, null, N.A4, null],
  [N.B4, null, N.D5, N.G4],
  [N.A4, null, N.D5, N.Fs5],
  [N.G4, N.B4, N.E5, null],
  [N.D5, null, N.Cs5, null],
];

class GraduationMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.isPlaying = false;
    this.timerId = null;
    this.barIndex = 0;
    this.nextBarTime = 0;
  }

  ensureContext() {
    if (this.ctx) return this.ctx;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();

    // Master warm volume control
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    // Gentle low-pass filter for warm ivory acoustic tone
    this.warmFilter = this.ctx.createBiquadFilter();
    this.warmFilter.type = 'lowpass';
    this.warmFilter.frequency.value = 2400;
    this.warmFilter.Q.value = 0.4;

    // Subtle hall echo / ambience
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.value = BEAT * 0.75;

    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.value = 0.28;

    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.value = 0.22;

    this.warmFilter.connect(this.masterGain);
    this.warmFilter.connect(this.delayNode);
    this.delayNode.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delayNode);
    this.delayNode.connect(this.delayWet);
    this.delayWet.connect(this.masterGain);

    this.masterGain.connect(this.ctx.destination);
    return this.ctx;
  }

  schedulePadNote(freq, startTime, duration, volume = 0.045) {
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 1.0025; // subtle chorus shimmer

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + duration * 0.28);
    gain.gain.setValueAtTime(volume * 0.85, startTime + duration * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(this.warmFilter);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.08);
    osc2.stop(startTime + duration + 0.08);
  }

  schedulePluck(freq, startTime, duration, volume = 0.068) {
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const overtoneGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    overtone.type = 'sine';
    overtone.frequency.value = freq * 2;
    overtoneGain.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.warmFilter);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.06);
    overtone.stop(startTime + duration + 0.06);
  }

  scheduleBar(barStartTime, barIdx) {
    const chord = PROGRESSION[barIdx % PROGRESSION.length];
    const melody = MELODY_BARS[barIdx % MELODY_BARS.length];
    const barDuration = BEAT * 4;

    // Warm string pad chord
    chord.pad.forEach((freq) => {
      this.schedulePadNote(freq, barStartTime, barDuration + 0.9, 0.042);
    });

    // Deep resonant bass note
    this.schedulePadNote(chord.bass, barStartTime, barDuration + 0.5, 0.055);

    // Delicate harp / piano eighth-note arpeggio
    chord.arp.forEach((freq, step) => {
      const t = barStartTime + step * (BEAT * 0.5);
      this.schedulePluck(freq, t, BEAT * 1.65, step === 0 ? 0.065 : 0.046);
    });

    // Gentle soaring melody
    melody.forEach((freq, beatIdx) => {
      if (!freq) return;
      const t = barStartTime + beatIdx * BEAT;
      this.schedulePluck(freq, t, BEAT * 2.1, 0.058);
    });
  }

  schedulerTick() {
    if (!this.isPlaying || !this.ctx) return;

    const lookAhead = 0.4;
    while (this.nextBarTime < this.ctx.currentTime + lookAhead) {
      this.scheduleBar(this.nextBarTime, this.barIndex);
      this.nextBarTime += BEAT * 4;
      this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
    }

    this.timerId = window.setTimeout(() => this.schedulerTick(), 140);
  }

  async start() {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.isPlaying) return true;

    this.isPlaying = true;
    this.barIndex = 0;
    this.nextBarTime = ctx.currentTime + 0.08;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.62, now + 1.4);

    this.schedulerTick();
    return true;
  }

  stop() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;

    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return Promise.resolve(false);
    }
    return this.start();
  }
}

const graduationMusic = new GraduationMusicEngine();

export default graduationMusic;

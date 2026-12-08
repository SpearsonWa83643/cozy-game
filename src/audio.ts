// Tiny WebAudio synth: bell chimes, fizzles and sparkles. No audio files needed.
export type VolumeLevel = 'on' | 'quiet' | 'off';
const LEVELS: Record<VolumeLevel, number> = { on: 0.6, quiet: 0.26, off: 0 };

import { SPRING, HALLOWEEN, type Soundscape, type Extra } from './soundscapes';
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

class Synth {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private out!: GainNode; // SFX bus
  private music!: GainNode; // music bus
  private wet!: GainNode;
  private padLfo!: GainNode;
  muted = false;
  level: VolumeLevel = 'on';
  private musicTimer: number | null = null;
  private nextChordAt = 0;
  private chordIdx = 0;
  private lastMelody = 72;

  constructor() {
    try {
      const saved = localStorage.getItem('cozy.vol') as VolumeLevel | null;
      if (saved && saved in LEVELS) this.level = saved;
    } catch { /* storage unavailable */ }
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) void this.ctx.suspend();
      else void this.ctx.resume();
    });
  }

  /** Must be called from a user gesture (touchend/keydown/click) — required by iOS Safari. */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      // Play through the iPad's mute switch like a music app would (Safari 17+).
      try { if ((navigator as any).audioSession) (navigator as any).audioSession.type = 'playback'; } catch { /* ignore */ }
      this.ctx = new AC();
      const ctx = this.ctx;
      this.master = ctx.createGain();
      this.master.gain.value = LEVELS[this.level];
      this.master.connect(ctx.destination);
      this.out = ctx.createGain();
      this.out.gain.value = 0.9;
      this.out.connect(this.master);
      this.music = ctx.createGain();
      this.music.gain.value = 0;
      this.music.connect(this.master);
      // Generated reverb impulse for a dreamy tail.
      const len = Math.floor(ctx.sampleRate * 3.2);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      }
      const conv = ctx.createConvolver();
      conv.buffer = buf;
      this.wet = ctx.createGain();
      this.wet.gain.value = 0.4;
      this.wet.connect(conv);
      conv.connect(this.master);
      // Slowly breathing low-pass LFO for the pads (each soundscape layer has its own filter).
      const lfo = ctx.createOscillator();
      this.padLfo = ctx.createGain();
      lfo.frequency.value = 0.045;
      this.padLfo.gain.value = 320;
      lfo.connect(this.padLfo);
      lfo.start();
      this.buildLayer(0);
      // iOS needs a sound started inside the gesture to fully unlock.
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.05);
    }
    if (this.ctx.state !== 'running') void this.ctx.resume();
    this.startMusic();
  }

  get unlocked() { return !!this.ctx; }
  /** 48: the shared context + master bus, so the motion soundscapes follow the volume button. */
  get audioCtx() { return this.ctx; }
  get masterBus(): AudioNode | null { return this.ctx ? this.master : null; }
  /** 48: 1 = theme music at full, 0 = faded out (a motion soundscape is playing instead). */
  musicDuck = 1;
  duckMusic(k: number) {
    if (Math.abs(k - this.musicDuck) < 1e-3) return;
    this.musicDuck = k;
    if (this.ctx && this.musicTimer !== null) { const t = this.ctx.currentTime; this.music.gain.cancelScheduledValues(t); this.music.gain.setTargetAtTime(0.5 * k, t, 0.8); }
  }

  setLevel(level: VolumeLevel) {
    this.level = level;
    try { localStorage.setItem('cozy.vol', level); } catch { /* ignore */ }
    if (this.ctx) this.master.gain.setTargetAtTime(LEVELS[level], this.ctx.currentTime, 0.15);
  }

  cycleLevel(): VolumeLevel {
    const order: VolumeLevel[] = ['on', 'quiet', 'off'];
    this.setLevel(order[(order.indexOf(this.level) + 1) % order.length]);
    return this.level;
  }

  // ------------------------------------------------------------ generative ambient music
  // ------------------------------------------------------------ theme soundscapes
  /** Active soundscape; each has its own layer (gain + pad filter) so a switch crossfades. */
  private scape: Soundscape = SPRING;
  private layer: { gain: GainNode; pad: BiquadFilterNode; windSrc?: AudioBufferSourceNode } | null = null;
  private extraAt: number[] = [];
  festival = false;
  get soundscape() { return this.scape.id; }
  setSoundscape(sc: Soundscape) {
    if (sc === this.scape && this.layer) return;
    this.scape = sc;
    if (!this.ctx) return; // built on unlock
    this.buildLayer(3);
  }
  private buildLayer(fade: number) {
    const ctx = this.ctx!, t = ctx.currentTime, sc = this.scape;
    const old = this.layer;
    if (old) {
      old.gain.gain.cancelScheduledValues(t);
      old.gain.gain.setValueAtTime(old.gain.gain.value, t);
      old.gain.gain.linearRampToValueAtTime(0.0001, t + fade);
      window.setTimeout(() => { try { old.windSrc?.stop(); old.gain.disconnect(); old.pad.disconnect(); } catch { /* already gone */ } }, (fade + 12) * 1000);
    }
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(1, t + (old ? fade : 0.05));
    gain.connect(this.music);
    const pad = ctx.createBiquadFilter();
    pad.type = 'lowpass'; pad.Q.value = 0.4;
    pad.frequency.value = this.mood.cut * sc.bright;
    this.padLfo.connect(pad.frequency);
    pad.connect(gain); pad.connect(this.wet);
    const layer: { gain: GainNode; pad: BiquadFilterNode; windSrc?: AudioBufferSourceNode } = { gain, pad };
    if (sc.wind > 0) {
      // Soft, slowly breathing wind bed: looped noise through a wandering band-pass.
      const src = this.noise(6); src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.9;
      const fl = ctx.createOscillator(); fl.frequency.value = 0.07;
      const fa = ctx.createGain(); fa.gain.value = 220; fl.connect(fa); fa.connect(f.frequency);
      const g = ctx.createGain(); g.gain.value = 0.016 * sc.wind;
      const gl = ctx.createOscillator(); gl.frequency.value = 0.11;
      const ga = ctx.createGain(); ga.gain.value = 0.009 * sc.wind; gl.connect(ga); ga.connect(g.gain);
      src.connect(f); f.connect(g); g.connect(gain);
      src.start(t); fl.start(t); gl.start(t);
      src.onended = () => { try { fl.stop(); gl.stop(); } catch { /* */ } };
      layer.windSrc = src;
    }
    this.layer = layer;
    this.extraAt = sc.extras.map((e) => t + 4 + Math.random() * e.every[0]);
    // Start the new music right away; the old chord rings out on the fading layer.
    if (old) this.nextChordAt = t + 0.2;
  }
  private playExtra(e: Extra, at: number) {
    const v = e.vol, ctx = this.ctx!;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) pan.pan.value = (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.5);
    const dest: AudioNode = pan ?? this.layer!.gain;
    if (pan) { pan.connect(this.layer!.gain); pan.connect(this.wet); }
    const tone = (f0: number, f1: number, w: number, d: number, vol: number, type: OscillatorType = 'sine') => {
      const o = ctx.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, at + w); o.frequency.linearRampToValueAtTime(f1, at + w + d);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at + w);
      g.gain.linearRampToValueAtTime(vol, at + w + Math.min(0.08, d * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, at + w + d);
      o.connect(g); g.connect(dest); o.start(at + w); o.stop(at + w + d + 0.05);
    };
    if (e.kind === 'owl') {
      // Distant, soft "hoo... hoo-hoo".
      for (const [w, d] of [[0, 0.42], [0.62, 0.22], [0.9, 0.5]]) { tone(400, 372, w, d, 0.022 * v); tone(800, 744, w, d, 0.004 * v, 'triangle'); }
    } else if (e.kind === 'creak') {
      // A friendly old-gate creak, filtered and quiet.
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(130, at); o.frequency.linearRampToValueAtTime(175, at + 0.45); o.frequency.linearRampToValueAtTime(120, at + 0.9);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 650; f.Q.value = 5;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(0.014 * v, at + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.95);
      o.connect(f); f.connect(g); g.connect(dest); o.start(at); o.stop(at + 1);
    } else if (e.kind === 'birds') {
      // A little songbird: a few quick chirps, sometimes a trill (soft, high, sweeping).
      const base = 2600 + Math.random() * 1400, n = 2 + Math.floor(Math.random() * 4);
      let w = 0;
      for (let i = 0; i < n; i++) {
        const up = Math.random() < 0.6, d = 0.06 + Math.random() * 0.07, f = base * (0.9 + Math.random() * 0.25);
        tone(up ? f * 0.8 : f * 1.15, up ? f * 1.2 : f * 0.85, w, d, 0.011 * v);
        w += d + 0.03 + Math.random() * 0.06;
      }
      if (Math.random() < 0.4) for (let i = 0; i < 6; i++) tone(base * 1.1, base * 1.25, w + 0.1 + i * 0.045, 0.04, 0.007 * v); // trill
    } else if (e.kind === 'cuckoo') {
      // Far-off cuckoo: two soft falling notes (a major third), muffled.
      for (const [w, f] of [[0, 760], [0.42, 604]]) { tone(f, f * 0.98, w, 0.34, 0.018 * v); tone(f * 2, f * 1.96, w, 0.2, 0.002 * v, 'triangle'); }
    } else if (e.kind === 'drops') {
      // A few fresh raindrops dripping off leaves: tiny quick downward plinks.
      const k = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < k; i++) { const f = 1300 + Math.random() * 900; tone(f, f * 0.55, i * (0.18 + Math.random() * 0.3), 0.07, 0.012 * v); }
    } else if (e.kind === 'geese') {
      // A far-off V of geese: a few soft, nasal "honk"s at slightly different pitches.
      const k = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < k; i++) {
        const f = 330 + Math.random() * 70, w = i * (0.32 + Math.random() * 0.22);
        tone(f, f * 0.9, w, 0.16, 0.012 * v, 'triangle'); tone(f * 2, f * 1.8, w, 0.12, 0.003 * v, 'square');
      }
    } else if (e.kind === 'crackle') {
      // A cozy fireside crackle: a quick run of tiny, quiet pops.
      const k = 5 + Math.floor(Math.random() * 7);
      let w = 0;
      for (let i = 0; i < k; i++) { const f = 900 + Math.random() * 2200; tone(f, f * 0.4, w, 0.018 + Math.random() * 0.02, 0.008 * v, 'square'); w += 0.04 + Math.random() * 0.16; }
    } else if (e.kind === 'sleighbells') {
      // Sleigh bells jingling past: a soft shaken run of bright little bell tings, swelling and fading.
      const k = 10 + Math.floor(Math.random() * 8);
      let w = 0;
      for (let i = 0; i < k; i++) {
        const sw = Math.sin((i / (k - 1)) * Math.PI), f = 2600 + Math.random() * 1500;
        tone(f, f * 0.97, w, 0.09, (0.004 + 0.008 * sw) * v, 'triangle'); tone(f * 1.5, f * 1.46, w + 0.01, 0.05, 0.002 * sw * v);
        w += 0.06 + Math.random() * 0.07;
      }
    } else {
      // Tiny wind chimes in D minor.
      const ns = [86, 89, 93, 88, 91];
      for (let i = 0; i < 4; i++) this.musicbox(midi(ns[Math.floor(Math.random() * ns.length)]), at + i * (0.16 + Math.random() * 0.1), 0.012 * v, dest);
    }
  }
  /** Music box / celesta: bright sine with a soft octave-and-a-bit shimmer, quick bloom, long fade. */
  private musicbox(freq: number, t: number, vol: number, dest?: AudioNode) {
    const ctx = this.ctx!;
    let out = dest;
    if (!out) {
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) { pan.pan.value = Math.random() * 0.8 - 0.4; pan.connect(this.layer!.gain); pan.connect(this.wet); }
      out = pan ?? this.layer!.gain;
    }
    for (const [m, a, d] of [[1, 1, 1.5], [2, 0.18, 0.6], [4.07, 0.08, 0.22]] as const) {
      const o = ctx.createOscillator();
      o.frequency.value = freq * m;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * a, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(out);
      o.start(t); o.stop(t + d + 0.05);
    }
  }
  /** Back-compat for older callers. */
  setTheme(t: 'classic' | 'spring' | 'spooky') { this.setSoundscape(t === 'spooky' ? HALLOWEEN : SPRING); }
  private static CHORD_LEN = 8.5;
  /** Per-area mood: transposition (semitones), melody density and pad brightness. */
  private static MOODS: Record<string, { tr: number; dens: number; cut: number }> = {
    glade: { tr: 0, dens: 0.3, cut: 950 }, river: { tr: 0, dens: 0.36, cut: 1200 },
    forest: { tr: -3, dens: 0.2, cut: 700 }, orchard: { tr: 2, dens: 0.42, cut: 1350 }, lake: { tr: -1, dens: 0.26, cut: 850 },
    village: { tr: 2, dens: 0.4, cut: 1250 },
    meadow: { tr: 4, dens: 0.46, cut: 1450 }, hills: { tr: -2, dens: 0.28, cut: 900 },
    grove: { tr: -5, dens: 0.22, cut: 650 }, bay: { tr: 1, dens: 0.34, cut: 1150 },
  };
  private mood = Synth.MOODS.glade;
  area = 'glade';
  setArea(a: string) {
    this.area = a;
    this.mood = Synth.MOODS[a] ?? Synth.MOODS.glade;
    if (this.ctx && this.layer) this.layer.pad.frequency.linearRampToValueAtTime(this.mood.cut * this.scape.bright, this.ctx.currentTime + 4);
  }

  startMusic() {
    if (!this.ctx || this.musicTimer !== null) return;
    this.music.gain.setValueAtTime(0, this.ctx.currentTime);
    this.music.gain.linearRampToValueAtTime(0.5 * this.musicDuck, this.ctx.currentTime + 6);
    this.nextChordAt = this.ctx.currentTime + 0.3;
    const tick = () => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      while (this.nextChordAt < this.ctx.currentTime + 2) {
        this.scheduleChord(this.nextChordAt);
        this.nextChordAt += Synth.CHORD_LEN;
      }
      // Occasional ambient extras (owls, creaks, chimes) for this soundscape.
      const now = this.ctx.currentTime;
      this.scape.extras.forEach((e, i) => {
        if (this.extraAt[i] === undefined || now < this.extraAt[i]) return;
        this.playExtra(e, now + 0.1);
        this.extraAt[i] = now + e.every[0] + Math.random() * (e.every[1] - e.every[0]);
      });
    };
    tick();
    this.musicTimer = window.setInterval(tick, 400);
  }

  private scheduleChord(t: number) {
    const ctx = this.ctx!;
    const sc = this.scape, set = sc.chords, layer = this.layer!;
    const base = set[this.chordIdx % set.length];
    const tr = this.mood.tr + (this.festival ? 2 : 0);
    const chord = { bass: base.bass + tr, pad: base.pad.map((n) => n + tr), mel: base.mel.map((n) => n + tr) };
    this.chordIdx++;
    const L = Synth.CHORD_LEN;
    // Pad: two slightly detuned voices per note, long swells overlapping the next chord.
    chord.pad.forEach((n, k) => {
      for (const det of [-5, 5]) {
        const o = ctx.createOscillator();
        o.type = det < 0 ? 'sine' : 'triangle';
        o.frequency.value = midi(n);
        o.detune.value = det + (Math.random() * 4 - 2);
        const g = ctx.createGain();
        const peak = (det < 0 ? 0.03 : 0.014) * (k === 0 ? 1.1 : 1) * sc.pad;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + 2.8 + k * 0.25);
        g.gain.setValueAtTime(peak, t + L - 0.5);
        g.gain.linearRampToValueAtTime(0.0001, t + L + 3.5);
        o.connect(g); g.connect(layer.pad);
        o.start(t); o.stop(t + L + 3.7);
      }
    });
    // Soft bass.
    {
      const o = ctx.createOscillator();
      o.frequency.value = midi(chord.bass);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.07, t + 1.6);
      g.gain.linearRampToValueAtTime(0.0001, t + L + 1.5);
      o.connect(g); g.connect(layer.gain);
      o.start(t); o.stop(t + L + 1.6);
    }
    // Sparse kalimba melody on a 0.71 s grid, mostly stepwise.
    const beat = L / 12;
    for (let i = 1; i < 12; i++) {
      if (Math.random() > (this.festival ? 0.75 : Math.min(0.8, this.mood.dens * sc.dens))) continue;
      const pool = chord.mel;
      const near = pool.filter((p) => Math.abs(p - this.lastMelody) <= 5);
      const src = near.length && Math.random() < 0.8 ? near : pool;
      const n = src[Math.floor(Math.random() * src.length)];
      this.lastMelody = n;
      if (sc.lead === 'flute') {
        this.flute(midi(n), t + i * beat + (Math.random() * 0.05), 0.02 + Math.random() * 0.014, beat * (Math.random() < 0.3 ? 2.2 : 1.3));
      } else if (sc.lead === 'musicbox') {
        this.musicbox(midi(n + 12), t + i * beat + (Math.random() * 0.05), 0.022 + Math.random() * 0.02);
        if (Math.random() < 0.2) this.musicbox(midi(n + 7), t + i * beat + 0.12, 0.01);
      } else {
        this.kalimba(midi(n), t + i * beat + (Math.random() * 0.06), 0.035 + Math.random() * 0.035);
        if (Math.random() < 0.15) this.kalimba(midi(n + 12), t + i * beat + 0.18, 0.015);
      }
    }
  }

  /** Airy little flute (Spring): soft sine + a breath of octave, gentle swell and a light vibrato. */
  private flute(freq: number, t: number, vol: number, len: number) {
    const ctx = this.ctx!;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) pan.pan.value = Math.random() * 0.6 - 0.3;
    const dest: AudioNode = pan ?? this.layer!.gain;
    if (pan) { pan.connect(this.layer!.gain); pan.connect(this.wet); }
    const lfo = ctx.createOscillator(); lfo.frequency.value = 4.8 + Math.random();
    const lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(freq * 0.006, t + len * 0.6);
    lfo.connect(lg);
    for (const [m, a] of [[1, 1], [2, 0.12], [3, 0.03]] as const) {
      const o = ctx.createOscillator(); o.frequency.value = freq * m; lg.connect(o.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * a, t + 0.09);
      g.gain.setValueAtTime(vol * a * 0.85, t + len * 0.7);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.35);
      o.connect(g); g.connect(dest);
      o.start(t); o.stop(t + len + 0.4);
    }
    lfo.start(t); lfo.stop(t + len + 0.4);
  }

  private kalimba(freq: number, t: number, vol: number) {
    const ctx = this.ctx!;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) pan.pan.value = Math.random() * 0.8 - 0.4;
    const dest: AudioNode = pan ?? this.layer!.gain;
    if (pan) { pan.connect(this.layer!.gain); pan.connect(this.wet); }
    for (const [m, a, d] of [[1, 1, 1.8], [3.0, 0.1, 0.35], [5.4, 0.05, 0.18]] as const) {
      const o = ctx.createOscillator();
      o.frequency.value = freq * m;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * a, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(dest);
      o.start(t); o.stop(t + d + 0.05);
    }
  }

  // ------------------------------------------------------------ critter + ambience SFX
  private noise(dur: number) {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    return src;
  }

  wind(strength = 1) {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = this.noise(4);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 0.7;
    f.frequency.setValueAtTime(300, t);
    f.frequency.linearRampToValueAtTime(900, t + 1.6);
    f.frequency.linearRampToValueAtTime(350, t + 4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.05 * strength, t + 1.4);
    g.gain.linearRampToValueAtTime(0.0001, t + 4);
    src.connect(f); f.connect(g); g.connect(this.out);
    src.start(t);
  }

  purr() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = this.noise(1.8);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 260;
    const g = ctx.createGain();
    g.gain.value = 0;
    const am = ctx.createOscillator();
    const amG = ctx.createGain();
    am.frequency.value = 24;
    amG.gain.value = 0.06;
    am.connect(amG); amG.connect(g.gain);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(1, t + 0.25);
    env.gain.linearRampToValueAtTime(0.0001, t + 1.7);
    src.connect(f); f.connect(g); g.connect(env); env.connect(this.out);
    src.start(t); am.start(t); am.stop(t + 1.8);
    this.bell(1318.5, 0.05, 0.05, 1.2);
  }

  croak() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    for (let k = 0; k < 2; k++) {
      const t = ctx.currentTime + k * 0.16;
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.setValueAtTime(180, t);
      o.frequency.exponentialRampToValueAtTime(120, t + 0.1);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 600;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      o.connect(f); f.connect(g); g.connect(this.out);
      o.start(t); o.stop(t + 0.13);
    }
  }

  plip() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(1400, t);
    o.frequency.exponentialRampToValueAtTime(380, t + 0.09);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g); g.connect(this.out); g.connect(this.wet);
    o.start(t); o.stop(t + 0.15);
  }

  quack() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(420, t);
    o.frequency.linearRampToValueAtTime(300, t + 0.14);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1100;
    f.Q.value = 3;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.025, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(f); f.connect(g); g.connect(this.out);
    o.start(t); o.stop(t + 0.18);
  }

  private noiseBurst(dur: number, freq: number, q: number, vol: number, type: BiquadFilterType = 'bandpass', when = 0, sweep = 0) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + when;
    const src = this.noise(dur);
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(Math.max(60, freq * sweep), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.03, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(this.out);
    src.start(t); src.stop(t + dur + 0.02);
  }
  /** 11.5b: a crisp little chip at the ice (a click of noise over a short glassy tick). */
  iceChip() {
    if (!this.ready) return;
    const p = 0.92 + Math.random() * 0.16;
    this.noiseBurst(0.07, 5200 * p, 2.5, 0.06, 'highpass');
    this.noiseBurst(0.05, 1800 * p, 4, 0.04, 'bandpass', 0.005);
    this.voice(2400 * p, 0, 0.025, 0.06, 'triangle', 0.002);
  }
  /** 11.5b: the hole opens: a bright, icy plink with a soft water blip under it. */
  icePlink() {
    if (!this.ready) return;
    this.voice(1760, 0, 0.05, 0.5, 'sine', 0.002);
    this.voice(2637, 0.06, 0.035, 0.45, 'sine', 0.002);
    this.voice(3520, 0.12, 0.02, 0.35, 'sine', 0.002);
    this.plip();
  }
  // ------------------------------------------------------------ 12.6 room ambience (each interior has its own quiet bed)
  private roomTimer: ReturnType<typeof setTimeout> | null = null;
  roomKind = '';
  /** Start (or stop, with null) a sparse, gentle ambience for the room you are standing in. */
  roomAmbience(type: string | null) {
    if (this.roomTimer) { clearTimeout(this.roomTimer); this.roomTimer = null; }
    this.roomKind = type ?? '';
    if (!type) return;
    const tick = () => {
      if (this.roomKind !== type) return;
      if (this.ready) this.roomTick(type);
      this.roomTimer = setTimeout(tick, 900 + Math.random() * 1900);
    };
    this.roomTimer = setTimeout(tick, 400);
  }
  private roomTick(type: string) {
    const r = Math.random();
    switch (type) {
      case 'home': // fireplace: soft crackles, now and then a clock tick
        for (let i = 0; i < 2 + Math.floor(r * 3); i++) this.noiseBurst(0.04 + Math.random() * 0.05, 2200 + Math.random() * 2600, 1.5, 0.03, 'highpass', i * (0.05 + Math.random() * 0.1));
        if (r > 0.8) this.voice(1100, 0.1, 0.03, 0.05, 'triangle');
        break;
      case 'kitchen': // a simmering pot: tiny bubbles, a kettle-ish hush
        for (let i = 0; i < 3; i++) this.voice(500 + Math.random() * 500, i * 0.11, 0.018, 0.06, 'sine', 0.01);
        if (r > 0.6) this.noiseBurst(0.7, 5200, 1, 0.012, 'highpass');
        break;
      case 'workshop': // wood ticking, a far-off tap, a gentle saw hiss
        if (r < 0.5) { this.voice(240, 0, 0.04, 0.08, 'triangle'); this.noiseBurst(0.05, 1400, 3, 0.03); }
        else if (r < 0.8) this.noiseBurst(0.35, 1700, 1.5, 0.014, 'bandpass', 0, 0.5);
        else this.bell(880, 0, 0.03, 0.6);
        break;
      case 'garden': // birds, a breeze through leaves
        if (r < 0.6) { const f = 2200 + Math.random() * 1400; for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) { this.voice(f, i * 0.09, 0.025, 0.07, 'sine', 0.01); this.voice(f * 1.18, i * 0.09 + 0.04, 0.02, 0.05, 'sine', 0.01); } }
        else this.noiseBurst(1.2, 2400, 0.5, 0.015, 'bandpass', 0, 0.6);
        break;
      case 'fishhut': // water lapping at the pier, a creak of rope
        this.noiseBurst(1.1, 520, 0.8, 0.035, 'lowpass', 0, 0.5);
        if (r > 0.7) this.noiseBurst(0.9, 330, 3, 0.02, 'bandpass', 0.5, 1.4);
        break;
    }
  }
  rustle() { if (!this.ready) return; this.noiseBurst(0.35, 2600, 0.8, 0.05); this.noiseBurst(0.25, 4200, 1.2, 0.025, 'bandpass', 0.12); }
  /** 12.8 room props: fire crackle, kettle whistle, cuckoo, lantern ting. */
  crackle() { if (!this.ready) return; for (let i = 0; i < 6; i++) this.noiseBurst(0.04, 2400 + Math.random() * 2400, 3, 0.05, 'highpass', i * 0.07 + Math.random() * 0.04); this.noiseBurst(0.5, 260, 0.7, 0.05, 'lowpass'); }
  whistle() { if (!this.ready) return; this.voice(1320, 0, 0.05, 0.5, 'sine', 0.06); this.voice(1980, 0.02, 0.025, 0.45, 'sine', 0.06); this.voice(1480, 0.5, 0.035, 0.3, 'sine', 0.03); this.noiseBurst(0.7, 3800, 1.5, 0.02, 'bandpass', 0, 0.3); }
  cuckoo() { if (!this.ready) return; this.tock(); for (const w of [0.25, 0.6]) { this.voice(880, w, 0.08, 0.22, 'sine', 0.02); this.voice(698, w + 0.2, 0.07, 0.25, 'sine', 0.02); } }
  ting() { if (!this.ready) return; this.bell(1568, 0, 0.07, 1.2); this.creak(); }
  tock() { if (!this.ready) return; this.voice(320, 0, 0.06, 0.12, 'triangle'); this.noiseBurst(0.06, 900, 2, 0.04); }
  pickup() { if (!this.ready) return; this.bell(1318.5, 0, 0.07, 0.6); this.bell(1760, 0.07, 0.06, 0.8); }
  chimes() { if (!this.ready) return; [1568, 1975.5, 2349.3, 1760, 2637].forEach((f, i) => this.bell(f, i * 0.09 + Math.random() * 0.04, 0.06, 2.4)); }
  creak() {
    if (!this.ready) return;
    const ctx = this.ctx!, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(110, t); o.frequency.linearRampToValueAtTime(150, t + 0.5); o.frequency.linearRampToValueAtTime(95, t + 0.9);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 6;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.03, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
    o.connect(f); f.connect(g); g.connect(this.out); o.start(t); o.stop(t + 1);
    this.noiseBurst(1.2, 500, 0.6, 0.04, 'lowpass');
  }
  unlockGate() { if (!this.ready) return; this.tock(); this.voice(220, 0.12, 0.08, 0.2, 'triangle'); this.solve(); }
  hoot() { if (!this.ready) return; for (const [w, d] of [[0, 0.35], [0.5, 0.25], [0.8, 0.6]]) { this.voice(392, w, 0.07, d, 'sine', 0.06); this.voice(370, w + 0.02, 0.03, d, 'triangle', 0.06); } }
  thump() { if (!this.ready) return; this.voice(90, 0, 0.12, 0.12, 'sine'); this.voice(70, 0.11, 0.1, 0.1, 'sine'); }
  splash(big = false) { if (!this.ready) return; this.noiseBurst(big ? 0.6 : 0.35, 1400, 0.7, big ? 0.09 : 0.05, 'bandpass', 0, 0.4); this.plip(); }
  bite() { if (!this.ready) return; this.plip(); this.noiseBurst(0.2, 1800, 1, 0.05, 'bandpass', 0.05, 0.5); this.voice(880, 0.02, 0.05, 0.25, 'triangle'); }
  reel(ok: boolean) { if (!this.ready) return; if (ok) { this.voice(1046.5, 0, 0.08, 0.25, 'triangle'); this.voice(1568, 0.06, 0.05, 0.3, 'triangle'); } else { this.voice(220, 0, 0.06, 0.25, 'triangle'); this.voice(207.6, 0.08, 0.05, 0.3, 'triangle'); } }
  cast() { if (!this.ready) return; this.noiseBurst(0.3, 3000, 2, 0.03, 'bandpass', 0, 0.3); }
  caught(rare = false) { if (!this.ready) return; const arp = rare ? [784, 988, 1175, 1568, 1976] : [784, 988, 1175, 1568]; arp.forEach((f, i) => this.bell(f, i * 0.09, 0.12, 2)); }
  dig() { if (!this.ready) return; this.noiseBurst(0.25, 700, 0.8, 0.08, 'lowpass'); this.noiseBurst(0.2, 1500, 1, 0.04, 'bandpass', 0.18); }
  /** Bell-puzzle pitches (also sung by the songbird an octave higher). */
  bellNote(i: number, bird = false) {
    if (!this.ready) return;
    const notes = [659.25, 783.99, 880, 1046.5];
    const f = notes[i % 4] * (bird ? 2 : 1);
    if (bird) { this.voice(f, 0, 0.06, 0.18, 'sine', 0.02); this.voice(f * 1.12, 0.07, 0.04, 0.12, 'sine', 0.01); }
    else this.bell(f, 0, 0.16, 2.6);
  }
  /** 12.2 workshop tools: a metal clank, a ratchet click, a saw rasp and a soft brush swish (built from the same voices). */
  clank() { if (!this.ready) return; this.bell(740, 0, 0.09, 0.4); this.voice(180, 0, 0.1, 0.12, 'square'); this.noiseBurst(0.06, 3200, 3, 0.05, 'highpass'); }
  ratchet() { if (!this.ready) return; for (let i = 0; i < 3; i++) { this.voice(1400 + i * 120, i * 0.05, 0.035, 0.04, 'square'); this.noiseBurst(0.03, 2600, 3, 0.03, 'bandpass', i * 0.05); } }
  saw() { if (!this.ready) return; this.noiseBurst(0.22, 1800, 1.5, 0.07, 'bandpass', 0, 0.35); this.noiseBurst(0.22, 2400, 1.5, 0.05, 'bandpass', 0.24, 2.8); }
  swish() { if (!this.ready) return; this.noiseBurst(0.3, 1600, 0.8, 0.04, 'bandpass', 0, 0.5); this.plip(); }
  softFail() { if (!this.ready) return; this.voice(330, 0, 0.06, 0.4, 'triangle'); this.voice(311, 0.12, 0.05, 0.5, 'triangle'); }

  /** 68: shared noise for the little region sounds (made once, not per sound). */
  private ambNoise: AudioBuffer | null = null;
  /**
   * 68: one small ambient sound for the region you're in (quiet, panned off to a side, through the reverb).
   * Returns false when audio is off / not unlocked yet.
   */
  ambience(kind: 'birds' | 'drops' | 'owl' | 'cuckoo' | 'chimes' | 'creak' | 'woodpecker' | 'buzz' | 'crickets' | 'breeze' | 'waves' | 'gull'): boolean {
    if (!this.ready) return false;
    const ctx = this.ctx!, at = ctx.currentTime + 0.05;
    if (kind === 'birds' || kind === 'drops' || kind === 'owl' || kind === 'cuckoo' || kind === 'chimes' || kind === 'creak') {
      if (!this.layer) return false;
      this.playExtra({ kind: kind === 'chimes' ? ('chimes' as any) : kind, every: [1, 1], vol: 0.9 }, at);
      return true;
    }
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (pan) pan.pan.value = (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.5);
    const dest: AudioNode = pan ?? this.out;
    if (pan) { pan.connect(this.out); pan.connect(this.wet); }
    const tone = (f0: number, f1: number, w: number, d: number, vol: number, type: OscillatorType = 'sine') => {
      const o = ctx.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, at + w); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), at + w + d);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at + w);
      g.gain.linearRampToValueAtTime(vol, at + w + Math.min(0.03, d * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, at + w + d);
      o.connect(g); g.connect(dest); o.start(at + w); o.stop(at + w + d + 0.05);
    };
    const hiss = (dur: number, type: BiquadFilterType, f0: number, f1: number, q: number, peak: number, rise: number) => {
      if (!this.ambNoise) { const src = this.noise(3); this.ambNoise = src.buffer; }
      const src = ctx.createBufferSource(); src.buffer = this.ambNoise; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + dur);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(peak, at + dur * rise); g.gain.linearRampToValueAtTime(0.0001, at + dur);
      src.connect(f); f.connect(g); g.connect(dest); src.start(at); src.stop(at + dur + 0.05);
    };
    if (kind === 'woodpecker') {
      // A far-off woodpecker: a quick dry rat-a-tat.
      const n = 8 + Math.floor(Math.random() * 6);
      for (let i = 0; i < n; i++) tone(1100, 700, i * 0.055, 0.025, 0.012 * (1 - i / (n + 4)), 'triangle');
    } else if (kind === 'buzz') {
      // A bee drifting past: a soft wavering hum that swells and fades.
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(210 + Math.random() * 40, at);
      const lf = ctx.createOscillator(); lf.frequency.value = 7; const la = ctx.createGain(); la.gain.value = 9; lf.connect(la); la.connect(o.frequency);
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(0.006, at + 0.6); g.gain.linearRampToValueAtTime(0.0001, at + 1.8);
      o.connect(f); f.connect(g); g.connect(dest); o.start(at); lf.start(at); o.stop(at + 1.9); lf.stop(at + 1.9);
    } else if (kind === 'crickets') {
      // A little chorus of crickets: high, quick chirp pulses.
      for (let c = 0; c < 2; c++) {
        const f = 4200 + Math.random() * 900, w0 = c * 0.35;
        for (let i = 0; i < 6; i++) tone(f, f * 0.98, w0 + i * 0.16 + (i % 3 === 2 ? 0.08 : 0), 0.035, 0.0045, 'sine');
      }
    } else if (kind === 'breeze') {
      // Wind over the hilltops.
      hiss(3.6, 'bandpass', 320, 820, 0.7, 0.03, 0.45);
    } else if (kind === 'waves') {
      // A wave washing up the sand and sighing back.
      hiss(3.2, 'lowpass', 500, 1700, 0.3, 0.045, 0.35);
      hiss(2.4, 'highpass', 2400, 4200, 0.4, 0.006, 0.5);
    } else if (kind === 'gull') {
      // A gull's cry: two bright falling squeals.
      for (const w of [0, 0.32]) { tone(1700, 1100, w, 0.22, 0.012, 'triangle'); tone(3400, 2200, w, 0.16, 0.002, 'sine'); }
    }
    return true;
  }

  private get ready() {
    return !!this.ctx && !this.muted && this.level !== 'off' && this.ctx.state === 'running';
  }

  private voice(freq: number, when: number, vol: number, dur: number, type: OscillatorType = 'sine', attack = 0.005) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.out);
    g.connect(this.wet);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  bell(freq: number, when = 0, vol = 0.18, dur = 2.4) {
    if (!this.ready) return;
    const partials: [number, number, number][] = [[1, 1, 1], [2.0, 0.35, 0.7], [2.76, 0.22, 0.5], [5.4, 0.08, 0.3]];
    for (const [m, a, d] of partials) this.voice(freq * m, when, vol * a, dur * d);
  }

  /** Lantern lit: rising notes on a pentatonic scale. */
  lantern(step: number) {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    this.bell(notes[step % notes.length], 0, 0.2);
    this.bell(notes[step % notes.length] * 1.5, 0.08, 0.06, 1.5);
  }

  fizzle() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const len = ctx.sampleRate * 0.5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(200, t + 0.5);
    const g = ctx.createGain();
    g.gain.value = 0.12;
    src.connect(f); f.connect(g); g.connect(this.out);
    src.start(t);
    this.bell(392, 0.05, 0.12, 1.2);
    this.bell(311.1, 0.2, 0.12, 1.4);
  }

  solve() {
    if (!this.ready) return;
    const arp = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
    arp.forEach((f, i) => this.bell(f, i * 0.11, 0.16, 2.8));
    // Warm pad underneath.
    for (const f of [261.63, 329.63, 392]) this.voice(f, 0, 0.05, 3.2, 'triangle', 0.6);
  }

  /** 22: a tiny sound motif for each theme when you pick it (replaces the generic sparkle). */
  lastThemeChime = '';
  themeChime(id: string) {
    this.lastThemeChime = id; (window as any).__chime = id;
    if (!this.ready) return;
    const v = (f: number, w: number, vol: number, d: number, ty: OscillatorType = 'triangle') => this.voice(f, w, vol, d, ty, 0.01);
    switch (id) {
      case 'spring': [1318.5, 1568, 1975.5, 2349].forEach((f, i) => this.bell(f, i * 0.07, 0.07, 1.1)); this.chirp(); break;
      case 'summer': [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { v(f, i * 0.09, 0.07, 0.35); this.bell(f * 2, i * 0.09, 0.04, 0.9); }); break;
      case 'fall': [783.99, 659.25, 587.33, 493.88].forEach((f, i) => { v(f, i * 0.13, 0.08, 0.3, 'sine'); this.noiseBurst(0.05, 1800, 1, 0.02, 'bandpass', i * 0.13, 0.2); }); break;
      case 'halloween': [659.25, 622.25, 466.16, 440].forEach((f, i) => v(f, i * 0.14, 0.06, 0.4, 'sine')); this.giggle(); break;
      case 'christmas': for (let i = 0; i < 6; i++) { this.bell(2349 + (i % 2) * 300, i * 0.07, 0.05, 0.6); } this.bell(1046.5, 0.5, 0.1, 2); break;
      case 'winter': [2093, 2637, 3136, 2637].forEach((f, i) => this.bell(f, i * 0.12, 0.05, 1.8)); this.noiseBurst(0.4, 5200, 1, 0.015, 'bandpass', 0, 0.3); break;
      default: this.sparkle();
    }
  }

  /** 23: soft camera shutter. */
  shutter() { if (!this.ready) return; this.noiseBurst(0.05, 3200, 1.5, 0.05, 'bandpass', 0, 0.2); this.noiseBurst(0.07, 2200, 1.5, 0.05, 'bandpass', 0.09, 0.2); this.voice(1568, 0.12, 0.03, 0.3, 'sine', 0.01); }

  sparkle() {
    if (!this.ready) return;
    const arp = [1046.5, 1318.5, 1568, 2093, 2637];
    arp.forEach((f, i) => this.bell(f, i * 0.06, 0.08, 1.4));
    [523.25, 783.99, 1046.5].forEach((f, i) => this.bell(f, 0.45 + i * 0.18, 0.14, 3));
  }

  /** A tiny "hee-hee-hee" for jack-o'-lanterns and peekaboo ghosts. */
  giggle(pitch?: number) {
    if (!this.ready) return;
    // 56: thieves giggle at their own pitch.
    const base = pitch ?? 740 + Math.random() * 120;
    [1, 1.12, 1.26, 1.19].forEach((m, i) => { this.voice(base * m, i * 0.085, 0.045, 0.09, 'triangle', 0.01); this.voice(base * m * 2, i * 0.085, 0.012, 0.07, 'sine', 0.01); });
  }

  /** 62: soft sneaky lead-in sounds before a thief pops out (quiet, cozy, never scary). */
  leafRustle(soft = 1) { if (!this.ready) return; this.noiseBurst(0.45, 2300 + Math.random() * 600, 0.9, 0.035 * soft, 'bandpass', 0, 0.6); this.noiseBurst(0.3, 4400, 1.4, 0.018 * soft, 'bandpass', 0.14, 0.4); this.noiseBurst(0.2, 3200, 1.2, 0.015 * soft, 'bandpass', 0.32); }
  twig() { if (!this.ready) return; this.noiseBurst(0.035, 3600, 2.5, 0.07, 'highpass'); this.noiseBurst(0.03, 2200, 3, 0.05, 'bandpass', 0.045); this.voice(210, 0, 0.03, 0.06, 'triangle'); }
  tiptoe() { if (!this.ready) return; for (let i = 0; i < 4; i++) { this.voice(330 + (i % 2) * 40, i * 0.13, 0.025, 0.05, 'triangle'); this.noiseBurst(0.03, 1300, 2, 0.02, 'bandpass', i * 0.13); } }
  giggleSoft(pitch?: number) {
    if (!this.ready) return;
    const base = (pitch ?? 760) * 1.04;
    [1, 1.12, 1.26].forEach((m, i) => this.voice(base * m, i * 0.1, 0.018, 0.08, 'triangle', 0.01));
  }

  /** 9.38: a happy little sound for each mount when you pet it in the stable. */
  mountHappy(id: string) {
    if (!this.ready) return;
    const v = (f: number, w: number, vol: number, d: number, ty: OscillatorType = 'triangle') => this.voice(f, w, vol, d, ty, 0.01);
    switch (id) {
      case 'eagle': this.chirp(); break;
      case 'pterodactyl': [330, 392, 494].forEach((f, i) => v(f, i * 0.1, 0.07, 0.16, 'sawtooth')); break;
      case 'cloud_puppy': [880, 988].forEach((f, i) => v(f, i * 0.16, 0.08, 0.12)); break;
      case 'unicorn': [1318.5, 1568, 2093].forEach((f, i) => this.bell(f, i * 0.07, 0.07, 1.2)); break;
      case 'bumblebee': for (let i = 0; i < 6; i++) v(220 + (i % 2) * 18, i * 0.05, 0.05, 0.07, 'sawtooth'); break;
      case 'snail': [523, 659, 784].forEach((f, i) => v(f, i * 0.14, 0.06, 0.2, 'sine')); break;
      case 'teacup': [2093, 2637].forEach((f, i) => this.bell(f, i * 0.12, 0.06, 1)); break;
      case 'airplane': for (let i = 0; i < 8; i++) v(140 + i * 22, i * 0.04, 0.05, 0.06, 'square'); break;
      case 'pumpkin': this.giggle(); break;
      case 'goose': this.quack(); break;
      case 'reindeer': [2349, 2637, 2349, 2637].forEach((f, i) => this.bell(f, i * 0.08, 0.05, 0.5)); break;
      case 'snowy_owl': [392, 330].forEach((f, i) => v(f, i * 0.28, 0.08, 0.24, 'sine')); break;
      case 'flamingo': [523, 659, 523].forEach((f, i) => v(f, i * 0.09, 0.06, 0.1, 'square')); break;
      default: this.sparkle();
    }
  }

  /** 103/104: a soft little sheep "baa" / goat bleat (wobbly, quiet). */
  baa(pitch = 1) {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.voice((420 - i * 12 + (i % 2) * 26) * pitch, i * 0.055, 0.03, 0.07, 'sawtooth', 0.01);
  }

  /** 108: a tiny field-mouse squeak. */
  squeak() {
    if (!this.ready) return;
    this.voice(2100, 0, 0.025, 0.06, 'sine'); this.voice(2500, 0.09, 0.02, 0.05, 'sine');
  }

  /** 111: a soft swan honk. */
  honk() {
    if (!this.ready) return;
    this.voice(520, 0, 0.03, 0.12, 'sawtooth', 0.01); this.voice(470, 0.16, 0.026, 0.14, 'sawtooth', 0.01);
  }

  /** 112: a little piglet oink. */
  oink() {
    if (!this.ready) return;
    [300, 260, 280].forEach((f, i) => this.voice(f, i * 0.045, 0.03, 0.06, 'sawtooth', 0.008));
    this.voice(320, 0.24, 0.022, 0.07, 'sawtooth', 0.008);
  }

  /** 113: a fuzzy bumblebee buzz. */
  bzz() {
    if (!this.ready) return;
    for (let i = 0; i < 10; i++) this.voice(i % 2 ? 190 : 172, i * 0.04, 0.016, 0.06, 'sawtooth', 0.01);
  }

  /** 115: a tiny fox-kit yip. */
  yip() {
    if (!this.ready) return;
    this.voice(900, 0, 0.03, 0.07, 'triangle'); this.voice(1250, 0.03, 0.028, 0.08, 'triangle'); this.voice(1100, 0.16, 0.022, 0.07, 'triangle');
  }

  /** 116: a soft, happy pony neigh (a quick wobbly whinny). */
  neigh() {
    if (!this.ready) return;
    for (let i = 0; i < 9; i++) this.voice(760 - i * 38 + (i % 2) * 70, i * 0.045, 0.024, 0.07, 'sawtooth', 0.01);
    this.voice(380, 0.45, 0.02, 0.12, 'triangle', 0.01);
  }

  /** 117: a little kitten meow. */
  meow() {
    if (!this.ready) return;
    [820, 980, 1040, 900, 720].forEach((f, i) => this.voice(f, i * 0.05, 0.026, 0.08, 'triangle', 0.01));
  }

  /** 120: a happy little puppy woof-woof. */
  woof() {
    if (!this.ready) return;
    for (const w of [0, 0.22]) { this.voice(430, w, 0.03, 0.07, 'sawtooth', 0.008); this.voice(300, w + 0.04, 0.03, 0.09, 'triangle', 0.008); }
  }

  /** 122: a soft, giggly bear-cub rawr. */
  rawr() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.voice(250 - i * 12 + (i % 2) * 30, i * 0.05, 0.022, 0.08, 'sawtooth', 0.01);
    [700, 820, 760].forEach((f, i) => this.voice(f, 0.36 + i * 0.08, 0.02, 0.06, 'triangle'));
  }

  /** 123: a little raccoon-kit chitter. */
  chitter() {
    if (!this.ready) return;
    for (let i = 0; i < 7; i++) this.voice(1500 + (i % 2) * 260 - i * 30, i * 0.04, 0.018, 0.04, 'triangle');
  }

  /** 124: a happy seal-pup arf-arf. */
  arf() {
    if (!this.ready) return;
    for (const w of [0, 0.2]) { this.voice(620, w, 0.03, 0.06, 'sawtooth', 0.008); this.voice(480, w + 0.03, 0.028, 0.08, 'triangle', 0.008); }
  }

  /** 125: a soft, gentle calf moo. */
  moo() {
    if (!this.ready) return;
    for (let i = 0; i < 8; i++) this.voice(240 + Math.sin(i * 0.8) * 30 + i * 6, i * 0.06, 0.026, 0.09, 'sawtooth', 0.012);
  }

  /** 126: a tiny hummingbird hum + tweet. */
  hum() {
    if (!this.ready) return;
    for (let i = 0; i < 12; i++) this.voice(i % 2 ? 340 : 320, i * 0.03, 0.012, 0.05, 'triangle', 0.008);
    this.voice(2800, 0.4, 0.02, 0.05, 'sine'); this.voice(3200, 0.46, 0.018, 0.05, 'sine');
  }

  /** 127: a happy dolphin click-and-whistle. */
  dolphinCall() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.voice(2400 + i * 120, i * 0.035, 0.012, 0.025, 'square');
    for (let i = 0; i < 10; i++) this.voice(1300 + Math.sin(i / 9 * Math.PI) * 900 + i * 40, 0.18 + i * 0.03, 0.02, 0.05, 'sine', 0.006);
  }

  /** 128: a gentle donkey hee-haw. */
  heehaw() {
    if (!this.ready) return;
    for (let k = 0; k < 2; k++) { const w = k * 0.42; this.voice(560, w, 0.026, 0.16, 'sawtooth', 0.02); this.voice(330, w + 0.18, 0.028, 0.2, 'sawtooth', 0.02); }
  }

  /** 129: a soft tortoise peekaboo boop. */
  boop() {
    if (!this.ready) return;
    this.voice(320, 0, 0.03, 0.08, 'sine'); this.voice(520, 0.5, 0.03, 0.07, 'sine'); this.voice(780, 0.58, 0.025, 0.09, 'sine');
  }

  /** 131: a tiny lamb baa + springy boing. */
  pronk() {
    if (!this.ready) return;
    for (let i = 0; i < 5; i++) this.voice(520 + Math.sin(i * 1.3) * 40, i * 0.05, 0.022, 0.07, 'sawtooth', 0.008);
    for (let i = 0; i < 6; i++) this.voice(300 + i * 90, 0.32 + i * 0.025, 0.02, 0.04, 'sine');
  }

  /** 132: a teeny gecko chirp. */
  blep() {
    if (!this.ready) return;
    for (const [f, w] of [[2600, 0], [3100, 0.07], [2800, 0.14]]) this.voice(f, w, 0.016, 0.04, 'triangle');
  }

  /** 133: a soft, happy llama hum. */
  llamaHum() {
    if (!this.ready) return;
    for (let i = 0; i < 9; i++) this.voice(380 + Math.sin(i * 0.9) * 50, i * 0.06, 0.022, 0.09, 'sine', 0.02);
  }

  /** 135: a soft, happy peacock call (may-awe, may-awe). */
  peacockCall() {
    if (!this.ready) return;
    for (const w of [0, 0.42]) { for (let i = 0; i < 4; i++) this.voice(620 + i * 90, w + i * 0.03, 0.022, 0.06, 'triangle', 0.004); this.voice(980, w + 0.13, 0.026, 0.18, 'sine', 0.02); }
  }

  /** 136: a chi-ca-go quail call. */
  quailCall() {
    if (!this.ready) return;
    for (const [f, w, d] of [[1500, 0, 0.06], [1900, 0.12, 0.07], [1650, 0.26, 0.14]]) this.voice(f, w, 0.028, d, 'sine', 0.008);
  }

  /** 137: peep-peep. */
  peep() {
    if (!this.ready) return;
    for (const w of [0, 0.16]) { this.voice(2700, w, 0.022, 0.05, 'sine'); this.voice(2300, w + 0.04, 0.018, 0.04, 'sine'); }
  }

  /** 138: a sniffly porcupine snuffle. */
  snuffle() {
    if (!this.ready) return;
    for (let i = 0; i < 5; i++) this.voice(220 + (i % 2) * 60, i * 0.07, 0.03, 0.05, 'sawtooth', 0.01);
    this.voice(880, 0.42, 0.02, 0.1, 'sine');
  }

  /** 157: a giggly little skunk sniff (sniff-sniff, then a tiny giggle). */
  skunkSniff() {
    if (!this.ready) return;
    [0, 0.13].forEach((w) => this.noiseBurst(0.08, 2600, 1.6, 0.035, 'bandpass', w, 1.4));
    [1180, 1320, 1240, 1480].forEach((f, i) => this.voice(f, 0.32 + i * 0.07, 0.018, 0.07, 'sine', 0.004));
  }

  /** 158: a bright, happy arctic fox yip, then a soft snow "fwump". */
  arcticYip() {
    if (!this.ready) return;
    [[1250, 0], [1500, 0.09]].forEach(([f, w]) => { this.voice(f, w, 0.03, 0.08, 'triangle', 0.003); this.voice(f * 1.5, w, 0.008, 0.06, 'sine', 0.003); });
    this.noiseBurst(0.28, 700, 0.8, 0.06, 'lowpass', 0.32, 0.5);
  }

  /** 159: a baby rhino's happy snorty toot (two little snorts, then a round toot). */
  rhinoSnort() {
    if (!this.ready) return;
    [0, 0.16].forEach((w) => this.noiseBurst(0.1, 900, 1.2, 0.05, 'bandpass', w, 0.7));
    this.voice(330, 0.34, 0.05, 0.22, 'triangle', 0.01);
    this.voice(440, 0.4, 0.03, 0.16, 'sine', 0.01);
  }

  /** 160: a woody toucan "tok-tok", then a bright little croak. */
  toucanTok() {
    if (!this.ready) return;
    [0, 0.14].forEach((w) => { this.voice(1400, w, 0.05, 0.04, 'square', 0.001); this.voice(700, w, 0.03, 0.05, 'triangle', 0.001); });
    [620, 820].forEach((f, i) => this.voice(f, 0.32 + i * 0.08, 0.025, 0.1, 'sawtooth', 0.01));
  }

  /** 161: a soft, happy platypus chitter (quick rising purr-chirps). */
  platypusChitter() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.voice(520 + i * 70 + (i % 2) * 40, i * 0.055, 0.022, 0.05, 'triangle', 0.004);
  }

  /** 162: a sweet cardinal whistle (cheer-cheer-cheer, slightly different for each bird). */
  cardinalWhistle(i = 0) {
    if (!this.ready) return;
    const f0 = i % 2 ? 2300 : 2100;
    for (let k = 0; k < 3; k++) { this.voice(f0 + 400, k * 0.16, 0.03, 0.05, 'sine', 0.004); this.voice(f0, k * 0.16 + 0.05, 0.028, 0.08, 'sine', 0.004); }
  }

  /** 163: a red panda's squeaky "surprise!" chirp (a quick rising twitter). */
  redPandaSqueak() {
    if (!this.ready) return;
    [1300, 1550, 1800, 2100].forEach((f, i) => this.voice(f, i * 0.06, 0.022, 0.06, 'triangle', 0.003));
    this.voice(2400, 0.3, 0.02, 0.12, 'sine', 0.006);
  }

  /** 164: a pelican scoop-and-gulp (a watery slurp, a low gulp, then a happy honk). */
  pelicanGulp() {
    if (!this.ready) return;
    this.noiseBurst(0.18, 1200, 0.9, 0.04, 'bandpass', 0, -0.6);
    this.voice(260, 0.3, 0.04, 0.12, 'sine', 0.01); this.voice(180, 0.38, 0.035, 0.14, 'sine', 0.01);
    this.voice(420, 0.62, 0.025, 0.16, 'sawtooth', 0.02); this.voice(520, 0.62, 0.012, 0.14, 'square', 0.02);
  }

  /** 165: a snuffly wombat grunt with little digging scrapes. */
  wombatGrunt() {
    if (!this.ready) return;
    [0, 0.1, 0.2, 0.3].forEach((w) => this.noiseBurst(0.06, 500, 1.0, 0.04, 'lowpass', w, 0.3));
    this.voice(150, 0.42, 0.04, 0.12, 'triangle', 0.01); this.voice(190, 0.56, 0.03, 0.1, 'triangle', 0.01);
  }

  /** 166: an ermine's tiny squeaky peep-peep, then a soft snow "fwump". */
  erminePeep() {
    if (!this.ready) return;
    [0, 0.12, 0.24].forEach((w, i) => this.voice(2600 + i * 200, w, 0.02, 0.05, 'sine', 0.003));
    this.noiseBurst(0.24, 700, 0.8, 0.05, 'lowpass', 0.9, 0.5);
  }

  /** 167: a woodpecker's rat-a-tat-tat on wood, then a bright little "kee-kee". */
  woodpeckerTap() {
    if (!this.ready) return;
    for (let i = 0; i < 7; i++) this.noiseBurst(0.025, 1800, 3, 0.05, 'bandpass', i * 0.055, 0);
    [0.5, 0.64].forEach((w) => this.voice(1900, w, 0.022, 0.07, 'triangle', 0.004));
  }

  /** 168: a lion cub's tiny "mew-roar" (a rising mew into a soft little growl). */
  cubRoar() {
    if (!this.ready) return;
    this.voice(520, 0, 0.03, 0.14, 'triangle', 0.01); this.voice(680, 0.08, 0.025, 0.12, 'triangle', 0.01);
    this.voice(230, 0.2, 0.035, 0.3, 'sawtooth', 0.04); this.noiseBurst(0.3, 400, 0.8, 0.03, 'lowpass', 0.2, 0.2);
  }

  /** 169: an octopus's bubbly giggle (popping bubbles that rise in pitch). */
  octoBubbles() {
    if (!this.ready) return;
    for (let i = 0; i < 7; i++) this.voice(700 + i * 120 + (i % 2) * 90, i * 0.07, 0.022, 0.05, 'sine', 0.003);
    this.noiseBurst(0.2, 1500, 1.2, 0.025, 'bandpass', 0.05, 0.8);
  }

  /** 170: a snow leopard cub's little mew, then a soft snow "fwump" as it pounces. */
  leopardMew() {
    if (!this.ready) return;
    this.voice(880, 0, 0.026, 0.12, 'triangle', 0.01); this.voice(1040, 0.06, 0.02, 0.14, 'sine', 0.01);
    this.noiseBurst(0.26, 700, 0.8, 0.055, 'lowpass', 0.38, 0.5);
  }

  /** 175: a seahorse's tinkly bubble chime (a rising little arpeggio). */
  seahorseChime() {
    if (!this.ready) return;
    [1320, 1568, 1760, 2093].forEach((f, i) => this.voice(f, i * 0.09, 0.022, 0.22, 'sine', 0.004));
    for (let i = 0; i < 4; i++) this.voice(600 + i * 140, 0.05 + i * 0.08, 0.014, 0.05, 'sine', 0.003);
  }

  /** 176: an ostrich chick's boingy "peep-peep" + quick little footsteps. */
  ostrichPeep() {
    if (!this.ready) return;
    for (const t of [0, 0.16]) { this.voice(900, t, 0.026, 0.09, 'triangle', 0.004); this.voice(1400, t + 0.03, 0.018, 0.07, 'sine', 0.004); }
    for (let i = 0; i < 6; i++) this.noiseBurst(0.03, 500, 1, 0.04, 'lowpass', 0.35 + i * 0.13, 0);
  }

  /** 177: a baby gorilla's soft chest drum "bum-bum-bum" + a happy "ooh". */
  gorillaDrum() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) { this.voice(110 - i * 4, i * 0.14, 0.05, 0.12, 'sine', 0.003); this.noiseBurst(0.06, 220, 0.8, 0.035, 'lowpass', i * 0.14, 0); }
    this.voice(380, 0.62, 0.025, 0.25, 'triangle', 0.04);
  }

  /** 178: a yak calf's jingle bell as it shakes off the snow + a soft "mmuh". */
  yakJingle() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) { this.voice(2350 + (i % 2) * 280, i * 0.07, 0.018, 0.14, 'sine', 0.002); this.voice(3520, i * 0.07 + 0.01, 0.008, 0.08, 'sine', 0.002); }
    this.noiseBurst(0.3, 3000, 0.6, 0.02, 'highpass', 0, 0);
    this.voice(170, 0.5, 0.03, 0.3, 'sawtooth', 0.04);
  }

  /** 179: a baby bison's bouncy pronk hops (soft thumps + leaf rustle) and a low happy "mrrumph". */
  bisonRumble() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) { this.noiseBurst(0.07, 200, 0.8, 0.05, 'lowpass', 0.25 + i * 0.53, 0); this.noiseBurst(0.12, 3200, 0.7, 0.018, 'highpass', 0.27 + i * 0.53, 0); }
    this.voice(98, 0, 0.045, 0.32, 'sawtooth', 0.05); this.voice(122, 0.16, 0.035, 0.26, 'triangle', 0.04);
  }

  /** 180: a tiger cub's purr behind its paws, then a giggly "hee-hee" when it pops out of peekaboo. */
  tigerGiggle() {
    if (!this.ready) return;
    for (let i = 0; i < 10; i++) this.noiseBurst(0.05, 170, 1.2, 0.03, 'lowpass', i * 0.08, 0);
    this.voice(82, 0, 0.02, 0.8, 'triangle', 0.1);
    [880, 990, 880, 1046].forEach((f, i) => this.voice(f, 1.08 + i * 0.1, 0.026, 0.08, 'triangle', 0.004));
    this.voice(1320, 1.5, 0.014, 0.18, 'sine', 0.01);
  }

  /** 181: a kiwi's beak digging in the soil, then a bright "kee-wee!" call. */
  kiwiCall() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.04, 600, 1, 0.04, 'lowpass', 0.12 + i * 0.1, 0);
    [1700, 1950, 2250].forEach((f, i) => this.voice(f, 0.95 + i * 0.04, 0.022, 0.06, 'sine', 0.004));
    [1500, 1800, 2100, 1900].forEach((f, i) => this.voice(f, 1.2 + i * 0.05, 0.022, 0.07, 'sine', 0.004));
  }

  /** 182: a snow monkey's happy splash in its warm spring + a cheery "ook-ook". */
  monkeySplash() {
    if (!this.ready) return;
    this.noiseBurst(0.3, 1100, 0.7, 0.06, 'bandpass', 0, -0.5);
    for (let i = 0; i < 5; i++) this.voice(900 + i * 110, 0.06 + i * 0.05, 0.012, 0.05, 'sine', 0.003);
    for (const t of [0.35, 0.62]) { this.voice(330, t, 0.03, 0.12, 'triangle', 0.01); this.voice(420, t + 0.07, 0.03, 0.1, 'triangle', 0.01); }
  }

  /** 183: a chameleon's rainbow color-change "bloop" + a quick tongue flick. */
  chameleonBloop() {
    if (!this.ready) return;
    [520, 660, 780, 990, 1180].forEach((f, i) => this.voice(f, i * 0.06, 0.02, 0.12, 'sine', 0.01));
    this.noiseBurst(0.05, 2600, 1.2, 0.03, 'bandpass', 0.42, 0.4);
    this.voice(1500, 0.46, 0.014, 0.05, 'triangle', 0.003);
  }

  /** 184: a guinea pig's excited "wheek-wheek" with little popcorn hop pats. */
  guineaWheek() {
    if (!this.ready) return;
    for (const t of [0, 0.24, 0.48]) { this.voice(1450, t, 0.02, 0.06, 'triangle', 0.004); this.voice(1900, t + 0.05, 0.022, 0.09, 'triangle', 0.004); }
    for (let i = 0; i < 4; i++) this.noiseBurst(0.03, 400, 1, 0.03, 'lowpass', 0.12 + i * 0.22, 0);
  }

  /** 185: a pufferfish puffing up "pwoomp" (a swelling whoosh) + bubbles as it shrinks back. */
  pufferPwoomp() {
    if (!this.ready) return;
    this.noiseBurst(0.22, 300, 1, 0.05, 'lowpass', 0, 1.2);
    [180, 240, 320].forEach((f, i) => this.voice(f, i * 0.05, 0.03, 0.16, 'sine', 0.02));
    for (let i = 0; i < 6; i++) this.voice(700 + (i % 3) * 180, 0.9 + i * 0.09, 0.014, 0.05, 'sine', 0.003);
  }

  /** 186: a pika's tiny high "eep!" + a soft hay rustle. */
  pikaEep() {
    if (!this.ready) return;
    this.voice(2600, 0, 0.022, 0.07, 'sine', 0.003); this.voice(3000, 0.05, 0.018, 0.06, 'sine', 0.003);
    this.voice(2700, 0.45, 0.016, 0.06, 'sine', 0.003);
    this.noiseBurst(0.25, 3800, 0.6, 0.016, 'highpass', 0.15, 0);
  }

  /** 187: a quokka's happy "hee-hee" chirp with a little hop thump. */
  quokkaHee() {
    if (!this.ready) return;
    for (const [t, f] of [[0, 1250], [0.16, 1500], [0.34, 1300], [0.48, 1650]] as [number, number][]) this.voice(f, t, 0.02, 0.08, 'triangle', 0.004);
    this.noiseBurst(0.05, 300, 1, 0.04, 'lowpass', 0.05, 0);
  }

  /** 188: an axolotl's bubbly "blip-blip" + soft water plinks. */
  axolotlBlip() {
    if (!this.ready) return;
    [600, 900, 750, 1100].forEach((f, i) => this.voice(f, i * 0.12, 0.022, 0.07, 'sine', 0.004));
    for (let i = 0; i < 5; i++) this.voice(1300 + (i % 3) * 260, 0.55 + i * 0.08, 0.012, 0.04, 'sine', 0.002);
    this.noiseBurst(0.12, 900, 1.4, 0.02, 'bandpass', 0, 0.6);
  }

  /** 189: a baby anteater's sniff-sniff-sniff and a tiny "achoo!" */
  anteaterSniff() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.06, 2200, 2, 0.025, 'bandpass', i * 0.18, 0);
    this.noiseBurst(0.06, 1500, 1.2, 0.03, 'bandpass', 1.2, 0.8);
    this.voice(700, 1.15, 0.018, 0.08, 'triangle', 0.01);
    this.noiseBurst(0.18, 3000, 0.8, 0.05, 'highpass', 1.32, 0.5);
  }

  /** 190: a lynx kitten's pounce "mrrp!" + a soft snow crunch. */
  lynxMrrp() {
    if (!this.ready) return;
    this.noiseBurst(0.16, 1200, 0.7, 0.04, 'lowpass', 0.3, 0);
    this.voice(520, 0.42, 0.024, 0.08, 'triangle', 0.01); this.voice(680, 0.5, 0.024, 0.12, 'triangle', 0.01); this.voice(860, 0.6, 0.016, 0.08, 'sine', 0.01);
  }

  /** 191: a baby tapir's whistly little "squeak" (tapirs really whistle!). */
  tapirSqueak() {
    if (!this.ready) return;
    this.voice(1800, 0, 0.022, 0.16, 'sine', 0.01); this.voice(2300, 0.14, 0.02, 0.12, 'sine', 0.01);
    for (let i = 0; i < 3; i++) this.noiseBurst(0.04, 350, 1, 0.03, 'lowpass', 0.3 + i * 0.26, 0);
  }

  /** 192: a hamster's "nom-nom" seed nibbles. */
  hamsterNom() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.noiseBurst(0.025, 4200, 2, 0.022, 'bandpass', i * 0.09, 0);
    this.voice(1100, 0.62, 0.016, 0.06, 'triangle', 0.004); this.voice(1350, 0.72, 0.016, 0.07, 'triangle', 0.004);
  }

  /** 193: a manatee's low, gentle "mmm-hmm" hum + a big bubble blub. */
  manateeHum() {
    if (!this.ready) return;
    this.voice(180, 0, 0.03, 0.32, 'triangle', 0.04); this.voice(220, 0.34, 0.03, 0.26, 'triangle', 0.04);
    this.voice(420, 0.75, 0.024, 0.1, 'sine', 0.006); this.voice(620, 0.82, 0.016, 0.06, 'sine', 0.003);
  }

  /** 194: a wolf pup's excited "yip-yip!" + a soft snowball pat. */
  wolfYip() {
    if (!this.ready) return;
    for (const t of [0.05, 0.22]) { this.voice(950, t, 0.024, 0.05, 'triangle', 0.003); this.voice(1250, t + 0.03, 0.02, 0.06, 'triangle', 0.003); }
    this.noiseBurst(0.08, 1400, 0.7, 0.035, 'lowpass', 0.85, 0);
  }

  /** 195: a ferret's happy "dook-dook" chuckle (soft little clucks). */
  ferretDook() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) { this.voice(520 + (i % 2) * 90, i * 0.11, 0.024, 0.05, 'square', 0.003); this.noiseBurst(0.03, 900, 1.4, 0.018, 'bandpass', i * 0.11, 0); }
  }

  /** 196: a baby whale's soft "woo-oo" song + a spout whoosh. */
  whaleSong() {
    if (!this.ready) return;
    this.noiseBurst(0.35, 2400, 0.6, 0.04, 'highpass', 0, 0);
    this.voice(330, 0.25, 0.024, 0.32, 'sine', 0.08); this.voice(440, 0.55, 0.022, 0.36, 'sine', 0.08); this.voice(392, 0.9, 0.018, 0.3, 'sine', 0.08);
  }

  /** 197: a pangolin's tiny "pip-pip" + a rolly rustle. */
  pangolinPip() {
    if (!this.ready) return;
    this.noiseBurst(0.3, 600, 0.8, 0.03, 'lowpass', 0, 0);
    this.voice(1500, 0.4, 0.02, 0.05, 'sine', 0.003); this.voice(1700, 0.55, 0.02, 0.05, 'sine', 0.003);
  }

  /** 198: a ptarmigan's croaky little "kurr-kurr" + a fluffy flutter. */
  ptarmiganKurr() {
    if (!this.ready) return;
    for (const t of [0, 0.24]) { for (let i = 0; i < 4; i++) this.voice(380 - i * 20, t + i * 0.03, 0.02, 0.03, 'sawtooth', 0.002); }
    for (let i = 0; i < 3; i++) this.noiseBurst(0.04, 3000, 1, 0.02, 'bandpass', 0.55 + i * 0.06, 0);
  }

  /** 199: a baby okapi's giggly hum + a slurpy little lick. */
  okapiHum() {
    if (!this.ready) return;
    this.voice(260, 0, 0.024, 0.2, 'triangle', 0.03); this.voice(310, 0.18, 0.022, 0.2, 'triangle', 0.03);
    this.noiseBurst(0.12, 1800, 1.2, 0.03, 'bandpass', 0.45, 0);
    for (let i = 0; i < 3; i++) this.voice(700 + i * 120, 0.7 + i * 0.08, 0.016, 0.05, 'sine', 0.004);
  }

  /** 200: a sugar glider's soft "chirr" + a breezy swoosh. */
  gliderChirr() {
    if (!this.ready) return;
    for (let i = 0; i < 8; i++) this.voice(2400 + (i % 2) * 200, i * 0.025, 0.014, 0.02, 'triangle', 0.002);
    this.noiseBurst(0.6, 1200, 0.5, 0.03, 'bandpass', 0.25, 0);
  }

  /** 201: a cheetah cub's chirpy "chirp-chirp" (cheetahs chirp like birds!) + quick paw pats. */
  cheetahChirp() {
    if (!this.ready) return;
    for (const t of [0, 0.2]) { this.voice(1300, t, 0.026, 0.08, 'sine', 0.004); this.voice(1700, t + 0.04, 0.02, 0.06, 'sine', 0.004); }
    for (let i = 0; i < 5; i++) this.noiseBurst(0.025, 500, 1, 0.025, 'lowpass', 0.45 + i * 0.08, 0);
  }

  /** 202: a snowshoe hare's thump-thump on the snow + a springy hop. */
  hareThump() {
    if (!this.ready) return;
    for (const t of [0, 0.16, 0.32]) { this.voice(90, t, 0.05, 0.08, 'sine', 0.002); this.noiseBurst(0.05, 700, 0.7, 0.03, 'lowpass', t, 0); }
    this.voice(600, 0.55, 0.02, 0.18, 'sine', 0.01); this.voice(900, 0.62, 0.016, 0.16, 'sine', 0.01);
  }

  /** 203: a fennec fox kit's squeaky "yip-yip" + soft bouncy pats. */
  fennecYip() {
    if (!this.ready) return;
    for (const t of [0, 0.18, 0.36]) { this.voice(1500, t, 0.022, 0.06, 'triangle', 0.004); this.voice(1900, t + 0.03, 0.016, 0.05, 'sine', 0.004); }
    for (let i = 0; i < 3; i++) this.noiseBurst(0.03, 600, 1, 0.022, 'lowpass', 0.1 + i * 0.18, 0);
  }

  /** 204: an owlet's soft "hoo-hoo" + a feathery ruffle. */
  owletHoo() {
    if (!this.ready) return;
    this.voice(420, 0, 0.03, 0.22, 'sine', 0.04); this.voice(380, 0.32, 0.03, 0.3, 'sine', 0.05);
    this.noiseBurst(0.18, 2200, 0.6, 0.02, 'bandpass', 0.7, 0);
  }

  /** 205: a sea turtle hatchling's tiny "pip-pip" + little sandy pats. */
  turtlePip() {
    if (!this.ready) return;
    for (const t of [0, 0.14]) this.voice(2100, t, 0.018, 0.04, 'sine', 0.003);
    for (let i = 0; i < 5; i++) this.noiseBurst(0.025, 900, 0.8, 0.02, 'bandpass', 0.3 + i * 0.1, 0);
  }

  /** 206: a musk ox calf's low "mrrh" + a fluffy snowy shake. */
  muskoxMrrh() {
    if (!this.ready) return;
    this.voice(130, 0, 0.04, 0.32, 'sawtooth', 0.04); this.voice(165, 0.06, 0.02, 0.26, 'triangle', 0.04);
    this.noiseBurst(0.5, 1600, 0.5, 0.035, 'bandpass', 0.35, 0);
  }

  /** 207: a baby badger's busy "chitter" + scritchy digging. */
  badgerChitter() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.noiseBurst(0.04, 1400, 1.2, 0.03, 'bandpass', i * 0.12, 0);
    for (let i = 0; i < 5; i++) this.voice(900 + (i % 2) * 180, 1.4 + i * 0.05, 0.016, 0.04, 'triangle', 0.003);
  }

  /** 208: a baby bat's tiny "eep-eep" + a fluttery whoosh. */
  batEep() {
    if (!this.ready) return;
    for (const t of [0, 0.12]) this.voice(3000, t, 0.014, 0.04, 'sine', 0.002);
    for (let i = 0; i < 4; i++) this.noiseBurst(0.05, 1000, 0.7, 0.02, 'bandpass', 0.2 + i * 0.09, 0);
  }

  /** 209: a prairie dog's "jump-yip": a rising squeak + a happy chirp. */
  prairieYip() {
    if (!this.ready) return;
    this.voice(900, 0.3, 0.024, 0.14, 'triangle', 0.01); this.voice(1400, 0.42, 0.022, 0.12, 'triangle', 0.006);
    this.voice(1800, 0.6, 0.016, 0.06, 'sine', 0.004);
  }

  /** 210: a snow bunting's trilly little song. */
  buntingTrill() {
    if (!this.ready) return;
    const notes = [2000, 2400, 2200, 2600, 2300, 2800];
    notes.forEach((f, i) => this.voice(f, i * 0.09, 0.014, 0.07, 'sine', 0.004));
    for (let i = 0; i < 6; i++) this.voice(3000, 0.6 + i * 0.035, 0.01, 0.025, 'sine', 0.002);
  }

  /** 211: a baby orangutan's soft "ooh-ooh" + two little claps. */
  orangOoh() {
    if (!this.ready) return;
    this.voice(420, 0, 0.026, 0.22, 'triangle', 0.04); this.voice(560, 0.26, 0.026, 0.26, 'triangle', 0.04);
    for (const t of [0.62, 0.84]) this.noiseBurst(0.05, 1800, 1.4, 0.05, 'bandpass', t, 0);
  }

  /** 212: a baby opossum's soft "chirr" + a happy pop when it springs back up. */
  possumChirr() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.voice(1100 + (i % 2) * 120, i * 0.05, 0.012, 0.04, 'triangle', 0.003);
    this.voice(700, 1.5, 0.022, 0.08, 'sine', 0.004); this.voice(1300, 1.58, 0.02, 0.1, 'sine', 0.004);
  }

  /** 213: a kingfisher's rattly call. */
  kingfisherRattle() {
    if (!this.ready) return;
    for (let i = 0; i < 9; i++) this.voice(2600 - i * 60, i * 0.035, 0.012, 0.025, 'square', 0.002);
    this.voice(3200, 1.1, 0.012, 0.05, 'sine', 0.003); this.voice(3400, 1.2, 0.012, 0.05, 'sine', 0.003);
  }

  /** 214: a baby narwhal's squeaky "eee" + a twinkly spin. */
  narwhalEee() {
    if (!this.ready) return;
    this.voice(1500, 0, 0.02, 0.3, 'sine', 0.03); this.voice(1900, 0.12, 0.014, 0.22, 'sine', 0.03);
    [2400, 2900, 3400, 3900].forEach((f, i) => this.voice(f, 0.4 + i * 0.07, 0.01, 0.08, 'sine', 0.004));
  }

  /** 215: a baby chinchilla's happy little squeaks + a soft dusty roll. */
  chinchillaSqueak() {
    if (!this.ready) return;
    for (const [f, t] of [[2200, 0], [2500, 0.1], [2300, 0.2]] as [number, number][]) this.voice(f, t, 0.014, 0.05, 'sine', 0.003);
    for (let i = 0; i < 4; i++) this.noiseBurst(0.12, 900, 0.6, 0.02, 'lowpass', 0.3 + i * 0.15, 0);
  }

  /** 216: a warthog piglet's "oink-grunt" + trotty hoof taps. */
  warthogGrunt() {
    if (!this.ready) return;
    this.voice(220, 0, 0.03, 0.12, 'sawtooth', 0.01); this.voice(300, 0.16, 0.026, 0.1, 'sawtooth', 0.01);
    for (let i = 0; i < 8; i++) this.noiseBurst(0.03, 2200, 2, 0.025, 'bandpass', 0.35 + i * 0.16, 0);
  }

  /** 217: a roadrunner's "meep-meep" coo + a zoomy whoosh. */
  roadrunnerMeep() {
    if (!this.ready) return;
    for (const t of [0, 0.16]) { this.voice(1300, t, 0.022, 0.08, 'triangle', 0.005); this.voice(1700, t + 0.02, 0.014, 0.06, 'sine', 0.005); }
    this.noiseBurst(0.4, 1200, 0.8, 0.04, 'bandpass', 0.35, 1.2); this.noiseBurst(0.4, 1200, 0.8, 0.04, 'bandpass', 1.3, 1.2);
  }

  /** 218: a lemming's tiny squeak + a twirly sparkle. */
  lemmingSqueak() {
    if (!this.ready) return;
    this.voice(2600, 0, 0.016, 0.06, 'sine', 0.003); this.voice(3000, 0.08, 0.014, 0.05, 'sine', 0.003);
    [1800, 2200, 2600, 3000, 3400].forEach((f, i) => this.voice(f, 0.4 + i * 0.06, 0.01, 0.06, 'triangle', 0.004));
  }

  /** 219: a flamingo's honky "hronk-hronk" + a soft wing whoosh. */
  flamingoHronk() {
    if (!this.ready) return;
    for (const t of [0, 0.22]) { this.voice(420, t, 0.03, 0.14, 'sawtooth', 0.01); this.voice(520, t + 0.04, 0.02, 0.1, 'square', 0.01); }
    this.noiseBurst(0.35, 900, 0.7, 0.03, 'bandpass', 0.5, 0.6);
  }

  /** 220: a baby jellyfish's bubbly "bloop" + a shimmery glow. */
  jellyBloop() {
    if (!this.ready) return;
    [300, 420, 560].forEach((f, i) => this.voice(f, i * 0.09, 0.03, 0.12, 'sine', 0.01));
    [1600, 2000, 2400, 2000, 2800].forEach((f, i) => this.voice(f, 0.35 + i * 0.08, 0.01, 0.2, 'triangle', 0.01));
  }

  /** 221: a cockatoo's squawky "hel-lo!" + a bouncy little tune. */
  cockatooHello() {
    if (!this.ready) return;
    this.voice(900, 0, 0.026, 0.12, 'square', 0.006); this.voice(700, 0.14, 0.026, 0.18, 'square', 0.006);
    this.noiseBurst(0.12, 2600, 1.2, 0.02, 'bandpass', 0, 0);
    [660, 880, 990, 880, 1320].forEach((f, i) => this.voice(f, 0.45 + i * 0.13, 0.016, 0.12, 'triangle', 0.005));
  }

  /** 222: a gosling's little "honk-honk" + flappy wing puffs. */
  goslingHonk() {
    if (!this.ready) return;
    for (const t of [0, 0.2]) { this.voice(640, t, 0.026, 0.1, 'square', 0.008); this.voice(760, t + 0.03, 0.018, 0.08, 'sawtooth', 0.008); }
    for (let i = 0; i < 5; i++) this.noiseBurst(0.06, 1500, 0.9, 0.025, 'bandpass', 0.45 + i * 0.12, 0);
  }

  /** 223: a baby dino's eggshell crack + a tiny "rawr!". */
  dinoRawr() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.noiseBurst(0.04, 3000, 2, 0.04, 'bandpass', i * 0.07, 0);
    this.voice(330, 0.3, 0.03, 0.22, 'sawtooth', 0.02); this.voice(260, 0.42, 0.024, 0.2, 'sawtooth', 0.02); this.voice(880, 0.66, 0.012, 0.1, 'sine', 0.005);
  }

  /** 224: a koi's leap "plip" + a bright little bubble run. */
  koiPlip() {
    if (!this.ready) return;
    this.noiseBurst(0.18, 1800, 0.8, 0.03, 'bandpass', 0, 0.5);
    [700, 900, 1200, 1500].forEach((f, i) => this.voice(f, 0.2 + i * 0.07, 0.016, 0.09, 'sine', 0.004));
  }

  /** 225: a baby bluebird's sweet little song. */
  bluebirdSong() {
    if (!this.ready) return;
    [[2100, 0], [2500, 0.12], [2300, 0.24], [2800, 0.4], [2600, 0.52], [3100, 0.64]].forEach(([f, t]) => this.voice(f, t, 0.014, 0.1, 'sine', 0.004));
  }

  /** 226: a baby yeti's "hoo-hoo" giggle + a soft snowball whump. */
  yetiGiggle() {
    if (!this.ready) return;
    this.noiseBurst(0.12, 700, 0.7, 0.04, 'lowpass', 0, 0);
    for (const [f, t] of [[420, 0.3], [500, 0.45], [460, 0.6], [560, 0.75]] as [number, number][]) { this.voice(f, t, 0.026, 0.12, 'triangle', 0.01); }
    this.noiseBurst(0.1, 900, 0.7, 0.035, 'lowpass', 1.3, 0);
  }

  /** 227: a baby shark's happy "doo-doo" tune + a bubbly chomp. */
  sharkDooDoo() {
    if (!this.ready) return;
    [[392, 0], [440, 0.14], [494, 0.28], [494, 0.4], [494, 0.52], [587, 0.68]].forEach(([f, t]) => this.voice(f, t, 0.03, 0.1, 'triangle', 0.008));
    this.noiseBurst(0.08, 1400, 1.2, 0.03, 'bandpass', 0.86, 0.3);
    [900, 1200, 1500].forEach((f, i) => this.voice(f, 0.95 + i * 0.06, 0.012, 0.06, 'sine', 0.004));
  }

  /** 228: a baby iguana's push-up bobs (soft taps) + a puffy little "hff". */
  iguanaPuff() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.voice(180 + i * 20, i * 0.18, 0.03, 0.06, 'sine', 0.004);
    this.noiseBurst(0.22, 900, 0.8, 0.03, 'bandpass', 0.6, 0.2);
    this.voice(660, 0.72, 0.014, 0.12, 'sine', 0.02); this.voice(880, 0.8, 0.012, 0.1, 'sine', 0.02);
  }

  /** 229: a stork chick's wooden beak clatter + a peep. */
  storkClatter() {
    if (!this.ready) return;
    for (let i = 0; i < 8; i++) this.noiseBurst(0.025, 2400, 3, 0.05, 'bandpass', i * 0.055, 0);
    this.voice(1500, 0.55, 0.018, 0.08, 'sine', 0.005); this.voice(1800, 0.65, 0.016, 0.08, 'sine', 0.005);
  }

  /** 230: a baby mammoth's snowy "pfoosh" spray + a tiny happy toot. */
  mammothSpray() {
    if (!this.ready) return;
    this.noiseBurst(0.4, 1100, 0.6, 0.05, 'lowpass', 0, 0.6);
    this.voice(300, 0.45, 0.024, 0.16, 'sawtooth', 0.02); this.voice(360, 0.6, 0.02, 0.14, 'sawtooth', 0.02);
    [1600, 2000, 2400].forEach((f, i) => this.voice(f, 0.8 + i * 0.08, 0.01, 0.08, 'sine', 0.004));
  }

  /** 231: a rooster's wing flaps + a bright "cock-a-doodle-doo!". */
  roosterCrow() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.noiseBurst(0.06, 1200, 1, 0.03, 'bandpass', i * 0.09, 0);
    [[620, 0.32, 0.1], [740, 0.44, 0.1], [700, 0.56, 0.12], [880, 0.7, 0.42]].forEach(([f, t, d]) => { this.voice(f, t, 0.026, d, 'sawtooth', 0.02); this.voice(f * 1.5, t, 0.01, d, 'sine', 0.02); });
  }

  /** 232: a baby hyena's bubbly "hee-hee-hee" giggle. */
  hyenaGiggle() {
    if (!this.ready) return;
    [880, 940, 860, 980, 900, 1020, 940].forEach((f, i) => this.voice(f, i * 0.11, 0.022, 0.08, 'triangle', 0.006));
    this.noiseBurst(0.1, 800, 0.8, 0.025, 'lowpass', 0.85, 0);
  }

  /** 233: a sleepy dormouse's big little yawn + a soft squeak. */
  dormouseYawn() {
    if (!this.ready) return;
    this.voice(520, 0, 0.018, 0.5, 'sine', 0.12); this.voice(390, 0.3, 0.016, 0.4, 'sine', 0.1);
    this.voice(1900, 0.85, 0.014, 0.06, 'sine', 0.004); this.voice(2200, 0.93, 0.012, 0.06, 'sine', 0.004);
  }

  /** 234: a seal pup's soft swishy snow angel + a sweet "mrrup" coo. */
  sealPupCoo() {
    if (!this.ready) return;
    this.noiseBurst(0.18, 900, 0.7, 0.035, 'lowpass', 0, 0.3); this.noiseBurst(0.18, 900, 0.7, 0.035, 'lowpass', 0.3, 0.3);
    this.voice(440, 0.62, 0.024, 0.22, 'triangle', 0.03); this.voice(560, 0.78, 0.02, 0.18, 'triangle', 0.03);
  }

  /** 235: a grasshopper's springy "boing" + a quick chirpy trill. */
  grasshopperChirp() {
    if (!this.ready) return;
    [420, 560, 760, 980].forEach((f, i) => this.voice(f, i * 0.03, 0.02, 0.06, 'sine', 0.004));
    for (let i = 0; i < 8; i++) this.voice(i % 2 ? 4200 : 3900, 0.3 + i * 0.045, 0.009, 0.03, 'square', 0.002);
    for (let i = 0; i < 6; i++) this.voice(i % 2 ? 4200 : 3900, 0.75 + i * 0.045, 0.008, 0.03, 'square', 0.002);
  }

  /** 236: a baby tarsier's tiny high "eep-eep" + a soft blink pop. */
  tarsierEep() {
    if (!this.ready) return;
    this.voice(1700, 0, 0.016, 0.08, 'sine', 0.01); this.voice(1950, 0.14, 0.016, 0.08, 'sine', 0.01);
    this.voice(660, 0.42, 0.016, 0.06, 'triangle', 0.004); this.voice(880, 0.6, 0.014, 0.06, 'triangle', 0.004);
    this.voice(2100, 0.8, 0.012, 0.12, 'sine', 0.02);
  }

  /** 237: a baby crayfish's click-clack claws + a little bubbly blub. */
  crayfishClick() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.025, 2600, 4, 0.035, 'bandpass', i * 0.14, 0);
    [380, 460, 540].forEach((f, i) => this.voice(f, 0.62 + i * 0.08, 0.016, 0.07, 'sine', 0.01));
  }

  /** 238: a baby wolverine's busy snow digging + a happy little growly "rrr-yip". */
  wolverineDig() {
    if (!this.ready) return;
    for (let i = 0; i < 5; i++) this.noiseBurst(0.07, 1100, 0.9, 0.035, 'lowpass', i * 0.1, 0);
    this.voice(180, 0.58, 0.02, 0.22, 'sawtooth', 0.03); this.voice(620, 0.86, 0.02, 0.1, 'triangle', 0.01); this.voice(820, 0.95, 0.016, 0.08, 'triangle', 0.01);
  }

  /** 239: a baby aardvark's snuffly sniff-sniff + a happy little grunt. */
  aardvarkSniff() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.06, 1800, 1.4, 0.03, 'bandpass', i * 0.13, 0);
    this.voice(240, 0.62, 0.02, 0.14, 'triangle', 0.02); this.voice(320, 0.78, 0.018, 0.12, 'triangle', 0.02);
  }

  /** 240: a raven's proud "caw caw!" + a tiny shiny ting. */
  ravenCaw() {
    if (!this.ready) return;
    [[520, 0], [480, 0.26]].forEach(([f, t]) => { this.voice(f, t, 0.02, 0.16, 'sawtooth', 0.02); this.noiseBurst(0.14, 900, 1, 0.02, 'bandpass', t, 0); });
    this.voice(2400, 0.62, 0.012, 0.3, 'sine', 0.005); this.voice(3200, 0.66, 0.008, 0.26, 'sine', 0.005);
  }

  /** 241: a baby beluga's sweet whistly trill + a bubbly "bloop". */
  belugaTrill() {
    if (!this.ready) return;
    [1100, 1300, 1500, 1350, 1650].forEach((f, i) => this.voice(f, i * 0.09, 0.016, 0.1, 'sine', 0.01));
    this.voice(320, 0.6, 0.02, 0.12, 'sine', 0.01); this.voice(480, 0.66, 0.016, 0.1, 'sine', 0.01);
  }

  /** 242: a baby elk's prancy hoof taps in the snow + a high little bugle squeal. */
  elkBugle() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.05, 1300, 0.9, 0.03, 'lowpass', i * 0.12, 0);
    this.voice(900, 0.55, 0.016, 0.12, 'triangle', 0.03); this.voice(1300, 0.66, 0.018, 0.3, 'sine', 0.05); this.voice(1100, 0.95, 0.012, 0.1, 'triangle', 0.02);
  }

  /** 243: a baby kookaburra's giggly "kook-kook-ka-ka-ka!" laugh. */
  kookaburraLaugh() {
    if (!this.ready) return;
    [[700, 0], [760, 0.12], [900, 0.3], [1000, 0.4], [1100, 0.5], [1000, 0.6], [1200, 0.7], [1100, 0.8]].forEach(([f, t]) => { this.voice(f, t, 0.018, 0.08, 'sawtooth', 0.01); this.voice(f * 1.5, t, 0.008, 0.06, 'sine', 0.01); });
  }

  /** 244: a little clam's soft "pop" as it opens + a twinkly pearl shimmer. */
  clamPop() {
    if (!this.ready) return;
    this.voice(300, 0, 0.03, 0.06, 'sine', 0.003); this.voice(600, 0.02, 0.02, 0.05, 'triangle', 0.003);
    [1800, 2250, 2700, 3400].forEach((f, i) => this.voice(f, 0.3 + i * 0.08, 0.01, 0.25, 'sine', 0.005));
  }

  /** 245: a baby gazelle's springy boing-boing hops + a tiny bleat. */
  gazelleBleat() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) { this.voice(320, i * 0.27, 0.018, 0.08, 'sine', 0.005); this.voice(640, i * 0.27 + 0.04, 0.014, 0.06, 'sine', 0.005); this.noiseBurst(0.04, 1200, 0.9, 0.025, 'lowpass', i * 0.27 + 0.2, 0); }
    this.voice(780, 0.85, 0.016, 0.2, 'triangle', 0.03); this.voice(820, 0.9, 0.01, 0.16, 'sawtooth', 0.03);
  }

  /** 246: a baby orca's squeaky rising whistle + a happy click-click. */
  orcaWhistle() {
    if (!this.ready) return;
    [900, 1200, 1600, 2000, 1700].forEach((f, i) => this.voice(f, i * 0.07, 0.016, 0.09, 'sine', 0.01));
    for (let i = 0; i < 3; i++) this.noiseBurst(0.02, 3000, 5, 0.03, 'bandpass', 0.5 + i * 0.07, 0);
    this.voice(1400, 0.8, 0.014, 0.22, 'sine', 0.04);
  }

  /** 247: a goldfinch's sweet twittery "per-chick-o-ree" song + a seed patter. */
  goldfinchSong() {
    if (!this.ready) return;
    [[2600, 0], [2200, 0.1], [3000, 0.2], [2800, 0.28], [3300, 0.36], [2500, 0.5], [3100, 0.58], [3500, 0.66]].forEach(([f, t]) => this.voice(f, t, 0.012, 0.07, 'sine', 0.006));
    for (let i = 0; i < 4; i++) this.noiseBurst(0.02, 4200, 3, 0.015, 'highpass', 0.85 + i * 0.06, 0);
  }

  /** 248: a baby manta ray's whooshy "wub-wub" wing flaps + a bubbly bloop. */
  mantaWub() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) { this.noiseBurst(0.16, 700, 0.8, 0.035, 'lowpass', i * 0.18, 0.3); this.voice(160, i * 0.18, 0.02, 0.12, 'sine', 0.02); }
    this.voice(420, 0.66, 0.016, 0.1, 'sine', 0.01); this.voice(620, 0.74, 0.014, 0.08, 'sine', 0.01);
  }

  /** 249: a baby hornbill's honky "honk-honk" + a little berry-catch clack. */
  hornbillHonk() {
    if (!this.ready) return;
    [[380, 0], [420, 0.22]].forEach(([f, t]) => { this.voice(f, t, 0.022, 0.14, 'square', 0.01); this.voice(f * 2, t, 0.008, 0.12, 'triangle', 0.01); });
    this.voice(1400, 0.58, 0.012, 0.1, 'sine', 0.005); this.noiseBurst(0.03, 2400, 4, 0.03, 'bandpass', 0.82, 0);
  }

  /** 250: a baby marmot's long happy whistle + a swishy "wheee" snow slide. */
  marmotWhistle() {
    if (!this.ready) return;
    this.voice(2200, 0, 0.016, 0.3, 'sine', 0.02); this.voice(2400, 0.34, 0.012, 0.12, 'sine', 0.01);
    this.noiseBurst(0.5, 2000, 0.8, 0.04, 'highpass', 0.5, -0.4);
    [700, 900, 1100].forEach((f, i) => this.voice(f, 0.55 + i * 0.12, 0.012, 0.12, 'triangle', 0.02));
  }

  /** 251: a baby echidna's snuffly little sniff-sniff + a soft rolling rumble. */
  echidnaSnuffle() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.06, 1600, 3, 0.03, 'bandpass', i * 0.1, 0.2);
    this.noiseBurst(0.4, 300, 1, 0.03, 'lowpass', 0.45, 0);
    this.voice(520, 0.9, 0.012, 0.1, 'triangle', 0.01); this.voice(660, 1.0, 0.012, 0.1, 'triangle', 0.01);
  }

  /** 252: two lovebirds' chirpy "tweet-tweet" + two soft kissy smooches. */
  lovebirdKiss() {
    if (!this.ready) return;
    [[2800, 0], [3200, 0.08], [3000, 0.2], [3400, 0.28]].forEach(([f, t]) => this.voice(f, t, 0.012, 0.06, 'sine', 0.004));
    [0.45, 0.62].forEach((t) => { this.voice(1800, t, 0.014, 0.05, 'sine', 0.002); this.noiseBurst(0.03, 3000, 5, 0.02, 'bandpass', t, 0); });
    this.voice(1320, 0.8, 0.01, 0.2, 'triangle', 0.02);
  }

  /** 253: a baby loon's wobbly, echoey "oo-ooo-ooh" call + a little bloop. */
  loonCall() {
    if (!this.ready) return;
    this.voice(420, 0.5, 0.018, 0.4, 'sine', 0.06); this.voice(630, 0.9, 0.016, 0.35, 'sine', 0.05); this.voice(560, 1.25, 0.012, 0.4, 'sine', 0.06);
    this.voice(300, 0, 0.016, 0.08, 'sine', 0.005); this.voice(500, 0.06, 0.012, 0.06, 'sine', 0.005);
  }

  /** 254: a Saint Bernard puppy's shake-shake fur rustle + a happy little "woof!". */
  stbernardWoof() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.noiseBurst(0.07, 2400, 1.2, 0.03, 'highpass', i * 0.08, 0);
    this.voice(330, 0.6, 0.03, 0.12, 'square', 0.01); this.voice(220, 0.6, 0.02, 0.14, 'triangle', 0.01);
    this.noiseBurst(0.08, 900, 2, 0.03, 'bandpass', 0.6, 0);
  }

  /** 255: a clownfish's quick bubbly "bloop-bloop-blip" zip. */
  clownfishBloop() {
    if (!this.ready) return;
    [[500, 0], [700, 0.1], [900, 0.2], [1300, 0.34], [1000, 0.5]].forEach(([f, t]) => this.voice(f, t, 0.016, 0.07, 'sine', 0.004));
    this.noiseBurst(0.2, 1200, 1.2, 0.02, 'bandpass', 0.05, 0.6);
  }

  /** 256: a baby emu's deep drummy "boom-boom-boom" + stompy little feet. */
  emuDrum() {
    if (!this.ready) return;
    [0, 0.22, 0.44].forEach((t) => { this.voice(110, t, 0.04, 0.16, 'sine', 0.01); this.voice(165, t, 0.015, 0.12, 'triangle', 0.01); });
    for (let i = 0; i < 6; i++) this.noiseBurst(0.04, 500, 1.5, 0.03, 'lowpass', 0.7 + i * 0.12, 0);
  }

  /** 257: a baby kinkajou's squeaky little "eep-eep" chirps + a swishy swing. */
  kinkajouSqueak() {
    if (!this.ready) return;
    [[1900, 0], [2300, 0.12], [2100, 0.5], [2500, 0.62]].forEach(([f, t]) => this.voice(f, t, 0.014, 0.07, 'triangle', 0.005));
    this.noiseBurst(0.3, 1500, 0.8, 0.025, 'highpass', 0.2, 0.3); this.noiseBurst(0.3, 1500, 0.8, 0.025, 'highpass', 0.8, -0.3);
  }

  /** 258: a Pallas's cat kitten's funny little huff, then a cozy rumbly purr. */
  pallasPurr() {
    if (!this.ready) return;
    this.noiseBurst(0.12, 1800, 1, 0.035, 'bandpass', 0, -0.3);
    for (let i = 0; i < 10; i++) this.voice(70, 0.4 + i * 0.07, 0.025, 0.06, 'sawtooth', 0.01);
    this.voice(880, 1.15, 0.01, 0.14, 'sine', 0.02);
  }

  /** 259: a baby numbat's snuffly little sniff-sniff + a tiny squeak. */
  numbatSniff() {
    if (!this.ready) return;
    [0, 0.14, 0.28].forEach((t) => this.noiseBurst(0.07, 2400, 1.4, 0.03, 'bandpass', t, 0.2));
    this.voice(1500, 0.5, 0.012, 0.09, 'triangle', 0.004); this.voice(1900, 0.6, 0.012, 0.1, 'triangle', 0.004);
  }

  /** 260: a leafy sea dragon's soft bubbly twirl chime. */
  seadragonChime() {
    if (!this.ready) return;
    [[660, 0], [880, 0.12], [1100, 0.24], [1320, 0.36], [990, 0.52]].forEach(([f, t]) => this.voice(f, t, 0.012, 0.18, 'sine', 0.01));
    this.noiseBurst(0.35, 900, 1.2, 0.018, 'bandpass', 0.05, -0.4);
  }

  /** 261: a baby gibbon's rising "whoop-whoop!" + a swishy swing. */
  gibbonWhoop() {
    if (!this.ready) return;
    [0, 0.28].forEach((t, i) => { this.voice(600 + i * 120, t, 0.016, 0.08, 'sine', 0.01); this.voice(900 + i * 160, t + 0.08, 0.016, 0.12, 'sine', 0.01); });
    this.noiseBurst(0.3, 1400, 0.8, 0.022, 'highpass', 0.6, 0.3);
  }

  /** 262: a crane chick's little trumpety "koo-roo!" + snowy stomps. */
  craneTrumpet() {
    if (!this.ready) return;
    [[740, 0], [990, 0.16], [880, 0.4], [1180, 0.56]].forEach(([f, t]) => this.voice(f, t, 0.014, 0.12, 'square', 0.008));
    for (let i = 0; i < 4; i++) this.noiseBurst(0.05, 3000, 1, 0.02, 'highpass', 0.8 + i * 0.15, 0);
  }

  /** 263: a baby jerboa's squeaky "peep!" with a boingy hop on each bounce. */
  jerboaPeep() {
    if (!this.ready) return;
    [0, 0.3, 0.6].forEach((t, i) => { this.voice(300 + i * 40, t, 0.02, 0.1, 'sine', 0.005); this.voice(600 + i * 80, t + 0.03, 0.012, 0.08, 'sine', 0.005); });
    this.voice(2600, 0.12, 0.012, 0.06, 'triangle', 0.004); this.voice(2900, 0.72, 0.012, 0.07, 'triangle', 0.004);
  }

  /** 264: a baby nautilus's bubbly backward "whoosh" + a twinkly little spin. */
  nautilusWhoosh() {
    if (!this.ready) return;
    this.noiseBurst(0.4, 700, 0.9, 0.035, 'bandpass', 0, 1.2);
    [[800, 0.3], [1000, 0.4], [1200, 0.5]].forEach(([f, t]) => this.voice(f, t, 0.012, 0.08, 'sine', 0.005));
  }

  /** 265: a baby tamarin's quick twittery chatter + a little "wheee". */
  tamarinChatter() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) this.voice(2000 + (i % 2) * 400, i * 0.07, 0.012, 0.05, 'triangle', 0.004);
    this.voice(1400, 0.5, 0.014, 0.25, 'sine', 0.02); this.voice(2100, 0.6, 0.01, 0.2, 'sine', 0.02);
  }

  /** 266: a baby ibex's tiny wobbly "meh-eh-eh!" bleat + a crunchy snow landing. */
  ibexBleat() {
    if (!this.ready) return;
    this.noiseBurst(0.08, 2600, 1, 0.03, 'highpass', 0.28, 0);
    for (let i = 0; i < 5; i++) this.voice(520 + (i % 2) * 40, 0.4 + i * 0.06, 0.016, 0.07, 'sawtooth', 0.01);
  }

  /** 267: a baby mongoose's quick drum-roll chitter as it pops up tall to look around. */
  mongooseChitter() {
    if (!this.ready) return;
    for (let i = 0; i < 8; i++) this.voice(1500 + (i % 3) * 180, i * 0.045, 0.006, 0.035, 'square', 0.003);
    this.voice(900, 0.42, 0.012, 0.12, 'sine', 0.01); this.voice(1300, 0.5, 0.012, 0.1, 'sine', 0.01);
  }

  /** 268: a baby cuttlefish's sparkly "bloop" + a fizzy little puff of bubbles as it flashes rainbow. */
  cuttlefishBloop() {
    if (!this.ready) return;
    this.voice(420, 0, 0.01, 0.12, 'sine', 0.02); this.voice(760, 0.08, 0.01, 0.1, 'sine', 0.02);
    [1600, 1900, 2300, 2700].forEach((f, i) => this.voice(f, 0.2 + i * 0.07, 0.008, 0.08, 'triangle', 0.004));
    this.noiseBurst(0.25, 1800, 0.7, 0.02, 'bandpass', 0.15, 1.5);
  }

  /** 269: a baby coati's chittery little squeak as it stands up and waves its stripy tail. */
  coatiSqueak() {
    if (!this.ready) return;
    [0, 0.12, 0.24].forEach((t, i) => this.voice(1700 + i * 220, t, 0.008, 0.07, 'triangle', 0.006));
    this.voice(2400, 0.4, 0.01, 0.16, 'sine', 0.03); this.voice(1800, 0.55, 0.01, 0.12, 'sine', 0.02);
  }

  /** 270: a baby reindeer's jingly bell + a warm little "hum" as its nose glows. */
  reindeerJingle() {
    if (!this.ready) return;
    for (let i = 0; i < 6; i++) { this.voice(2640 + (i % 2) * 330, i * 0.08, 0.004, 0.18, 'triangle', 0.003); this.voice(5280 + (i % 2) * 400, i * 0.08, 0.003, 0.08, 'sine', 0.002); }
    this.voice(523, 0.55, 0.04, 0.35, 'sine', 0.01); this.voice(659, 0.6, 0.04, 0.3, 'sine', 0.01);
  }

  /** 271: a baby bilby's soft little squeak + a twirly "whee" as it hop-spins. */
  bilbySqueak() {
    if (!this.ready) return;
    this.voice(1900, 0, 0.012, 0.06, 'triangle', 0.004); this.voice(2200, 0.08, 0.012, 0.06, 'triangle', 0.004);
    [700, 900, 1100, 1300, 1500].forEach((f, i) => this.voice(f, 0.2 + i * 0.05, 0.012, 0.07, 'sine', 0.005));
  }

  /** 272: a baby angelfish's bubbly chime + a soft "pop" for its heart bubble. */
  angelfishChime() {
    if (!this.ready) return;
    [1046, 1318, 1568].forEach((f, i) => this.voice(f, i * 0.1, 0.014, 0.3, 'sine', 0.01));
    this.voice(600, 0.45, 0.02, 0.06, 'sine', 0.003); this.voice(1200, 0.47, 0.012, 0.05, 'sine', 0.003);
  }

  /** 273: a canary's trilly little song. */
  canarySong() {
    if (!this.ready) return;
    for (let i = 0; i < 10; i++) this.voice(2600 + (i % 2) * 300, i * 0.05, 0.01, 0.045, 'sine', 0.003);
    [3100, 3500, 2900, 3700].forEach((f, i) => this.voice(f, 0.6 + i * 0.12, 0.012, 0.1, 'sine', 0.005));
  }

  /** 274: a Samoyed puppy's crunchy snow-wiggle + a happy little "arf!". */
  samoyedArf() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.noiseBurst(0.08, 2600, 1, 0.025, 'highpass', i * 0.14, 0);
    this.voice(620, 0.6, 0.03, 0.08, 'sawtooth', 0.006); this.voice(820, 0.62, 0.02, 0.06, 'square', 0.006); this.voice(520, 0.68, 0.02, 0.06, 'sine', 0.004);
  }

  /** 275: a baby quoll's tiny chirp + a dizzy twirly "whirr" as it chases its tail. */
  quollChirp() {
    if (!this.ready) return;
    this.voice(2100, 0, 0.01, 0.05, 'triangle', 0.004); this.voice(2400, 0.07, 0.01, 0.05, 'triangle', 0.004);
    [500, 650, 800, 650, 500, 650, 800].forEach((f, i) => this.voice(f, 0.18 + i * 0.06, 0.01, 0.07, 'sine', 0.004));
  }

  /** 276: a sea bunny's bubbly little giggle. */
  seabunnyGiggle() {
    if (!this.ready) return;
    [1400, 1600, 1500, 1800, 1650].forEach((f, i) => this.voice(f, i * 0.08, 0.01, 0.07, 'sine', 0.005));
    this.voice(700, 0.5, 0.02, 0.06, 'sine', 0.003); this.voice(1100, 0.55, 0.012, 0.05, 'sine', 0.003);
  }

  /** 277: a budgie's chattery little chirps. */
  budgieChatter() {
    if (!this.ready) return;
    for (let i = 0; i < 8; i++) this.voice(2200 + ((i * 37) % 5) * 180, i * 0.07, 0.008, 0.05, 'triangle', 0.003);
    [2800, 3200].forEach((f, i) => this.voice(f, 0.65 + i * 0.1, 0.012, 0.08, 'sine', 0.005));
  }

  /** 278: a Shiba puppy's crunchy zoomies + a happy little "awoo". */
  shibaAwoo() {
    if (!this.ready) return;
    for (let i = 0; i < 4; i++) this.noiseBurst(0.06, 2600, 1, 0.022, 'highpass', i * 0.12, 0);
    this.voice(480, 0.6, 0.06, 0.3, 'sine', 0.008); this.voice(620, 0.7, 0.05, 0.22, 'triangle', 0.006); this.voice(540, 0.85, 0.04, 0.16, 'sine', 0.005);
  }

  /** 279: a baby dik-dik's squeaky "zik-zik" + three springy boings. */
  dikdikZik() {
    if (!this.ready) return;
    this.voice(2300, 0, 0.012, 0.05, 'square', 0.003); this.voice(2300, 0.1, 0.012, 0.05, 'square', 0.003);
    for (let i = 0; i < 3; i++) { this.voice(300, 0.25 + i * 0.22, 0.03, 0.12, 'sine', 0.004); this.voice(600, 0.27 + i * 0.22, 0.02, 0.1, 'sine', 0.004); }
  }

  /** 280: a baby sunfish's bloopy little hum. */
  sunfishHum() {
    if (!this.ready) return;
    [330, 392, 440, 392].forEach((f, i) => this.voice(f, i * 0.14, 0.02, 0.2, 'sine', 0.01));
    this.voice(700, 0.6, 0.02, 0.06, 'sine', 0.003); this.voice(1000, 0.66, 0.012, 0.05, 'sine', 0.003);
  }

  /** 281: a baby bushbaby's squeaky chirp + a "whoosh" leap. */
  bushbabyChirp() {
    if (!this.ready) return;
    this.voice(2600, 0, 0.012, 0.06, 'triangle', 0.004); this.voice(3000, 0.08, 0.01, 0.05, 'triangle', 0.004);
    this.noiseBurst(0.25, 1800, 0.8, 0.02, 'bandpass', 0.15, 0.6);
    this.voice(1800, 0.55, 0.012, 0.07, 'sine', 0.004);
  }

  /** 282: an Arctic ground squirrel's soft snowball pats + a little "whee". */
  squirrelSnowball() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.noiseBurst(0.05, 2400, 1, 0.022, 'highpass', i * 0.1, 0);
    [900, 1200, 1500].forEach((f, i) => this.voice(f, 0.35 + i * 0.06, 0.012, 0.07, 'sine', 0.004));
    this.noiseBurst(0.06, 2400, 1, 0.02, 'highpass', 0.9, 0);
  }

  /** 283: a baby tenrec's maraca-like quill rattle. */
  tenrecRattle() {
    if (!this.ready) return;
    for (let i = 0; i < 10; i++) this.noiseBurst(0.03, 5200, 2, 0.02, 'highpass', i * 0.05, 0);
    this.voice(2000, 0.6, 0.01, 0.05, 'triangle', 0.004); this.voice(2300, 0.67, 0.01, 0.05, 'triangle', 0.004);
  }

  /** 284: a dumbo octopus's floaty "wooo" + soft bubble pops. */
  dumboFloat() {
    if (!this.ready) return;
    this.voice(440, 0, 0.03, 0.5, 'sine', 0.06); this.voice(660, 0.05, 0.02, 0.45, 'sine', 0.06);
    [900, 1200, 1500].forEach((f, i) => this.voice(f, 0.5 + i * 0.09, 0.012, 0.05, 'sine', 0.003));
  }

  /** 285: a lorikeet's bright little squawk-chirps. */
  lorikeetSquawk() {
    if (!this.ready) return;
    [1800, 2400, 2000, 2600].forEach((f, i) => { this.voice(f, i * 0.12, 0.012, 0.06, 'square', 0.003); this.voice(f * 1.5, i * 0.12 + 0.02, 0.006, 0.05, 'sine', 0.003); });
  }

  /** 286: a corgi puppy's snowy sploot wiggle + a happy little "boof". */
  corgiBoof() {
    if (!this.ready) return;
    for (let i = 0; i < 3; i++) this.noiseBurst(0.07, 2600, 1, 0.024, 'highpass', i * 0.13, 0);
    this.voice(360, 0.6, 0.04, 0.09, 'sawtooth', 0.006); this.voice(480, 0.62, 0.03, 0.07, 'square', 0.006); this.voice(300, 0.66, 0.03, 0.08, 'sine', 0.004);
  }

  /** 171: a baby alligator's bubbly little grumble (low gurgle + popping bubbles) after a big chomp-yawn. */
  gatorGrumble() {
    if (!this.ready) return;
    this.voice(150, 0, 0.04, 0.35, 'sawtooth', 0.05); this.voice(190, 0.12, 0.03, 0.25, 'triangle', 0.03);
    for (let i = 0; i < 5; i++) this.voice(500 + i * 90, 0.3 + i * 0.06, 0.02, 0.05, 'sine', 0.003);
    this.noiseBurst(0.04, 900, 1, 0.05, 'lowpass', 0.6, 0);
  }

  /** 172: a baby camel's funny "hrrumph" (a wobbly low honk) + a sandy puff. */
  camelHrumph() {
    if (!this.ready) return;
    this.voice(260, 0, 0.035, 0.18, 'sawtooth', 0.02); this.voice(200, 0.16, 0.035, 0.24, 'sawtooth', 0.03);
    this.voice(320, 0.02, 0.012, 0.3, 'triangle', 0.02);
    this.noiseBurst(0.22, 1200, 0.7, 0.04, 'bandpass', 0.35, 0.6);
  }

  /** 173: a parrot's two-note "hel-lo!" squawk, then a flutter of wings. */
  parrotHello() {
    if (!this.ready) return;
    this.voice(980, 0, 0.03, 0.12, 'square', 0.01); this.voice(1180, 0.02, 0.012, 0.1, 'sawtooth', 0.01);
    this.voice(760, 0.17, 0.03, 0.18, 'square', 0.015); this.voice(900, 0.19, 0.012, 0.14, 'sawtooth', 0.015);
    for (let i = 0; i < 4; i++) this.noiseBurst(0.05, 1600, 1.2, 0.03, 'bandpass', 0.42 + i * 0.07, 0);
  }

  /** 174: a husky puppy's tiny rising "awoo" howl, then a happy yip. */
  huskyAwoo() {
    if (!this.ready) return;
    this.voice(520, 0, 0.03, 0.5, 'triangle', 0.08); this.voice(700, 0.15, 0.025, 0.45, 'sine', 0.06);
    this.voice(1150, 0.75, 0.025, 0.08, 'triangle', 0.005);
  }

  /** 155: one music stone: a round, woody marimba note. */
  stoneNote(freq: number, when = 0) {
    if (!this.ready) return;
    this.voice(freq, when, 0.12, 0.55, 'sine', 0.003);
    this.voice(freq * 4, when, 0.025, 0.12, 'sine', 0.002);
    this.voice(freq * 2, when, 0.03, 0.3, 'triangle', 0.003);
  }

  /** 156: the hot-air balloon burner: a soft whoosh of flame with a cheerful toot on top. */
  balloonWhoosh() {
    if (!this.ready) return;
    this.noiseBurst(0.7, 500, 0.6, 0.09, 'lowpass', 0, 2.2);
    this.noiseBurst(0.5, 1800, 0.9, 0.025, 'bandpass', 0.05, 1.3);
    [784, 988, 1175].forEach((f, i) => this.voice(f, 0.55 + i * 0.1, 0.03, 0.18, 'triangle', 0.006));
  }

  /** 151: a bubbly, happy hippo rumble. */
  hippoRumble() {
    if (!this.ready) return;
    [[110, 0], [98, 0.14], [123, 0.3]].forEach(([f, w]) => { this.voice(f, w, 0.035, 0.16, 'sawtooth', 0.03); this.voice(f * 2, w, 0.012, 0.14, 'sine', 0.03); });
    [700, 900, 800, 1050, 950].forEach((f, i) => this.voice(f, 0.45 + i * 0.06, 0.012, 0.04, 'sine', 0.003));
  }

  /** 152: a cheerful little zebra whinny. */
  zebraWhinny() {
    if (!this.ready) return;
    [880, 1040, 920, 1100, 960, 820].forEach((f, i) => this.voice(f, i * 0.06, 0.022, 0.07, 'triangle', 0.005));
    this.voice(330, 0.42, 0.02, 0.12, 'sine', 0.01);
  }

  /** 153: a chirpy lemur hoot. */
  lemurHoot() {
    if (!this.ready) return;
    [[620, 0], [820, 0.12], [620, 0.24], [940, 0.36]].forEach(([f, w]) => this.voice(f, w, 0.025, 0.1, 'sine', 0.015));
    this.voice(1500, 0.5, 0.01, 0.06, 'triangle', 0.003);
  }

  /** 154: a soft polar bear cub giggle-growl. */
  bearGiggle() {
    if (!this.ready) return;
    [160, 150, 170].forEach((f, i) => this.voice(f, i * 0.1, 0.03, 0.1, 'sawtooth', 0.02));
    [900, 1100, 1000, 1250].forEach((f, i) => this.voice(f, 0.36 + i * 0.07, 0.016, 0.06, 'sine', 0.005));
  }

  /** 147: a happy little elephant toot. */
  elephantToot() {
    if (!this.ready) return;
    [[392, 0], [523, 0.14], [659, 0.26]].forEach(([f, w]) => { this.voice(f, w, 0.03, 0.16, 'sawtooth', 0.02); this.voice(f * 2, w, 0.012, 0.14, 'triangle', 0.02); });
    [1500, 1800, 1650, 1950].forEach((f, i) => this.voice(f, 0.5 + i * 0.06, 0.012, 0.05, 'sine', 0.003));
  }

  /** 148: a soft, low giraffe hum. */
  giraffeHum() {
    if (!this.ready) return;
    [196, 220, 247, 220].forEach((f, i) => this.voice(f, i * 0.16, 0.03, 0.2, 'sine', 0.04));
    this.voice(880, 0.7, 0.012, 0.18, 'sine', 0.02);
  }

  /** 149: quick, chirpy meerkat chatter. */
  meerkatChirp() {
    if (!this.ready) return;
    [1700, 2100, 1800, 2300, 1900].forEach((f, i) => this.voice(f, i * 0.07, 0.018, 0.045, 'triangle', 0.003));
  }

  /** 150: a deep, friendly moose bellow. */
  mooseBellow() {
    if (!this.ready) return;
    [150, 140, 125, 110].forEach((f, i) => { this.voice(f, i * 0.12, 0.03, 0.16, 'sawtooth', 0.03); this.voice(f * 1.5, i * 0.12, 0.01, 0.14, 'sine', 0.03); });
  }

  /** 143: a soft, sleepy koala grunt-snore. */
  koalaGrunt() {
    if (!this.ready) return;
    for (const [f, w] of [[120, 0], [140, 0.16], [110, 0.34]]) { this.voice(f, w, 0.035, 0.12, 'sawtooth', 0.02); this.voice(f * 2, w, 0.012, 0.1, 'sine', 0.02); }
    this.voice(660, 0.55, 0.012, 0.18, 'sine', 0.03);
  }

  /** 144: a long, slow sloth yawn. */
  yawn() {
    if (!this.ready) return;
    [520, 480, 440, 400, 360, 330].forEach((f, i) => this.voice(f, i * 0.12, 0.02, 0.18, 'triangle', 0.04));
    this.voice(990, 0.85, 0.01, 0.2, 'sine', 0.02);
  }

  /** 145: a calm, bubbly capybara hum. */
  capyHum() {
    if (!this.ready) return;
    [330, 392, 330, 440].forEach((f, i) => this.voice(f, i * 0.1, 0.022, 0.12, 'sine', 0.02));
    [1400, 1700, 1550].forEach((f, i) => this.voice(f, 0.45 + i * 0.07, 0.012, 0.05, 'sine', 0.003));
  }

  /** 146: a deep, friendly walrus honk-honk. */
  walrusHonk() {
    if (!this.ready) return;
    for (const w of [0, 0.24]) { this.voice(170, w, 0.03, 0.16, 'square', 0.01); this.voice(255, w, 0.014, 0.14, 'sine', 0.01); }
  }

  /** 139: a happy little penguin squawk. */
  squawk() {
    if (!this.ready) return;
    for (const [f, w] of [[1100, 0], [1350, 0.1], [1200, 0.2]]) { this.voice(f, w, 0.024, 0.07, 'square', 0.004); this.voice(f * 1.5, w + 0.01, 0.01, 0.05, 'sine'); }
  }

  /** 134: a friendly turkey gobble-gobble. */
  gobble() {
    if (!this.ready) return;
    for (const w of [0, 0.38]) for (let i = 0; i < 6; i++) this.voice(700 - i * 40 + (i % 2) * 120, w + i * 0.035, 0.02, 0.04, 'triangle', 0.004);
  }

  blip() {
    if (!this.ready) return;
    this.voice(880, 0, 0.03, 0.12, 'triangle');
  }

  chirp() {
    if (!this.ready) return;
    const ctx = this.ctx!;
    const base = 2600 + Math.random() * 900;
    for (let k = 0; k < 2 + Math.floor(Math.random() * 2); k++) {
      const t = ctx.currentTime + k * 0.13;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.025, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(this.out); g.connect(this.wet);
      o.start(t); o.stop(t + 0.12);
    }
  }
}

export const sfx = new Synth();

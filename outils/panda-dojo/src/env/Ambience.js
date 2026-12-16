/**
 * The forest's sound, synthesised (Web Audio, nothing recorded): wind through the trees, rustling leaves, rain and
 * drips, thunder that arrives after the flash at the speed of sound, birds by day, crickets at night.
 * A few noise buffers are made once; every voice is a filter and a gain on them, driven by the weather each frame.
 */
export class Ambience {
  constructor(sfx) { this.sfx = sfx; this.ready = false; this.birdClock = 2; this.dripClock = 0; this.cricketClock = 0; }

  _init() {
    const ctx = this.sfx.ctx; if (!ctx) return false;
    this.ctx = ctx;
    const sr = ctx.sampleRate, mk = (sec, fill) => { const b = ctx.createBuffer(2, sr * sec, sr); for (let c = 0; c < 2; c++) fill(b.getChannelData(c)); return b; };
    // white, pink (Paul Kellet's filter) and brown noise, a few seconds each, looped from random offsets
    this.white = mk(3, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; });
    this.pink = mk(4, (d) => { let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852; b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898; d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926; } });
    this.brown = mk(5, (d) => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; } });
    this.out = ctx.createGain(); this.out.gain.value = 0; this.out.connect(this.sfx.master);
    const loop = (buf) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.start(0, Math.random() * buf.duration); return s; };
    const voice = (buf, type, f, q) => { const s = loop(buf), flt = ctx.createBiquadFilter(), g = ctx.createGain(); flt.type = type; flt.frequency.value = f; flt.Q.value = q; g.gain.value = 0; s.connect(flt).connect(g).connect(this.out); return { flt, g }; };
    this.wind = voice(this.pink, 'bandpass', 420, 0.8);
    this.gust = voice(this.brown, 'lowpass', 220, 0.5);
    this.leaves = voice(this.white, 'highpass', 3200, 0.6);
    this.rainHiss = voice(this.white, 'highpass', 1400, 0.4);
    this.rainBody = voice(this.pink, 'lowpass', 900, 0.5);
    this.ready = true;
    return true;
  }

  _chirp(day) {
    const ctx = this.ctx, t = ctx.currentTime, pan = ctx.createStereoPanner(), g = ctx.createGain();
    pan.pan.value = Math.random() * 1.6 - 0.8; g.gain.value = 0; pan.connect(this.out); g.connect(pan);
    const kind = Math.random(), notes = kind < 0.4 ? 2 : kind < 0.75 ? 5 + (Math.random() * 4 | 0) : 3;
    const base = 2200 + Math.random() * 1800, vol = 0.05 + Math.random() * 0.06;
    let at = t;
    for (let i = 0; i < notes; i++) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), og = ctx.createGain(), dur = kind < 0.4 ? 0.18 : 0.07 + Math.random() * 0.05;
      const f0 = kind < 0.4 ? base * (i ? 0.8 : 1) : base * (1 + (Math.random() - 0.5) * 0.4), f1 = f0 * (kind < 0.75 ? 1.25 : 0.7);
      o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + dur);
      o2.frequency.setValueAtTime(f0 * 2, at); o2.frequency.exponentialRampToValueAtTime(f1 * 2, at + dur);
      og.gain.setValueAtTime(0.0001, at); og.gain.exponentialRampToValueAtTime(vol, at + dur * 0.2); og.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      const h = ctx.createGain(); h.gain.value = 0.25;
      o.connect(og); o2.connect(h).connect(og); og.connect(g);
      o.start(at); o2.start(at); o.stop(at + dur + 0.02); o2.stop(at + dur + 0.02);
      at += dur + 0.03 + Math.random() * 0.05;
    }
    g.gain.setValueAtTime(day, t);
  }
  _cricket(amount) {
    const ctx = this.ctx, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), pan = ctx.createStereoPanner();
    o.frequency.value = 4300 + Math.random() * 600; pan.pan.value = Math.random() * 1.6 - 0.8;
    g.gain.value = 0;
    for (let i = 0; i < 3; i++) { const a = t + i * 0.06; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(0.018 * amount, a + 0.012); g.gain.linearRampToValueAtTime(0, a + 0.04); }
    o.connect(g).connect(pan).connect(this.out); o.start(t); o.stop(t + 0.25);
  }
  _drip() {
    const ctx = this.ctx, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), pan = ctx.createStereoPanner();
    const f = 900 + Math.random() * 1500; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.8, t + 0.05);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    pan.pan.value = Math.random() * 1.8 - 0.9; o.connect(g).connect(pan).connect(this.out); o.start(t); o.stop(t + 0.1);
  }
  /** Thunder: rolls of filtered brown noise; the farther, the later, the lower and the softer. */
  thunder(distance) {
    if (!this.ready || this.sfx.muted) return;
    const ctx = this.ctx, t = ctx.currentTime + distance / 343, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.brown; f.type = 'lowpass'; f.frequency.setValueAtTime(180 + 2400 * Math.exp(-distance / 700), t); f.frequency.exponentialRampToValueAtTime(70, t + 5);
    const vol = 0.9 * Math.exp(-distance / 2500) + 0.15;
    g.gain.setValueAtTime(0.0001, t);
    let at = t;
    for (let i = 0; i < 4 + (Math.random() * 3 | 0); i++) { g.gain.exponentialRampToValueAtTime(vol * (1 - i * 0.12), at + 0.08 + Math.random() * 0.2); at += 0.5 + Math.random() * 0.9; g.gain.exponentialRampToValueAtTime(vol * 0.25, at); }
    g.gain.exponentialRampToValueAtTime(0.0001, at + 2.5);
    s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 2); s.stop(at + 3);
  }

  /** w: the Weather (cur, wet, hour) ; forestNear 0..1 (how much wood is around the panda). */
  update(dt, w, forestNear = 1) {
    if (!this.ready && !this._init()) return;
    const ctx = this.ctx, t = ctx.currentTime, W = w.cur, set = (p, v, k = 0.25) => p.setTargetAtTime(v, t, k);
    set(this.out.gain, this.sfx.muted ? 0 : 1, 0.5);
    const wind = Math.min(1.3, W.wind / 10), gust = 0.6 + 0.4 * Math.sin(w.time * 0.37) * Math.sin(w.time * 0.23 + 1);
    set(this.wind.g.gain, 0.05 + 0.3 * wind * gust); set(this.wind.flt.frequency, 260 + 420 * gust * wind);
    set(this.gust.g.gain, 0.25 * wind * wind * gust);
    set(this.leaves.g.gain, (0.012 + 0.06 * wind * gust) * forestNear);
    set(this.rainHiss.g.gain, 0.16 * W.rain); set(this.rainBody.g.gain, 0.22 * W.rain);
    const night = Math.max(0, Math.min(1, (w.hour < 12 ? 5.5 - w.hour : w.hour - 18.5) / 1.5));
    const day = (1 - night) * (1 - Math.min(1, W.rain * 2)) * (1 - W.storm);
    this.birdClock -= dt;
    if (this.birdClock <= 0) { this.birdClock = 1.5 + Math.random() * 5 / Math.max(0.2, day); if (day > 0.15 && !this.sfx.muted) this._chirp(day); }
    this.cricketClock -= dt;
    if (this.cricketClock <= 0) { this.cricketClock = 0.4 + Math.random() * 0.9; const c = night * (1 - W.rain); if (c > 0.1 && !this.sfx.muted) this._cricket(c); }
    this.dripClock -= dt;
    if (this.dripClock <= 0) { this.dripClock = 0.05 + Math.random() * 0.4 / Math.max(0.05, W.rain + w.wet * 0.3); if ((W.rain > 0.1 || w.wet > 0.5) && !this.sfx.muted) this._drip(); }
  }
}

// Sons faits en code (Web Audio), en attendant ceux de GameStudioMaker : coups, quêtes, niveaux, ambiance.
export class Sfx {
  constructor() { this.ctx = null; this.amb = null; }

  unlock() {
    if (this.ctx) return;
    try { this.ctx = new AudioContext(); } catch { return; }
    this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination);
    // vent doux et ruisseau : bruit filtré
    const n = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate), d = n.getChannelData(0);
    let b = 0; for (let i = 0; i < d.length; i++) { b = 0.98 * b + 0.02 * (Math.random() * 2 - 1); d[i] = b * 4; }
    const src = this.ctx.createBufferSource(); src.buffer = n; src.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    this.amb = this.ctx.createGain(); this.amb.gain.value = 0.06;
    src.connect(f).connect(this.amb).connect(this.master); src.start();
    addEventListener('pointerdown', () => this.ctx.resume(), {once: true});
  }

  tone(freq, dur, type = 'sine', vol = 0.2, slide = 0, delay = 0) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  noise(dur, freq = 1500, vol = 0.25) {
    const c = this.ctx; if (!c) return;
    const b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource(); s.buffer = b;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const g = c.createGain(); g.gain.value = vol;
    s.connect(f).connect(g).connect(this.master); s.start();
  }

  play(what) {
    switch (what) {
      case 'hit': this.noise(0.12, 2200, 0.3); this.tone(140, 0.1, 'square', 0.08, -60); break;
      case 'hurt': this.noise(0.15, 700, 0.35); break;
      case 'quest': this.tone(523, 0.18, 'triangle', 0.15); this.tone(784, 0.3, 'triangle', 0.15, 0, 0.12); break;
      case 'ready': this.tone(659, 0.2, 'triangle', 0.15); this.tone(880, 0.35, 'triangle', 0.15, 0, 0.15); break;
      case 'done': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.35, 'triangle', 0.14, 0, i * 0.09)); break;
      case 'level': [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.13, 0, i * 0.07)); break;
      case 'pick': this.tone(1200, 0.12, 'sine', 0.1, 400); break;
      case 'mount': this.noise(0.3, 400, 0.2); this.tone(220, 0.25, 'sawtooth', 0.04, -80); break;
      case 'death': this.tone(220, 1.2, 'sine', 0.2, -150); break;
      case 'howl': this.tone(420, 1.4, 'sine', 0.08, 260); this.tone(410, 1.6, 'sine', 0.05, 180, 0.2); break;
    }
  }

  update(dt, world, weather) {
    if (!this.amb) return;
    const rain = weather.cur?.rain || 0, wind = weather.cur?.wind || 2;
    this.amb.gain.value += ((0.03 + wind * 0.006 + rain * 0.08) - this.amb.gain.value) * Math.min(1, dt);
  }
}

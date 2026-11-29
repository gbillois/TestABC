/** Tiny procedural sound set (no assets): whooshes, impacts, steps. */
export class Sfx {
  constructor() { this.ctx = null; this.muted = false; }
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain(); this.master.gain.value = 0.5; this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate;
      this.noise = this.ctx.createBuffer(1, len, len);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.ctx = null; }
  }
  _noise(dur, type, f0, f1, q, gain, when = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + when;
    const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  _tone(dur, f0, f1, gain, type = 'sine') {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  swing(power = 1) { this._noise(0.22 + power * 0.04, 'bandpass', 500 + power * 150, 2600, 1.4, 0.32); }
  hit(power = 1) { this._noise(0.12, 'highpass', 1800, 600, 0.7, 0.5); this._tone(0.16 + power * 0.04, 190, 55, 0.6); this._noise(0.2, 'bandpass', 900, 250, 0.9, 0.35); }
  slam(power = 1) { this._tone(0.45, 110, 30, 0.9); this._noise(0.4, 'lowpass', 900, 90, 0.6, 0.55); }
  step(speed = 1) { this._noise(0.07, 'lowpass', 700 + speed * 60, 180, 0.8, 0.1 + Math.min(0.12, speed * 0.02)); }
  sheath(draw) { this._noise(0.28, 'bandpass', draw ? 1800 : 5200, draw ? 6000 : 1500, 6, 0.16, 0.2); }
  jump() { this._noise(0.16, 'bandpass', 380, 1300, 1, 0.16); }
  land(power = 1) { this._tone(0.2, 120, 45, 0.35 + power * 0.4); this._noise(0.18, 'lowpass', 600, 120, 0.7, 0.25 + power * 0.25); }
}

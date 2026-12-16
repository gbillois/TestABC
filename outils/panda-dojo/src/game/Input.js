import * as THREE from 'three';

/** Standard-mapping gamepad buttons (Xbox / PlayStation / Switch Pro layouts all report these indices). */
export const PAD = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, SELECT: 8, START: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
const DEAD = 0.18;
/** Radial dead zone, rescaled so the stick still reaches 1 and small tilts stay precise. */
function stick(x, y, out) {
  const l = Math.hypot(x, y);
  if (l < DEAD) return out.set(0, 0);
  const k = Math.min(1, (l - DEAD) / (0.95 - DEAD)) / l;
  return out.set(x * k, y * k);
}

/** Keyboard (physical key codes, so AZERTY/QWERTY both work) + mouse with pointer lock + gamepad. */
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.down = new Set();
    this.pressed = [];     // key codes / 'Mouse0' pressed since last poll
    this.mouseDX = 0; this.mouseDY = 0; this.wheel = 0;
    this.dragging = false;
    this.move = new THREE.Vector2();
    this.virtual = null;   // { x, y, sprint, walk } for scripted tests
    this.onFirstGesture = null;
    // gamepad: polled once per frame by updatePad(); presses are queued as 'Pad<index>' codes
    this.pad = { connected: false, id: '', index: -1, move: new THREE.Vector2(), look: new THREE.Vector2(), buttons: [], sprintLatch: false };
    this.onPadChange = null;
    this.lastDevice = 'keys';
    addEventListener('gamepaddisconnected', () => this.updatePad());

    addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat) { this.pressed.push(e.code); this._gesture(); this.lastDevice = 'keys'; }
      this.down.add(e.code);
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => this.down.clear());
    canvas.addEventListener('mousedown', (e) => {
      this._gesture();
      if (document.pointerLockElement !== canvas) { canvas.requestPointerLock?.()?.catch?.(() => {}); this.dragging = true; return; }
      this.pressed.push(`Mouse${e.button}`);
    });
    addEventListener('mouseup', () => { this.dragging = false; });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas || this.dragging) { this.mouseDX += e.movementX; this.mouseDY += e.movementY; }
    });
    canvas.addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  _gesture() { if (this.onFirstGesture) { this.onFirstGesture(); } }
  get locked() { return document.pointerLockElement === this.canvas; }
  held(code) { return this.down.has(code); }

  /** Read the first connected gamepad. Call once per frame, before poll(). */
  updatePad() {
    const p = this.pad;
    let g = null;
    for (const c of navigator.getGamepads?.() ?? []) if (c && c.connected && c.buttons.length >= 10) { g = c; break; }
    if (!g) {
      if (p.connected) { p.connected = false; p.index = -1; p.move.set(0, 0); p.look.set(0, 0); p.buttons.length = 0; p.sprintLatch = false; this.onPadChange?.(p); }
      return;
    }
    if (!p.connected || p.index !== g.index) { p.connected = true; p.index = g.index; p.id = g.id; p.buttons.length = 0; this.onPadChange?.(p); }
    p.gamepad = g;
    stick(g.axes[0] ?? 0, g.axes[1] ?? 0, p.move);
    stick(g.axes[2] ?? 0, g.axes[3] ?? 0, p.look);
    let any = p.move.lengthSq() > 0 || p.look.lengthSq() > 0;
    for (let i = 0; i < g.buttons.length; i++) {
      const b = g.buttons[i], on = b.pressed || b.value > 0.5;
      if (on && !p.buttons[i]) { this.pressed.push(`Pad${i}`); this._gesture(); }
      p.buttons[i] = on;
      any ||= on;
    }
    if (any) this.lastDevice = 'pad';
    // L3 toggles sprint (released by letting go of the stick), RT holds it
    if (p.move.lengthSq() < 0.09) p.sprintLatch = false;
  }
  padHeld(i) { return !!this.pad.buttons[i]; }
  /** Short dual-motor rumble (strength 0..1). Silently ignored where unsupported. */
  rumble(strength, ms) {
    if (this.lastDevice !== 'pad') return;
    const a = this.pad.gamepad?.vibrationActuator;
    try { a?.playEffect?.('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, strength), weakMagnitude: Math.min(1, strength * 0.6) })?.catch?.(() => {}); } catch { /* unsupported */ }
  }

  /** Camera-relative movement vector (x, z in world space), length <= 1. */
  moveVector(heading) {
    let f = 0, r = 0;
    if (this.virtual) { f = this.virtual.y; r = this.virtual.x; } else {
      f = (this.held('KeyW') ? 1 : 0) - (this.held('KeyS') ? 1 : 0);
      r = (this.held('KeyD') ? 1 : 0) - (this.held('KeyA') ? 1 : 0);
      f -= this.pad.move.y; r += this.pad.move.x;
    }
    const l = Math.hypot(f, r);
    if (l > 1) { f /= l; r /= l; }
    const fx = Math.sin(heading), fz = Math.cos(heading);
    return this.move.set(fx * f - fz * r, fz * f + fx * r);
  }
  poll() { const p = this.pressed; this.pressed = []; return p; }
}

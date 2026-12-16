// Clavier (QWERTY ou AZERTY : on lit la touche physique), souris et écran tactile.
export class Input {
  constructor(canvas) {
    this.keys = new Set();
    this.pressed = new Set();     // touches appuyées depuis la dernière image
    this.look = {dx: 0, dy: 0, zoom: 0};
    this.mouse = {left: false, right: false, x: 0, y: 0, moved: 0};
    this.stick = {x: 0, y: 0};    // joystick tactile
    this.clicks = [];
    this.touch = matchMedia('(pointer: coarse)').matches;
    addEventListener('keydown', (e) => {
      if (e.target.closest?.('input, textarea')) return;
      if (['Tab', 'Space'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return this.touchStart(e);
      canvas.setPointerCapture(e.pointerId);
      if (e.button === 0) this.mouse.left = true;
      if (e.button === 2) this.mouse.right = true;
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.moved = 0;
    });
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return this.touchMove(e);
      if (this.mouse.left || this.mouse.right) {
        this.look.dx += e.movementX; this.look.dy += e.movementY;
        this.mouse.moved += Math.abs(e.movementX) + Math.abs(e.movementY);
      }
      this.hover = {x: e.clientX, y: e.clientY};
    });
    canvas.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return this.touchEnd(e);
      if (this.mouse.moved < 6) this.clicks.push({x: e.clientX, y: e.clientY, button: e.button});
      if (e.button === 0) this.mouse.left = false;
      if (e.button === 2) this.mouse.right = false;
    });
    canvas.addEventListener('wheel', (e) => { this.look.zoom += Math.sign(e.deltaY); e.preventDefault(); }, {passive: false});
    this.touches = new Map();
  }

  // Tactile : la moitié gauche de l'écran est un joystick, la droite fait tourner la caméra ; un tap sélectionne.
  touchStart(e) {
    this.touches.set(e.pointerId, {x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, left: e.clientX < innerWidth * 0.4, t: performance.now()});
  }
  touchMove(e) {
    const t = this.touches.get(e.pointerId); if (!t) return;
    const dx = e.clientX - t.x, dy = e.clientY - t.y;
    t.x = e.clientX; t.y = e.clientY;
    if (t.left) {
      const r = 50, sx = (t.x - t.x0) / r, sy = (t.y - t.y0) / r, l = Math.hypot(sx, sy);
      this.stick.x = l > 1 ? sx / l : sx; this.stick.y = l > 1 ? sy / l : sy;
      this.stickAt = {x0: t.x0, y0: t.y0, x: t.x, y: t.y};
    } else { this.look.dx += dx * 1.4; this.look.dy += dy * 1.4; }
  }
  touchEnd(e) {
    const t = this.touches.get(e.pointerId); if (!t) return;
    this.touches.delete(e.pointerId);
    if (t.left) { this.stick.x = this.stick.y = 0; this.stickAt = null; }
    if (Math.hypot(t.x - t.x0, t.y - t.y0) < 12 && performance.now() - t.t < 350) this.clicks.push({x: t.x, y: t.y, button: 0});
  }

  down(...codes) { return codes.some((c) => this.keys.has(c)); }
  hit(...codes) { return codes.some((c) => this.pressed.has(c)); }
  press(code) { this.pressed.add(code); }     // pour les boutons de l'écran

  endFrame() { this.pressed.clear(); this.look.dx = this.look.dy = this.look.zoom = 0; this.clicks.length = 0; }
}

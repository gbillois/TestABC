import { clamp } from './util.js';

/**
 * Phone and tablet controls: a floating thumbstick on the left half of the screen, drag-to-look on the
 * right half, and buttons for run, jump, camera mode and settings.
 */
export function setupTouch(game, ui) {
  const root = document.createElement('div');
  root.id = 'touch';
  root.innerHTML = `
    <div id="stick"><div id="stick-knob"></div></div>
    <button id="t-run" class="tbtn" aria-label="Run">Run</button>
    <button id="t-jump" class="tbtn" aria-label="Jump">Jump</button>
    <button id="t-mode" class="tbtn small" aria-label="Switch camera">Cinematic</button>`;
  document.body.appendChild(root);
  const stick = root.querySelector('#stick'), knob = root.querySelector('#stick-knob');
  const runBtn = root.querySelector('#t-run'), jumpBtn = root.querySelector('#t-jump'), modeBtn = root.querySelector('#t-mode');
  const R = 52;
  let moveId = null, lookId = null, sx = 0, sy = 0, lx = 0, ly = 0;

  const showStick = (x, y) => { stick.style.left = `${x}px`; stick.style.top = `${y}px`; stick.classList.add('on'); };
  const resetStick = () => { knob.style.transform = ''; stick.classList.remove('on'); game.touchMove.set(0, 0); };

  const onStart = (e) => {
    if (game.mode !== 'explore' || ui.isGuiOpen()) return;
    for (const t of e.changedTouches) {
      if (t.clientX < innerWidth * 0.45 && moveId === null) { moveId = t.identifier; sx = t.clientX; sy = t.clientY; showStick(sx, sy); }
      else if (t.clientX >= innerWidth * 0.45 && lookId === null) { lookId = t.identifier; lx = t.clientX; ly = t.clientY; }
    }
    e.preventDefault();
  };
  const onMove = (e) => {
    if (game.mode !== 'explore') return;
    for (const t of e.changedTouches) {
      if (t.identifier === moveId) {
        let dx = t.clientX - sx, dy = t.clientY - sy; const d = Math.hypot(dx, dy);
        if (d > R) { dx *= R / d; dy *= R / d; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        // a small dead zone, then full speed well before the rim
        const k = d < 6 ? 0 : 1;
        game.touchMove.set(clamp(dx / (R * 0.8), -1, 1) * k, clamp(dy / (R * 0.8), -1, 1) * k);
      } else if (t.identifier === lookId) {
        const s = 0.0055 * (60 / game.camera.fov);
        game.yaw -= (t.clientX - lx) * s; game.pitch = clamp(game.pitch - (t.clientY - ly) * s, -1.3, 1.3);
        lx = t.clientX; ly = t.clientY;
      }
    }
    e.preventDefault();
  };
  const onEnd = (e) => {
    for (const t of e.changedTouches) {
      if (t.identifier === moveId) { moveId = null; resetStick(); }
      if (t.identifier === lookId) lookId = null;
    }
  };
  const canvas = game.dom;
  canvas.addEventListener('touchstart', onStart, { passive: false });
  canvas.addEventListener('touchmove', onMove, { passive: false });
  canvas.addEventListener('touchend', onEnd);
  canvas.addEventListener('touchcancel', onEnd);

  const press = (el, fn) => el.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); fn(); }, { passive: false });
  press(runBtn, () => { game.touchRun = !game.touchRun; runBtn.classList.toggle('active', game.touchRun); });
  press(jumpBtn, () => { game.touchJump = true; });
  press(modeBtn, () => ui.enter(game.mode === 'explore' ? 'cinematic' : 'explore'));
  // the same buttons still answer to clicks (tablets with a mouse, desktop testing)
  runBtn.onclick = () => { game.touchRun = !game.touchRun; runBtn.classList.toggle('active', game.touchRun); };
  jumpBtn.onclick = () => { game.touchJump = true; };
  modeBtn.onclick = () => ui.enter(game.mode === 'explore' ? 'cinematic' : 'explore');

  const sync = () => {
    modeBtn.textContent = game.mode === 'explore' ? 'Cinematic' : 'Walk';
    document.body.dataset.touchmode = game.mode;
    if (game.mode !== 'explore') { moveId = lookId = null; resetStick(); }
  };
  const orig = game.setMode.bind(game);
  game.setMode = (m) => { orig(m); sync(); };
  sync();

  // keep iOS from scrolling, zooming or rubber-banding the page
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('touchmove', (e) => { if (e.target === canvas || root.contains(e.target)) e.preventDefault(); }, { passive: false });
}

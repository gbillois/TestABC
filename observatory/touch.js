'use strict';

const $ = selector => document.querySelector(selector);
const canvas = $('#view');
const launch = $('#launch');
const start = $('#start');
const statusLine = $('#launch small');
const controls = $('#controls');
const panel = $('#panel');
const stick = $('#stick');
const local = new URLSearchParams(location.search).has('local');
const touch = navigator.maxTouchPoints > 0 || matchMedia('(any-pointer: coarse)').matches;

if (!touch) $('#help').textContent = 'Déplacez-vous avec WASD, regardez avec la souris et interagissez avec F. Échap ouvre le menu.';
if (local) {
  start.textContent = 'Jouer hors ligne';
  statusLine.textContent = 'WebGL 2 requis · Installation locale';
}

function failed() {
  statusLine.textContent = 'Chargement impossible. Vérifiez les fichiers du jeu et rechargez la page.';
}

start.onclick = () => {
  start.disabled = true;
  start.textContent = 'Chargement…';
  // The game resolves art/ against the page, and JS chunks against import.meta.url.
  const base = document.createElement('base');
  base.href = local ? './upstream/' :
    'https://cdn.jsdelivr.net/gh/Proxian/the-last-observatory@4f4ca6d1a798784b69b019a5ec6990ecf7976777/';
  document.head.append(base);

  // The lodge uses Image() to paint textures onto canvases read back by WebGL.
  if (!local) window.Image = class extends Image {
    constructor(...args) {
      super(...args);
      this.crossOrigin = 'anonymous';
    }
  };

  const observer = new MutationObserver(() => {
    if (!$('#overlay > *')) return;
    observer.disconnect();
    launch.remove();
    window.removeEventListener('unhandledrejection', failed);
    if (touch && $('#guide')) enableTouch();
  });
  observer.observe($('#ui'), {childList: true, subtree: true});
  window.addEventListener('unhandledrejection', failed);
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.crossOrigin = 'anonymous';
  css.integrity = 'sha256-g62MV3TcF9c3duW23aOQUyVCNNT+GD5AncCEv7IiMFY=';
  css.href = 'assets/game-TrFzk_Ad.css';
  css.onerror = failed;
  css.onload = () => import(new URL('assets/index-dNvA_7jZ.js', base.href)).catch(failed);
  document.head.insertBefore(css, $('link[href="touch.css"]'));
};

function enableTouch() {
  document.body.classList.add('touch');
  // Use the game's drag mode on touch, even on browsers supporting mouse lock.
  const lock = canvas.requestPointerLock?.bind(canvas);
  let usingTouch = true;
  window.addEventListener('pointerdown', e => {
    usingTouch = e.pointerType !== 'mouse';
  }, true);
  canvas.requestPointerLock = () => usingTouch || !lock ? Promise.reject() : lock();

  const hud = $('#hud');
  const notes = $('#notes');
  const guide = $('#guide');
  const more = $('#more');
  function button(parent, code, label) {
    const b = document.createElement('button');
    b.dataset.key = code;
    b.textContent = label;
    parent.append(b);
  }
  for (const [letter, label] of Object.entries({
    I:'Photo', T:'Bande / cible', G:'Attendre', R:'Moteur',
    K:'Carte', N:'Vol auto', V:'Vue', L:'Éclairage',
    Q:'Roulis ↶', E:'Roulis ↷', M:'Son', F:'Action (F)'
  })) button(panel, 'Key' + letter, label);
  for (let i = 1; i <= 8; i++) button(notes, 'Digit' + i, i);
  button(panel, 'notes', 'Orgue');

  function showPanel(open) {
    panel.hidden = !open;
    more.setAttribute('aria-expanded', String(open));
  }
  more.onclick = () => showPanel(panel.hidden);
  function key(type, code) {
    window.dispatchEvent(new KeyboardEvent(type, {code, bubbles:true, cancelable:true}));
  }

  // Track each finger independently so releasing one action cannot stop another.
  const fingers = new Map();
  function setKeys(finger, next) {
    for (const code of finger.keys) if (!next.includes(code)) key('keyup', code);
    for (const code of next) if (!finger.keys.includes(code)) key('keydown', code);
    finger.keys = next;
  }
  function release(id) {
    const finger = fingers.get(id);
    if (!finger) return;
    fingers.delete(id);
    setKeys(finger, []);
    finger.target.classList.remove('held');
    if (finger.target === stick) stick.firstElementChild.style.transform = '';
  }
  function reset() {
    for (const id of fingers.keys()) release(id);
    showPanel(false);
  }
  function sync() {
    controls.hidden = hud.hidden;
    if (hud.hidden) reset();
    $('#zoom').hidden = !hud.classList.contains('photographing');
  }
  new MutationObserver(sync).observe(hud, {attributes:true, attributeFilter:['hidden','class']});
  new MutationObserver(() => {
    notes.hidden = !guide.textContent.includes('1–8');
  }).observe(guide, {childList:true});
  sync();
  window.addEventListener('blur', reset);
  window.addEventListener('resize', reset);
  document.addEventListener('visibilitychange', reset);

  function move(finger, event) {
    const dx = event.clientX - finger.x;
    const dy = event.clientY - finger.y;
    if (finger.target === stick) {
      const radius = stick.clientWidth * 0.33;
      const length = Math.hypot(dx, dy);
      const scale = Math.min(1, radius / length);
      stick.firstElementChild.style.transform = `translate(${dx*scale}px,${dy*scale}px)`;
      const keys = [];
      const threshold = Math.max(7, length * 0.38);
      if (Math.abs(dx) > threshold) keys.push(dx > 0 ? 'KeyD' : 'KeyA');
      if (Math.abs(dy) > threshold) keys.push(dy > 0 ? 'KeyS' : 'KeyW');
      if (length > radius * 1.15 && $('#device').hidden) keys.push('ShiftLeft');
      setKeys(finger, keys);
    } else if (finger.target === canvas) {
      const scale = 1100 / Math.max(innerWidth, innerHeight);
      // Some mobile browsers ignore movementX/Y in MouseEventInit.
      const drag = new MouseEvent('mousemove', {
        buttons:1, clientX:event.clientX, clientY:event.clientY
      });
      Object.defineProperties(drag, {
        movementX: {value: dx * scale},
        movementY: {value: dy * scale}
      });
      window.dispatchEvent(drag);
      finger.x = event.clientX;
      finger.y = event.clientY;
    }
  }
  document.addEventListener('pointerdown', e => {
    const target = e.target.closest('#stick, #controls button[data-key], #view');
    if (!target || e.pointerType === 'mouse') return;
    if (controls.hidden && !(target === canvas && $('.at-dawn'))) return;
    e.preventDefault();
    if ([...fingers.values()].some(f => f.target === target)) return;
    if (!panel.hidden && !panel.contains(target)) showPanel(false);
    const code = target.dataset.key;
    if (code === 'notes') {
      notes.hidden = !notes.hidden;
      showPanel(false);
      return;
    }
    target.setPointerCapture(e.pointerId);
    const finger = {target, keys:[], x:e.clientX, y:e.clientY};
    fingers.set(e.pointerId, finger);
    if (code) {
      target.classList.add('held');
      const onSwitch = target.id === 'act' && $('#use kbd')?.textContent === 'Enter';
      setKeys(finger, [onSwitch ? 'Enter' : code]);
      if (panel.contains(target) && !['KeyQ','KeyE'].includes(code)) showPanel(false);
    } else {
      if (target === stick) {
        const rect = stick.getBoundingClientRect();
        finger.x = rect.left + rect.width / 2;
        finger.y = rect.top + rect.height / 2;
      }
      move(finger, e);
    }
  });
  document.addEventListener('pointermove', e => {
    const finger = fingers.get(e.pointerId);
    if (finger) move(finger, e);
  });
  for (const type of ['pointerup','pointercancel','lostpointercapture']) {
    document.addEventListener(type, e => release(e.pointerId));
  }
}

import { EMOTES } from '../game/moves.js';

const CONTROLS = [
  ['KeyW KeyA KeyS KeyD', 'Se déplacer'],
  ['ShiftLeft', 'Sprint', 'Maj'],
  ['KeyC', 'Marcher (maintenir)'],
  ['Space', 'Sauter', 'Espace'],
  ['Mouse0|KeyJ', 'Combo léger ×3', 'Clic G'],
  ['Mouse2|KeyK', 'Frappe lourde', 'Clic D'],
  ['KeyE', 'Attaque tournoyante'],
  ['KeyF', 'Saut vrillé'],
  ['KeyR', 'Test : mise au sol'],
  ['Digit1 Digit6', 'Emotes', '1 … 6'],
  ['KeyT', 'Ralenti ×0.2'],
  ['KeyX', 'Rengainer / dégainer'],
  ['KeyG', 'Changer d’arme'],
  ['KeyH', 'Masquer l’interface'],
];
// in the forest (?decor=foret)
if (new URLSearchParams(location.search).get('decor') === 'foret') CONTROLS.push(['KeyB', 'Météo suivante'], ['KeyN', 'Heure suivante'], ['KeyV', 'Le temps passe']);

// gamepad help: [button glyphs, action]; glyph classes colour the four face buttons
const PAD_CONTROLS = [
  ['L', 'Se déplacer (analogique)'],
  ['R', 'Caméra · clic : recentrer'],
  ['A', 'Sauter'],
  ['X', 'Combo léger ×3'],
  ['Y', 'Frappe lourde'],
  ['B', 'Attaque tournoyante'],
  ['RB', 'Saut vrillé'],
  ['LB', 'Rengainer / dégainer'],
  ['RT|L3', 'Sprint'],
  ['LT', 'Marcher'],
  ['▲|▶|▼', 'Emotes'],
  ['◀', 'Changer d’arme'],
  ['Start', 'Pause'],
  ['Select', 'Ralenti ×0.2'],
];

export class Hud {
  constructor(root) {
    this.root = root;
    root.innerHTML = `
      <div class="brand"><span class="mark">熊</span><div><h1>Panda Fighter</h1><p>Labo d’animation</p></div></div>
      <div class="state"><span class="chip" data-k="state"></span><span class="clip" data-k="clip"></span><div class="bar"><i data-k="bar"></i></div></div>
      <div class="combo" data-k="combo"><b></b><span>coups</span></div>
      <div class="help"><h2>Contrôles</h2><dl></dl><p class="hint" data-k="hint">Clique dans la scène pour capturer la souris · Échap pour la libérer</p></div>
      <div class="slow" data-k="slow">RALENTI</div>
      <div class="dmg" data-k="dmg"></div>`;
    // back-to-site link, only when the page declares one (<body data-home="…">)
    const home = document.body.dataset.home;
    if (home) { const a = document.createElement('a'); a.className = 'home'; a.href = home; a.textContent = '◂ Accueil'; root.querySelector('.brand').after(a); }
    this.el = Object.fromEntries([...root.querySelectorAll('[data-k]')].map((e) => [e.dataset.k, e]));
    this._buildHelp({});
    navigator.keyboard?.getLayoutMap?.().then((m) => this._buildHelp(Object.fromEntries(m))).catch(() => {});
    this.comboN = 0; this.comboT = 0;
    this.map = {}; this.pad = false;
  }
  /** Swap the help panel between keyboard and gamepad layouts. */
  setPad(on, id = '') {
    this.pad = on;
    const name = /xbox|xinput/i.test(id) ? 'Xbox' : /dualsense|dualshock|playstation|054c/i.test(id) ? 'PlayStation' : /switch|pro controller|057e/i.test(id) ? 'Switch' : '';
    this.root.querySelector('.help h2').textContent = on ? `Manette${name ? ' ' + name : ''}` : 'Contrôles';
    this.root.querySelector('.help').classList.toggle('pad', on);
    this._buildHelp(this.map);
  }
  _buildHelp(map) {
    this.map = map;
    if (this.pad) {
      this.root.querySelector('.help dl').innerHTML = PAD_CONTROLS.map(([keys, text]) =>
        `<dt>${keys.split('|').map((k) => `<kbd class="pad-${k.length === 1 && 'ABXY'.includes(k) ? k : 'k'}">${k}</kbd>`).join('')}</dt><dd>${text}</dd>`).join('');
      return;
    }
    const label = (code) => {
      if (code.startsWith('Mouse')) return code === 'Mouse0' ? 'Clic G' : 'Clic D';
      const k = map[code];
      if (k && k.length === 1) return k.toUpperCase();
      return code.replace(/^Key|^Digit/, '');
    };
    const dl = this.root.querySelector('.help dl');
    dl.innerHTML = CONTROLS.map(([codes, text, fixed]) => {
      const keys = fixed && !codes.includes('|') ? [fixed] : codes.split('|').flatMap((g, i) => (i === 0 && fixed ? [fixed] : g.split(' ').map(label)));
      return `<dt>${keys.map((k) => `<kbd>${k}</kbd>`).join('')}</dt><dd>${text}</dd>`;
    }).join('');
  }
  hit(n) {
    this.comboN += n; this.comboT = 2.2;
    const c = this.el.combo; c.querySelector('b').textContent = this.comboN;
    c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop', 'on');
  }
  update(dt, ch, slow, locked) {
    const names = { loco: 'Locomotion', jumpStart: 'Impulsion', air: 'En l’air', land: 'Réception', action: 'Attaque', emote: 'Emote', down: 'Au sol', viewer: 'Lecture clip' };
    this.el.state.textContent = names[ch.state] || ch.state;
    this.el.state.dataset.s = ch.state;
    const d = ch.debug;
    this.el.clip.textContent = `${d.clip.replace(/_/g, ' ').trim()} · ${ch.speed.toFixed(1)} m/s`;
    const clip = ch.bank.clips[d.clip];
    this.el.bar.style.width = `${Math.min(100, (ch.state === 'loco' ? d.t : d.t / (clip?.duration || 1)) * 100)}%`;
    this.el.slow.classList.toggle('on', slow);
    this.el.hint.style.display = locked ? 'none' : '';
    if (this.comboT > 0) { this.comboT -= dt; if (this.comboT <= 0) { this.comboN = 0; this.el.combo.classList.remove('on'); } }
  }
}
export { EMOTES };

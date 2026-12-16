// L'interface : barres de vie, cible, compétences, suivi de quêtes, dialogues, fenêtres, discussion, carte.
import * as THREE from 'three';
import {MOUNT_LOOK} from '../game/player.js';

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const ICON = {cl_knight: '🛡️', cl_archer: '🏹', cl_mage: '✨', cl_mender: '🕯️', cl_skirmisher: '🗡️'};
const SKILL_ICON = {
  sk_hew: '⚔️', sk_shield_rush: '🛡️', sk_ringing_blow: '🔨', sk_stand_fast: '🗿',
  sk_quick_shot: '🏹', sk_drawn_shot: '🎯', sk_splitting_volley: '🌠', sk_leap_back: '↩️',
  sk_rune_bolt: '🔹', sk_falling_shard: '💎', sk_rune_ring: '⭕', sk_stonehold: '🪨',
  sk_dawn_spark: '☀️', sk_mending_light: '💛', sk_quiet_ground: '🌿', sk_warding_glow: '🔆',
  sk_twin_cut: '✂️', sk_slip_step: '💨', sk_low_cut: '🦵', sk_six_cuts: '🌪️',
};

export class Hud {
  constructor(root, camera) {
    this.root = root; this.camera = camera;
    this.world = null;
    root.innerHTML = `
      <div id="me" class="frame"><div class="who"></div><div class="bar hp"><i></i><span></span></div><div class="bar xp"><i></i><span></span></div></div>
      <div id="target" class="frame" hidden><div class="who"></div><div class="bar hp"><i></i><span></span></div><div class="fx"></div></div>
      <div id="tracker"></div>
      <div id="castbar" hidden><i></i><span></span></div>
      <div id="actions"></div>
      <div id="chat"><div class="log"></div><div class="tabs"><b data-c="all" class="on">All</b><b data-c="zone">Zone</b><b data-c="guild">Guild</b></div></div>
      <canvas id="minimap" width="200" height="200"></canvas>
      <div id="arrow">➤</div>
      <div id="toasts"></div>
      <div id="banner"></div>
      <div id="subtitle"></div>
      <div id="layer"></div>
      <div id="window" hidden></div>
      <div id="menu"><button data-k="KeyL" title="Quest log (L)">📜</button><button data-k="KeyB" title="Bag (B)">🎒</button><button data-k="KeyC" title="Character (C)">👤</button><button data-k="KeyH" title="Help (H)">❔</button></div>
      <div id="stick" hidden><i></i></div>`;
    this.$ = (s) => root.querySelector(s);
    this.chatFilter = 'all';
    this.$('#chat .tabs').addEventListener('click', (e) => {
      const c = e.target.dataset.c; if (!c) return;
      this.chatFilter = c;
      for (const b of this.$('#chat .tabs').children) b.classList.toggle('on', b.dataset.c === c);
      for (const l of this.$('#chat .log').children) l.hidden = c !== 'all' && l.dataset.c !== c;
    });
    this.$('#menu').addEventListener('click', (e) => { const k = e.target.closest('button')?.dataset.k; if (k) this.world.input.press(k); });
    this.floaters = [];
    this.bubbles = [];
    this.v = new THREE.Vector3();
  }

  attach(world) { this.world = world; this.buildActions(); this.refresh(); }

  buildActions() {
    const W = this.world, P = W.player, bar = this.$('#actions');
    bar.innerHTML = '';
    const c = W.data.class[P.cls];
    for (const s of c.skills) {
      const b = el('button', 'skill', `<span class="ico">${SKILL_ICON[s.id] || '•'}</span><kbd>${s.slot}</kbd><i class="cd"></i>`);
      b.title = `${s.name} — ${s.does}${s.cast_time_s ? ` (${s.cast_time_s} s cast)` : ''}${s.cooldown_s ? `, ${s.cooldown_s} s cooldown` : ''}`;
      b.dataset.skill = s.id;
      b.addEventListener('click', () => W.input.press(`Digit${s.slot}`));
      bar.appendChild(b);
    }
    const mount = el('button', 'skill util', '<span class="ico">🐎</span><kbd>M</kbd>'); mount.title = 'Mount / dismount (M)';
    mount.addEventListener('click', () => W.input.press('KeyM')); bar.appendChild(mount);
    const use = el('button', 'skill util', '<span class="ico">✋</span><kbd>F</kbd>'); use.title = 'Talk / use (F)';
    use.addEventListener('click', () => W.input.press('KeyF')); bar.appendChild(use);
    const jump = el('button', 'skill util touch-only', '<span class="ico">⤒</span>'); jump.addEventListener('click', () => W.input.press('Space')); bar.appendChild(jump);
    const tab = el('button', 'skill util touch-only', '<span class="ico">🎯</span>'); tab.addEventListener('click', () => W.input.press('Tab')); bar.appendChild(tab);
  }

  // ---------------------------------------------------------------- chaque image
  update(dt) {
    const W = this.world, P = W.player;
    const me = this.$('#me');
    me.querySelector('.who').textContent = `${P.name} · level ${P.level} ${W.data.class[P.cls].name}`;
    setBar(me.querySelector('.hp'), P.health / P.maxHealth, `${Math.ceil(P.health)} / ${P.maxHealth}`);
    const L = W.data.classes.levels, need = L.xp_to_next[P.level - 1];
    setBar(me.querySelector('.xp'), P.level >= L.zone_top_level ? 1 : P.xp / need, P.level >= L.zone_top_level ? 'top level for this valley' : `${P.xp} / ${need} XP · ${P.silver} silver`);
    const t = P.target, tf = this.$('#target');
    tf.hidden = !t;
    if (t) {
      tf.querySelector('.who').innerHTML = `${esc(t.name)} <small>${t.kind === 'creature' ? `level ${t.level}` : esc(t.title || (t.kind === 'adventurer' ? `level ${t.level} ${W.data.class[t.cls]?.name || ''}` : ''))}</small>`;
      tf.classList.toggle('hostile', !!(t.hostile && t.attackable));
      setBar(tf.querySelector('.hp'), t.health / t.maxHealth, t.dead ? 'dead' : `${Math.ceil(t.health)} / ${t.maxHealth}`);
      tf.querySelector('.fx').textContent = t.effects.map((e) => ({stun: '💫 stunned', root: '🪨 held', slow: '🐌 slowed', guard: '🗿 guarded', absorb: '🔆 warded'})[e.kind] || '').join(' ');
    }
    // compétences : disponibles, en recharge, hors de portée
    for (const b of this.$('#actions').querySelectorAll('[data-skill]')) {
      const s = W.data.class[P.cls].skills.find((k) => k.id === b.dataset.skill);
      const known = W.combat.skillsOf(P).includes(s);
      b.classList.toggle('locked', !known);
      const cd = Math.max(P.cooldowns[s.id] || 0, P.cooldowns.gcd || 0);
      const full = (P.cooldowns[s.id] || 0) > 0 ? s.cooldown_s : W.data.classes.global_cooldown_s;
      b.querySelector('.cd').style.height = `${cd > 0 ? Math.min(1, cd / full) * 100 : 0}%`;
      const far = s.target === 'enemy' && t && !t.dead && P.distTo(t) > s.range_cm / 100 + t.radius + 0.6;
      b.classList.toggle('far', !!far);
    }
    // barre d'incantation
    const cb = this.$('#castbar'), cast = P.cast || (W.channelling && {skill: {name: W.channelling.label}, t: W.channelling.t, dur: W.channelling.dur});
    cb.hidden = !cast;
    if (cast) { cb.querySelector('i').style.width = `${Math.min(1, cast.t / cast.dur) * 100}%`; cb.querySelector('span').textContent = cast.skill.name; }
    this.updateFloaters(dt);
    this.updateMinimap();
    this.updateArrow();
    const st = this.$('#stick');
    st.hidden = !W.input.stickAt;
    if (W.input.stickAt) { const s = W.input.stickAt; st.style.left = `${s.x0}px`; st.style.top = `${s.y0}px`; st.firstChild.style.transform = `translate(${s.x - s.x0}px, ${s.y - s.y0}px)`; }
  }

  // suivi des quêtes, à droite
  refresh() {
    const W = this.world; if (!W) return;
    const Q = W.quests, box = this.$('#tracker');
    const active = Object.keys(Q.state).filter((id) => Q.state[id].status !== 'done');
    box.innerHTML = active.length ? '<h3>Quests</h3>' : '';
    for (const id of active.slice(0, 5)) {
      const q = W.data.quest[id];
      const d = el('div', 'q' + (Q.state[id].status === 'ready' ? ' ready' : ''), `<b>${esc(q.title)}</b>${Q.progressText(q).map((t) => `<p>${esc(t.replace('({n}/4)', ''))}</p>`).join('')}`);
      d.addEventListener('click', () => { Q.tracked = [id, ...Q.tracked.filter((x) => x !== id)]; this.refresh(); });
      if (Q.tracked[0] === id) d.classList.add('on');
      box.appendChild(d);
    }
    W.save();
  }

  // ---------------------------------------------------------------- messages
  toast(text, kind = '') {
    const t = el('div', `toast ${kind}`, esc(text));
    this.$('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3200);
    while (this.$('#toasts').children.length > 5) this.$('#toasts').firstChild.remove();
  }
  loot(text) { this.toast(`You receive: ${text}`, 'loot'); }
  banner(text) { const b = this.$('#banner'); b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); }
  subtitle(text) { const s = this.$('#subtitle'); s.textContent = text; s.classList.add('show'); clearTimeout(this._sub); this._sub = setTimeout(() => s.classList.remove('show'), 7000); }

  chat(channel, name, text, who) {
    const log = this.$('#chat .log');
    const line = el('p', channel, `<b>[${channel === 'zone' ? 'Zone' : channel === 'guild' ? 'Guild' : channel === 'say' ? 'Say' : channel}] ${esc(name)}:</b> ${esc(text)}`);
    line.dataset.c = channel;
    line.hidden = this.chatFilter !== 'all' && this.chatFilter !== channel;
    log.appendChild(line);
    while (log.children.length > 60) log.firstChild.remove();
    log.scrollTop = log.scrollHeight;
    void who;
  }

  bubble(u, text, life = 5) {
    const b = el('div', 'bubble', esc(text));
    this.$('#layer').appendChild(b);
    this.bubbles = this.bubbles.filter((x) => { if (x.u === u) { x.e.remove(); return false; } return true; });
    this.bubbles.push({u, e: b, life});
    if (u.kind !== 'player' && u.distTo(this.world.player) < 30 && u.kind !== 'creature') this.chat('say', u.name, text, u);
  }

  floating(u, text, colour, big = false) {
    const e = el('div', 'floater' + (big ? ' big' : ''), esc(text));
    e.style.color = colour;
    this.$('#layer').appendChild(e);
    this.floaters.push({u, e, t: 0, dx: (Math.random() - 0.5) * 40});
  }

  project(u, up) {
    this.v.copy(u.pos); this.v.y += up;
    this.v.project(this.camera);
    if (this.v.z > 1) return null;
    return {x: (this.v.x * 0.5 + 0.5) * innerWidth, y: (-this.v.y * 0.5 + 0.5) * innerHeight};
  }

  updateFloaters(dt) {
    for (const f of this.floaters) {
      f.t += dt;
      const p = this.project(f.u, f.u.height + 0.6);
      if (!p) { f.e.style.display = 'none'; continue; }
      f.e.style.display = '';
      f.e.style.transform = `translate(${p.x + f.dx}px, ${p.y - f.t * 60}px) translate(-50%, -50%)`;
      f.e.style.opacity = 1 - Math.max(0, f.t - 0.6) / 0.6;
    }
    this.floaters = this.floaters.filter((f) => { if (f.t > 1.2) { f.e.remove(); return false; } return true; });
    for (const b of this.bubbles) {
      b.life -= dt;
      const p = this.project(b.u, b.u.height + 0.95);
      const far = b.u.distTo(this.world.player) > 45;
      if (!p || far) { b.e.style.display = 'none'; continue; }
      b.e.style.display = '';
      b.e.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -100%)`;
    }
    this.bubbles = this.bubbles.filter((b) => { if (b.life <= 0) { b.e.remove(); return false; } return true; });
  }

  // ---------------------------------------------------------------- carte et flèche vers l'objectif
  updateMinimap() {
    const W = this.world, P = W.player, cv = this.$('#minimap'), g = cv.getContext('2d');
    const R = 120, S = cv.width / (2 * R);
    if (!this.mapBg || Math.hypot(P.pos.x - this.mapAt.x, P.pos.z - this.mapAt.z) > 20) {
      // fond : le sol autour du héros (routes, champs, eau), refait quand on s'éloigne
      this.mapAt = {x: P.pos.x, z: P.pos.z};
      const bg = document.createElement('canvas'); bg.width = bg.height = 160;
      const bx = bg.getContext('2d'), img = bx.createImageData(160, 160), RR = R + 40;
      for (let j = 0; j < 160; j++) for (let i = 0; i < 160; i++) {
        const x = this.mapAt.x + (i / 160 - 0.5) * 2 * RR, z = this.mapAt.z + (j / 160 - 0.5) * 2 * RR;
        const [road, field, wood, water] = W.terrain.mask(x, z);
        const h = W.terrain.height(x, z);
        let c = [96, 128, 62];
        if (wood) c = [62, 92, 46]; if (field) c = [190, 168, 92]; if (road > 0.3) c = [170, 140, 100]; if (water) c = [70, 120, 160];
        const shade = 0.85 + Math.max(-0.15, Math.min(0.15, (h - W.terrain.height(x + 3, z + 3)) * 0.1));
        img.data.set([c[0] * shade, c[1] * shade, c[2] * shade, 255], (j * 160 + i) * 4);
      }
      bx.putImageData(img, 0, 0);
      this.mapBg = bg; this.mapR = RR;
    }
    g.save();
    g.clearRect(0, 0, cv.width, cv.height);
    g.beginPath(); g.arc(100, 100, 98, 0, Math.PI * 2); g.clip();
    const k = cv.width / (2 * R), sz = 2 * this.mapR * k;
    g.drawImage(this.mapBg, 100 + (this.mapAt.x - P.pos.x - this.mapR) * k, 100 + (this.mapAt.z - P.pos.z - this.mapR) * k, sz, sz);
    for (const c of W.colliders) if (c.r > 2) { g.fillStyle = '#6b4a3a'; g.fillRect(100 + (c.x - P.pos.x) * S - c.r * S * 0.7, 100 + (c.z - P.pos.z) * S - c.r * S * 0.7, c.r * S * 1.4, c.r * S * 1.4); }
    const dot = (x, z, col, r = 3) => { const px = 100 + (x - P.pos.x) * S, pz = 100 + (z - P.pos.z) * S; g.fillStyle = col; g.beginPath(); g.arc(px, pz, r, 0, 6.3); g.fill(); };
    for (const u of W.units) {
      if (u === P || u.dead || Math.abs(u.pos.x - P.pos.x) > R || Math.abs(u.pos.z - P.pos.z) > R) continue;
      if (u.kind === 'npc') { const m = W.quests.markFor(u.id); if (m === '!' || m === '?') { g.fillStyle = '#ffd23a'; g.font = 'bold 14px Georgia'; g.fillText(m, 100 + (u.pos.x - P.pos.x) * S - 3, 100 + (u.pos.z - P.pos.z) * S + 5); } else dot(u.pos.x, u.pos.z, '#9cff8a', 2); }
      else if (u.kind === 'adventurer') dot(u.pos.x, u.pos.z, '#a8d8ff', 2);
      else if (u.hostile) dot(u.pos.x, u.pos.z, '#ff6a4a', 2);
    }
    const wp = this.waypoint();
    if (wp) dot(Math.max(P.pos.x - R, Math.min(P.pos.x + R, wp.x)), Math.max(P.pos.z - R, Math.min(P.pos.z + R, wp.z)), '#ffd23a', 4);
    g.restore();
    // le héros, une flèche qui suit la caméra
    g.save(); g.translate(100, 100); g.rotate(-P.yaw + Math.PI);
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -8); g.lineTo(5, 6); g.lineTo(0, 3); g.lineTo(-5, 6); g.fill(); g.restore();
    g.strokeStyle = '#c9a85a'; g.lineWidth = 3; g.beginPath(); g.arc(100, 100, 98, 0, 6.3); g.stroke();
    g.fillStyle = '#e8dcc0'; g.font = 'bold 13px Georgia'; g.fillText('N', 95, 16);
  }

  waypoint() {
    const Q = this.world.quests, id = Q.tracked.find((x) => Q.state[x] && Q.state[x].status !== 'done');
    return id ? Q.waypoint(this.world.data.quest[id]) : null;
  }

  updateArrow() {
    const W = this.world, P = W.player, a = this.$('#arrow'), wp = this.waypoint();
    if (!wp) { a.hidden = true; return; }
    const d = Math.hypot(wp.x - P.pos.x, wp.z - P.pos.z);
    a.hidden = d < 8;
    const ang = Math.atan2(wp.x - P.pos.x, wp.z - P.pos.z) - W.cam.yaw;
    a.style.transform = `translateX(-50%) rotate(${-ang - Math.PI / 2}rad)`;
    a.dataset.d = `${Math.round(d)} m`;
  }

  // ---------------------------------------------------------------- fenêtres
  open(html, cls = '') {
    const w = this.$('#window');
    w.className = cls; w.innerHTML = `<button class="x" title="Close">✕</button>${html}`;
    w.hidden = false;
    w.querySelector('.x').onclick = () => this.close();
    return w;
  }
  close() { this.$('#window').hidden = true; }
  get isOpen() { return !this.$('#window').hidden; }

  dialog(u, text, options) {
    const w = this.open(`<h2>${esc(u.name)}</h2>${u.title ? `<p class="sub">${esc(u.title)}</p>` : ''}<p class="say">${esc(text).replace(/\n/g, '<br>')}</p><div class="opts"></div>`, 'dialog');
    const box = w.querySelector('.opts');
    for (const o of options) { const b = el('button', o.kind || '', esc(o.label)); b.onclick = () => o.run(); box.appendChild(b); }
    const bye = el('button', 'bye', 'Goodbye'); bye.onclick = () => this.close(); box.appendChild(bye);
  }

  questWindow(q, mode, u) {
    const W = this.world, T = q.text, r = q.rewards || {};
    const body = mode === 'offer' ? T.offer : mode === 'complete' ? T.completion : T.progress;
    const items = (r.items || []).map((i) => `<li>${esc(W.data.item[i.item]?.name || i.item)}${i.count > 1 ? ` ×${i.count}` : ''}</li>`).join('');
    const goals = mode === 'offer' ? `<h4>Objectives</h4><ul>${q.steps.flatMap((s) => s.objectives).map((o) => `<li>${esc(o.tracker.replace('({n}/4)', ''))}</li>`).join('')}</ul>` : '';
    const w = this.open(`<h2>${esc(q.title)}</h2><p class="sub">Level ${q.level} · ${esc(u.name)}</p><p class="say">${esc(body)}</p>${goals}
      <h4>Rewards</h4><p>${r.xp ? `${r.xp} XP` : ''}${r.silver ? ` · ${r.silver} silver` : ''}</p><ul>${items}</ul><div class="opts"></div>`, 'quest');
    const box = w.querySelector('.opts');
    const go = (label, fn, cls = 'take') => { const b = el('button', cls, label); b.onclick = fn; box.appendChild(b); };
    if (mode === 'offer') go('Accept', () => { W.quests.accept(q.id); this.close(); });
    if (mode === 'complete') go('Complete quest', () => { W.quests.complete(q.id); this.close(); });
    go(mode === 'offer' ? 'Decline' : 'Close', () => this.close(), 'bye');
  }

  mountWindow(forQuest) {
    const W = this.world, ch = ['mount_riding_horse', 'mount_white_stag', 'mount_war_boar', 'mount_wyrmling', 'mount_dusk_lizard', 'mount_rift_strider'];
    const say = W.data.quest.q_a_mount_of_your_own.steps[1].objectives[0].say;
    const w = this.open(`<h2>Oswin's paddock</h2><p class="say">${esc(say)}</p><div class="mounts"></div>`, 'mountwin');
    const box = w.querySelector('.mounts');
    for (const id of ch) {
      const b = el('button', W.player.mountKind === id ? 'on' : '', `<span>${{mount_riding_horse: '🐎', mount_white_stag: '🦌', mount_war_boar: '🐗', mount_wyrmling: '🐉', mount_dusk_lizard: '🦎', mount_rift_strider: '🪨'}[id]}</span>${MOUNT_LOOK[id].name}`);
      b.onclick = () => {
        W.player.dismount(); W.player.setMount(id);
        if (forQuest) W.quests.notify('choose_mount', 'ob_paddock_gate');
        this.toast(`${MOUNT_LOOK[id].name} is yours. Press M to ride.`, 'done');
        this.close();
      };
      box.appendChild(b);
    }
  }

  guildWindow() {
    const W = this.world, P = W.player;
    const w = this.open(`<h2>The Ledger of Banners</h2><p class="sub">Yrvane's book. Sign under a banner, or raise your own.</p><div class="guilds"></div>
      <h4>Found a guild</h4><div class="found"><input maxlength="24" placeholder="A name of 3 to 24 letters"><button class="take">Found</button></div>`, 'guildwin');
    const box = w.querySelector('.guilds');
    for (const g of W.data.ai_players.guilds) {
      const b = el('button', P.guild === g.id ? 'on' : '', `<b>${esc(g.name)}</b> <small>${g.members} members · ${esc(g.colour)}</small><br><i>${esc(g.motto)}</i>`);
      b.onclick = () => this.joinGuild(g.id, g.name);
      box.appendChild(b);
    }
    const input = w.querySelector('.found input');
    w.querySelector('.found button').onclick = () => {
      const n = input.value.trim();
      if (!/^[A-Za-z][A-Za-z ]{2,23}$/.test(n)) return this.toast('Yrvane frowns: 3 to 24 letters and spaces.', 'error');
      this.joinGuild('g_own', n);
    };
  }
  joinGuild(id, name) {
    const W = this.world, P = W.player;
    P.guild = id; P.guildName = name;
    W.quests.notify('guild', 'ob_guild_ledger');
    this.toast(`You sign the ledger under ${name}.`, 'done');
    const mates = W.adventurers.list.filter((a) => a.def.guild === id);
    if (mates.length) setTimeout(() => this.chat('guild', mates[0].name, ['welcome!', 'Welcome to the banner.', 'o/ new face', 'welcome welcome'][(Math.random() * 4) | 0]), 1500);
    this.close();
  }

  questLog() {
    const W = this.world, Q = W.quests;
    const rows = Q.list().map((q) => {
      const s = Q.status(q.id);
      return `<li class="${s}"><b>${esc(q.title)}</b> <small>level ${q.level} · ${{available: 'can be taken', locked: 'not yet', active: 'in progress', ready: 'ready to hand in', done: 'done'}[s]}</small>${Q.state[q.id] && s !== 'done' ? `<p>${esc(q.text.log)}</p>` : ''}</li>`;
    }).join('');
    this.open(`<h2>Quest log — Dawnglade</h2><ul class="log">${rows}</ul>`, 'questlog');
  }

  bag() {
    const W = this.world, P = W.player;
    const rows = Object.entries(P.bag).filter(([, n]) => n > 0).map(([id, n]) => { const it = W.data.item[id]; return `<li><b>${esc(it?.name || id)}</b>${n > 1 ? ` ×${n}` : ''}<br><small>${esc(it?.description || '')}</small></li>`; }).join('');
    this.open(`<h2>Bag</h2><p class="sub">${P.silver} silver</p><ul class="bag">${rows || '<li>Empty.</li>'}</ul>`, 'bagwin');
  }

  character() {
    const W = this.world, P = W.player, r = W.data.race[P.race], c = W.data.class[P.cls];
    this.open(`<h2>${esc(P.name)}</h2><p class="sub">Level ${P.level} ${esc(r.name)} ${esc(c.name)}${P.guildName ? ` · ${esc(P.guildName)}` : ''}${P.mountKind ? ` · rides a ${MOUNT_LOOK[P.mountKind].name}` : ''}</p>
      <p>${esc(c.description)}</p><h4>${esc(r.trait?.name || '')}</h4><p>${esc(r.trait?.does || '')}</p>
      <h4>Skills</h4><ul>${c.skills.map((s) => `<li class="${W.combat.skillsOf(P).includes(s) ? '' : 'locked'}"><b>${s.slot}. ${esc(s.name)}</b> — ${esc(s.does)}${s.learned_at_level > 1 ? ` <small>(level ${s.learned_at_level}, from your trainer)</small>` : ''}</li>`).join('')}</ul>
      <p><button class="bye" id="restart">Start a new hero</button></p>`, 'charwin');
    this.$('#restart').onclick = () => { if (confirm('Forget this hero and start again?')) { localStorage.removeItem('broken-sky-dawnglade-v1'); location.reload(); } };
  }

  help() {
    this.open(`<h2>How to play</h2><ul class="help">
      <li><b>Move</b>: W A S D (or Z Q S D), arrows. Hold both mouse buttons to run forward. <b>Look</b>: drag with the mouse. <b>Zoom</b>: wheel.</li>
      <li><b>Jump</b>: Space. <b>Mount</b>: M (after Oswin's quest).</li>
      <li><b>Target</b>: click a creature or press Tab. <b>Skills</b>: 1, 2, 3, 4. Learn 3 and 4 from your trainer at the Yard.</li>
      <li><b>Talk / use</b>: click a person or a thing, or press F next to it.</li>
      <li><b>Quest log</b>: L. <b>Bag</b>: B. <b>Character</b>: C. Esc closes a window.</li>
      <li>On a phone: left thumb moves, right thumb looks, tap to target or talk.</li>
      <li>Yellow <b>!</b>: a quest to take. Yellow <b>?</b>: a quest to hand in. The golden arrow points to your tracked quest.</li></ul>
      <p class="sub">The other heroes you meet are simulated adventurers from the original game. Nobody else is online.</p>`, 'helpwin');
  }

  death() {
    const w = this.open('<h2>You have fallen</h2><p class="say">The valley is kind to the careless, mostly. You wake by the Five Hands Fountain.</p><div class="opts"><button class="take">Wake at the fountain</button></div>', 'deathwin');
    w.querySelector('.x').remove();
    w.querySelector('.take').onclick = () => { this.world.revive(); this.close(); };
  }
}

function setBar(b, f, text) { b.querySelector('i').style.width = `${Math.max(0, Math.min(1, f)) * 100}%`; b.querySelector('span').textContent = text; }
export {ICON, esc};

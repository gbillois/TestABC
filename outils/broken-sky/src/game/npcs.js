// PNJ du village (npcs.json, placés par npc_spots.json), objets avec lesquels on agit (places.json « objects »),
// conversations d'ambiance (lines.json « talks »), et les mécanismes propres à certaines quêtes.
import * as THREE from 'three';
import {Unit} from './unit.js';
import {MOUNT_LOOK} from './player.js';
import {CHAPTER} from './quests.js';

const pick = (a) => a[(Math.random() * a.length) | 0];
const TRAINER_CLASS = {npc_haathek: 'cl_knight', npc_tirenne: 'cl_archer', npc_vorzen: 'cl_mage', npc_edda: 'cl_mender', npc_zorna: 'cl_skirmisher'};

export class Npcs {
  constructor(world) {
    this.world = world;
    const D = world.data;
    this.units = {};
    for (const n of D.npcs.npcs) {
      const pl = D.place[n.place];
      if (!pl || pl.region !== CHAPTER || n.race === 'any') continue;
      const spot = D.spot[n.id];
      const cm = spot?.cm || n.cm || pl.cm;
      const u = new Unit(world, {
        kind: 'npc', id: n.id, name: n.name, title: n.title || '', race: n.race, sex: n.sex, cls: TRAINER_CLASS[n.id] || 'npc',
        x: cm[0] / 100, z: cm[1] / 100, colour: npcColour(n),
      });
      u.yaw = spot ? Math.PI / 2 - THREE.MathUtils.degToRad(spot.yaw) : Math.random() * 6;
      u.home = {x: u.pos.x, z: u.pos.z, yaw: u.yaw};
      u.def = n;
      u.trainerOf = TRAINER_CLASS[n.id] || null;
      world.units.push(u);
      this.units[n.id] = u;
    }
    // l'inn : Jhaveth et ses voisins sont assis
    for (const id of ['npc_jhaveth']) if (this.units[id]) this.units[id].sitting = true;
    this.talkTimer = 6;
    this.objects = new Objects(world);
  }

  update(dt) {
    const W = this.world, P = W.player;
    for (const u of Object.values(this.units)) {
      u.mark.userData.set(W.quests.markFor(u.id));
      // tourner la tête vers le héros quand il approche
      const d = u.distTo(P);
      if (d < 6 && !u.sitting) u.yaw = turnTo(u.yaw, Math.atan2(P.pos.x - u.pos.x, P.pos.z - u.pos.z), dt * 3);
      else if (!u.sitting) u.yaw = turnTo(u.yaw, u.home.yaw, dt * 1.5);
      if (d < 10 && !u.greeted) { u.greeted = true; if (W.quests.markFor(u.id) === '!') this.bark(u, 'greeting'); }
      if (d > 25) u.greeted = false;
      u.speed = 0;
    }
    // conversations d'ambiance entre PNJ, près du héros
    this.talkTimer -= dt;
    if (this.talkTimer <= 0) {
      this.talkTimer = 18 + Math.random() * 20;
      const talks = W.data.lines.talks.filter((t) => W.data.place[t.place]?.region === CHAPTER && t.lines.every((l) => this.units[l.speaker]) && this.near(t.place, 30));
      if (talks.length) this.playTalk(pick(talks));
    }
    this.objects.update(dt);
  }

  near(placeId, r) {
    const p = this.world.data.place[placeId];
    return p && Math.hypot(p.cm[0] / 100 - this.world.player.pos.x, p.cm[1] / 100 - this.world.player.pos.z) < r + (p.radius_cm || 0) / 100;
  }

  playTalk(t) {
    t.lines.forEach((l, i) => setTimeout(() => { const u = this.units[l.speaker]; if (u) this.world.ui.bubble(u, l.text); }, i * 4200));
  }

  lineFor(u, kind) {
    const L = this.world.data.lines.npc;
    const own = L.filter((l) => l.kind === kind && l.npc === u.id);
    if (own.length) return pick(own).text;
    const race = L.filter((l) => l.kind === kind && l.race === u.def.race);
    return race.length ? pick(race).text : null;
  }

  bark(u, kind) { const t = this.lineFor(u, kind); if (t) this.world.ui.bubble(u, t); }

  // Le héros parle à un PNJ : fenêtre de dialogue avec les quêtes et l'entraînement.
  talk(u) {
    const W = this.world, Q = W.quests;
    u.faceTo(W.player.pos.x, W.player.pos.z);
    Q.notify('talk', u.id, {trainerOf: u.trainerOf});
    Q.notify('deliver', u.id);
    const o = Q.offersOf(u.id);
    const options = [];
    for (const q of o.ready) options.push({label: `✔ ${q.title}`, kind: 'ready', run: () => W.ui.questWindow(q, 'complete', u)});
    for (const q of o.take) options.push({label: `! ${q.title}`, kind: 'take', run: () => W.ui.questWindow(q, 'offer', u)});
    for (const q of o.busy.filter((x) => x.giver === u.id && x.turn_in === u.id)) options.push({label: `… ${q.title}`, kind: 'busy', run: () => W.ui.questWindow(q, 'progress', u)});
    if (u.trainerOf) options.push({label: 'Train me', kind: 'train', run: () => this.train(u)});
    if (u.id === 'npc_oswin' && W.player.mountKind) options.push({label: 'Show me the paddock', run: () => W.ui.mountWindow(false)});
    let text = this.lineFor(u, 'greeting') || 'Good day.';
    if (!options.length && o.soon.length) text += `\n\n(${o.soon[0].title} — come back when you are level ${o.soon[0].prerequisites.min_level || ''}.)`;
    W.ui.dialog(u, text, options);
  }

  train(u) {
    const W = this.world, P = W.player;
    if (u.trainerOf !== P.cls) return W.ui.dialog(u, this.lineFor(u, 'trainer_other_class') || 'That is not your path. Find your own trainer.', []);
    const c = W.data.class[P.cls];
    const can = c.skills.filter((s) => s.slot > 2 && s.learned_at_level <= P.level && !P.trained.has(s.slot));
    if (!can.length) {
      const next = c.skills.find((s) => s.slot > 2 && !P.trained.has(s.slot));
      return W.ui.dialog(u, (this.lineFor(u, 'trainer_nothing_new') || 'Nothing new yet.') + (next ? `\n\n${next.name} at level ${next.learned_at_level}.` : ''), []);
    }
    for (const s of can) { P.trained.add(s.slot); W.ui.toast(`You learned ${s.name}.`, 'done'); }
    W.audio?.play('level');
    W.ui.refresh();
    W.ui.dialog(u, this.lineFor(u, 'trainer_teach') || 'Like this. Again. Good.', []);
  }
}

function npcColour(n) {
  const h = [...n.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  return ['#7a5a3a', '#4f6a7a', '#6b3f4f', '#55703f', '#8a7240', '#3f4f6b', '#7a3f2f'][h % 7];
}
function turnTo(a, b, k) { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * Math.min(1, k); }

// ---------------------------------------------------------------- objets du monde
const OBJ_LOOK = {
  ob_sky_shard: () => glowing('#bfe7ff', '#5fb6ff', new THREE.OctahedronGeometry(0.25).scale(0.7, 1.6, 0.7)),
  ob_sweetgrass: () => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({color: '#d6b45a'}); for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(0.05, 1.1, 4), m); b.position.set((Math.random() - 0.5) * 0.4, 0.55, (Math.random() - 0.5) * 0.4); b.rotation.z = (Math.random() - 0.5) * 0.4; g.add(b); } const tie = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 6, 12), new THREE.MeshStandardMaterial({color: '#8a3a2a'})); tie.rotation.x = Math.PI / 2; tie.position.y = 0.4; g.add(tie); return g; },
  ob_sixth_chair: () => { const g = new THREE.Group(); const w = new THREE.MeshStandardMaterial({color: '#6b4a2c'}); const seat = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.6), w); seat.position.y = 0.5; g.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.08), w); back.position.set(0, 0.9, -0.27); g.add(back); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), w); l.position.set(x * 0.26, 0.25, z * 0.26); g.add(l); } return g; },
  ob_guild_ledger: () => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.1, 0.5), new THREE.MeshStandardMaterial({color: '#5a3b24'})); st.position.y = 0.55; g.add(st); const book = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.36), new THREE.MeshStandardMaterial({color: '#e9dcc0'})); book.position.y = 1.14; book.rotation.x = -0.25; g.add(book); return g; },
  ob_paddock_gate: () => { const g = new THREE.Group(); const w = new THREE.MeshStandardMaterial({color: '#7a5434'}); for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(3, 0.1, 0.08), w); r.position.y = 0.4 + i * 0.4; g.add(r); } return g; },
  ob_ride_post: () => pennant(), ob_lap_finish: () => pennant('#e6c13a'),
  ob_fountain_bowl: () => new THREE.Group(),
  ob_notice_board: () => new THREE.Group(),
  ob_training_dummy: () => new THREE.Group(),
};
function glowing(c, e, geo) { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: c, emissive: e, emissiveIntensity: 1.5})); m.position.y = 0.3; const g = new THREE.Group(); g.add(m); const l = new THREE.PointLight(e, 2, 5); l.position.y = 0.6; g.add(l); return g; }
function pennant(col = '#3a7fd1') { const g = new THREE.Group(); const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), new THREE.MeshStandardMaterial({color: '#e9e1cc'})); p.position.y = 2; g.add(p); const f = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.6), new THREE.MeshStandardMaterial({color: col, side: THREE.DoubleSide})); f.position.set(0.5, 3.6, 0); g.add(f); return g; }

class Objects {
  constructor(world) {
    this.world = world;
    this.items = [];
    const D = world.data;
    for (const o of D.places.objects) {
      if (!OBJ_LOOK[o.id] || D.place[o.place]?.region !== CHAPTER) continue;
      o.points.forEach((pt, i) => {
        const x = pt.cm[0] / 100, z = pt.cm[1] / 100;
        const mesh = OBJ_LOOK[o.id]();
        mesh.position.set(x, world.groundAt(x, z), z);
        world.scene.add(mesh);
        const item = {def: o, i, x, z, mesh, ready: true, timer: 0};
        mesh.traverse((m) => { m.castShadow = true; m.userData.object = item; });
        mesh.userData.object = item;
        this.items.push(item);
      });
    }
  }

  // visibles seulement quand la quête les demande (pierres du ciel, herbe douce, poteaux du tour à cheval)
  visible(item) {
    const Q = this.world.quests, id = item.def.id;
    if (id === 'ob_sky_shard' || id === 'ob_sweetgrass') return item.ready && !!Q.wants('collect', id);
    if (id === 'ob_ride_post') { const w = Q.wants('ride', id); return !!w && (Q.state[w.q.id].counts[w.o.id] || 0) === item.i; }
    if (id === 'ob_lap_finish') return !!Q.wants('ride', id);
    return true;
  }

  update(dt) {
    const W = this.world, P = W.player;
    for (const it of this.items) {
      if (!it.ready) { it.timer -= dt; if (it.timer <= 0) it.ready = true; }
      it.mesh.visible = this.visible(it);
      if (it.def.id === 'ob_sky_shard' && it.mesh.visible) it.mesh.children[0].rotation.y += dt;
      // le tour à cheval : passer à moins de 6 m d'un poteau, à cheval
      if (it.mesh.visible && (it.def.id === 'ob_ride_post' || it.def.id === 'ob_lap_finish') && P.mounted && Math.hypot(P.pos.x - it.x, P.pos.z - it.z) < 6) {
        W.quests.notify('ride', it.def.id);
        W.audio?.play('pick');
      }
    }
  }

  // Le héros agit sur un objet.
  use(it) {
    const W = this.world, P = W.player, id = it.def.id;
    if (!it.mesh.visible) return;
    if (id === 'ob_sky_shard' || id === 'ob_sweetgrass') {
      P.play('gather', 1.0);
      W.channel('Gathering…', 1.0, () => {
        it.ready = false; it.timer = 30;
        W.giveItem(id === 'ob_sky_shard' ? 'it_sky_shard' : 'it_sweetgrass_bundle', 1);
        W.quests.notify('collect', id);
        W.audio?.play('pick');
      });
    } else if (id === 'ob_sixth_chair') {
      P.pos.x = it.x; P.pos.z = it.z; P.sitting = true; P.dismount();
      W.quests.notify('interact', id);
      W.questHooks.startTale();
    } else if (id === 'ob_guild_ledger') {
      W.ui.guildWindow();
    } else if (id === 'ob_paddock_gate') {
      if (W.quests.wants('choose_mount', id)) W.ui.mountWindow(true);
      else if (P.mountKind) W.ui.mountWindow(false);
      else W.ui.toast('The paddock is shut. Oswin decides who rides.', 'error');
    } else if (id === 'ob_fountain_bowl') {
      P.health = P.maxHealth; W.ui.toast('You drink from the Five Hands Fountain. Cold, and good.');
    } else if (id === 'ob_notice_board') {
      W.ui.toast('The notices are for another day. (The board is not in this chapter yet.)');
    }
  }

  nextPoint(id) {
    const P = this.world.player;
    const list = this.items.filter((it) => it.def.id === id && this.visible(it));
    list.sort((a, b) => Math.hypot(a.x - P.pos.x, a.z - P.pos.z) - Math.hypot(b.x - P.pos.x, b.z - P.pos.z));
    return list[0] ? {x: list[0].x, z: list[0].z} : null;
  }
}

// ---------------------------------------------------------------- mécanismes de quêtes
export class QuestHooks {
  constructor(world) { this.world = world; this.tale = null; this.lamb = null; }

  onStep(q, step) {
    const W = this.world;
    if (q.id === 'q_home_before_dark' && step === 0) this.spawnLamb();
  }

  onComplete(q) {
    const W = this.world;
    if (q.id === 'q_a_banner_to_stand_under') W.ui.refresh();
    if (q.id === 'q_home_before_dark' && this.lamb) { const l = this.lamb; l.escort = false; l.home = {x: l.pos.x, z: l.pos.z, r: 15}; this.lamb = null; }
    if (q.id === 'q_word_for_highcrown') W.ui.banner('Chapter 1 complete');
  }

  startTale() {
    const W = this.world, scene = W.data.scene.sc_sixth_chair_tale;
    if (!W.quests.wants('listen', 'sc_sixth_chair_tale') && !W.quests.wants('interact', 'ob_sixth_chair')) return;
    this.tale = {i: 0, t: 1.5, scene};
  }

  spawnLamb() {
    const W = this.world, def = W.data.creature.cr_lost_lamb, pl = W.data.place.pl_low_wood_edge;
    if (this.lamb && !this.lamb.dead) return;
    const lamb = W.creatures.spawn(def, {x: pl.cm[0] / 100, z: pl.cm[1] / 100, r: 4}, {hostile: false, attackable: false, name: 'Lost Lamb'});
    lamb.noRespawn = true; lamb.escort = 'waiting';
    this.lamb = lamb;
    this.ambushes = [0.25, 0.55, 0.85];
  }

  update(dt) {
    const W = this.world, P = W.player;
    // le conte de la Sixième Chaise
    if (this.tale) {
      if (!P.sitting) { this.tale.t = 2; return; }      // se lever met le conte en pause
      this.tale.t -= dt;
      if (this.tale.t <= 0) {
        const l = this.tale.scene.lines[this.tale.i];
        if (!l) { this.tale = null; W.quests.notify('listen', 'sc_sixth_chair_tale'); return; }
        const u = W.npcs.units[l.speaker];
        if (u) W.ui.bubble(u, l.text, 7);
        W.ui.subtitle(`${W.data.npc[l.speaker]?.name}: ${l.text}`);
        this.tale.i++; this.tale.t = 7.5;
      }
    }
    // l'agneau perdu
    const lamb = this.lamb;
    if (lamb) {
      if (lamb.dead) {
        W.ui.toast('The lamb is lost. It runs back to the wood.', 'error');
        const st = W.quests.state.q_home_before_dark; if (st) { st.step = 0; st.counts = {}; }
        this.lamb = null; setTimeout(() => this.spawnLamb(), 3000); return;
      }
      const d = lamb.distTo(P);
      if (lamb.escort === 'waiting') {
        lamb.speed = 0;
        if (d < 4) { W.ui.toast('The lamb looks at you, then follows.'); lamb.escort = 'follow'; W.quests.notify('interact', 'cr_lost_lamb'); }
      } else if (lamb.escort === 'follow') {
        const home = W.data.place.pl_pasture, hx = home.cm[0] / 100, hz = home.cm[1] / 100;
        if (d > 40 || P.mounted) { lamb.speed = 0; if (Math.random() < dt * 0.2) W.ui.bubble(lamb, 'Baa!', 2); }
        else lamb.steer(P.pos.x, P.pos.z, 4.2, dt, 2.5);
        const start = W.data.place.pl_low_wood_edge, total = Math.hypot(hx - start.cm[0] / 100, hz - start.cm[1] / 100);
        const done = 1 - Math.hypot(hx - lamb.pos.x, hz - lamb.pos.z) / total;
        if (this.ambushes.length && done > this.ambushes[0] && !(this.wolves || []).some((w) => !w.dead)) {
          this.ambushes.shift();
          const wolf = W.data.creature.cr_grey_wolf;
          this.wolves = [0, 1].map((k) => {
            const a = Math.random() * 6.28, w = W.creatures.spawn(wolf, {x: lamb.pos.x + Math.cos(a) * 22, z: lamb.pos.z + Math.sin(a) * 22, r: 3}, {level: 2});
            w.noRespawn = true; w.threat = lamb; w.home = {x: lamb.pos.x, z: lamb.pos.z, r: 60};
            return w;
          });
          W.ui.toast('Wolves! Keep them off the lamb.', 'warn');
          W.audio?.play('howl');
        }
        if (Math.hypot(hx - lamb.pos.x, hz - lamb.pos.z) < (home.radius_cm || 3000) / 100 * 0.6) {
          lamb.escort = 'home';
          W.quests.notify('escort', 'cr_lost_lamb');
        }
      } else lamb.speed = 0;
      lamb.attackable = !!(this.wolves || []).some((w) => !w.dead && w.threat === lamb) && false;
    }
  }
}

export {TRAINER_CLASS, MOUNT_LOOK};

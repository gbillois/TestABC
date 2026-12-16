// Créatures : apparitions (creatures.json), comportements (passif, craintif, territorial, hostile), coups et capacités.
import * as THREE from 'three';
import {Unit} from './unit.js';
import {ring} from './combat.js';

const LOOK = {
  cr_meadow_horse: {beast: 'horse', cols: ['#7a4a2a', '#b08a52', '#9a9a96']},
  cr_dapple_stag: {beast: 'stag'}, cr_pale_hind: {beast: 'stag', col: '#c9b08a', scale: 0.85}, cr_wild_white_stag: {beast: 'stag', col: '#eeeae0', scale: 1.2},
  cr_furrow_boar: {beast: 'boar'}, cr_furrowling: {beast: 'piglet'}, cr_grandmother_tusk: {beast: 'boar', scale: 1.5, col: '#6e5a4a'},
  cr_cliff_wyrmling: {beast: 'wyrm'}, cr_old_brasscrest: {beast: 'wyrm', scale: 1.6, col: '#c79a3a'},
  cr_shade_lizard: {beast: 'lizard'}, cr_wild_rift_strider: {beast: 'horse', col: '#6f6a62', scale: 1.5}, cr_cragback: {beast: 'horse', col: '#5d5850', scale: 2.4},
  cr_driftstone: {beast: 'driftstone'}, cr_greater_driftstone: {beast: 'driftstone', scale: 1.6},
  cr_glade_sheep: {beast: 'sheep'}, cr_lost_lamb: {beast: 'sheep', scale: 0.6}, cr_grey_wolf: {beast: 'wolf'},
  cr_tame_hind: {beast: 'stag', col: '#c9b08a', scale: 0.85}, cr_clover: {beast: 'sheep', col: '#f0e8d8'}, cr_bramble_ewe: {beast: 'sheep'},
};
// Apparitions de ce chapitre : tout ce qui vit à moins de ~1,1 km de la place du village.
const NEAR = {x: -1375, z: 525, r: 1100};

export class Creatures {
  constructor(world) {
    this.world = world;
    this.list = [];
    const D = world.data;
    for (const c of D.creatures.creatures) {
      if (!LOOK[c.id] || c.id === 'cr_lost_lamb') continue;
      for (const sp of c.spawns || []) {
        if (!sp.cm) continue;
        const x = sp.cm[0] / 100, z = sp.cm[1] / 100;
        if (Math.hypot(x - NEAR.x, z - NEAR.z) > NEAR.r) continue;
        for (let i = 0; i < (sp.count || 1); i++) this.spawn(c, {x, z, r: (sp.radius_cm || 2000) / 100});
      }
    }
  }

  spawn(c, home, opts = {}) {
    const L = LOOK[c.id] || {beast: 'boar'};
    const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * home.r * 0.8;
    let x = home.x + Math.cos(a) * d, z = home.z + Math.sin(a) * d;
    if (!this.world.walkable(x, z)) { x = home.x; z = home.z; }
    const hostile = c.behaviour === 'hostile' || c.behaviour === 'territorial';
    const u = new Unit(this.world, {
      kind: 'creature', id: c.id, name: c.name, level: c.level, beast: L.beast, scale: L.scale || 1,
      colour: L.cols ? L.cols[(Math.random() * L.cols.length) | 0] : L.col, x, z, hostile, attackable: true,
      maxHealth: c.health, radius: 0.7 * (L.scale || 1), ...opts,
    });
    u.def = c; u.home = home; u.xp = c.xp; u.state = 'idle'; u.timer = Math.random() * 4;
    u.yaw = Math.random() * 6.28; u.attackTimer = 0; u.abilityTimer = 4 + Math.random() * 4;
    this.world.units.push(u);
    this.list.push(u);
    return u;
  }

  update(dt) {
    const W = this.world, P = W.player;
    for (const u of this.list) {
      if (u.dead) {
        u.deadFor = (u.deadFor || 0) + dt;
        if (u.deadFor > 25 && !u.removed) { u.removed = true; u.remove(); }
        if (u.deadFor > (u.def.respawn_s || 60) && !u.noRespawn) this.respawn(u);
        continue;
      }
      if (u.escort) continue;     // l'agneau est mené par la quête
      const c = u.def;
      const foe = u.threat && !u.threat.dead ? u.threat : null;
      const dHome = Math.hypot(u.pos.x - u.home.x, u.pos.z - u.home.z);
      // devenir agressif
      if (!foe && !P.dead && u.hostile && c.behaviour === 'hostile' && u.distTo(P) < 14) u.threat = P;
      if (!foe && !P.dead && c.behaviour === 'territorial' && u.distTo(P) < 6 + c.level) u.threat = P;
      for (const a of W.adventurers?.fighting || []) if (!u.threat && a.target === u) u.threat = a;
      if (u.threat && (u.threat.dead || dHome > u.home.r + 45)) { u.threat = null; u.state = 'leash'; }
      if (u.state === 'leash') {
        u.health = Math.min(u.maxHealth, u.health + u.maxHealth * dt);
        if (u.steer(u.home.x, u.home.z, 9, dt, 2)) u.state = 'idle';
        continue;
      }
      if (u.threat) {
        if (!c.attack) {   // une bête sans attaque fuit
          const t = u.threat, dx = u.pos.x - t.pos.x, dz = u.pos.z - t.pos.z, l = Math.hypot(dx, dz) || 1;
          u.steer(u.pos.x + (dx / l) * 6, u.pos.z + (dz / l) * 6, (c.speeds?.run_cm_s || 700) / 100, dt, 0.1);
          if (l > 30) u.threat = null;
          continue;
        }
        this.fight(u, u.threat, dt);
        continue;
      }
      if (c.behaviour === 'skittish' && u.distTo(P) < 12 && !P.dead) {
        const dx = u.pos.x - P.pos.x, dz = u.pos.z - P.pos.z, l = Math.hypot(dx, dz) || 1;
        u.steer(u.pos.x + (dx / l) * 5, u.pos.z + (dz / l) * 5, 6, dt, 0.1);
        continue;
      }
      // flânerie
      u.timer -= dt;
      if (u.goal) {
        if (u.steer(u.goal.x, u.goal.z, (c.speeds?.walk_cm_s || 150) / 100, dt, 0.4) || u.timer < -8) { u.goal = null; u.timer = 3 + Math.random() * 6; }
      } else {
        u.speed = 0;
        if (!u.action && Math.random() < dt * 0.3 && ['horse', 'sheep', 'stag', 'boar', 'piglet'].includes(u.beast)) u.play('graze', 2.5);
        if (u.timer <= 0) {
          const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * u.home.r;
          const gx = u.home.x + Math.cos(a) * r, gz = u.home.z + Math.sin(a) * r;
          if (W.walkable(gx, gz)) u.goal = {x: gx, z: gz};
          u.timer = 4;
        }
      }
    }
  }

  fight(u, t, dt) {
    const c = u.def, A = c.attack, W = this.world;
    const range = A.range_cm / 100 + t.radius;
    if (u.telling) {      // signe annonciateur d'une capacité
      u.telling.t -= dt; u.speed = 0;
      if (u.telling.t <= 0) { const ab = u.telling.ab; u.telling = null; this.ability(u, t, ab); }
      return;
    }
    u.abilityTimer -= dt;
    if (u.abilityTimer <= 0 && A.abilities?.length && u.canAct) {
      const ab = W.data.creatures.abilities.find((x) => x.id === A.abilities[(Math.random() * A.abilities.length) | 0]);
      u.abilityTimer = 8 + Math.random() * 5;
      if (ab) {
        u.telling = {ab, t: ab.tell_s || 0.6};
        u.faceTo(t.pos.x, t.pos.z);
        W.combat.fx.push(ring(W, u.pos, 1.6, '#ff9a4a', ab.tell_s || 0.6));
        if (t === W.player) W.ui.toast(`${u.name} ${ab.tell}`, 'warn');
        return;
      }
    }
    const d = u.distTo(t);
    if (d > range) { u.steer(t.pos.x, t.pos.z, (c.speeds?.run_cm_s || 600) / 100 * 0.8, dt, range * 0.8); return; }
    u.speed = 0; u.faceTo(t.pos.x, t.pos.z);
    u.attackTimer -= dt;
    if (u.attackTimer <= 0 && u.canAct) {
      u.attackTimer = A.interval_s;
      u.play('attack', 0.5);
      if (A.range_cm > 600) W.combat.projectiles.push(shard(W, u, t, () => W.combat.hit(u, t, rnd(A.damage))));
      else W.combat.hit(u, t, rnd(A.damage));
    }
  }

  ability(u, t, ab) {
    const W = this.world, A = u.def.attack;
    const big = [A.damage[0] * 1.8, A.damage[1] * 1.8];
    if (/rush|lunge|stamp/.test(ab.id)) {
      const dx = t.pos.x - u.pos.x, dz = t.pos.z - u.pos.z, l = Math.hypot(dx, dz) || 1, go = Math.min(8, l + 1);
      const ex = u.pos.x + (dx / l) * go, ez = u.pos.z + (dz / l) * go;
      W.combat.dash(u, ex, ez, 0.35);
      setTimeout(() => { if (!u.dead && !t.dead && Math.hypot(t.pos.x - ex, t.pos.z - ez) < 2.4) W.combat.hit(u, t, rnd(big)); }, 350);
    } else if (/toss|spit|shot/.test(ab.id)) {
      W.combat.projectiles.push(shard(W, u, t, () => W.combat.hit(u, t, rnd(big))));
    } else {
      W.combat.fx.push(ring(W, u.pos, 3, '#ff7a3a'));
      if (u.distTo(t) < 3.5) W.combat.hit(u, t, rnd(big));
    }
  }

  respawn(u) {
    const i = this.list.indexOf(u);
    if (!u.removed) u.remove();
    this.world.units = this.world.units.filter((x) => x !== u);
    this.list.splice(i, 1);
    this.spawn(u.def, u.home);
  }
}

const rnd = ([a, b]) => a + Math.random() * (b - a);

function shard(W, from, to, onHit) {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshStandardMaterial({color: '#bfe7ff', emissive: '#5fb6ff', emissiveIntensity: 1.2}));
  m.position.copy(from.pos).add(new THREE.Vector3(0, from.height * 0.7, 0)); W.scene.add(m);
  return {done: false, update(dt) {
    const tg = to.pos.clone().add(new THREE.Vector3(0, to.height * 0.6, 0)), d = tg.clone().sub(m.position), l = d.length();
    m.rotation.x += dt * 8; m.rotation.y += dt * 6;
    if (l < 18 * dt || to.dead) { this.done = true; W.scene.remove(m); if (!to.dead) onHit(); return; }
    m.position.addScaledVector(d.normalize(), 18 * dt);
  }};
}

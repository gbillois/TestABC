// Une « unité » : tout ce qui vit dans le monde (héros, PNJ, aventuriers simulés, créatures).
import * as THREE from 'three';
import {makeHumanoid, makeBeast, poseHumanoid, poseBeast, makeLabel, makeMark} from './body.js';

let nextId = 1;

export class Unit {
  constructor(world, opts) {
    this.uid = nextId++;
    this.world = world;
    Object.assign(this, {
      id: null, name: '?', kind: 'npc',        // 'player' | 'npc' | 'adventurer' | 'creature'
      race: 'human', cls: 'npc', level: 1, sex: 'female',
      hostile: false, attackable: false, title: '',
      speed: 0, yaw: 0, radius: 0.45,
    }, opts);
    this.pos = new THREE.Vector3(opts.x || 0, 0, opts.z || 0);
    this.pos.y = world.groundAt(this.pos.x, this.pos.z);
    this.vel = new THREE.Vector3();
    this.maxHealth = this.maxHealth || 100;
    this.health = this.maxHealth;
    this.dead = false;
    this.action = null;           // geste en cours {kind, t, dur}
    this.effects = [];            // étourdi, ralenti, enraciné, bouclier…
    this.cooldowns = {};
    this.cast = null;             // sort en préparation
    this.threat = null;           // qui on attaque
    this.object = new THREE.Group();
    this.body = this.beast ? makeBeast(this.beast, {scale: this.scale || 1, col: this.colour}) : makeHumanoid({race: this.race, cls: this.cls, tint: this.colour, scale: this.scale || 1});
    this.object.add(this.body);
    this.height = this.beast ? (this.beast === 'horse' ? 2.2 : this.beast === 'driftstone' ? 1.8 : 1.3) * (this.scale || 1) : this.body.userData.rig.H;
    if (this.kind !== 'player') {
      const col = this.hostile ? '#ff6a4a' : this.kind === 'creature' ? '#ffd97a' : this.kind === 'adventurer' ? '#a8d8ff' : '#9cff8a';
      this.label = makeLabel(this.name, this.title, col);
      this.label.position.y = this.height + 0.45;
      this.object.add(this.label);
    }
    this.mark = makeMark();
    this.mark.position.y = this.height + 1.15;
    this.object.add(this.mark);
    this.object.position.copy(this.pos);
    this.object.userData.unit = this;
    this.object.traverse((o) => { o.userData.unit = this; });
    world.scene.add(this.object);
  }

  has(effect) { return this.effects.some((e) => e.kind === effect); }
  get canAct() { return !this.dead && !this.has('stun'); }
  get canMove() { return !this.dead && !this.has('stun') && !this.has('root'); }
  moveFactor() { return this.effects.reduce((f, e) => (e.kind === 'slow' ? f * e.amount : f), 1); }

  play(kind, dur = 0.5, extra = {}) { this.action = {kind, t: 0, dur, ...extra}; }

  faceTo(x, z) { this.yaw = Math.atan2(x - this.pos.x, z - this.pos.z); }
  distTo(u) { return Math.hypot(u.pos.x - this.pos.x, u.pos.z - this.pos.z); }

  // Avance vers (x, z) à la vitesse donnée ; renvoie vrai une fois arrivé.
  steer(x, z, v, dt, stopAt = 0.3) {
    const dx = x - this.pos.x, dz = z - this.pos.z, d = Math.hypot(dx, dz);
    if (d <= stopAt) { this.speed = 0; return true; }
    if (!this.canMove) { this.speed = 0; return false; }
    const step = Math.min(d - stopAt * 0.5, v * this.moveFactor() * dt);
    this.pos.x += (dx / d) * step; this.pos.z += (dz / d) * step;
    const want = Math.atan2(dx, dz);
    this.yaw = turn(this.yaw, want, dt * 8);
    this.speed = step / dt;
    return false;
  }

  update(dt) {
    for (const e of this.effects) e.left -= dt;
    this.effects = this.effects.filter((e) => e.left > 0);
    for (const k in this.cooldowns) this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
    if (this.action) { this.action.t += dt / this.action.dur; if (this.action.t >= 1) this.action = null; }
    if (!this.flying) this.pos.y = this.world.groundAt(this.pos.x, this.pos.z, this);
    this.object.position.copy(this.pos);
    this.object.rotation.y = this.yaw;
    if (this.dead) {
      this.body.rotation.z = THREE.MathUtils.lerp(this.body.rotation.z, Math.PI / 2, Math.min(1, dt * 6));
      this.body.position.y = THREE.MathUtils.lerp(this.body.position.y, this.beast ? 0 : 0.25, Math.min(1, dt * 6));
      return;
    }
    this.body.rotation.z = 0; this.body.position.y = 0;
    if (this.beast) poseBeast(this.body, dt, this.speed, this.action);
    else poseHumanoid(this.body, dt, this.speed, this.action || (this.cast ? {kind: this.cast.anim, t: this.cast.t / this.cast.dur} : null), this.sitting);
  }

  remove() { this.world.scene.remove(this.object); }
}

export function turn(a, b, k) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return a + d * Math.min(1, k);
}

// Le héros : déplacement (clavier, souris, joystick), saut, monture, ciblage, compétences.
import * as THREE from 'three';
import {Unit, turn} from './unit.js';
import {makeMount, poseBeast} from './body.js';

const RUN = 7, BACK = 4, MOUNTED = 15, JUMP = 5.2, G = 16;

export class Player extends Unit {
  constructor(world, hero) {
    super(world, {kind: 'player', name: hero.name, race: hero.race, cls: hero.cls, sex: hero.sex, colour: hero.colour, x: hero.x, z: hero.z, attackable: false});
    this.xp = 0; this.silver = 0; this.bag = {};
    this.trained = new Set();
    this.vy = 0; this.airborne = false;
    this.mounted = false; this.mountKind = null; this.mount = null;
    this.target = null;
    this.camYaw = hero.yaw || 0;
    this.level = 1;
    this.maxHealth = world.combat.maxHealthFor(1, this.cls);
    this.health = this.maxHealth;
    this.crit = world.data.race[this.race]?.trait?.crit_chance_add || 0;
    this.outOfCombat = 99;
  }

  setMount(kind) {
    if (this.mount) { this.object.remove(this.mount); this.mount = null; }
    this.mountKind = kind;
  }

  toggleMount() {
    if (!this.mountKind) return this.world.ui.toast('You have no mount yet. Oswin at the stable can help.', 'error');
    if (this.mounted) { this.dismount(); return; }
    if (this.outOfCombat < 3) return this.world.ui.toast('Not while fighting.', 'error');
    const m = MOUNT_LOOK[this.mountKind] || MOUNT_LOOK.mount_riding_horse;
    this.mount = makeMount(m.beast, m.col);
    this.mount.rotation.y = 0;
    this.object.add(this.mount);
    this.mounted = true;
    this.body.position.y = this.mount.userData.seat - 0.55;
    this.world.audio?.play('mount');
  }
  dismount() {
    if (!this.mounted) return;
    this.mounted = false;
    if (this.mount) this.object.remove(this.mount);
    this.mount = null;
    this.body.position.y = 0;
  }

  control(dt, input, camera) {
    const W = this.world;
    this.outOfCombat += dt;
    if (this.dead) return;
    // regénération hors combat
    if (this.outOfCombat > 5) this.health = Math.min(this.maxHealth, this.health + this.maxHealth * 0.04 * dt);
    let f = 0, s = 0;
    if (input.down('KeyW', 'ArrowUp')) f += 1;
    if (input.down('KeyS', 'ArrowDown')) f -= 1;
    if (input.down('KeyA')) s += 1;
    if (input.down('KeyD')) s -= 1;
    if (input.down('KeyQ')) s += 1;
    if (input.down('KeyE')) s -= 1;
    if (input.mouse.left && input.mouse.right) f = Math.max(f, 1);
    if (input.stick.x || input.stick.y) { f = -input.stick.y; s = -input.stick.x; }
    const turnKeys = (input.down('ArrowLeft') ? 1 : 0) - (input.down('ArrowRight') ? 1 : 0);
    this.camYaw += turnKeys * dt * 2.4;
    const moving = Math.hypot(f, s) > 0.1;
    if (moving && this.sitting) { this.sitting = false; W.onStand?.(); }
    if (moving && this.cast && !this.cast.skill.power.channel) { this.cast = null; W.ui.toast('Interrupted.', 'error'); }
    if (moving && this.canMove) {
      const a = Math.atan2(s, f) + this.camYaw;
      const v = (this.mounted ? MOUNTED : f < 0 && Math.abs(s) < 0.3 ? BACK : RUN) * Math.min(1, Math.hypot(f, s)) * this.moveFactor();
      const nx = this.pos.x + Math.sin(a) * v * dt, nz = this.pos.z + Math.cos(a) * v * dt;
      const ok = W.walkable(nx, nz, this);
      if (ok) { this.pos.x = nx; this.pos.z = nz; }
      else if (W.walkable(nx, this.pos.z, this)) this.pos.x = nx;
      else if (W.walkable(this.pos.x, nz, this)) this.pos.z = nz;
      this.yaw = turn(this.yaw, f < 0 && Math.abs(s) < 0.3 ? this.camYaw : a, dt * 12);
      this.speed = v;
    } else this.speed = 0;
    // saut
    if (input.hit('Space') && !this.airborne && this.canMove) { this.vy = JUMP; this.airborne = true; this.sitting = false; }
    const ground = W.groundAt(this.pos.x, this.pos.z, this);
    if (this.airborne) {
      this.vy -= G * dt; this.pos.y += this.vy * dt;
      if (this.pos.y <= ground) { this.pos.y = ground; this.airborne = false; this.vy = 0; }
    } else if (ground < this.pos.y - 1.2) { this.airborne = true; this.vy = 0; }
    else this.pos.y = ground;
    this.flying = this.airborne;
    if (this.mount) poseBeast(this.mount, dt, this.speed);
  }

  update(dt) {
    super.update(dt);
    if (this.mounted && this.body.userData.rig) {
      // à cheval : jambes écartées, plus de balancement
      const r = this.body.userData.rig;
      r.legL.rotation.x = r.legR.rotation.x = -0.9; r.legL.rotation.z = 0.5; r.legR.rotation.z = -0.5;
      r.legL.userData.lower.rotation.x = r.legR.userData.lower.rotation.x = 1.2;
      r.hips.position.y = 0.95 * r.k;
      if (!this.action) { r.armL.rotation.x = r.armR.rotation.x = -0.7; }
    }
  }

  levelUp() {
    const L = this.world.data.classes.levels;
    while (this.level < L.zone_top_level && this.xp >= L.xp_to_next[this.level - 1]) {
      this.xp -= L.xp_to_next[this.level - 1];
      this.level++;
      this.maxHealth = this.world.combat.maxHealthFor(this.level, this.cls);
      this.health = this.maxHealth;
      this.world.ui.banner(`Level ${this.level}!`);
      this.world.audio?.play('level');
      this.world.combat.fx.push(levelGlow(this.world, this.pos));
      const c = this.world.data.class[this.cls];
      const s = c.skills.find((k) => k.learned_at_level === this.level && k.slot > 2);
      if (s) this.world.ui.toast(`Your trainer at the Yard can now teach you ${s.name}.`);
    }
  }
}

export const MOUNT_LOOK = {
  mount_riding_horse: {beast: 'horse', col: '#7a4a2a', name: 'Riding Horse'},
  mount_white_stag: {beast: 'stag', col: '#eeeae0', name: 'White Stag'},
  mount_war_boar: {beast: 'boar', col: '#4e3a2c', name: 'War Boar'},
  mount_wyrmling: {beast: 'wyrm', col: '#b0743c', name: 'Wyrmling'},
  mount_dusk_lizard: {beast: 'lizard', col: '#3c4740', name: 'Dusk Lizard'},
  mount_rift_strider: {beast: 'horse', col: '#6f6a62', name: 'Rift Strider'},
};

function levelGlow(W, at) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 6, 24, 1, true), new THREE.MeshBasicMaterial({color: '#ffe38a', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false}));
  m.position.copy(at).add(new THREE.Vector3(0, 3, 0)); W.scene.add(m);
  let t = 0;
  return {done: false, update(dt) { t += dt; m.position.copy(W.player.pos).add(new THREE.Vector3(0, 3, 0)); m.material.opacity = 0.6 * (1 - t / 1.6); m.scale.x = m.scale.z = 1 + t * 0.4; if (t > 1.6) { this.done = true; W.scene.remove(m); } }};
}

// Combats : compétences des cinq classes (classes.json), coups des créatures (creatures.json), effets visibles.
import * as THREE from 'three';

const rnd = ([a, b]) => a + Math.random() * (b - a);

export class Combat {
  constructor(world) {
    this.world = world;
    this.fx = [];
    this.projectiles = [];
    this.areas = [];
    this.levels = world.data.classes.levels;
    this.gcd = world.data.classes.global_cooldown_s;
  }

  maxHealthFor(level, cls) {
    const L = this.levels, c = this.world.data.class[cls];
    return Math.round((L.health_at_level_1 + L.health_per_level * (level - 1)) * (1 + (c?.health_bonus || 0)));
  }
  power(u) { return 1 + this.levels.power_per_level * (u.level - 1); }

  skillsOf(u) {
    const c = this.world.data.class[u.cls];
    return c ? c.skills.filter((s) => s.learned_at_level <= u.level && (s.slot <= 2 || u.trained?.has(s.slot))) : [];
  }

  // Peut-on lancer cette compétence maintenant ? Renvoie un message d'erreur ou null.
  check(u, s, target) {
    if (!u.canAct) return 'You cannot act right now.';
    if (u.cast) return 'You are busy.';
    if ((u.cooldowns[s.id] || 0) > 0) return `${s.name} is not ready yet.`;
    if ((u.cooldowns.gcd || 0) > 0 && s.cooldown_s >= 0) return 'Not ready yet.';
    if (['enemy'].includes(s.target)) {
      if (!target || target.dead || !target.attackable) return 'You need a target.';
      const d = u.distTo(target);
      if (d > s.range_cm / 100 + target.radius + 0.6) return 'Out of range.';
      if (s.min_range_cm && d < s.min_range_cm / 100) return 'Too close.';
    }
    if (s.target === 'ground' && (!target || !target.attackable)) return 'You need a target.';
    return null;
  }

  use(u, s, target) {
    const err = this.check(u, s, target);
    if (err) return err;
    if (s.target === 'enemy' || s.target === 'ground') u.faceTo(target.pos.x, target.pos.z);
    u.cooldowns.gcd = this.gcd;
    const anim = animFor(u.cls, s);
    if (s.cast_time_s > 0) {
      u.cast = {skill: s, target, t: 0, dur: s.cast_time_s, anim};
      return null;
    }
    this.resolve(u, s, target, anim);
    return null;
  }

  // Termine les sorts en préparation (appelé à chaque image pour chaque unité).
  tickCast(u, dt) {
    if (!u.cast) return;
    if (!u.canAct || (u.cast.target && u.cast.target.dead && u.cast.skill.target === 'enemy')) { u.cast = null; return; }
    if (u.speed > 0.5 && !u.cast.skill.power.channel) { u.cast = null; this.world.say?.(u, 'Interrupted.'); return; }
    u.cast.t += dt;
    if (u.cast.skill.power.channel && u.cast.t > (u.cast.skill.power.lead_in_s || 0)) {
      const hits = u.cast.skill.power.hits, every = (u.cast.dur - (u.cast.skill.power.lead_in_s || 0)) / hits;
      u.cast.done = u.cast.done || 0;
      while (u.cast.done < hits && u.cast.t >= (u.cast.skill.power.lead_in_s || 0) + every * (u.cast.done + 1)) {
        u.cast.done++;
        u.play('swing', 0.25, {both: u.cast.done % 2 === 0});
        if (u.cast.target && !u.cast.target.dead) this.hit(u, u.cast.target, rnd(u.cast.skill.power.damage), u.cast.skill);
      }
    }
    if (u.cast.t >= u.cast.dur) {
      const {skill, target, anim} = u.cast;
      u.cast = null;
      if (!skill.power.channel) this.resolve(u, skill, target, anim);
      u.cooldowns[skill.id] = skill.cooldown_s;
    }
  }

  resolve(u, s, target, anim) {
    const P = s.power, W = this.world;
    if (!s.power.channel) u.cooldowns[s.id] = s.cooldown_s;
    if (anim === 'swing') u.play('swing', 0.4, {both: u.cls === 'cl_skirmisher'});
    else if (anim === 'shoot') u.play('shoot', 0.45);
    else u.play('cast', 0.5);
    switch (s.target) {
      case 'enemy': {
        if (s.id === 'sk_shield_rush' || P.move === 'through target, ends behind it') {
          const dx = target.pos.x - u.pos.x, dz = target.pos.z - u.pos.z, d = Math.hypot(dx, dz) || 1;
          const past = s.id === 'sk_shield_rush' ? -1.2 : 1.5;
          this.dash(u, target.pos.x + (dx / d) * past, target.pos.z + (dz / d) * past, 0.25);
          this.fx.push(dust(W, u.pos));
        }
        if (anim === 'shoot' || ['sk_rune_bolt', 'sk_dawn_spark'].includes(s.id)) {
          this.projectiles.push(projectile(W, u, target, s, anim === 'shoot' ? '#e8dcc0' : s.id === 'sk_dawn_spark' ? '#ffd56a' : '#7cc7ff', () => this.applyEnemy(u, target, s)));
        } else if (s.id === 'sk_falling_shard') {
          this.fx.push(fallingShard(W, target.pos, () => {
            for (const v of W.enemiesNear(u, target.pos, (P.radius_cm || 300) / 100)) this.hit(u, v, rnd(P.damage), s);
          }));
        } else this.applyEnemy(u, target, s);
        break;
      }
      case 'cone': {
        const fwd = new THREE.Vector2(Math.sin(u.yaw), Math.cos(u.yaw));
        let n = 0;
        for (const v of W.enemiesNear(u, u.pos, s.range_cm / 100)) {
          const to = new THREE.Vector2(v.pos.x - u.pos.x, v.pos.z - u.pos.z).normalize();
          if (fwd.dot(to) > Math.cos(THREE.MathUtils.degToRad(P.cone_deg / 2)) && n++ < P.max_targets) {
            this.projectiles.push(projectile(W, u, v, s, '#e8dcc0', () => this.hit(u, v, rnd(P.damage), s)));
          }
        }
        break;
      }
      case 'self_area': {
        this.fx.push(ring(W, u.pos, P.radius_cm / 100, '#9fd0ff'));
        for (const v of W.enemiesNear(u, u.pos, P.radius_cm / 100)) {
          this.hit(u, v, rnd(P.damage), s);
          if (P.knockback_cm) this.push(v, u.pos, P.knockback_cm / 100);
        }
        break;
      }
      case 'self': {
        if (P.move_cm) {
          const back = P.move_cm / 100;
          this.dash(u, u.pos.x + Math.sin(u.yaw) * back, u.pos.z + Math.cos(u.yaw) * back, 0.3);
          this.fx.push(dust(W, u.pos));
        }
        if (P.damage_taken_multiplier) { u.effects.push({kind: 'guard', amount: P.damage_taken_multiplier, left: P.duration_s}); this.fx.push(ring(W, u.pos, 1.4, '#ffffff')); }
        break;
      }
      case 'ally_or_self': {
        const who = target && !target.hostile && !target.dead && target.kind !== 'creature' ? target : u;
        if (P.heal) this.heal(u, who, rnd(P.heal));
        if (P.absorb) { who.effects.push({kind: 'absorb', amount: P.absorb, left: P.duration_s}); this.fx.push(ring(W, who.pos, 1.2, '#ffe9a0')); }
        break;
      }
      case 'ground': {
        const at = target.pos.clone();
        this.fx.push(ring(W, at, P.radius_cm / 100, '#ffe9a0', P.duration_s));
        this.areas.push({by: u, at, r: P.radius_cm / 100, left: P.duration_s, tick: 1, P, s});
        break;
      }
    }
  }

  applyEnemy(u, target, s) {
    const P = s.power;
    const hits = P.hits && !P.channel ? P.hits : 1;
    for (let i = 0; i < hits; i++) this.hit(u, target, rnd(P.damage), s);
    if (P.stun_s) target.effects.push({kind: 'stun', left: P.stun_s});
    if (P.root_s) { target.effects.push({kind: 'root', left: P.root_s}); this.fx.push(ring(this.world, target.pos, 1.2, '#a58f6a', P.root_s)); }
    if (P.slow) target.effects.push({kind: 'slow', amount: P.slow, left: P.slow_s});
  }

  dash(u, x, z, dur) { u.dash = {x0: u.pos.x, z0: u.pos.z, x, z, t: 0, dur}; }
  push(v, from, dist) {
    const dx = v.pos.x - from.x, dz = v.pos.z - from.z, d = Math.hypot(dx, dz) || 1;
    this.dash(v, v.pos.x + (dx / d) * dist, v.pos.z + (dz / d) * dist, 0.25);
  }

  hit(by, v, amount, s = null) {
    if (v.dead) return;
    let dmg = amount * this.power(by);
    const crit = Math.random() < 0.05 + (by.crit || 0);
    if (crit) dmg *= 1.5;
    for (const e of v.effects) if (e.kind === 'guard') dmg *= e.amount;
    for (const e of v.effects) if (e.kind === 'absorb' && dmg > 0) { const a = Math.min(e.amount, dmg); e.amount -= a; dmg -= a; if (e.amount <= 0) e.left = 0; }
    dmg = Math.max(0, Math.round(dmg));
    v.health -= dmg;
    v.play('hit', 0.25);
    this.world.onDamage?.(by, v, dmg, crit, s);
    if (!v.threat && v !== by) v.threat = by;
    if (v.health <= 0) { v.health = 0; v.dead = true; v.cast = null; this.world.onKill?.(by, v); }
  }

  heal(by, v, amount) {
    const h = Math.round(amount * this.power(by));
    v.health = Math.min(v.maxHealth, v.health + h);
    this.fx.push(ring(this.world, v.pos, 1, '#fff2a8'));
    this.world.onHeal?.(by, v, h);
  }

  killXp(player, creature) {
    const gap = creature.level - player.level, K = this.levels.kill_xp;
    const share = gap >= 0 ? 1 + Math.min(gap, K.above_most_levels) * K.above_per_level : Math.max(0, 1 + gap / K.below_zero_at);
    return Math.round((creature.xp || 5) * share);
  }

  update(dt) {
    const W = this.world;
    for (const u of W.units) {
      if (u.dash) {
        u.dash.t += dt / u.dash.dur;
        const t = Math.min(1, u.dash.t);
        const x = u.dash.x0 + (u.dash.x - u.dash.x0) * t, z = u.dash.z0 + (u.dash.z - u.dash.z0) * t;
        if (W.walkable(x, z)) { u.pos.x = x; u.pos.z = z; }
        if (u.dash.t >= 1) u.dash = null;
      }
      this.tickCast(u, dt);
    }
    for (const a of this.areas) {
      a.left -= dt; a.tick -= dt;
      if (a.tick <= 0) {
        a.tick += 1;
        for (const v of W.enemiesNear(a.by, a.at, a.r)) this.hit(a.by, v, a.P.damage_per_s, a.s);
        for (const v of W.friendsNear(a.by, a.at, a.r)) { v.health = Math.min(v.maxHealth, v.health + a.P.heal_per_s); }
      }
    }
    this.areas = this.areas.filter((a) => a.left > 0);
    for (const p of this.projectiles) p.update(dt);
    this.projectiles = this.projectiles.filter((p) => !p.done);
    for (const f of this.fx) f.update(dt);
    this.fx = this.fx.filter((f) => !f.done);
  }
}

function animFor(cls, s) {
  if (cls === 'cl_archer' && s.target !== 'self') return 'shoot';
  if (cls === 'cl_knight' || cls === 'cl_skirmisher') return s.target === 'self' ? 'cast' : 'swing';
  return 'cast';
}

// ---- effets visibles ----
function projectile(W, from, to, s, colour, onHit) {
  const geo = colour === '#e8dcc0' ? new THREE.CylinderGeometry(0.02, 0.02, 0.8, 4).rotateX(Math.PI / 2) : new THREE.SphereGeometry(0.18, 10, 8);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color: colour}));
  const light = colour !== '#e8dcc0' ? new THREE.PointLight(colour, 3, 6) : null;
  if (light) m.add(light);
  m.position.copy(from.pos).add(new THREE.Vector3(0, from.height * 0.7, 0));
  W.scene.add(m);
  const speed = colour === '#e8dcc0' ? 45 : 22;
  return {
    done: false,
    update(dt) {
      const target = to.pos.clone().add(new THREE.Vector3(0, to.height * 0.6, 0));
      const d = target.clone().sub(m.position), l = d.length();
      if (l < speed * dt || to.dead) { this.done = true; W.scene.remove(m); if (!to.dead) onHit(); return; }
      m.position.addScaledVector(d.normalize(), speed * dt);
      m.lookAt(target);
    },
  };
}

function ring(W, at, r, colour, life = 0.6) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.85, r, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({color: colour, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide}));
  m.position.copy(at); m.position.y = W.groundAt(at.x, at.z) + 0.08;
  W.scene.add(m);
  let t = 0;
  return {done: false, update(dt) { t += dt; m.material.opacity = 0.8 * (1 - t / life); if (life < 1) m.scale.setScalar(0.6 + 0.4 * (t / life)); if (t >= life) { this.done = true; W.scene.remove(m); } }};
}

function dust(W, at) {
  const g = new THREE.Group(); W.scene.add(g);
  const mat = new THREE.MeshBasicMaterial({color: '#c9b38c', transparent: true, opacity: 0.6, depthWrite: false});
  const bits = Array.from({length: 8}, () => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 4), mat); s.position.set(at.x + (Math.random() - 0.5), at.y + 0.2, at.z + (Math.random() - 0.5)); g.add(s); return s; });
  let t = 0;
  return {done: false, update(dt) { t += dt; for (const b of bits) { b.position.y += dt * 0.8; b.scale.multiplyScalar(1 + dt); } mat.opacity = 0.6 * (1 - t / 0.8); if (t > 0.8) { this.done = true; W.scene.remove(g); } }};
}

function fallingShard(W, at, onLand) {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.5).scale(0.6, 1.6, 0.6), new THREE.MeshStandardMaterial({color: '#bfe7ff', emissive: '#5fb6ff', emissiveIntensity: 1.5}));
  const y0 = at.y + 14;
  m.position.set(at.x, y0, at.z); W.scene.add(m);
  let t = 0;
  return {done: false, update(dt) { t += dt; m.position.y = y0 - 14 * Math.min(1, (t / 0.45) ** 2); if (t >= 0.45 && !this.landed) { this.landed = true; onLand(); W.combat.fx.push(ring(W, at, 3, '#bfe7ff')); } if (t > 0.9) { this.done = true; W.scene.remove(m); } }};
}

export {ring, dust};

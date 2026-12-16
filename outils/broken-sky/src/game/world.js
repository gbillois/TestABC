// Le monde : relie le relief, les unités, les combats, les quêtes, l'interface ; sauvegarde la partie.
import * as THREE from 'three';
import {Combat} from './combat.js';
import {Quests} from './quests.js';
import {Player} from './player.js';
import {Npcs, QuestHooks} from './npcs.js';
import {Creatures} from './creatures.js';
import {Adventurers} from './adventurers.js';

const SAVE = 'broken-sky-dawnglade-v1';

export class World {
  constructor({data, scene, terrain, colliders, ui, audio, hero}) {
    Object.assign(this, {data, scene, terrain, colliders, ui, audio});
    this.units = [];
    this.time = 0;
    data.guildName = Object.fromEntries(data.ai_players.guilds.map((g) => [g.id, g.name]));
    this.combat = new Combat(this);
    this.quests = new Quests(this);
    this.player = new Player(this, hero);
    this.units.push(this.player);
    this.questHooks = new QuestHooks(this);
    this.npcs = new Npcs(this);
    this.creatures = new Creatures(this);
    this.adventurers = new Adventurers(this);
    this.channelling = null;
    if (hero.save) this.load(hero.save);
  }

  groundAt(x, z) { return this.terrain.height(x, z); }

  walkable(x, z, who = null) {
    const t = this.terrain;
    if (Math.abs(x) > t.extent - 5 || Math.abs(z) > t.extent - 5) return false;
    const [, , , water] = t.mask(x, z);
    if (water && this.terrain.height(x, z) < this.terrain.height(x + 6, z) - 1.5 && water > 0.5 && who?.kind !== 'player') return false;
    // pente trop raide (on peut descendre, pas monter une falaise)
    if (who) {
      const dh = t.height(x, z) - t.height(who.pos.x, who.pos.z), d = Math.hypot(x - who.pos.x, z - who.pos.z) || 0.01;
      if (dh / d > 1.3) return false;
    }
    for (const c of this.colliders) if (Math.abs(c.x - x) < c.r + 1 && Math.abs(c.z - z) < c.r + 1 && Math.hypot(c.x - x, c.z - z) < c.r) return false;
    return true;
  }

  enemiesNear(by, at, r) {
    return this.units.filter((u) => !u.dead && u !== by && u.attackable && u.kind === 'creature' && u.hostile !== false && Math.hypot(u.pos.x - at.x, u.pos.z - at.z) < r + u.radius);
  }
  friendsNear(by, at, r) {
    return this.units.filter((u) => !u.dead && (u.kind === 'player' || u.kind === 'adventurer') && Math.hypot(u.pos.x - at.x, u.pos.z - at.z) < r);
  }

  npcPos(id) { const u = this.npcs.units[id]; return u ? {x: u.pos.x, z: u.pos.z} : null; }
  trainerPos(cls) { const u = Object.values(this.npcs.units).find((n) => n.trainerOf === cls); return u ? {x: u.pos.x, z: u.pos.z} : null; }
  nextObjectPoint(id) { return this.npcs.objects.nextPoint(id); }

  giveItem(id, n = 1) {
    const P = this.player;
    P.bag[id] = (P.bag[id] || 0) + n;
    const it = this.data.item[id];
    this.ui.loot(`${it?.name || id}${n > 1 ? ` ×${n}` : ''}`);
  }

  giveXp(n) {
    const P = this.player;
    if (P.level >= this.data.classes.levels.zone_top_level) return;
    P.xp += n;
    this.ui.floating(P, `+${n} XP`, '#c6a7ff');
    P.levelUp();
    this.ui.refresh();
  }

  // Une action qui prend du temps (ramasser…) : interrompue si on bouge.
  channel(label, dur, done) { this.channelling = {label, dur, t: 0, done, x: this.player.pos.x, z: this.player.pos.z}; }

  onDamage(by, v, dmg, crit) {
    if (v === this.player || by === this.player) this.player.outOfCombat = 0;
    if (by === this.player || v === this.player || by.kind === 'adventurer' && this.player.distTo(v) < 25) {
      this.ui.floating(v, `${dmg}${crit ? '!' : ''}`, v === this.player ? '#ff6a5a' : crit ? '#ffd23a' : '#ffffff', crit);
    }
    if (by === this.player && v.kind === 'creature' && !v.threat) v.threat = by;
    if (v === this.player) this.audio?.play('hurt');
    else if (by === this.player) this.audio?.play('hit');
  }
  onHeal(by, v, h) { if (v === this.player || by === this.player) this.ui.floating(v, `+${h}`, '#7dff8a'); }
  onKill(by, v) {
    if (v === this.player) {
      this.ui.death();
      this.audio?.play('death');
      return;
    }
    if (v.kind === 'creature') {
      const tapped = by === this.player || v.tappedBy === this.player;
      if (tapped) {
        this.giveXp(this.combat.killXp(this.player, v));
        this.quests.notify('kill', v.id);
        if (Math.random() < 0.6) { this.player.silver += 1; }
      }
      if (this.player.target === v) this.player.target = null;
    }
  }

  revive() {
    const P = this.player, g = this.data.place.pl_five_hands_fountain;
    P.dead = false; P.health = Math.round(P.maxHealth * 0.6); P.pos.set(g.cm[0] / 100 + 3, 0, g.cm[1] / 100 + 3); P.pos.y = this.groundAt(P.pos.x, P.pos.z);
    P.body.rotation.z = 0; P.target = null;
    for (const u of this.creatures.list) if (u.threat === P) u.threat = null;
  }

  update(dt) {
    this.time += dt;
    const P = this.player;
    if (this.channelling) {
      const c = this.channelling;
      c.t += dt;
      if (Math.hypot(P.pos.x - c.x, P.pos.z - c.z) > 0.3 || P.dead) { this.channelling = null; this.ui.toast('Interrupted.', 'error'); }
      else if (c.t >= c.dur) { this.channelling = null; c.done(); }
    }
    // qui a touché une créature en premier (pour l'XP et les quêtes)
    for (const u of this.creatures.list) if (!u.tappedBy && u.threat) u.tappedBy = u.threat;
    this.npcs.update(dt);
    this.creatures.update(dt);
    this.adventurers.update(dt);
    this.questHooks.update(dt);
    this.combat.update(dt);
    for (const u of this.units) {
      // ne mettre à jour en détail que ce qui est proche
      const far = Math.abs(u.pos.x - P.pos.x) + Math.abs(u.pos.z - P.pos.z) > 260;
      u.object.visible = !far || u.kind === 'player';
      if (!far || u === P) u.update(dt);
      else if (u.kind !== 'player') { u.pos.y = this.groundAt(u.pos.x, u.pos.z); u.object.position.copy(u.pos); }
    }
  }

  save() {
    const P = this.player;
    const s = {
      hero: {name: P.name, race: P.race, cls: P.cls, sex: P.sex, colour: P.colour},
      level: P.level, xp: P.xp, silver: P.silver, bag: P.bag, trained: [...P.trained], mountKind: P.mountKind,
      guild: P.guild || null, pos: [P.pos.x, P.pos.z], quests: this.quests.save(),
    };
    try { localStorage.setItem(SAVE, JSON.stringify(s)); } catch {}
  }

  load(s) {
    const P = this.player;
    P.level = s.level || 1; P.xp = s.xp || 0; P.silver = s.silver || 0; P.bag = s.bag || {};
    P.trained = new Set(s.trained || []); P.guild = s.guild; if (s.mountKind) P.setMount(s.mountKind);
    P.maxHealth = this.combat.maxHealthFor(P.level, P.cls); P.health = P.maxHealth;
    if (s.pos) { P.pos.x = s.pos[0]; P.pos.z = s.pos[1]; }
    this.quests.load(s.quests);
    if (this.quests.state.q_home_before_dark?.status === 'active') this.questHooks.spawnLamb();
  }

  static saved() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch { return null; } }
  static forget() { try { localStorage.removeItem(SAVE); } catch {} }
}

export {THREE};

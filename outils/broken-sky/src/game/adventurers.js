// Les aventuriers simulés (ai_players.json) : des « joueurs » joués par le jeu, avec leur routine, leur monture,
// leur guilde et leurs répliques (lines.json « ai »). Ils remplacent le multijoueur.
import {Unit} from './unit.js';
import {makeMount, poseBeast} from './body.js';
import {MOUNT_LOOK} from './player.js';
import {CHAPTER} from './quests.js';

const pick = (a) => a[(Math.random() * a.length) | 0];
const between = ([a, b]) => a + Math.random() * (b - a);
const CONCURRENT = 36;
// ce qu'on dit ailleurs que dans ce chapitre (escaliers, chute d'eau, planeur…)
const OUT_OF_CHAPTER = new Set(['skysteps', 'waterfall_view', 'glide_before', 'glide_landed', 'ledge_view', 'first_sight_highcrown', 'player_landed']);

export class Adventurers {
  constructor(world) {
    this.world = world;
    const D = world.data, A = D.ai_players;
    this.inChapter = (pl) => D.place[pl]?.region === CHAPTER;
    this.archetypes = {};
    for (const a of A.archetypes) {
      const routine = a.routine.filter((r) => this.inChapter(r.place) && !['glide', 'queue'].includes(r.activity));
      if (routine.length >= 1) this.archetypes[a.id] = {...a, routine};
    }
    this.roster = A.roster.filter((r) => this.archetypes[r.archetype]);
    this.list = [];
    this.fighting = [];
    this.chatTimer = 8;
    this.swapTimer = 200;
    const start = [...this.roster].sort(() => Math.random() - 0.5).slice(0, CONCURRENT);
    for (const r of start) this.add(r, false);
  }

  add(r, arriving) {
    const W = this.world, D = W.data, arch = this.archetypes[r.archetype];
    const step = arriving ? 0 : (Math.random() * arch.routine.length) | 0;
    const at = arriving ? D.place.pl_valley_gate : D.place[arch.routine[step].place];
    const p = this.spotIn(at);
    const u = new Unit(W, {
      kind: 'adventurer', id: r.id, name: r.name, race: r.race, sex: r.sex, cls: r.class, level: r.level, x: p.x, z: p.z,
      title: D.guildName?.[r.guild] || '', attackable: false,
    });
    u.def = r; u.arch = arch; u.step = step; u.timer = arriving ? 3 : between([5, 60]);
    u.maxHealth = u.health = W.combat.maxHealthFor(r.level, r.class);
    u.trained = new Set([3, 4]);
    u.nextGreet = 0;
    if (r.mount && MOUNT_LOOK[r.mount]) u.mountKind = r.mount;
    this.startActivity(u);
    W.units.push(u);
    this.list.push(u);
    if (arriving) this.say(u, 'arriving', 'zone');
  }

  spotIn(pl, rim = 0) {
    const r = (pl.radius_cm || 1000) / 100 * 0.8;
    for (let k = 0; k < 12; k++) {
      const a = Math.random() * 6.28, d = rim || 3 + Math.sqrt(Math.random()) * (r - 3);
      const x = pl.cm[0] / 100 + Math.cos(a) * d, z = pl.cm[1] / 100 + Math.sin(a) * d;
      if (this.world.walkable(x, z)) return {x, z};
    }
    return {x: pl.cm[0] / 100, z: pl.cm[1] / 100};
  }

  startActivity(u) {
    const r = u.arch.routine[u.step];
    u.activity = r.activity;
    u.goal = this.spotIn(this.world.data.place[r.place], r.spot === 'rim' ? 3.4 : 0);
    u.travelling = true;
    u.sitting = false;
    u.timer = between(r.seconds || [30, 60]);
    u.says = r.says || [];
    u.target = null;
  }

  say(u, situation, channel = null) {
    const W = this.world;
    if (OUT_OF_CHAPTER.has(situation)) return;
    const all = W.data.lines.ai.filter((l) => l.situation === situation);
    if (!all.length) return;
    const mine = all.filter((l) => l.voice === u.def.voice);
    const l = pick(mine.length ? mine : all);
    const ch = channel || l.channel;
    if (ch === 'say' || ch === 'yell') W.ui.bubble(u, l.text);
    else W.ui.chat(ch === 'guild' ? 'guild' : ch, u.name, l.text, u);
  }

  update(dt) {
    const W = this.world, P = W.player;
    this.fighting = this.list.filter((u) => u.target && !u.target.dead);
    for (const u of this.list) {
      if (u.dead) { u.deadFor = (u.deadFor || 0) + dt; if (u.deadFor > 8) { u.dead = false; u.health = u.maxHealth; u.deadFor = 0; u.threat = null; u.step = (u.step + 1) % u.arch.routine.length; this.startActivity(u); } continue; }
      if (u.travelling) { this.travel(u, dt); continue; }
      u.timer -= dt;
      this.act(u, dt);
      if (u.timer <= 0 && !u.target) {
        u.step = (u.step + 1) % u.arch.routine.length;
        this.startActivity(u);
        if (Math.random() < 0.25 && u.says.length) this.say(u, pick(u.says));
      }
      // réactions au héros
      if (!P.dead && u.distTo(P) < 6 && W.time > u.nextGreet && !u.target) {
        u.nextGreet = W.time + 180;
        if (Math.random() < 0.35) { u.faceTo(P.pos.x, P.pos.z); u.play('wave', 1.2); this.say(u, 'greet_player', 'say'); }
      }
    }
    // la discussion du canal de zone
    this.chatTimer -= dt;
    if (this.chatTimer <= 0 && this.list.length) {
      this.chatTimer = 12 + Math.random() * 25;
      const u = pick(this.list);
      if (Math.random() < 0.25) {
        const cv = pick(W.data.lines.conversations.filter((c) => c.channel === 'zone'));
        const speakers = [u, pick(this.list)];
        cv?.turns.forEach((t, i) => setTimeout(() => W.ui.chat('zone', speakers[i % 2].name, t.text, speakers[i % 2]), i * 3500));
      } else this.say(u, pick(['nothing_in_particular', 'lfg', 'selling', 'quest_chatter', 'buying', 'guild_recruit']), 'zone');
    }
    // départs et arrivées
    this.swapTimer -= dt;
    if (this.swapTimer <= 0) {
      this.swapTimer = 180 + Math.random() * 180;
      const leaving = pick(this.list.filter((u) => u.distTo(P) > 40));
      if (leaving) {
        this.say(leaving, 'leaving', 'zone');
        leaving.remove(); this.list = this.list.filter((x) => x !== leaving); W.units = W.units.filter((x) => x !== leaving);
        const here = new Set(this.list.map((u) => u.id));
        const next = pick(this.roster.filter((r) => !here.has(r.id)));
        if (next) this.add(next, true);
      }
    }
  }

  travel(u, dt) {
    const W = this.world, far = Math.hypot(u.goal.x - u.pos.x, u.goal.z - u.pos.z);
    const ride = u.mountKind && far > 60;
    if (ride && !u.mount) { const m = MOUNT_LOOK[u.mountKind]; u.mount = makeMount(m.beast, m.col); u.object.add(u.mount); u.body.position.y = u.mount.userData.seat - 0.55; }
    if (!ride && u.mount && far < 20) { u.object.remove(u.mount); u.mount = null; u.body.position.y = 0; }
    const v = u.mount ? 13 : 6.2;
    // contournement simple des maisons
    const dx = u.goal.x - u.pos.x, dz = u.goal.z - u.pos.z, l = Math.hypot(dx, dz) || 1;
    let ax = dx / l, az = dz / l;
    for (const turn of [0, 0.7, -0.7, 1.4, -1.4]) {
      const c = Math.cos(turn), s = Math.sin(turn), tx = ax * c - az * s, tz = ax * s + az * c;
      if (W.walkable(u.pos.x + tx * 2, u.pos.z + tz * 2, u)) { ax = tx; az = tz; break; }
    }
    if (u.steer(u.pos.x + ax * Math.min(l, 3), u.pos.z + az * Math.min(l, 3), v, dt, 0.2) && l < 1.2) u.travelling = false;
    if (l < 1.2) u.travelling = false;
    if (u.mount) poseBeast(u.mount, dt, u.speed);
  }

  act(u, dt) {
    const W = this.world;
    u.speed = 0;
    switch (u.activity) {
      case 'sit': case 'sit_mounted': u.sitting = u.activity === 'sit'; break;
      case 'dance': u.yaw += dt * 3; if (!u.action) u.play('wave', 0.8); break;
      case 'train': if (!u.action && Math.random() < dt) u.play(u.cls === 'cl_archer' ? 'shoot' : 'swing', 0.5); break;
      case 'collect': if (!u.action && Math.random() < dt * 0.4) u.play('gather', 1.2); break;
      case 'browse_stalls': case 'sell': case 'look': case 'stand': case 'talk_to_npc': case 'arrive': case 'wander':
        if (Math.random() < dt * 0.05) u.yaw += (Math.random() - 0.5) * 2; break;
      case 'fight': this.hunt(u, dt); break;
    }
  }

  // Chasser : choisir une créature hostile proche et utiliser ses compétences.
  hunt(u, dt) {
    const W = this.world;
    if (!u.target || u.target.dead) {
      if (u.target?.dead && Math.random() < 0.3) this.say(u, 'kill_react');
      u.target = null;
      let best = null, bd = 30;
      for (const c of W.creatures.list) {
        if (c.dead || !c.attackable || !c.hostile || c.level > u.level + 2) continue;
        if (W.adventurers.fighting.some((o) => o !== u && o.target === c)) continue;
        const d = u.distTo(c); if (d < bd) { bd = d; best = c; }
      }
      if (!best) { u.timer = Math.min(u.timer, 2); return; }
      u.target = best; best.threat = best.threat || u;
    }
    const t = u.target, skills = W.combat.skillsOf(u).filter((s) => s.target === 'enemy' || s.target === 'self_area');
    const reach = Math.min(...skills.map((s) => s.range_cm / 100)) + t.radius;
    if (u.distTo(t) > reach) { u.steer(t.pos.x, t.pos.z, 6.2, dt, reach * 0.8); return; }
    u.faceTo(t.pos.x, t.pos.z);
    if (u.health < u.maxHealth * 0.4 && u.cls === 'cl_mender') { const h = W.data.class.cl_mender.skills[1]; if (!W.combat.use(u, h, u)) return; }
    for (const s of [...skills].sort((a, b) => b.cooldown_s - a.cooldown_s)) if (!W.combat.use(u, s, t)) break;
    if (u.health < u.maxHealth * 0.3) u.health += u.maxHealth * 0.2 * dt;   // ils ont leurs potions
  }
}

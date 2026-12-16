// Quêtes : lues telles quelles dans quests.json. Une quête est proposée par son donneur quand ses prérequis sont remplis,
// ses étapes se font dans l'ordre, ses objectifs en même temps, et on la rend à turn_in.
export const CHAPTER = 'dawnglade';

export class Quests {
  constructor(world) {
    this.world = world;
    this.data = world.data;
    this.state = {};      // id -> {status: 'active'|'ready'|'done', step, counts: {oid: n}}
    this.tracked = [];
  }

  list() { return this.data.quests.quests.filter((q) => q.region === CHAPTER); }
  status(id) { return this.state[id]?.status || (this.canTake(this.data.quest[id]) ? 'available' : 'locked'); }

  canTake(q) {
    if (!q || q.region !== CHAPTER || this.state[q.id]) return false;
    const p = q.prerequisites || {};
    if (p.min_level && this.world.player.level < p.min_level) return false;
    return (p.quests_done || []).every((id) => this.state[id]?.status === 'done');
  }

  // Ce qu'un PNJ a pour le héros : quêtes à rendre, puis à prendre.
  offersOf(npcId) {
    const ready = this.list().filter((q) => q.turn_in === npcId && this.state[q.id]?.status === 'ready');
    const take = this.list().filter((q) => q.giver === npcId && this.canTake(q));
    const busy = this.list().filter((q) => (q.turn_in === npcId || q.giver === npcId) && this.state[q.id]?.status === 'active');
    const soon = this.list().filter((q) => q.giver === npcId && !this.state[q.id] && !this.canTake(q) &&
      (q.prerequisites?.quests_done || []).every((id) => this.state[id]?.status === 'done'));
    return {ready, take, busy, soon};
  }

  markFor(npcId) {
    const o = this.offersOf(npcId);
    if (o.ready.length) return '?';
    if (o.take.length) return '!';
    if (o.busy.some((q) => q.turn_in === npcId)) return '…';
    return null;
  }

  accept(id) {
    const q = this.data.quest[id];
    this.state[id] = {status: 'active', step: 0, counts: {}};
    this.tracked.unshift(id);
    this.world.ui.toast(`Quest accepted: ${q.title}`);
    this.world.audio?.play('quest');
    this.onStep(q);
    this.check(q);
    this.world.ui.refresh();
  }

  // Événements du monde : talk/kill/collect/deliver/interact/listen/escort/guild/choose_mount/ride.
  notify(type, id, extra = {}) {
    let changed = false;
    for (const q of this.list()) {
      const st = this.state[q.id];
      if (st?.status !== 'active') continue;
      const step = q.steps[st.step];
      for (const o of step.objectives) {
        if ((st.counts[o.id] || 0) >= o.count) continue;
        const t = o.type === 'choose_mount' ? 'choose_mount' : o.type;
        if (t !== type) continue;
        let ok = o.target.id === id;
        if (o.target.kind === 'npc_role' && o.target.id === 'class_trainer') ok = extra.trainerOf === this.world.player.cls;
        if (!ok) continue;
        if (extra.only && extra.only !== o.id) continue;
        st.counts[o.id] = (st.counts[o.id] || 0) + 1;
        changed = true;
        this.world.ui.toast(`${o.tracker}: ${st.counts[o.id]}/${o.count}`, 'progress');
        this.check(q);
      }
    }
    if (changed) this.world.ui.refresh();
    return changed;
  }

  // Une objectif de cette étape attend-il cette chose ? (pour savoir si on peut ramasser, etc.)
  wants(type, id) {
    for (const q of this.list()) {
      const st = this.state[q.id];
      if (st?.status !== 'active') continue;
      for (const o of q.steps[st.step].objectives) if (o.type === type && o.target.id === id && (st.counts[o.id] || 0) < o.count) return {q, o};
    }
    return null;
  }

  check(q) {
    const st = this.state[q.id];
    const step = q.steps[st.step];
    if (!step.objectives.every((o) => (st.counts[o.id] || 0) >= o.count)) return;
    if (st.step < q.steps.length - 1) { st.step++; st.counts = {}; this.onStep(q); this.world.ui.refresh(); return; }
    st.status = 'ready';
    this.world.ui.toast(`${q.title}: return to ${this.data.npc[q.turn_in]?.name || 'the giver'}`);
    this.world.audio?.play('ready');
    this.world.ui.refresh();
  }

  onStep(q) { this.world.questHooks?.onStep(q, this.state[q.id].step); }

  complete(id) {
    const q = this.data.quest[id], st = this.state[id], r = q.rewards || {};
    st.status = 'done';
    this.tracked = this.tracked.filter((x) => x !== id);
    const P = this.world.player;
    if (r.silver) P.silver += r.silver;
    for (const it of r.items || []) this.world.giveItem(it.item, it.count);
    this.world.ui.toast(`Quest complete: ${q.title}`, 'done');
    this.world.audio?.play('done');
    if (r.xp) this.world.giveXp(r.xp);
    this.world.questHooks?.onComplete(q);
    this.world.ui.refresh();
  }

  progressText(q) {
    const st = this.state[q.id];
    if (!st) return [];
    if (st.status === 'ready') return [`Return to ${this.data.npc[q.turn_in]?.name}`];
    return q.steps[st.step].objectives.map((o) => `${o.tracker}${o.count > 1 ? ` ${st.counts[o.id] || 0}/${o.count}` : (st.counts[o.id] ? ' ✓' : '')}`);
  }

  // Où aller : le lieu de l'objectif suivant, ou du PNJ à qui rendre.
  waypoint(q) {
    const st = this.state[q.id], D = this.data;
    if (!st) return null;
    if (st.status === 'ready') return this.world.npcPos(q.turn_in);
    const o = q.steps[st.step].objectives.find((x) => (st.counts[x.id] || 0) < x.count);
    if (!o) return null;
    if (o.target.kind === 'npc') return this.world.npcPos(o.target.id);
    if (o.target.kind === 'npc_role') return this.world.trainerPos(this.world.player.cls);
    if (o.where && D.place[o.where]) return {x: D.place[o.where].cm[0] / 100, z: D.place[o.where].cm[1] / 100};
    if (o.target.kind === 'object' && D.object[o.target.id]) return this.world.nextObjectPoint(o.target.id);
    return null;
  }

  save() { return {state: this.state, tracked: this.tracked}; }
  load(s) { if (s) { this.state = s.state || {}; this.tracked = s.tracked || []; } }
}

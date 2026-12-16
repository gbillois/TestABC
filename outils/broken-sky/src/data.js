// Chargement des données du jeu (recopiées de Broken Sky par tools/prepare-data.mjs).
const JSONS = ['quests', 'npcs', 'places', 'zone_plan', 'classes', 'creatures', 'ai_players', 'items', 'lines',
  'races', 'npc_spots', 'water', 'terrain'];

export async function loadData(progress) {
  const data = {};
  let done = 0;
  const total = JSONS.length + 2;
  const step = (what) => progress(++done / total, what);
  await Promise.all(JSONS.map(async (name) => {
    const r = await fetch(`data/${name}.json`);
    if (!r.ok) throw new Error(`data/${name}.json: ${r.status}`);
    data[name] = await r.json();
    step(name);
  }));
  const [h, g] = await Promise.all(['height.bin.gz', 'ground.bin.gz'].map(async (f) => {
    const r = await fetch(`data/${f}`);
    if (!r.ok) throw new Error(`data/${f}: ${r.status}`);
    // certains serveurs décompressent déjà les .gz : on regarde la signature gzip (1f 8b)
    const raw = await r.arrayBuffer(), head = new Uint8Array(raw, 0, 2);
    const b = head[0] === 0x1f && head[1] === 0x8b ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : raw;
    step(f);
    return b;
  }));
  data.height = new Uint16Array(h);
  data.ground = new Uint8Array(g);
  index(data);
  return data;
}

// Tables par identifiant, et position de chaque chose en mètres (x = est, z = sud).
function index(d) {
  const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));
  d.quest = byId(d.quests.quests);
  d.npc = byId(d.npcs.npcs);
  d.place = byId(d.places.places);
  d.object = byId(d.places.objects);
  d.creature = byId(d.creatures.creatures);
  d.class = byId(d.classes.classes);
  d.race = byId(d.races.races);
  d.item = byId(d.items.items);
  d.spot = byId(d.npc_spots.spots);
  d.scene = byId(d.lines.scenes);
}

export const toM = (cm) => ({x: cm[0] / 100, z: cm[1] / 100});

// Chargement des données préparées par tools/bake.py (sources IGN, Licence Ouverte Etalab 2.0).
// Repère du jeu : x = est, z = sud (le nord est -z), y = altitude - niveau du lac (en mètres).

const url = name => new URL(`data/${name}`, document.baseURI).href;

async function grid(name, info, meta) {
  const res = await fetch(url(name));
  if (!res.ok) throw Error(`Impossible de charger ${name}`);
  const raw = new Uint16Array(await res.arrayBuffer());
  const y = new Float32Array(raw.length);
  const offset = meta.heightBase - meta.waterLevel;
  for (let i = 0; i < raw.length; i++) y[i] = offset + raw[i] * meta.heightScale;
  return {...info, y};
}

// Interpolation bilinéaire sur les centres des cellules.
function sampleGrid(g, x, z) {
  const fx = (x - g.x0) / g.cell - .5, fz = (z - g.z0) / g.cell - .5;
  if (fx < 0 || fz < 0 || fx > g.w - 1 || fz > g.h - 1) return null;
  const i = Math.min(g.w - 2, Math.floor(fx)), j = Math.min(g.h - 2, Math.floor(fz));
  const u = fx - i, v = fz - j, k = i + j * g.w;
  const a = g.y[k], b = g.y[k + 1], c = g.y[k + g.w], d = g.y[k + g.w + 1];
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

export async function loadData(progress) {
  const meta = await (await fetch(url('lake.json'))).json();
  progress?.(.1, 'Relief IGN du lac');
  const [lake, near, far] = await Promise.all(['lake', 'near', 'far'].map(k =>
    grid(`${k}_dem.bin`, meta.levels[k], meta)));
  progress?.(.2, 'Bâtiments de la BD TOPO');
  const buildings = await (await fetch(url('buildings.json'))).json();
  const levels = {lake, near, far};
  const heightAt = (x, z) => sampleGrid(lake, x, z) ?? sampleGrid(near, x, z) ?? sampleGrid(far, x, z) ?? 40;
  return {meta, levels, buildings, heightAt, url};
}

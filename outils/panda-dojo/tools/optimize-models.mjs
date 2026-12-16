// Allège les GLB de Meshy (peintures PNG 4K) en copies WebP dans panda-dojo/models/.
//   node tools/optimize-models.mjs <dossier des fichiers bruts>
// Les fichiers bruts (160 Mo) ne sont pas dans le dépôt et ne sont jamais modifiés.
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const brut = process.argv[2];
if (!brut) { console.error('usage : node tools/optimize-models.mjs <dossier des fichiers bruts>'); process.exit(1); }
const sortie = fileURLToPath(new URL('../../../panda-dojo/models', import.meta.url));
const jobs = [
  ['Meshy_AI_Panda_Samurai_Rigged_20261121_animated_mixamo_All_animation.glb', 'panda.glb', 2048],
  ['Meshy_AI_Samurai_Sword_LowPoly_1121201029_texture.glb', 'sword.glb', 1024],
  ['Meshy_AI_Samurai_Fan_LowPoly_1121201020_texture.glb', 'fan.glb', 1024],
];
const bin = fileURLToPath(new URL('../node_modules/.bin/gltf-transform', import.meta.url));
mkdirSync(sortie, { recursive: true });
for (const [nom, dst, size] of jobs) {
  const src = join(brut, nom), tmp = join(sortie, `_tmp_${dst}`), out = join(sortie, dst);
  execFileSync(bin, ['resize', src, tmp, '--width', String(size), '--height', String(size)], { stdio: 'inherit' });
  execFileSync(bin, ['webp', tmp, out, '--quality', '90'], { stdio: 'inherit' });
  rmSync(tmp);
  console.log(`${dst}: ${(statSync(src).size / 1e6).toFixed(1)} Mo -> ${(statSync(out).size / 1e6).toFixed(1)} Mo`);
}

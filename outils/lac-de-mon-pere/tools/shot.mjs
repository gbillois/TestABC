// Captures d'écran de contrôle : node tools/shot.mjs <url de base> <dossier> [vue?params ...]
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
const [base = 'http://localhost:4173/', out = 'shots', ...list] = process.argv.slice(2);
const shots = list.length ? list : ['ponton', 'eau', 'plage', 'survol', 'motte'];
// GPU=1 : rendu par la carte graphique (bien plus rapide) au lieu du rendu logiciel SwiftShader.
const browser = await chromium.launch({args: process.env.GPU ? ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
const [vw, vh] = (process.env.VP || '1280x720').split('x').map(Number);
const page = await browser.newPage({viewport: {width: vw, height: vh}, deviceScaleFactor: 1});
const logs = [];
page.on('console', m => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', e => logs.push(`[pageerror] ${e.message}`));
for (const s of shots) {
  const [view, query = ''] = s.split('?');
  await page.goto(`${base}?high&view=${view}&${query}`);
  await page.waitForFunction(() => window.lac?.ready, null, {timeout: 900000});
  await page.waitForTimeout(2500);
  if (process.env.NOUI) await page.evaluate(() => { for (const id of ['atlas','navigation','panel', 'pad', 'haut', 'simple', 'simpleSay']) { const e = document.getElementById(id); if (e) e.hidden = true; } });
  await page.screenshot({timeout: 300000, path: `${out}/${view}${query ? '-' + query.replace(/[^a-z0-9]+/gi, '_') : ''}.png`});
  console.log('ok', s);
}
console.log(logs.filter(l => !l.includes('GPU stall')).slice(0, 30).join('\n'));
await browser.close();

// Essai automatique : crée un héros, joue quelques gestes, prend des captures et relève les erreurs.
// node tools/shot.mjs [url] [dossier]   (Playwright : PLAYWRIGHT=<dossier node_modules/playwright>)
import {createRequire} from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT || '../../../../ABCDemo/node_modules/playwright');
const [base = 'http://localhost:5191/', out = '/tmp/bs-shots'] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const browser = await chromium.launch({args: process.env.SOFT ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist']});
const [vw, vh] = (process.env.VP || '1280x720').split('x').map(Number);
const page = await browser.newPage({viewport: {width: vw, height: vh}, deviceScaleFactor: 1});
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
// réseau : toute requête hors du serveur local est notée puis annulée
const outside = [];
await page.route('**/*', (r) => { const u = new URL(r.request().url()); if (['localhost', '127.0.0.1'].includes(u.hostname)) return r.continue(); outside.push(r.request().url()); return r.abort(); });
await page.goto(base + (process.env.Q || ''));
await page.evaluate(() => localStorage.clear());
await page.reload();
const t0 = Date.now();
await page.waitForSelector('#heroGo', {timeout: 240000}).catch(() => {});
console.log('écran du héros après', ((Date.now() - t0) / 1000).toFixed(1), 's');
await page.screenshot({path: `${out}/0-hero.png`});
await page.click(`.races button:nth-child(${process.env.RACE || 4})`).catch(() => {});
await page.click(`.classes button:nth-child(${process.env.CLS || 1})`).catch(() => {});
await page.fill('#heroName', 'Testa').catch(() => {});
await page.click('#heroGo').catch(() => {});
await page.waitForTimeout(4000);
await page.screenshot({path: `${out}/1-arrive.png`});
const step = async (name, fn, wait = 1500) => { try { await page.evaluate(fn); } catch (e) { logs.push(`[step ${name}] ${e.message}`); } await page.waitForTimeout(wait); await page.screenshot({path: `${out}/${name}.png`}); };
// parler à Hegga, accepter
await step('2-hegga', () => { const W = window.game.world, h = W.npcs.units.npc_hegga; W.player.pos.x = h.pos.x + 2.5; W.player.pos.z = h.pos.z; W.npcs.talk(h); });
await step('3-offer', () => document.querySelector('#window .opts button')?.click());
await step('4-accepted', () => document.querySelector('#window .opts .take')?.click());
// aller voir Maera
await step('5-square', () => { const W = window.game.world, m = W.npcs.units.npc_maera; W.player.pos.x = m.pos.x - 8; W.player.pos.z = m.pos.z + 4; W.cam.yaw = Math.atan2(m.pos.x - W.player.pos.x, m.pos.z - W.player.pos.z); }, 3000);
await step('6-maera', () => { const W = window.game.world, m = W.npcs.units.npc_maera; W.player.pos.x = m.pos.x + 2; W.player.pos.z = m.pos.z; W.npcs.talk(m); });
await step('7-complete', () => document.querySelector('#window .opts button')?.click());
await step('8-done', () => document.querySelector('#window .opts .take')?.click());
// au champ d'orge, combat
await step('9-field', () => { const W = window.game.world; W.ui.close(); const b = W.creatures.list.find((c) => c.id === 'cr_furrow_boar'); W.player.pos.x = b.pos.x - 6; W.player.pos.z = b.pos.z; W.player.target = b; W.cam.yaw = Math.PI / 2; }, 2000);
await step('10-fight', () => { const W = window.game.world; W.input.press('Digit1'); }, 600);
await step('11-fight2', () => { const W = window.game.world; W.input.press('Digit2'); }, 1200);
// vue d'ensemble
await step('12-overview', () => { const W = window.game.world, s = W.data.place.pl_dawnglade_square; W.player.pos.x = s.cm[0] / 100 - 30; W.player.pos.z = s.cm[1] / 100 + 30; W.cam.want = 28; W.cam.pitch = 0.6; W.cam.yaw = 2.4; }, 4000);
const info = await page.evaluate(() => { const W = window.game.world; return {units: W.units.length, adventurers: W.adventurers.list.length, creatures: W.creatures.list.length, level: W.player.level, xp: W.player.xp, calls: window.game.renderer.info.render.calls, tris: window.game.renderer.info.render.triangles}; }).catch((e) => e.message);
console.log(JSON.stringify(info));
console.log('requêtes vers l\'extérieur :', outside.length ? outside.join(', ') : 'aucune');
console.log(logs.filter((l) => !/GPU stall|GL Driver|WebGL: INVALID|Automatic fallback/.test(l)).slice(0, 40).join('\n'));
await browser.close();

// Vue aérienne du tour du lac : 30 tuiles de 200 m le long de la rive (points dans /tmp/tour.json, voir docs/REPRISE.md),
// rendues du dessus à 130 m pour les comparer à l'orthophoto IGN (lac-de-mon-pere/data/lake_ortho.jpg).
// NODE_PATH=<playwright> node tools/tour-aerien.cjs  (serveur : python3 -m http.server 8765 --bind 127.0.0.1)
const {chromium} = require('playwright');
const pts = require('/tmp/tour.json');
(async () => {
  const b = await chromium.launch({args: ['--use-angle=metal', '--enable-gpu']});
  const p = await b.newPage({viewport: {width: 800, height: 800}});
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:8765/lac-de-mon-pere/?high&qualite=4&view=depart&date=2025-06-21&h=12.5&sky=beau&campings=2');
  await p.waitForFunction(() => window.lac?.ready, null, {timeout: 300000});
  await p.evaluate(() => { for (const id of ['atlas','navigation','panel','pad','haut','simple','simpleSay']) { const e = document.getElementById(id); if (e) e.hidden = true; } window.lac.joueur.tiers = false; });
  let i = 0;
  for (const [cx, cz] of pts) {
    await p.evaluate(([cx, cz]) => {
      const {controls, camera} = window.lac, half = 100, H = 130;
      controls.state.x = cx; controls.state.z = cz;
      controls.update = () => { camera.fov = 2 * Math.atan(half / H) * 180 / Math.PI; camera.aspect = 1; camera.updateProjectionMatrix();
        camera.position.set(cx, H, cz); camera.rotation.set(-Math.PI / 2, 0, 0, 'YXZ'); };
    }, [cx, cz]);
    await p.waitForTimeout(2600);
    await p.screenshot({path: `/tmp/lactour/jeu-${String(i).padStart(2, '0')}.png`});
    i++;
  }
  await b.close();
})();

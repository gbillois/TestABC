// vignette du panda pour le menu des héros (jeux/panda-fighter/mini-panda.jpg) : la visionneuse rendue en 160×200 sur un fond dégradé.
//   node outils/panda/vignette.cjs jeux/panda-fighter/mini-panda.jpg      (un serveur sur http://localhost:8765 à la racine du dépôt ; Playwright et Chrome)
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', headless: true }), p = await b.newPage({ viewport: { width: 400, height: 500 } });
  await p.goto('http://localhost:8765/outils/panda/visionneuse.html?vue=face&clip=Idle&t=0.2');
  await p.waitForFunction(() => window.__READY, null, { timeout: 120000 });
  const url = await p.evaluate(() => { const { R, S, cam, se, ee } = window.__v; se.visible = ee.visible = false; S.children.filter(o => o.type === 'GridHelper').forEach(o => o.visible = false);
    R.setAnimationLoop(null); R.setPixelRatio(1); R.setSize(320, 400); cam.aspect = 0.8; cam.fov = 30; cam.updateProjectionMatrix(); cam.position.set(1.2, 1.55, 4.6); cam.lookAt(0, 1.12, 0);
    const c = document.createElement('canvas'); c.width = 160; c.height = 200; const x = c.getContext('2d'), g = x.createRadialGradient(80, 80, 10, 80, 100, 140); g.addColorStop(0, '#c9603a'); g.addColorStop(1, '#3a1612'); x.fillStyle = g; x.fillRect(0, 0, 160, 200);
    S.background = null; R.setClearColor(0, 0); R.render(S, cam); x.drawImage(R.domElement, 0, 0, 160, 200); return c.toDataURL('image/jpeg', 0.86); });
  fs.writeFileSync(process.argv[2], Buffer.from(url.split(',')[1], 'base64')); await b.close();
})();

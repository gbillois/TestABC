// Sources du jeu ici (outils/lac-de-mon-pere), jeu compilé dans ../../lac-de-mon-pere,
// à côté de ses données IGN (../../lac-de-mon-pere/data), qui ne sont pas recopiées.
import {defineConfig} from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const GAME = path.resolve(__dirname, '../../lac-de-mon-pere');

// En développement, /data/... est lu directement dans le dossier du jeu compilé.
const serveData = {
  name: 'donnees-ign',
  configureServer(server) {
    server.middlewares.use('/data', (req, res, next) => {
      const file = path.join(GAME, 'data', decodeURIComponent(req.url.split('?')[0]));
      if (!file.startsWith(path.join(GAME, 'data')) || !fs.existsSync(file)) return next();
      fs.createReadStream(file).pipe(res);
    });
  },
};

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [serveData],
  build: {target: 'es2022', chunkSizeWarningLimit: 1200, outDir: GAME, emptyOutDir: false},
});

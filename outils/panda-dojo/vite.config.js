import { defineConfig } from 'vite';
import { createReadStream, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Le jeu compilé vit dans panda-dojo/ (racine du dépôt), à côté de ses modèles (panda-dojo/models/).
// Les modèles ne sont pas recopiés par Vite : en développement, ils sont lus au même endroit.
const SORTIE = fileURLToPath(new URL('../../panda-dojo', import.meta.url));

export default defineConfig({
  base: './',
  publicDir: false,
  server: { port: 5183, strictPort: true },
  build: {
    target: 'es2022',
    outDir: SORTIE,
    emptyOutDir: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: { output: { entryFileNames: 'jeu.js', chunkFileNames: 'jeu-[name].js', assetFileNames: 'jeu[extname]' } },
  },
  plugins: [{
    name: 'modeles-du-depot',
    configureServer(server) {
      server.middlewares.use('/models', (req, res, next) => {
        const f = `${SORTIE}/models${decodeURIComponent(req.url.split('?')[0])}`;
        if (!f.endsWith('.glb') || f.includes('..') || !existsSync(f)) return next();
        res.setHeader('Content-Type', 'model/gltf-binary');
        createReadStream(f).pipe(res);
      });
    },
  }],
});

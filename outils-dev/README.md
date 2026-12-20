# Outils de développement

- `test.js` : contrôles automatiques (fiches, mode soin, matériaux, conseils post-op et PDF, CMI, animation, menu). `node outils-dev/test.js` (ou `node outils-dev/test.js rapide`). Nécessite Playwright.
- `publier.sh` : met à jour l'empreinte anti-cache dans `index.html`, valide et pousse sur GitHub (publication automatique par GitHub Pages).
- `../src3d/build.sh` : recompile l'animation 3D (nécessite `npm install three three-mesh-bvh three-bvh-csg esbuild`).

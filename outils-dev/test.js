// Contrôles automatiques du site (Playwright). Usage : node outils-dev/test.js [rapide]
// Le site est chargé depuis le dépôt (file://). Sortie : une ligne par contrôle, code 1 si un contrôle échoue.
const { chromium } = require('playwright');
const path = require('path');
const SITE = 'file://' + path.resolve(__dirname, '..', 'index.html');
const rapide = process.argv.includes('rapide');
let fails = 0;
function ok(nom, cond, detail) { console.log((cond ? 'OK   ' : 'ECHEC') + ' ' + nom + (detail ? ' : ' + detail : '')); if (!cond) fails++; }

(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errs = [];
  async function page(vp) {
    const ctx = await browser.newContext({ viewport: vp || { width: 1100, height: 900 }, acceptDownloads: true });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { sessionStorage.setItem('dentadi-intro', '1'); });
    return p;
  }
  async function go(p, hash) { await p.goto(SITE + hash); await p.reload(); await p.waitForTimeout(500); }

  // 1. toutes les fiches s'ouvrent, avec leurs étapes
  const p = await page();
  await go(p, '#/');
  const fiches = await p.evaluate(() => { const o = []; (window.DISCIPLINES || []).forEach(d => d.protocoles.forEach(f => o.push({ d: d.id, id: f.id, etapes: (f.etapes || []).length }))); return o; });
  ok('fiches chargées', fiches.length >= 45, fiches.length + ' fiches');
  const bad = [];
  for (const f of fiches) {
    await p.goto(SITE + '#/' + f.d + '/' + f.id); await p.waitForTimeout(rapide ? 60 : 150);
    const n = await p.$$eval('#s-etapes .step', e => e.length);
    if (f.etapes && !n) bad.push(f.d + '/' + f.id);
  }
  ok('chaque fiche affiche ses étapes', !bad.length, bad.join(', '));

  // 2. mode soin : on parcourt toutes les étapes de chaque fiche
  const soinBad = [];
  for (const f of (rapide ? fiches.slice(0, 6) : fiches)) {
    if (!f.etapes) continue;
    await p.goto(SITE + '#/' + f.d + '/' + f.id); await p.waitForTimeout(150);
    const r = await p.evaluate(() => { const b = document.querySelector('.soin-launch'); if (!b) return 'pas de bouton'; let e = b; while (e) { if (e.tagName === 'DETAILS') e.open = true; e = e.parentElement; } b.click(); return 'ok'; });
    if (r !== 'ok') { soinBad.push(f.id + ' (' + r + ')'); continue; }
    for (let i = 0; i < 60; i++) {
      if (!(await p.$('.soin'))) break;
      const opt = await p.$('.soin-opt'); if (opt && await p.$('.soin-btn.primary[disabled]')) await opt.click();
      const all = await p.$('.soin-all'); if (all) await all.click().catch(() => {});
      const nxt = await p.$('.soin-btn.primary'); if (!nxt) break;
      await nxt.click().catch(() => {}); await p.waitForTimeout(25);
    }
    if (await p.$('.soin')) soinBad.push(f.id + ' (mode soin non terminé)');
  }
  ok('mode soin : parcours complet des fiches', !soinBad.length, soinBad.join(', '));

  // 3. matériaux : chaque produit s'ouvre, photo chargée
  const mats = await p.evaluate(() => { const o = []; ((window.MATERIAUX || {}).sections || []).forEach(s => s.produits.forEach(x => o.push(x.id))); return o; });
  ok('matériaux chargés', mats.length >= 50, mats.length + ' produits');
  const matBad = [];
  for (const id of (rapide ? mats.slice(0, 8) : mats)) {
    await p.goto(SITE + '#/materiaux/' + id); await p.waitForTimeout(rapide ? 120 : 220);
    const st = await p.evaluate(id => { const d = document.getElementById('mat-' + id); if (!d) return 'absent'; const im = d.querySelector('img'); return im && im.complete && im.naturalWidth ? 'ok' : (im ? 'image non chargée' : 'sans photo'); }, id);
    if (st !== 'ok') matBad.push(id + ' (' + st + ')');
  }
  ok('matériaux : fiche et photo de chaque produit', !matBad.length, matBad.slice(0, 6).join(', '));
  await go(p, '#/materiaux');
  ok('matériaux : « Quel matériau… » fermé par défaut', await p.$eval('#mat-choix', e => !e.open));
  await p.click('.mat-tab:nth-child(4)'); await p.waitForTimeout(200);
  ok('matériaux : le menu de catégories filtre', (await p.$$eval('.mat-grid:not([hidden])', e => e.length)) === 1);

  // 4. conseils post-op : feuille + PDF
  await go(p, '#/conseils/avulsion-simple');
  ok('conseils : feuille affichée', (await p.$$('.pt-sheet .pt-box')).length >= 6);
  const dl = p.waitForEvent('download');
  await p.click('text=Télécharger le PDF'); const d = await dl; const pdf = path.join(require('os').tmpdir(), 'dentadi-test.pdf'); await d.saveAs(pdf);
  const head = require('fs').readFileSync(pdf).slice(0, 5).toString();
  ok('conseils : PDF généré', head === '%PDF-', head);

  // 5. certificat médical initial : parcours
  await go(p, '#/cmi');
  await p.fill('.cmi-body .cmi-q:has-text("Nom et prénom") input', 'TEST Patient');
  for (let i = 0; i < 6; i++) await p.click('.cmi-ctrl .primary');
  ok('CMI : le certificat se génère', (await p.$$('.cmi-sec')).length >= 3);

  // 6. animation 3D (ou repli 2D)
  await go(p, '#/animation/avulsion'); await p.waitForTimeout(3500);
  ok('animation : 3D ou 2D affichée', (await p.$$('.av3-canvas, .av-svg')).length === 1);
  ok('animation : 8 étapes (3D)', (await p.$$('.av-dots li')).length === 8);

  await go(p, '#/animation/sagesse'); await p.waitForTimeout(4000);
  ok('animation dent de sagesse : scène 3D et 9 étapes', (await p.$$('.av3-canvas')).length === 1 && (await p.$$('.av-dots li')).length === 9);

  // 7. menu Disciplines : pas de débordement
  await go(p, '#/'); await p.click('#discBtn'); await p.waitForTimeout(300);
  const over = await p.evaluate(() => [...document.querySelectorAll('.mega-col li a')].filter(a => a.scrollWidth > a.clientWidth + 1).length);
  ok('menu Disciplines : aucun libellé qui déborde', over === 0, over + ' débordements');

  ok('aucune erreur JavaScript', !errs.length, errs.slice(0, 3).join(' | '));
  await browser.close();
  console.log(fails ? '\n' + fails + ' contrôle(s) en échec' : '\nTout est bon');
  process.exit(fails ? 1 : 0);
})();

// Modèles 3D de l'avulsion d'une 3e molaire mandibulaire incluse : secteur postérieur (44 à 48), branche montante,
// vestibule, langue, lambeau muco-périosté séparé, os à fraiser découpé en secteurs, sac péricoronaire.
// Repère (côté droit, dent 48 ; le côté 38 est obtenu en miroir à l'affichage) : x négatif = vestibule,
// z positif = mésial, y = occlusal (0 = collet de la 47). Unités : millimètres.
// Usage (depuis un dossier contenant node_modules/meshoptimizer) : node modele-sagesse.mjs <mesh-sagesse.js>
import { writeFileSync } from 'node:fs';
import { clamp, mix, sstep, smin, smax, noise, spline, polyDist, outline, premolar, molar, mesh, grad, compact, simplify, toothColor, occlusion, paint, hex, cmix } from './modele-commun.mjs';

// ---------- dents ----------
function molar48() {
  const A = spline([[-6, 2.9], [-3, 3.8], [-1, 4.05], [0, 4.15], [1.8, 4.7], [3.5, 4.85], [5, 4.45], [7, 3.6]]);
  const B = spline([[-6, 3.0], [-3, 3.9], [-1, 4.2], [0, 4.3], [1.8, 4.95], [3.5, 5.15], [5, 4.8], [7, 3.9]]);
  const cusps = [[-2.3, 2.4, 1.4], [-2.4, -1.8, 1.3], [2.3, 2.3, 1.5], [2.3, -2.0, 1.35]];
  const gr = (x, z) => Math.min(Math.abs(x - .1) + Math.max(0, Math.abs(z) - 3.2), Math.abs(z - .2) + Math.max(0, Math.abs(x) - 3.8));
  const top = (x, z) => { let h = 4.55; for (const c of cusps) h += c[2] * Math.exp(-((x - c[0]) ** 2 + (z - c[1]) ** 2) / 2.25); return h - .55 * Math.exp(-((gr(x, z) / .4) ** 2)); };
  const ra = spline([[-11.5, .35], [-10, 1.2], [-7, 2.3], [-4, 3.2], [-1, 3.9]]), rb = spline([[-11.5, .3], [-10, .8], [-7, 1.35], [-4, 1.8], [-1, 2.2]]);
  const f = (x, y, z) => {
    let d = smax(outline(x, z, A(y), B(y), y > 0 ? 2.9 : 2.6), -(y + 3.6), 1.4);
    if (y > 1) d = smax(d, (y - top(x, z)) * .72, 1.0);
    if (y < -1) {
      const t = clamp(-y / 11.4, 0, 1); let root = 1e9;
      for (const s of [1, -1]) { const cz = s * (2.35 - 1.6 * t * t) - 1.3 * t * t; root = Math.min(root, smax(outline(x, z - cz, ra(y), rb(y), 2.2), -(y + 11.4), .8)); }
      d = smin(d, smax(root, y + 1.0, .8), 1.0);
    }
    return d;
  };
  return { f, len: 11.4, H: 6.6, r: 5.6, grooves: gr, neck: (x, z) => outline(x, z, 4.15, 4.3, 3) };
}
const TILT = 28 * Math.PI / 180, C48 = [0, -8.2, -11.8];
const ct = Math.cos(TILT), st = Math.sin(TILT);
const M47 = molar();
const TEETH = [
  { n: 47, T: M47, x: 0, z: 0, h: .24, tris: 7000 },
  { n: 46, T: M47, x: 0, z: 10.6, h: .28, tris: 4500 },
  { n: 45, T: premolar(1), x: -.2, z: 19.8, h: .26, tris: 3500 },
  { n: 44, T: premolar(.95), x: -.2, z: 27.2, h: .28, tris: 3000 }
];
const T48 = molar48();
function toothAt(t, x, y, z) {
  const lx = x - t.x, lz = z - t.z, T = t.T;
  const bx = Math.max(Math.abs(lx), Math.abs(lz)) - T.r - 2.5;
  if (bx > 0 || y < -T.len - 2.5 || y > T.H + 2.5) return Math.max(bx, -T.len - y, y - T.H) + 2.5;
  return T.f(lx, y, lz);
}
const local48 = (x, y, z) => { const dy = y - C48[1], dz = z - C48[2]; return [x - C48[0], dy * ct + dz * st, -dy * st + dz * ct]; };
const world48 = (x, y, z) => [x + C48[0], C48[1] + y * ct - z * st, C48[2] + y * st + z * ct];
function wise(x, y, z) {
  const [a, b, c] = local48(x, y, z), far = Math.hypot(a, b + 2.5, c) - 12;
  return far > 2 ? far + 1.5 : T48.f(a, b, c);
}
const erupted = (x, y, z) => { let d = 1e9; for (const t of TEETH) d = Math.min(d, toothAt(t, x, y, z)); return d; };

// ---------- os et parties molles ----------
const BONE = [[-4.5, 3], [-4.7, -1], [-5.0, -5], [-5.8, -10], [-6.5, -17], [-6.3, -23.5], [-4.6, -28.6], [-.8, -31.2], [3.4, -30.2], [6.3, -26.4], [7.6, -19.5], [7.4, -12.5], [6.4, -6.5], [5.2, -2.2], [4.7, 3]];
const BONE_T = BONE.map(([x, y]) => [x, y > 0 ? 16 : y]);            // même profil, prolongé vers le haut pour la branche montante
const widen = z => 1.18 - .2 * sstep(12, 22, z) + .04 * sstep(-6, -16, z);
function crest(z) {
  let c = -2.2 + 1.35 * sstep(-4.5, -9.5, z) + 12 * sstep(-15, -31, z);
  for (const p of [5.3, 15.4, 23.6]) c += 1.2 * Math.exp(-(((z - p) / 1.7) ** 2));
  return c - .2 * sstep(12, 20, z);
}
function bone(x, y, z) {
  const w = widen(z);
  let d = polyDist(BONE_T, x / w, y) * w;
  // ligne oblique externe : renflement vestibulaire en arrière
  const k = sstep(5, -10, z);
  if (k > 0) d = smin(d, Math.hypot((x + 7.0 + .5 * sstep(-12, -28, z)) * 1.25, (y - (crest(z) - 3.6)) * .7) - 2.3 * k, 2.2);
  return smax(d, y - crest(z), 1.2);
}
const BODY = [[-30, -11.8], [-7, -11.2], [-4, -10], [5.5, -13.0], [8.6, -13.9], [12, -13.5], [16, -11.8], [19.6, -9], [19.4, -14], [17, -21], [12.5, -28], [4, -32.6], [-30, -32.6]];
const CHEEK = [[9.8, -13.0, 1.6], [13.4, -12.0, 1.7], [17.0, -10.0, 1.8], [19.6, -7.6, 1.9], [21.0, -5.2, 2.2]];
function cheek2D(n, y) {
  let d = 1e9;
  for (let i = 0; i < CHEEK.length - 1; i++) {
    const a = CHEEK[i], b = CHEEK[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((n - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1);
    d = Math.min(d, Math.hypot(n - a[0] - dx * t, y - a[1] - dy * t) - mix(a[2], b[2], t));
  }
  return d;
}
const margin = (t, x, z) => { const lx = x - t.x, lz = z - t.z, s = lz * lz / (lx * lx + lz * lz + .01); return (t.n >= 46 ? .35 : .55) + 1.75 * s * s; };
function gumTop(x, z) {
  let sw = 0, sm = 0, md = 1e9;
  for (const t of TEETH) {
    if (Math.abs(x - t.x) > t.T.r + 8 || Math.abs(z - t.z) > t.T.r + 8) continue;
    const d = Math.max(0, t.T.neck(x - t.x, z - t.z)), w = Math.exp(-d / .55) + 1e-9;
    sw += w; sm += w * margin(t, x, z); md = Math.min(md, d);
  }
  const ridge = crest(z) + 1.75;
  return sw ? mix(ridge, sm / sw, Math.exp(-md / 1.5)) : ridge;
}
function softSolid(x, y, z) {
  const n = -x, w = widen(z);
  let d = smin(polyDist(BODY, n, y), cheek2D(n, y), 1.4);
  let e = polyDist(BONE_T, x / w, y) * w;
  const k = sstep(5, -10, z);
  if (k > 0) e = smin(e, Math.hypot((x + 7.0 + .5 * sstep(-12, -28, z)) * 1.25, (y - (crest(z) - 3.6)) * .7) - 2.3 * k, 2.2);
  const gum = smax(e - 1.45, (y - gumTop(x, z)) * .8, 1.0);
  d = smin(d, gum, 1.1);
  return Math.max(d, z - 31, -30.5 - z);
}
// parties molles + os visibles, sans les dents
function base(x, y, z) {
  let d = softSolid(x, y, z);
  if (d > 3) return d;
  d += (noise(x * .45, y * .45, z * .45) - .5) * .22;
  d = Math.max(d, -(erupted(x, y, z) - .04));
  d = Math.max(d, -(wise(x, y, z) - .24));
  return d;
}
// ---------- lambeau et ostéotomie ----------
// tracé : incision distale vers le vestibule, puis sulculaire vestibulaire de la 47
const INC = [[-30.5, -8.0], [-22, -6.4], [-12.5, -.7], [-6.2, .1], [-4.6, -3.7], [0, -4.75], [3.9, -4.3], [5.3, -3.1], [12, -3.9]];
function xinc(z) { let i = 0; while (i < INC.length - 2 && z > INC[i + 1][0]) i++; const [z0, x0] = INC[i], [z1, x1] = INC[i + 1]; return mix(x0, x1, clamp((z - z0) / (z1 - z0), 0, 1)); }
const zMax = y => 5.3 + .4 * Math.max(0, 1 - y);                     // décharge mésiale oblique (lambeau triangulaire)
function flapRegion(x, y, z, soft) { return Math.max(x - xinc(z), -9.2 - x, z - zMax(y), -22.5 - z, -12.3 - y, -(soft + 1.75)); }
// volume d'os (et de muqueuse résiduelle) à fraiser autour de la couronne, sans aller en lingual
function opening(x, y, z) { const [a, b, c] = local48(x, y, z); return Math.max(wise(x, y, z) - 2.5, x - 2.1, -11.2 - y, Math.hypot(a, b - 3, c) - 10.5); }
// la muqueuse linguale de l'incision n'est pas fraisée : elle est seulement écartée
const lingualGum = (x, y, z) => Math.max(xinc(z) + .3 - x, -(softSolid(x, y, z) + 1.6));
const lid = (x, y, z) => Math.max(opening(x, y, z), -lingualGum(x, y, z));
const SECTOR = [
  (x, y, z) => -3.9 - y,                                          // voûte occlusale
  (x, y, z) => Math.max(y + 3.9, z + 12.2),                       // distal
  (x, y, z) => Math.max(y + 3.9, -12.2 - z, z + 8.4),             // vestibulaire
  (x, y, z) => Math.max(y + 3.9, -8.4 - z)                        // mésio-vestibulaire
];
const flapF = (x, y, z) => { const s = softSolid(x, y, z); if (s > 3) return s; return Math.max(base(x, y, z), flapRegion(x, y, z, s)); };
function mainF(x, y, z) {
  const s = softSolid(x, y, z); if (s > 3) return s;
  const b = base(x, y, z);
  return Math.max(b, -flapRegion(x, y, z, s), -(opening(x, y, z) + .02));
}
const pieceF = i => (x, y, z) => {
  const s = softSolid(x, y, z); if (s > 3) return s;
  return Math.max(base(x, y, z), -(flapRegion(x, y, z, s) + .05), lid(x, y, z) - .12, SECTOR[i](x, y, z) - .1);
};
function tongueRaw(x, y, z) {
  const u = x - 19.5, v = z - 2;
  const q = Math.sqrt((u / 12.6) ** 2 + ((y + 8.2) / 6.4) ** 2 + (v / 34) ** 2);
  let d = smax((q - 1) * 6.4, y - (-3.0 - .018 * u * u), 2.0);
  d += .75 * Math.exp(-(u * u) / .7) * sstep(-7, -3.5, y);
  return Math.max(d + (noise(x * 1.5, y * 1.5, z * 1.5) - .5) * .22, z - 31, -30.5 - z);
}
// sac péricoronaire : mince enveloppe autour de la couronne
// collerette autour du collet, plus épaisse en distal : la couronne reste visible
const follicleF = (x, y, z) => { const t = wise(x, y, z), [, b, c] = local48(x, y, z), th = .45 + .55 * sstep(1, -4, c); return Math.max(t - th - (noise(x * 1.7, y * 1.7, z * 1.7) - .5) * .5, -(t - .08), -(b - .1), b - 2.1 - 1.2 * sstep(0, -4, c)); };

// ---------- couleurs ----------
function boneCol(x, y, z, cancel) {
  let c = cmix(hex(0xead9b2), hex(0xdcc492), noise(x * .5, y * .5, z * .5));
  c = c.map(v => v + (noise(x * 2.4, y * 2.4, z * 2.4) - .5) * 14);
  if (noise(x * 1.3, y * 1.3, z * 1.3) > .76) c = cmix(c, hex(0xb99566), .5);
  if (cancel) { const k = noise(x * 1.7, y * 1.7, z * 1.7) * .65 + noise(x * 3.6, y * 3.6, z * 3.6) * .35; c = cmix(c, hex(0xa4503c), sstep(.55, .72, k)); }
  return c;
}
function mucosa(x, y, z, nrm) {
  const n = -x, st = noise(x * 2.6, y * 2.6, z * 2.6) - .5, big = noise(x * .5, y * .5, z * .5) - .5;
  const muco = -6.9 + (noise(x * .45, 7, z * .45) - .5) * 1.4;
  let c = cmix(hex(0xc9636a), hex(0xe0908a), sstep(muco - .8, muco + 1.2, y)).map(v => v + st * (y > muco ? 14 : 4) + big * 12);
  if (y < muco - .4 && noise(x * .8 + z * .2, y * 2.6, z * .8) > .72) c = cmix(c, hex(0xa23a4a), .3);
  if (n < -6.5 && y < -9) c = cmix(c, hex(0xc25560), sstep(-6.5, -9, n));
  if (z < -17 && x > -6) c = cmix(c, hex(0xc9646c), sstep(-17, -23, z) * .7);
  if (n > 9.5 && y > -13.5) c = cmix(c, cmix(hex(0xd8807e), hex(0xcc6a72), big + .5), sstep(9.5, 11.5, n));
  if (n > 18.5 && y > -7.5) c = cmix(c, hex(0xbc5f66), sstep(18.5, 20, n));
  const skin = Math.max(sstep(20.6, 22, n), sstep(-15.5, -19, y) * sstep(10, 13, n));
  if (skin > 0) c = cmix(c, cmix(hex(0xdba896), hex(0xcc927f), big + .5), skin);
  let m = 1e9; for (const t of TEETH) { const T = toothAt(t, x, y, z); if (T < 1.6) m = Math.min(m, Math.abs(margin(t, x, z) - y)); }
  return cmix(c, hex(0xeba79e), (1 - sstep(.1, .9, m)) * .65);
}
const raw = (x, y, z) => cmix(hex(0xb4444a), hex(0xd17a72), noise(x * 2.2, y * 2.2, z * 2.2));
function mainColor(x, y, z, nrm) {
  if (z < -30.2 || z > 30.7) return hex(0xa4484c);
  const s = softSolid(x, y, z);
  const nearWise = wise(x, y, z) < 2.9;
  if (nearWise && x < 2.4 && s < -.35) return boneCol(x, y, z, true);      // loge fraisée et parois de l'alvéole
  if (s < -1.3 && x - xinc(z) < .4 && y > -9.6 && z < zMax(y) + .4) return boneCol(x, y, z, false);   // os sous le lambeau
  if (s < -1.2) return raw(x, y, z);
  return mucosa(x, y, z, nrm);
}
function flapColor(x, y, z, nrm) {
  if (softSolid(x, y, z) < -1.25) return raw(x, y, z);                      // face profonde : périoste
  return mucosa(x, y, z, nrm);
}
const pieceColor = (x, y, z, n) => mainColor(x, y, z, n);
const lingualF = (x, y, z) => { const s = softSolid(x, y, z); if (s > 3) return s; return Math.max(base(x, y, z), -(flapRegion(x, y, z, s) + .05), opening(x, y, z) - .12, lingualGum(x, y, z)); };
const tongueColor = (x, y, z) => {
  const pap = noise(x * 3.2, y * 3.2, z * 3.2) - .5, big = noise(x * .4, y * .4, z * .4) - .5;
  return cmix(hex(0xc86a72), hex(0xd98a8c), big + .5).map(v => v + pap * (y > -7 ? 34 : 8));
};

// ---------- assemblage ----------
const out = { teeth: [] };
const t0 = Date.now();
const solids = (x, y, z) => Math.min(mainF(x, y, z), erupted(x, y, z));
const log = (n, m) => console.log(n, m.P.length / 3, 'sommets', m.I.length / 3, 'triangles');
function build(name, f, lo, hi, h, tris, color, occ) {
  const m = simplify(mesh(f, lo, hi, h), tris);
  out[name] = paint(m, (x, y, z) => grad(f, x, y, z), color, (x, y, z, n) => occlusion(occ, [x, y, z], n));
  log(name, m);
}
for (const t of TEETH) {
  const T = t.T, r = T.r + 1.2, f = (x, y, z) => T.f(x, y, z);
  const m = simplify(mesh(f, [-r, -T.len - 1.2, -r], [r, T.H + 2.4, r], t.h), t.tris);
  const ao = (x, y, z, n) => occlusion((a, b, c) => { let v = T.f(a - t.x, b, c - t.z); if (b < margin(t, a, c)) v = Math.min(v, softSolid(a, b, c)); return v; }, [x + t.x, y, z + t.z], n);
  out.teeth.push({ n: t.n, x: t.x, z: t.z, m: paint(m, (x, y, z) => grad(f, x, y, z), toothColor(t), ao) });
  log('dent ' + t.n, m);
}
{ // 48 : entière, puis couronne et racines pour la variante avec section (maillages dans le repère de la dent)
  const col = toothColor({ n: 48, T: T48 }), sect = (x, y, z) => Math.abs(y + .1) < .42 ? (Math.hypot(x, z) < 1.3 ? hex(0xc4585c) : hex(0xe7cf94)) : col(x, y, z);
  const one = (name, f, tris, color) => {
    const m = simplify(mesh(f, [-7, -13, -7], [7, 9, 7], .2), tris);
    out[name] = paint(m, (x, y, z) => grad(f, x, y, z), color, (x, y, z, n) => occlusion(f, [x, y, z], n));
    log(name, m);
  };
  one('wise', T48.f, 9000, col);
  one('wiseCrown', (x, y, z) => Math.max(T48.f(x, y, z), .15 - y), 5000, sect);
  one('wiseRoot', (x, y, z) => Math.max(T48.f(x, y, z), y + .15), 4000, sect);
  out.wisePos = C48; out.tilt = TILT;
}
build('main', mainF, [-28, -33.6, -31.6], [31, 15, 32], .37, 34000, mainColor, solids);
build('flap', flapF, [-17, -13.4, -23.6], [2.5, 10, 10.5], .27, 7000, flapColor, erupted);
out.pieces = [0, 1, 2, 3].map(i => {
  const m = simplify(mesh(pieceF(i), [-8, -11.8, -22], [4, 3.5, -1], .24), 1800);
  log('os ' + i, m);
  return paint(m, (x, y, z) => grad(pieceF(i), x, y, z), pieceColor, (x, y, z, n) => occlusion(solids, [x, y, z], n));
});
build('lingual', lingualF, [-6, -8, -24], [5, 6, -2], .22, 2400, mainColor, solids);
build('follicle', follicleF, [-6.5, -11, -19], [6.5, 1, -3], .2, 2600, (x, y, z) => cmix(hex(0x8e3b45), hex(0xc98a86), noise(x * 2, y * 2, z * 2)), () => 10);
build('tongue', tongueRaw, [5, -15.5, -31.6], [33, -1.5, 32], .48, 5000, tongueColor, solids);

// profil de la crête le long du tracé, pour que l'incision et les instruments suivent la surface
const top = (x, z) => { for (let y = 15; y > -14; y -= .08) if (base(x, y, z) < 0) return y; return -14; };
const onSurface = (z, x) => [x, +(top(x, z) + .12).toFixed(2), z];
const path = [];
for (let z = -21.5; z <= -6.2; z += .9) path.push(onSurface(z, xinc(z)));
for (let z = -5.4; z <= 4.8; z += .8) { const x = xinc(z) - .15; path.push(onSurface(z, x)); }
out.incision = path;
const release = [];
for (let y = .6; y >= -9.6; y -= .9) { const z = zMax(y) - .2; let x = -14; for (; x < 0; x += .08) if (base(x, y, z) < 0) break; release.push([+(x - .12).toFixed(2), +y.toFixed(2), +z.toFixed(2)]); }
out.release = release;

const dest = process.argv[2];
writeFileSync(dest, '// Fichier généré par modele-sagesse.mjs : ne pas modifier.\nexport default ' + JSON.stringify(out) + ';\n');
console.log('écrit', dest, Math.round(JSON.stringify(out).length / 1024), 'Ko en', (Date.now() - t0) / 1000, 's');

// Génère les modèles 3D de l'animation d'avulsion : arcade mandibulaire (dents, gencive, vestibule, joue, plancher),
// langue et texture de la coupe au niveau de la 45. Les volumes sont décrits par des fonctions de distance, maillés
// (surface nets), simplifiés (meshoptimizer) et colorés par sommet avec une occlusion ambiante précalculée.
// Schéma pédagogique, pas un modèle anatomique exact. Unités : millimètres.
// Repère : la 45 est à l'origine (collet à y = 0) ; x négatif = vestibule, z positif = mésial.
// Seul l'hémi-arc droit est généré : le côté gauche est son reflet par rapport au plan médian.
// Usage (depuis un dossier contenant node_modules/meshoptimizer) : node modele.mjs <fichier de sortie mesh-data.js>
import { writeFileSync } from 'node:fs';
import { clamp, mix, sstep, smin, smax, noise, polyDist, canine, incisor, premolar, molar, mesh, grad, compact, simplify, toothColor, occlusion, paint, hex, cmix, png } from './modele-commun.mjs';

// ---------- arcade ----------
// centres des dents dans le repère de l'arcade (45 à l'origine, plan médian x = 20), puis rotation pour que la 45 soit alignée sur z
const RAW = [[47, -4.6, -19.6], [46, -2.7, -9.0], [45, 0, 0], [44, 2.7, 7.2], [43, 6.7, 12.9], [42, 11.9, 17.3], [41, 17.25, 19.5]];
const MID = 20;
const R45 = Math.atan2(RAW[3][1] - RAW[1][1], RAW[3][2] - RAW[1][2]);
const cs = Math.cos(R45), sn = Math.sin(R45);
const toW = (x, z) => [x * cs - z * sn, x * sn + z * cs];          // arcade -> scène
const toA = (x, z) => [x * cs + z * sn, -x * sn + z * cs];         // scène -> arcade
const MIRROR = { n: [cs, sn], d: MID };                            // plan médian : n·(x,z) = d
const midDist = (x, z) => x * cs + z * sn - MID;                   // > 0 : côté gauche

const SHAPES = { 47: [molar(), .3, 3600], 46: [molar(), .26, 6000], 45: [premolar(1), .19, 9000], 44: [premolar(.95), .25, 4000], 43: [canine(), .26, 3600], 42: [incisor(1.08, 9.3, 13), .23, 2800], 41: [incisor(1, 9, 12.5), .23, 2800] };
const TEETH = RAW.map((r, i) => {
  const prev = RAW[Math.max(0, i - 1)], next = i < RAW.length - 1 ? RAW[i + 1] : [31, 2 * MID - r[1], r[2]];
  const a = i === 0 ? r : prev, dx = next[1] - a[1], dz = next[2] - a[2];
  const [wx, wz] = toW(r[1], r[2]);
  const ry = Math.atan2(dx, dz) - R45;
  const [T, h, tris] = SHAPES[r[0]];
  return { n: r[0], cx: wx, cz: wz, ry: r[0] === 45 ? 0 : ry, T, h, tris };
});
const T45 = TEETH.find(t => t.n === 45);
function local(t, x, z) { const c = Math.cos(t.ry), s = Math.sin(t.ry), dx = x - t.cx, dz = z - t.cz; return [dx * c - dz * s, dx * s + dz * c]; }
function toothAt(t, x, y, z) {
  const [lx, lz] = local(t, x, z), T = t.T;
  const bx = Math.max(Math.abs(lx), Math.abs(lz)) - T.r - 2.5;
  if (bx > 0 || y < -T.len - 2.5 || y > T.H + 2.5) return Math.max(bx, -T.len - y, y - T.H) + 2.5;
  return T.f(lx, y, lz);
}
// reflet : ce qui est au-delà du plan médian est évalué à sa position symétrique
function reflect(x, z) { const m = midDist(x, z); return m > 0 ? [x - 2 * m * cs, z - 2 * m * sn] : [x, z]; }
const allTeeth = (x, y, z) => { let d = 1e9; for (const t of TEETH) d = Math.min(d, toothAt(t, x, y, z)); return d; };

// courbe de l'arcade : pour tout point, écart n (positif vers le vestibule) et abscisse s (de distal vers mésial)
const curve = (() => {
  const pts = [[47, -6.0, -29], ...RAW, [31, 2 * MID - 17.25, 19.5], [32, 2 * MID - 11.9, 17.3]].map(p => toW(p[1], p[2]));
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < 24; k++) {
      const t = k / 24, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(j => .5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  let s = 0; out.forEach((p, i) => { if (i) s += Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]); p[2] = s; });
  return out;
})();
function nearest(x, z) {
  let best = 1e9, n = 0, s = 0;
  for (let i = 0; i < curve.length - 1; i++) {
    const a = curve[i], b = curve[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz;
    let t = ((x - a[0]) * dx + (z - a[1]) * dz) / l2;
    if (i > 0 && t < 0) t = 0; if (i < curve.length - 2 && t > 1) t = 1;
    const px = x - a[0] - dx * t, pz = z - a[1] - dz * t, d = px * px + pz * pz;
    if (d < best) { best = d; const l = Math.sqrt(l2); n = (px * -dz + pz * dx) / l; s = a[2] + t * l; }
  }
  return [Math.sign(n || 1) * Math.sqrt(best), s];
}
const GX0 = -42, GZ0 = -45, GS = .4, GW = 235, GH = 265;
const gN = new Float32Array(GW * GH), gS = new Float32Array(GW * GH);
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const [n, s] = nearest(GX0 + i * GS, GZ0 + j * GS); gN[j * GW + i] = n; gS[j * GW + i] = s; }
function arc(x, z) {
  const u = clamp((x - GX0) / GS, 0, GW - 1.001), v = clamp((z - GZ0) / GS, 0, GH - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * GW + i;
  const f = g => mix(mix(g[o], g[o + 1], a), mix(g[o + GW], g[o + GW + 1], a), b);
  return [f(gN), f(gS)];
}
const S = {}; for (const t of TEETH) S[t.n] = nearest(t.cx, t.cz)[1];
const PEAKS = [(S[47] + S[46]) / 2, (S[46] + S[45]) / 2, (S[45] + S[44]) / 2, (S[44] + S[43]) / 2, (S[43] + S[42]) / 2, (S[42] + S[41]) / 2, S[41] + 3];
const S_END = S[47] - 8.5;
function crest(s) { let c = -2.1; for (const p of PEAKS) c += 1.25 * Math.exp(-Math.pow((s - p) / 1.7, 2)); return c; }

// ---------- os et parties molles (profil transversal balayé le long de l'arcade) ----------
const BONE = [[-4.5, 3], [-4.7, -1], [-5.0, -5], [-5.8, -10], [-6.5, -17], [-6.3, -23.5], [-4.6, -28.6], [-.8, -31.2], [3.4, -30.2], [6.3, -26.4], [7.6, -19.5], [7.4, -12.5], [6.4, -6.5], [5.2, -2.2], [4.7, 3]];
const widen = s => 1 + .2 * sstep(4, 13, S[45] - s);
function bone2D(n, y, s) { const w = widen(s); return polyDist(BONE, -n / w, y) * Math.min(w, 1.1); }
// parties molles sous le niveau du fond du vestibule : plancher buccal, corps de la joue et du menton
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
function margin(t, x, z) { const [lx, lz] = local(t, x, z), s = lz * lz / (lx * lx + lz * lz + .01); return (t.n >= 46 ? .35 : .55) + 1.75 * s * s; }
// hauteur du bord libre et des papilles : surface continue autour des collets
function gumTop(x, z, s) {
  [x, z] = reflect(x, z);
  let sw = 0, sm = 0, md = 1e9;
  for (const t of TEETH) {
    if (Math.abs(x - t.cx) > t.T.r + 8 || Math.abs(z - t.cz) > t.T.r + 8) continue;
    const [lx, lz] = local(t, x, z), d = Math.max(0, t.T.neck(lx, lz)), w = Math.exp(-d / .55) + 1e-9;
    sw += w; sm += w * margin(t, x, z); md = Math.min(md, d);
  }
  const ridge = crest(s) + 1.7;
  return sw ? mix(ridge, sm / sw, Math.exp(-md / 1.5)) : ridge;
}
// parties molles sans les dents (sert aussi à la texture de coupe)
function softSolid(x, y, z) {
  const [n, s] = arc(x, z), e = bone2D(n, y, s);
  let d = smin(polyDist(BODY, n, y), cheek2D(n, y), 1.4);
  const gum = smax(e - 1.35 - .25 * sstep(-6, -10, y), (y - gumTop(x, z, s)) * .8, 1.0);
  d = smin(d, gum, 1.1);
  return Math.max(d, S_END - s);
}
function softRaw(x, y, z) {
  let d = softSolid(x, y, z);
  if (d > 3) return d;
  const [rx, rz] = reflect(x, z);
  d += (noise(x * .45, y * .45, z * .45) - .5) * .25;
  d = Math.max(d, -(allTeeth(rx, y, rz) - .04));
  if (y < .9) d = Math.max(d, -(toothAt(T45, x, y, z) - .3));      // alvéole de la 45
  return d;
}
// langue (symétrique par rapport au plan médian)
function tongueRaw(x, y, z) {
  const [ax, az] = toA(x, z), u = ax - MID, v = az + 6;
  const tip = sstep(2, 19, v), ry = 6.3 * (1 - .42 * tip), cy = -8.3 + 1.0 * tip;
  const rx = 12.6 * (1 - .12 * tip);
  const q = Math.sqrt((u / rx) ** 2 + ((y - cy) / ry) ** 2 + (v / 19.5) ** 2);
  let d = (q - 1) * ry;
  d = smax(d, y - (-3.0 - .018 * u * u + .6 * tip), 2.0);
  d += .75 * Math.exp(-(u * u) / .7) * sstep(-7, -3.5, y);                // sillon médian
  return d + (noise(x * 1.5, y * 1.5, z * 1.5) - .5) * .22;
}

// ---------- couleurs ----------
function softColor(x, y, z, nrm) {
  const [n, s] = arc(x, z), st = noise(x * 2.6, y * 2.6, z * 2.6) - .5, big = noise(x * .5, y * .5, z * .5) - .5;
  const outx = nrm[0] * -cs + nrm[2] * -sn;                                     // composante vers le vestibule
  const [rx, rz] = reflect(x, z);
  const muco = -6.9 + (noise(x * .45, 7, z * .45) - .5) * 1.4;
  let c = cmix(hex(0xc9636a), hex(0xe0908a), sstep(muco - .8, muco + 1.2, y));                 // muqueuse alvéolaire puis gencive attachée
  c = c.map(v => v + st * (y > muco ? 14 : 4) + big * 12);
  if (y < muco - .4 && noise(x * .8 + z * .2, y * 2.6, z * .8) > .72) c = cmix(c, hex(0xa23a4a), .3);        // vaisseaux
  if (n < -6.5 && y < -9) {                                                                   // plancher buccal
    c = cmix(c, hex(0xc25560), sstep(-6.5, -9, n));
    if (noise(x * .55, 2, z * 1.3) > .7) c = cmix(c, hex(0x8c5a86), .28);
  }
  if (n > 9.5 && y > -13.5) c = cmix(c, cmix(hex(0xd8807e), hex(0xcc6a72), big + .5), sstep(9.5, 11.5, n));      // face interne de la joue
  if (n > 18.5 && y > -7.5) c = cmix(c, hex(0xbc5f66), sstep(18.5, 20, n));                     // vermillon de la lèvre
  const skin = Math.max(sstep(20.6, 22, n), sstep(-15.5, -19, y) * sstep(10, 13, n));
  if (skin > 0) c = cmix(c, cmix(hex(0xdba896), hex(0xcc927f), big + .5).map(v => v + st * 8), skin);
  let m = 1e9; for (const t of TEETH) { const T = toothAt(t, rx, y, rz); if (T < 1.6) m = Math.min(m, Math.abs(margin(t, rx, rz) - y)); }
  c = cmix(c, hex(0xeba79e), (1 - sstep(.1, .9, m)) * .65);                                     // bord libre
  const sock = toothAt(T45, x, y, z) - .3;
  if (sock < .45 && y < .2) c = cmix(cmix(hex(0xb4675a), hex(0xd9b98c), noise(x * 3, y * 3, z * 3) * .5), c, sstep(-.8, .2, y)); // paroi alvéolaire
  if (s < S_END + .3) c = hex(0xa4484c);                                                       // tranche distale
  return c;
}
const tongueColor = (x, y, z) => {
  const pap = noise(x * 3.2, y * 3.2, z * 3.2) - .5, big = noise(x * .4, y * .4, z * .4) - .5;
  let c = cmix(hex(0xc86a72), hex(0xd98a8c), big + .5).map(v => v + pap * (y > -7 ? 34 : 8));
  if (noise(x * 1.7, y * 1.7, z * 1.7) > .78 && y > -6) c = cmix(c, hex(0xe9a9a6), .5);       // papilles fongiformes
  return c;
};
const out = { mirror: MIRROR, teeth: [] };
const t0 = Date.now();
const others = (x, y, z) => { const [rx, rz] = reflect(x, z); let d = softSolid(x, y, z); for (const t of TEETH) if (t.n !== 45) d = Math.min(d, toothAt(t, rx, y, rz)); return d; };

for (const t of TEETH) {
  const T = t.T, r = T.r + 1.2, f = (x, y, z) => T.f(x, y, z);
  const m = simplify(mesh(f, [-r, -T.len - 1.2, -r], [r, T.H + 2.4, r], t.h), t.tris);
  const c = Math.cos(t.ry), s = Math.sin(t.ry), W = (x, y, z) => [t.cx + x * c + z * s, y, t.cz - x * s + z * c];
  const ao = (x, y, z, n) => {
    const p = W(x, y, z), wn = [n[0] * c + n[2] * s, n[1], -n[0] * s + n[2] * c];
    const occ = (a, b, d) => { const [lx, lz] = local(t, a, d); let v = T.f(lx, b, lz); for (const u of TEETH) if (u !== t && u.n !== 45 && t.n !== 45) v = Math.min(v, toothAt(u, a, b, d)); if (b < margin(t, a, d)) v = Math.min(v, t.n === 45 ? v : softSolid(a, b, d)); return v; };
    return occlusion(occ, p, wn);
  };
  out.teeth.push({ n: t.n, x: t.cx, z: t.cz, ry: t.ry, m: paint(m, (x, y, z) => grad(f, x, y, z), toothColor(t), ao) });
  console.log('dent', t.n, m.P.length / 3, 'sommets', m.I.length / 3, 'triangles');
}

// parties molles de l'hémi-arc droit, en deux morceaux séparés par le plan de coupe z = 0 ; les faces planes de raccord sont retirées
const lo = [-28, -33.6, -36], hi = [34, 5.4, 52];
function half(name, sign, tris) {
  const clip = (x, y, z) => Math.max(softRaw(x, y, z), sign * z - .22, midDist(x, z) - .22);
  const m = mesh(clip, sign > 0 ? lo : [lo[0], lo[1], -1.6], sign > 0 ? [hi[0], hi[1], 1.6] : hi, .36);
  const keep = [];
  for (let i = 0; i < m.I.length; i += 3) {
    let cut = 0, mid = 0;
    for (let k = 0; k < 3; k++) { const v = m.I[i + k] * 3; if (Math.abs(m.P[v + 2] - sign * .22) < .15) cut++; if (Math.abs(midDist(m.P[v], m.P[v + 2]) - .22) < .15) mid++; }
    if (cut < 3 && mid < 3) keep.push(m.I[i], m.I[i + 1], m.I[i + 2]);
  }
  const sm = simplify(compact(m.P, Uint32Array.from(keep)), tris, ['LockBorder']);
  const occ = others;
  out[name] = paint(sm, (x, y, z) => grad(softRaw, x, y, z), softColor, (x, y, z, n) => occlusion(occ, [x, y, z], n));
  console.log(name, sm.P.length / 3, 'sommets', sm.I.length / 3, 'triangles');
}
half('softB', 1, 17000);
half('softF', -1, 20000);

{ // langue
  const c = toW(MID, -6), m = simplify(mesh(tongueRaw, [c[0] - 24, -16, c[1] - 24], [c[0] + 24, -1, c[1] + 24], .45), 5200);
  out.tongue = paint(m, (x, y, z) => grad(tongueRaw, x, y, z), tongueColor, (x, y, z, n) => occlusion(others, [x, y, z], n));
  const top = toW(MID - 7, -7); out.tonguePoint = [top[0], -3.2, top[1]];
  console.log('langue', m.P.length / 3, 'sommets', m.I.length / 3, 'triangles');
}

// ---------- texture du plan de coupe (z = 0, au niveau de la 45) ----------
const TX = { x0: -30, x1: 27, y0: -34, y1: 4, s: 16 };
const Wt = Math.round((TX.x1 - TX.x0) * TX.s), Ht = Math.round((TX.y1 - TX.y0) * TX.s);
const raw = Buffer.alloc((Wt * 4 + 1) * Ht);
const canal = (x, y) => Math.hypot(x - 1.4, y + 22.2);
for (let j = 0; j < Ht; j++) for (let i = 0; i < Wt; i++) {
  const x = TX.x0 + (i + .5) / TX.s, y = TX.y1 - (j + .5) / TX.s;
  const [n, s] = arc(x, 0), soft = softSolid(x, y, 0);
  let bone = smax(bone2D(n, y, s), y - crest(s), 1.0);
  const sock = toothAt(T45, x, y, 0) - .3;
  const alpha = (soft < 0 || bone < 0) && sock > 0 ? 255 : 0;
  let c = [0, 0, 0];
  if (alpha) {
    const wx = x + (noise(x * .9, y * .9, 5) - .5) * 1.3, wy = y + (noise(x * .9, y * .9, 9) - .5) * 1.3;
    if (bone < 0) {
      const depth = -bone, cortex = (x < 0 ? 1.0 : 1.3) + (x < 0 ? .7 : 1.2) * sstep(-9, -16, y);
      const cellN = noise(wx * 1.05, wy * .95, 2) * .68 + noise(wx * 2.3, wy * 2.3, 4) * .32;
      c = cmix(hex(0xe7d3a6), hex(0xa4583f), sstep(.52, .66, cellN));
      c = cmix(c, hex(0x7d3629), sstep(.68, .8, cellN) * .7);
      c = cmix(c, hex(0xf3e6c2), (1 - sstep(.02, .09, Math.abs(cellN - .5))) * .65);
      const dense = cmix(hex(0xf1e5c4), hex(0xdfcb9c), noise(x * 1.1, y * 3.2, 1) * .8 + (noise(x * 7, y * 7, 3) > .72 ? .5 : 0));
      c = cmix(dense, c, sstep(cortex - .35, cortex + .45, depth + (noise(x * 1.5, y * 1.5, 8) - .5)));
      c = cmix(hex(0xf6eccd), c, sstep(.22, .45, sock));                     // lamina dura
      c = cmix(hex(0xd2bb8a), c, sstep(.45, .75, canal(x, y) - 2.05));       // paroi du canal
      c = cmix(hex(0xbfa273), c, sstep(.0, .3, depth));
      if (canal(x, y) < 2.05) {                                              // paquet vasculo-nerveux
        c = cmix(hex(0x8d5d49), hex(0xc9a27d), noise(x * 3, y * 3, 0));
        for (const [vx, vy, vr, col] of [[1.0, -22.4, 1.05, 0xf0cf62], [2.35, -21.25, .55, 0xbc2f33], [2.3, -23.35, .66, 0x3f5fa8]]) {
          const d = Math.hypot(x - vx, y - vy); if (d < vr) c = cmix(hex(col), [255, 255, 255], d > vr - .16 ? .45 : noise(x * 8, y * 8, 2) * .18);
        }
      }
    } else {
      const depth = -soft, gumD = -(bone2D(n, y, s) - 1.35);
      const fib = noise(n * .7 + y * .25, y * 2.6 - n * .9, 11);
      c = cmix(hex(0xc4616a), hex(0xd4787c), noise(x * 1.6, y * 1.6, 3));                       // conjonctif
      if (n > 10 || y < -14.5 || n < -7) {                                                        // muscles et graisse
        const deep = sstep(.8, 1.7, depth);
        c = cmix(c, cmix(hex(0x9d3b46), hex(0xc06a6c), fib), deep * .9);
        if (noise(wx * .8, wy * .8, 21) > .73) c = cmix(c, cmix(hex(0xe9c98e), hex(0xf2dcae), fib), deep * .85);
      }
      c = cmix(hex(0xe7a29b), c, sstep(.28, .75, depth));                                       // épithélium
      if (gumD > 0 && y > -13) c = cmix(c, hex(0xd97f7f), .75);
      if (gumD > 0 && depth < .45) c = hex(0xeba69c);
      if ((n > 21 || (y < -16 && n > 11)) && depth < .9) c = cmix(hex(0xd9a187), hex(0xc58a72), noise(x * 4, y * 4, 5));  // peau
      if (sock < .25) c = hex(0xa9554c);                                                        // ligament
    }
  }
  const o = j * (Wt * 4 + 1) + 1 + i * 4;
  raw[o] = c[0]; raw[o + 1] = c[1]; raw[o + 2] = c[2]; raw[o + 3] = alpha;
}
const image = png(raw, Wt, Ht);
out.coupe = { url: 'data:image/png;base64,' + image.toString('base64'), x0: TX.x0, x1: TX.x1, y0: TX.y0, y1: TX.y1 };

const dest = process.argv[2];
writeFileSync(dest, '// Fichier généré par modele.mjs : ne pas modifier.\nexport default ' + JSON.stringify(out) + ';\n');
writeFileSync(dest.replace(/\.js$/, '.coupe.png'), image);
console.log('écrit', dest, Math.round(JSON.stringify(out).length / 1024), 'Ko en', (Date.now() - t0) / 1000, 's ; png', Math.round(image.length / 1024), 'Ko ; rotation', (R45 * 180 / Math.PI).toFixed(1));

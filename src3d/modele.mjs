// Génère les modèles 3D de l'animation d'avulsion : arcade mandibulaire (dents, gencive, vestibule, joue, plancher),
// langue et texture de la coupe au niveau de la 45. Les volumes sont décrits par des fonctions de distance, maillés
// (surface nets), simplifiés (meshoptimizer) et colorés par sommet avec une occlusion ambiante précalculée.
// Schéma pédagogique, pas un modèle anatomique exact. Unités : millimètres.
// Repère : la 45 est à l'origine (collet à y = 0) ; x négatif = vestibule, z positif = mésial.
// Seul l'hémi-arc droit est généré : le côté gauche est son reflet par rapport au plan médian.
// Usage (depuis un dossier contenant node_modules/meshoptimizer) : node modele.mjs <fichier de sortie mesh-data.js>
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/');
const { MeshoptSimplifier } = await import(require.resolve('meshoptimizer/simplifier'));
await MeshoptSimplifier.ready;

// ---------- outils ----------
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k, 0, 1); return mix(b, a, h) - k * h * (1 - h); };
const smax = (a, b, k) => -smin(-a, -b, k);
const g2 = (dx, dz, s) => Math.exp(-(dx * dx + dz * dz) / (s * s));
function hash(x, y, z) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), f = t => t * t * (3 - 2 * t);
  const u = f(x - xi), v = f(y - yi), w = f(z - zi), h = (a, b, c) => hash(xi + a, yi + b, zi + c);
  return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v), mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
function spline(pts) {
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0], N = 600, t = new Float32Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const x = x0 + (x1 - x0) * i / N; let k = 0; while (k < pts.length - 2 && x > pts[k + 1][0]) k++;
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
    const h = p2[0] - p1[0], s = (x - p1[0]) / h, m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * h, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * h, s2 = s * s, s3 = s2 * s;
    t[i] = (2 * s3 - 3 * s2 + 1) * p1[1] + (s3 - 2 * s2 + s) * m1 + (-2 * s3 + 3 * s2) * p2[1] + (s3 - s2) * m2;
  }
  return x => { const u = clamp((x - x0) / (x1 - x0), 0, 1) * N, i = Math.min(N - 1, u | 0); return t[i] + (t[i + 1] - t[i]) * (u - i); };
}
function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
function polyDist(P, px, py) {
  let d = 1e9, s = 1;
  for (let i = 0, j = P.length - 1; i < P.length; j = i, i++) {
    const vix = P[i][0], viy = P[i][1], ex = P[j][0] - vix, ey = P[j][1] - viy, wx = px - vix, wy = py - viy;
    const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1), bx = wx - ex * t, by = wy - ey * t;
    d = Math.min(d, bx * bx + by * by);
    const c1 = py >= viy, c2 = py < P[j][1], c3 = ex * wy > ey * wx;
    if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
  }
  return s * Math.sqrt(d);
}

// ---------- formes des dents ----------
function outline(x, z, a, b, n) { return (Math.pow(Math.pow(Math.abs(x / a), n) + Math.pow(Math.abs(z / b), n), 1 / n) - 1) * Math.min(a, b); }
function singleRoot(o) {
  const A = spline(o.a), B = spline(o.b), na = A(.5), nb = B(.5);
  const f = (x, y, z) => {
    z -= (y < 0 ? o.bend * (y / o.len) * (y / o.len) : 0);
    let d = outline(x, z, A(y), B(y), y > 0 ? o.n : 2.1);
    d = smax(d, -(y + o.len), .9);
    if (y > 1) d = smax(d, (y - o.top(x, z)) * .72, o.k || 1.1);
    return d;
  };
  return { f, len: o.len, H: o.H, r: o.r, grooves: o.grooves || (() => 9), neck: (x, z) => outline(x, z, na, nb, o.n) };
}
function premolar(k) {
  const grooves = (x, z) => Math.min(segDist(x, z, .25, -1.9, .1, 1.9), segDist(x, z, .1, 1.9, -1.1, 2.6), segDist(x, z, .25, -1.9, 1.3, -2.5));
  return singleRoot({
    a: [[-14.5, .3], [-13.6, 1.0], [-11, 1.7], [-7, 2.4], [-3, 2.95], [0, 3.2], [1.6, 3.65], [3.6, 3.95], [5.6, 3.75], [7.4, 3.2], [10, 2.2]].map(p => [p[0], p[1] * k]),
    b: [[-14.5, .3], [-13.6, .8], [-11, 1.35], [-7, 1.85], [-3, 2.2], [0, 2.45], [1.6, 3.15], [3.6, 3.55], [5.6, 3.45], [7.4, 2.9], [10, 2.0]].map(p => [p[0], p[1] * k]),
    n: 2.45, len: 14.5 * k, H: 8.6, r: 4.6, bend: -1.1, grooves,
    top: (x, z) => 6.55 + 2.05 * g2(x + 1.9, z - .1, 2.0) + (k < 1 ? .5 : 1.35) * g2(x - 2.0, z - .4, 1.7) + .75 * (g2(x, z - 2.9, 1.35) + g2(x, z + 2.9, 1.35)) - .55 * Math.exp(-Math.pow(grooves(x, z) / .42, 2))
  });
}
const canine = () => singleRoot({
  a: [[-17, .3], [-14, 1.4], [-9, 2.4], [-3, 3.2], [0, 3.45], [3, 3.6], [6, 2.95], [8.5, 2.0], [11, 1.0]],
  b: [[-17, .3], [-14, 1.0], [-9, 1.75], [-3, 2.35], [0, 2.6], [3, 3.25], [6, 3.25], [8.5, 2.45], [11, 1.2]],
  n: 2.2, len: 16, H: 9.6, r: 4.2, bend: -.8, top: (x, z) => 9.6 - .55 * Math.abs(z) - .24 * x * x
});
const incisor = (w, h, len) => singleRoot({
  a: [[-len - .5, .3], [-len + 1, 1.0], [-9, 1.9], [-3, 2.65], [0, 2.85], [2.5, 2.9], [5, 2.2], [7, 1.45], [h, .75], [h + 2, .6]],
  b: [[-len - .5, .2], [-len + 1, .5], [-9, .85], [-3, 1.25], [0, 1.55], [3, 2.1 * w], [6, 2.5 * w], [h, 2.6 * w], [h + 2, 2.5 * w]],
  n: 2.6, len, H: h, r: 3.6, bend: -.4, k: .5, top: (x, z) => h - .06 * z * z
});
function molar() {
  const A = spline([[-6, 3.7], [-4, 4.0], [-1.5, 4.25], [0, 4.45], [1.8, 5.0], [3.8, 5.3], [5.6, 5.0], [7, 4.5], [9, 3.6]]);
  const B = spline([[-6, 3.9], [-4, 4.0], [-1.5, 4.3], [0, 4.55], [1.8, 5.2], [3.8, 5.55], [5.6, 5.35], [7, 4.9], [9, 4.0]]);
  const grooves = (x, z) => Math.min(segDist(x, z, .15, -3.6, -.1, 3.6), segDist(x, z, -4.6, .5, 4.6, .4), segDist(x, z, -.1, -2.0, -4.2, -3.6));
  const cusps = [[-2.7, 2.7, 1.55], [-2.8, -1.3, 1.4], [-1.6, -4.0, 1.0], [2.7, 2.6, 1.75], [2.7, -2.5, 1.6]];
  const top = (x, z) => { let h = 5.45; for (const c of cusps) h += c[2] * g2(x - c[0], z - c[1], 1.65); return h + .4 * (g2(x, z - 4.6, 1.4) + g2(x, z + 4.6, 1.4)) - .65 * Math.exp(-Math.pow(grooves(x, z) / .42, 2)); };
  const ra = spline([[-14, .35], [-13, 1.0], [-10, 1.8], [-6, 2.9], [-3, 3.9], [-1, 4.3]]), rb = spline([[-14, .35], [-13, .8], [-10, 1.3], [-6, 1.75], [-3, 2.0], [-1, 2.2]]);
  const f = (x, y, z) => {
    let d = smax(outline(x, z, A(y), B(y), y > 0 ? 3.0 : 2.7), -(y + 4.4), 1.3);
    if (y > 1) d = smax(d, (y - top(x, z)) * .72, 1.1);
    if (y < -1.5) {
      let root = 1e9;
      for (const s of [1, -1]) { const t = clamp(-y / 14, 0, 1), cz = s * (2.35 + 1.5 * t - .35 * t * t) - 1.1 * t * t; root = Math.min(root, smax(outline(x, z - cz, ra(y), rb(y), 2.2), -(y + 13.6), .8)); }
      d = smin(d, smax(root, y + 1.5, .8), 1.0);
    }
    return d;
  };
  const na = A(.5), nb = B(.5);
  return { f, len: 13.6, H: 7.6, r: 6.2, grooves, neck: (x, z) => outline(x, z, na, nb, 3.0) };
}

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

// ---------- maillage (surface nets) ----------
function mesh(f, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const v = new Float32Array(nx * ny * nz);
  for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, o++) v[o] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const P = [], I = [], cell = new Int32Array(nx * ny * nz).fill(-1), off = [], E = [];
  for (let c = 0; c < 8; c++) off.push((c & 1) + ((c >> 1) & 1) * nx + ((c >> 2) & 1) * nx * ny);
  for (let c = 0; c < 8; c++) for (const b of [1, 2, 4]) if (!(c & b)) E.push([c, c | b]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const o = i + nx * (j + ny * k); let m = 0;
    for (let c = 0; c < 8; c++) if (v[o + off[c]] < 0) m |= 1 << c;
    if (m === 0 || m === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) {
      const va = v[o + off[a]], vb = v[o + off[b]];
      if ((va < 0) === (vb < 0)) continue;
      const t = va / (va - vb);
      sx += (a & 1) + t * ((b & 1) - (a & 1)); sy += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); sz += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1)); n++;
    }
    cell[o] = P.length / 3;
    P.push(lo[0] + (i + sx / n) * h, lo[1] + (j + sy / n) * h, lo[2] + (k + sz / n) * h);
  }
  const step = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const o = i + nx * (j + ny * k);
    for (let ax = 0; ax < 3; ax++) {
      const a = v[o] < 0, b = v[o + step[ax]] < 0; if (a === b) continue;
      const u = step[(ax + 1) % 3], w = step[(ax + 2) % 3], q = [cell[o - u - w], cell[o - w], cell[o], cell[o - u]];
      if (q.some(x => x < 0)) continue;
      if (a) I.push(q[0], q[1], q[2], q[0], q[2], q[3]); else I.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  }
  return { P: new Float32Array(P), I: new Uint32Array(I) };
}
function grad(f, x, y, z) {
  const e = .1, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
  return [gx / l, gy / l, gz / l];
}
function compact(P, I) {
  const map = new Map(), np = [], ni = new Uint32Array(I.length);
  for (let i = 0; i < I.length; i++) { let m = map.get(I[i]); if (m === undefined) { m = map.size; map.set(I[i], m); np.push(P[I[i] * 3], P[I[i] * 3 + 1], P[I[i] * 3 + 2]); } ni[i] = m; }
  return { P: new Float32Array(np), I: ni };
}
function simplify(m, tris, flags) {
  if (m.I.length / 3 <= tris) return m;
  const [ind] = MeshoptSimplifier.simplify(m.I, m.P, 3, tris * 3, 1, flags);
  return compact(m.P, ind);
}

// ---------- couleurs ----------
const hex = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const cmix = (a, b, t) => { t = clamp(t, 0, 1); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
function toothColor(t) {
  return (x, y, z) => {
    const s = z * z / (x * x + z * z + .01), line = 1.3 * s * s - .25, n = noise(x * 1.6 + t.n, y * .7, z * 1.6) - .5;
    const root = cmix(hex(0xe6cf9f), hex(0xcdab72), -y / t.T.len);
    let en = cmix(hex(0xefe4c4), hex(0xfaf7ee), sstep(line, line + 3.5, y));
    en = cmix(en, hex(0xf1f4f4), sstep(t.T.H - 3.2, t.T.H - .3, y));
    if (y > t.T.H - 4) en = cmix(en, hex(0xbfa776), .55 * Math.exp(-Math.pow(t.T.grooves(x, z) / .28, 2)));
    return cmix(root, en, sstep(line - .2, line + .2, y + n * .25)).map(v => v + n * 9);
  };
}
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
function occlusion(occ, p, n) {
  let o = 0;
  for (const [h, w] of [[.35, .34], [.8, .3], [1.6, .22], [3.2, .14]]) o += w * clamp((h - occ(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h, 0, 1);
  return clamp(1 - .6 * o, .44, 1);
}

// ---------- assemblage ----------
const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
function pack(P, N, C, I) {
  if (P.length / 3 > 65535) throw new Error('trop de sommets');
  return { p: b64(Int16Array.from(P, v => Math.round(v * 500))), n: b64(Int8Array.from(N, v => Math.round(v * 127))), c: b64(Uint8Array.from(C, v => clamp(Math.round(v), 0, 255))), i: b64(Uint16Array.from(I)) };
}
function paint(m, normalOf, color, ao) {
  const N = [], C = [];
  for (let i = 0; i < m.P.length; i += 3) {
    const x = m.P[i], y = m.P[i + 1], z = m.P[i + 2], n = normalOf(x, y, z);
    N.push(...n);
    const k = ao(x, y, z, n), c = color(x, y, z, n);
    C.push(c[0] * k, c[1] * k * (.985 + .015 * k), c[2] * k);
  }
  return pack(m.P, N, C, m.I);
}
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
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(Wt, 0); ihdr.writeUInt32BE(Ht, 4); ihdr[8] = 8; ihdr[9] = 6;
const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
out.coupe = { url: 'data:image/png;base64,' + png.toString('base64'), x0: TX.x0, x1: TX.x1, y0: TX.y0, y1: TX.y1 };

const dest = process.argv[2];
writeFileSync(dest, '// Fichier généré par modele.mjs : ne pas modifier.\nexport default ' + JSON.stringify(out) + ';\n');
writeFileSync(dest.replace(/\.js$/, '.coupe.png'), png);
console.log('écrit', dest, Math.round(JSON.stringify(out).length / 1024), 'Ko en', (Date.now() - t0) / 1000, 's ; png', Math.round(png.length / 1024), 'Ko ; rotation', (R45 * 180 / Math.PI).toFixed(1));

// Génère les modèles 3D de l'animation d'avulsion (dents, os, gencive) et la texture de la coupe.
// Les volumes sont décrits par des fonctions de distance, maillés (surface nets), simplifiés (meshoptimizer),
// colorés par sommet avec une occlusion ambiante précalculée. Schéma pédagogique, pas un modèle anatomique exact.
// Unités : millimètres. x : vestibulaire (-) / lingual (+) ; y : vers l'occlusal (0 = collet de la 45) ; z : mésial (+) / distal (-).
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
function spline(pts) {                      // Catmull-Rom 1D, précalculée
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0], N = 600, t = new Float32Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const x = x0 + (x1 - x0) * i / N; let k = 0; while (k < pts.length - 2 && x > pts[k + 1][0]) k++;
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
    const h = p2[0] - p1[0], s = (x - p1[0]) / h, m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * h, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * h;
    const s2 = s * s, s3 = s2 * s;
    t[i] = (2 * s3 - 3 * s2 + 1) * p1[1] + (s3 - 2 * s2 + s) * m1 + (-2 * s3 + 3 * s2) * p2[1] + (s3 - s2) * m2;
  }
  return x => { const u = clamp((x - x0) / (x1 - x0), 0, 1) * N, i = Math.min(N - 1, u | 0); return t[i] + (t[i + 1] - t[i]) * (u - i); };
}
function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }

// ---------- dents ----------
function outline(x, z, a, b, n) { return (Math.pow(Math.pow(Math.abs(x / a), n) + Math.pow(Math.abs(z / b), n), 1 / n) - 1) * Math.min(a, b); }
function singleRoot(o) {
  const A = spline(o.a), B = spline(o.b);
  const top = (x, z) => o.top(x, z);
  const f = (x, y, z) => {
    z -= (y < 0 ? o.bend * (y / o.len) * (y / o.len) : 0);
    let d = outline(x, z, A(y), B(y), y > 0 ? o.n : 2.1);
    d = smax(d, -(y + o.len), .9);
    if (y > 1) d = smax(d, (y - top(x, z)) * .72, 1.1);
    return d;
  };
  const na = A(.5), nb = B(.5);
  return { f, len: o.len, H: o.H, r: o.r, top, grooves: o.grooves, neck: (x, z) => outline(x, z, na, nb, o.n) };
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
function canine() {
  return singleRoot({
    a: [[-17, .3], [-14, 1.4], [-9, 2.4], [-3, 3.3], [0, 3.6], [3, 3.75], [6, 3.1], [8.5, 2.1], [11, 1.0]],
    b: [[-17, .3], [-14, 1.0], [-9, 1.75], [-3, 2.45], [0, 2.7], [3, 3.45], [6, 3.45], [8.5, 2.6], [11, 1.3]],
    n: 2.2, len: 17, H: 9.6, r: 4.3, bend: -.8, grooves: () => 9,
    top: (x, z) => 9.6 - .55 * Math.abs(z) - .24 * x * x
  });
}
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
      for (const s of [1, -1]) {
        const t = clamp(-y / 14, 0, 1), cz = s * (2.35 + 1.5 * t - .35 * t * t) - 1.1 * t * t;
        root = Math.min(root, smax(outline(x, z - cz, ra(y), rb(y), 2.2), -(y + 13.6), .8));
      }
      d = smin(d, smax(root, y + 1.5, .8), 1.0);
    }
    return d;
  };
  const na = A(.5), nb = B(.5);
  return { f, len: 13.6, H: 7.6, r: 6.2, top, grooves, neck: (x, z) => outline(x, z, na, nb, 3.0) };
}

const TEETH = [
  { id: 't45', n: 45, cx: 0, cz: 0, T: premolar(1), h: .19, tris: 9000, half: 0 },
  { id: 't46', n: 46, cx: .35, cz: -9.25, T: molar(), h: .25, tris: 7000, half: -1 },
  { id: 't47', n: 47, cx: .8, cz: -20.0, T: molar(), h: .3, tris: 4200, half: -1 },
  { id: 't44', n: 44, cx: -.2, cz: 7.15, T: premolar(.95), h: .25, tris: 4500, half: 1 },
  { id: 't43', n: 43, cx: -.5, cz: 13.9, T: canine(), h: .27, tris: 4200, half: 1 }
];
function toothAt(t, x, y, z) {
  const lx = x - t.cx, lz = z - t.cz, T = t.T;
  const bx = Math.max(Math.abs(lx), Math.abs(lz)) - T.r - 2.5;
  if (bx > 0 || y < -T.len - 2.5 || y > T.H + 2.5) return Math.max(bx, -T.len - y, y - T.H) + 2.5;
  return T.f(lx, y, lz);
}

// ---------- os ----------
const POLY = [[-4.5, 3], [-4.7, -1], [-5.0, -5], [-5.8, -10], [-6.5, -17], [-6.3, -23.5], [-4.6, -28.6], [-.8, -31.2], [3.4, -30.2], [6.3, -26.4], [7.6, -19.5], [7.4, -12.5], [6.4, -6.5], [5.2, -2.2], [4.7, 3]];
function poly(px, py) {
  let d = 1e9, s = 1;
  for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i, i++) {
    const vix = POLY[i][0], viy = POLY[i][1], ex = POLY[j][0] - vix, ey = POLY[j][1] - viy, wx = px - vix, wy = py - viy;
    const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1), bx = wx - ex * t, by = wy - ey * t;
    d = Math.min(d, bx * bx + by * by);
    const c1 = py >= viy, c2 = py < POLY[j][1], c3 = ex * wy > ey * wx;
    if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s;
  }
  return s * Math.sqrt(d);
}
const widen = z => 1 + .2 * sstep(2.5, 11, -z);
const PEAKS = [-4.1, -14.6, 3.7, 10.6];
function crest(z) { let c = -2.1; for (const p of PEAKS) c += 1.25 * Math.exp(-Math.pow((z - p) / 1.7, 2)); return c; }
const envelope = (x, y, z) => { const w = widen(z); return poly(x / w, y) * Math.min(w, 1.1); };
function canalDist(x, y) { return Math.hypot(x - 1.4, y + 22.2); }
function boneRaw(x, y, z, sock) {
  let d = smax(envelope(x, y, z), y - crest(z), 1.0);
  d += (noise(x * .55, y * .55, z * .55) - .5) * .22;
  if (sock !== false) for (const t of TEETH) d = smax(d, -(toothAt(t, x, y, z) - .3), .12);
  d = Math.max(d, -(canalDist(x, y) - 2.05));
  d = Math.max(d, -(segDist3(x, y, z, 1.4, -22.2, 4.6, -7.5, -17.5, 6.4) - 1.25));      // foramen mentonnier
  return d;
}
function segDist3(px, py, pz, ax, ay, az, bx, by, bz) { const dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp(((px - ax) * dx + (py - ay) * dy + (pz - az) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, py - ay - dy * t, pz - az - dz * t); }

// ---------- gencive ----------
function margin(t, x, z) { const lx = x - t.cx, lz = z - t.cz, s = lz * lz / (lx * lx + lz * lz + .01); return (t.n >= 46 ? .35 : .55) + 1.75 * s * s; }
// hauteur du bord libre et des papilles : surface continue autour des collets
function gumTop(x, z) {
  let sw = 0, sm = 0, md = 1e9;
  for (const t of TEETH) {
    const lz = z - t.cz; if (Math.abs(lz) > t.T.r + 7) continue;
    const d = Math.max(0, t.T.neck(x - t.cx, lz)), w = Math.exp(-d / .55) + 1e-9;
    sw += w; sm += w * margin(t, x, z); md = Math.min(md, d);
  }
  const ridge = crest(z) + 1.7;
  return sw ? mix(ridge, sm / sw, Math.exp(-md / 1.5)) : ridge;
}
function gumRaw(x, y, z) {
  let d = smax(envelope(x, y, z) - 1.35 - .25 * sstep(-6, -10, y), (y - gumTop(x, z)) * .8, 1.0);
  const low = x < 0 ? -15.5 : -12.0;
  d = smax(d, (low + (noise(x * .4, z * .4, 3) - .5) * 1.2) - y, 1.4);
  d = Math.max(d, -boneRaw(x, y, z, false));
  for (const t of TEETH) {
    const T = toothAt(t, x, y, z);
    d = Math.max(d, -(T - .04));
    if (y < crest(z) + .4) d = Math.max(d, -(T - .3));
  }
  return d;
}

// ---------- maillage (surface nets) ----------
function mesh(f, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const v = new Float32Array(nx * ny * nz);
  for (let k = 0, o = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++, o++) v[o] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const P = [], I = [], cell = new Int32Array(nx * ny * nz).fill(-1);
  const off = [], E = [];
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
      const u = step[(ax + 1) % 3], w = step[(ax + 2) % 3];
      const q = [cell[o - u - w], cell[o - w], cell[o], cell[o - u]];
      if (q.some(x => x < 0)) continue;
      if (a) I.push(q[0], q[1], q[2], q[0], q[2], q[3]); else I.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    }
  }
  return { P: new Float32Array(P), I: new Uint32Array(I) };
}
function grad(f, x, y, z) {
  const e = .08, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
  return [gx / l, gy / l, gz / l];
}
function compact(P, I) {
  const map = new Map(), np = [], ni = new Uint32Array(I.length);
  for (let i = 0; i < I.length; i++) { let m = map.get(I[i]); if (m === undefined) { m = map.size; map.set(I[i], m); np.push(P[I[i] * 3], P[I[i] * 3 + 1], P[I[i] * 3 + 2]); } ni[i] = m; }
  return { P: new Float32Array(np), I: ni };
}
function simplify(m, tris) {
  if (m.I.length / 3 <= tris) return m;
  const [ind] = MeshoptSimplifier.simplify(m.I, m.P, 3, tris * 3, 1);
  return compact(m.P, ind);
}

// ---------- couleurs ----------
const hex = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const cmix = (a, b, t) => { t = clamp(t, 0, 1); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
function toothColor(t) {
  return (x, y, z) => {
    const lx = x - t.cx, lz = z - t.cz, s = lz * lz / (lx * lx + lz * lz + .01), line = 1.3 * s * s - .25;
    const n = noise(x * 1.6, y * .7, z * 1.6) - .5;
    let root = cmix(hex(0xe6cf9f), hex(0xcdab72), -y / t.T.len);
    let en = cmix(hex(0xefe4c4), hex(0xfaf7ee), sstep(line, line + 3.5, y));
    en = cmix(en, hex(0xf1f4f4), sstep(t.T.H - 3.2, t.T.H - .3, y));
    if (y > t.T.H - 4) en = cmix(en, hex(0xbfa776), .55 * Math.exp(-Math.pow(t.T.grooves(lx, lz) / .28, 2)));
    const c = cmix(root, en, sstep(line - .2, line + .2, y + n * .25));
    return c.map(v => v + n * 9);
  };
}
function boneColor(x, y, z) {
  let c = cmix(hex(0xe9dab4), hex(0xdcc694), noise(x * .35, y * .35, z * .35));
  c = c.map(v => v + (noise(x * 2.2, y * 2.2, z * 2.2) - .5) * 16);
  if (noise(x * 1.25, y * 1.25, z * 1.25) > .77) c = cmix(c, hex(0xb89a6a), .55);        // pertuis vasculaires
  let s = 1e9; for (const t of TEETH) s = Math.min(s, toothAt(t, x, y, z) - .3);
  if (s < .45) c = cmix(hex(0xb97262), c, sstep(.05, .45, s));                             // paroi alvéolaire (ligament)
  if (canalDist(x, y) < 2.4) c = hex(0x9c7d57);
  return c;
}
function gumColor(x, y, z) {
  const muco = (x < 0 ? -7.2 : -6.6) + (noise(z * .45, 7, x * .3) - .5) * 1.2;
  const st = noise(x * 2.6, y * 2.6, z * 2.6) - .5;
  let c = cmix(hex(0xcb676b), hex(0xdf8c87), sstep(muco - .8, muco + 1.2, y));
  c = c.map(v => v + st * (y > muco ? 13 : 4) + (noise(x * .5, y * .5, z * .5) - .5) * 10);
  if (y < muco - .5 && noise(x * .9, y * 2.4, z * .9) > .72) c = cmix(c, hex(0xa8404c), .22);      // vascularisation de la muqueuse
  let m = 1e9; for (const t of TEETH) { const T = toothAt(t, x, y, z); if (T < 1.6) m = Math.min(m, Math.abs(margin(t, x, z) - y)); }
  return cmix(c, hex(0xeaa49b), (1 - sstep(.1, .9, m)) * .7);
}
// occlusion ambiante : les autres volumes assombrissent les creux
function sceneSDF(withTarget, soft) {
  return (x, y, z) => {
    let d = 1e9;
    for (const t of TEETH) if (withTarget || t.n !== 45) d = Math.min(d, toothAt(t, x, y, z));
    if (soft) d = Math.min(d, boneRaw(x, y, z), gumRaw(x, y, z));
    return d;
  };
}
function occlusion(occ, x, y, z, n) {
  let o = 0;
  for (const [h, w] of [[.35, .34], [.8, .3], [1.6, .22], [3.0, .14]]) o += w * clamp((h - occ(x + n[0] * h, y + n[1] * h, z + n[2] * h)) / h, 0, 1);
  return clamp(1 - .62 * o, .42, 1);
}

// ---------- assemblage ----------
const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
function pack(P, N, C, I) {
  if (P.length / 3 > 65535) throw new Error('trop de sommets');
  return { p: b64(Int16Array.from(P, v => Math.round(v * 500))), n: b64(Int8Array.from(N, v => Math.round(v * 127))), c: C ? b64(Uint8Array.from(C, v => clamp(Math.round(v), 0, 255))) : null, i: b64(Uint16Array.from(I)) };
}
function paint(m, normalOf, color, occ) {
  const N = [], C = [];
  for (let i = 0; i < m.P.length; i += 3) {
    const x = m.P[i], y = m.P[i + 1], z = m.P[i + 2], n = normalOf(x, y, z);
    N.push(...n);
    const ao = occ ? occlusion(occ, x, y, z, n) : 1, c = color(x, y, z);
    C.push(c[0] * ao, c[1] * ao * (.985 + .015 * ao), c[2] * ao);
  }
  return pack(m.P, N, C, m.I);
}
const out = {};
const t0 = Date.now();
for (const t of TEETH) {
  const f = (x, y, z) => toothAt(t, x, y, z), T = t.T, r = T.r + 1.2;
  const m = simplify(mesh(f, [t.cx - r, -T.len - 1.2, t.cz - r], [t.cx + r, T.H + 2.4, t.cz + r], t.h), t.tris);
  const others = (x, y, z) => { let d = f(x, y, z); if (t.n !== 45) for (const u of TEETH) if (u !== t && u.n !== 45) d = Math.min(d, toothAt(u, x, y, z)); if (y < margin(t, x, z)) d = Math.min(d, t.n === 45 ? d : gumRaw(x, y, z)); return d; };
  out[t.id] = paint(m, (x, y, z) => grad(f, x, y, z), toothColor(t), others);
  console.log(t.id, m.P.length / 3, 'sommets', m.I.length / 3, 'triangles');
}
// os et gencive : moitié arrière (distale) et moitié avant (mésiale), séparées par le plan de coupe z = 0
function half(name, raw, sign, zEnd, lo, hi, h, tris, color, isBone) {
  const clip = (x, y, z) => Math.max(raw(x, y, z), sign * z, sign > 0 ? zEnd - z : z - zEnd);
  const m = mesh(clip, lo, hi, h);
  // triangles du plan de coupe séparés (normale plane, texture)
  const cap = [], surf = [];
  for (let i = 0; i < m.I.length; i += 3) {
    const flat = [0, 1, 2].every(k => Math.abs(m.P[m.I[i + k] * 3 + 2]) < h * .45);
    (flat ? cap : surf).push(m.I[i], m.I[i + 1], m.I[i + 2]);
  }
  for (const v of cap) m.P[v * 3 + 2] = 0;
  const s = simplify(compact(m.P, Uint32Array.from(surf)), tris), c = simplify(compact(m.P, Uint32Array.from(cap)), isBone ? 2600 : 900);
  const base = sceneSDF(false, true), occ = (x, y, z) => (sign * z > 0 || (sign > 0 ? z < zEnd : z > zEnd)) ? 10 : base(x, y, z);
  const normal = (x, y, z) => Math.abs(z - zEnd) < h * .6 ? [0, 0, -sign] : grad(raw, x, y, z);
  out[name] = paint(s, normal, color, occ);
  out[name + 'Cap'] = paint(c, () => [0, 0, -sign], isBone ? () => [255, 255, 255] : (x, y) => cmix(hex(0xe58f8b), hex(0xf0b0a8), noise(x * 1.4, y * 1.4, 1)), null);
  console.log(name, s.P.length / 3, '+', c.P.length / 3, 'sommets', (s.I.length + c.I.length) / 3, 'triangles');
}
half('boneB', boneRaw, 1, -26.5, [-11, -32.6, -27.2], [12, 3, .75], .31, 12000, boneColor, true);
half('boneF', boneRaw, -1, 18.5, [-11, -32.6, -.75], [12, 3, 19.2], .31, 8000, boneColor, true);
half('gumB', gumRaw, 1, -26.5, [-11, -17, -27.2], [12, 4.6, .75], .26, 19000, gumColor, false);
half('gumF', gumRaw, -1, 18.5, [-11, -17, -.75], [12, 4.6, 19.2], .26, 12000, gumColor, false);

// ---------- texture du plan de coupe de l'os ----------
const TX = { x0: -10, x1: 12, y0: -33, y1: 3, s: 26 };
const W = Math.round((TX.x1 - TX.x0) * TX.s), H = Math.round((TX.y1 - TX.y0) * TX.s);
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const x = TX.x0 + (i + .5) / TX.s, y = TX.y1 - (j + .5) / TX.s;
  const depth = -smax(envelope(x, y, 0), y - crest(0), 1.0);
  let sock = 1e9; for (const t of TEETH) sock = Math.min(sock, toothAt(t, x, y, 0) - .3);
  const cortex = (x < 0 ? 1.0 : 1.3) + (x < 0 ? .7 : 1.2) * sstep(-9, -16, y);
  const wx = x + (noise(x * .9, y * .9, 5) - .5) * 1.3, wy = y + (noise(x * .9, y * .9, 9) - .5) * 1.3;
  // os spongieux : travées claires autour d'alvéoles médullaires sombres
  const cellN = noise(wx * 1.05, wy * .95, 2) * .68 + noise(wx * 2.3, wy * 2.3, 4) * .32;
  let c = cmix(hex(0xe7d3a6), hex(0xa4583f), sstep(.52, .66, cellN));
  c = cmix(c, hex(0x7d3629), sstep(.68, .8, cellN) * .7);
  c = cmix(c, hex(0xf3e6c2), (1 - sstep(.02, .09, Math.abs(cellN - .5))) * .65);
  // corticale dense
  const compactBone = cmix(hex(0xf1e5c4), hex(0xdfcb9c), noise(x * 1.1, y * 3.2, 1) * .8 + (noise(x * 7, y * 7, 3) > .72 ? .5 : 0));
  c = cmix(compactBone, c, sstep(cortex - .35, cortex + .45, depth + (noise(x * 1.5, y * 1.5, 8) - .5)));
  // lamina dura autour des alvéoles, paroi du canal mandibulaire
  c = cmix(hex(0xf6eccd), c, sstep(.22, .45, sock));
  c = cmix(hex(0xd2bb8a), c, sstep(.45, .75, canalDist(x, y) - 2.05));
  c = cmix(hex(0xbfa273), c, sstep(.0, .3, depth));
  const o = j * (W * 3 + 1) + 1 + i * 3;
  raw[o] = c[0]; raw[o + 1] = c[1]; raw[o + 2] = c[2];
}
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
out.coupe = { url: 'data:image/png;base64,' + png.toString('base64'), x0: TX.x0, x1: TX.x1, y0: TX.y0, y1: TX.y1 };

const dest = process.argv[2];
writeFileSync(dest, '// Fichier généré par modele.mjs : ne pas modifier.\nexport default ' + JSON.stringify(out) + ';\n');
console.log('écrit', dest, Math.round(JSON.stringify(out).length / 1024), 'Ko en', (Date.now() - t0) / 1000, 's ; png', Math.round(png.length / 1024), 'Ko');

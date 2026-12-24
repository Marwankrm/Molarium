// Fonctions communes aux générateurs de modèles 3D : bruit, distances, formes des dents, maillage, couleurs, export.
// À importer depuis un dossier contenant node_modules/meshoptimizer.
import { deflateSync } from 'node:zlib';
import { createRequire } from 'node:module';
const require = createRequire(process.cwd() + '/');
const { MeshoptSimplifier } = await import(require.resolve('meshoptimizer/simplifier'));
await MeshoptSimplifier.ready;

// ---------- outils ----------
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k, 0, 1); return mix(b, a, h) - k * h * (1 - h); };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const g2 = (dx, dz, s) => Math.exp(-(dx * dx + dz * dz) / (s * s));
export function hash(x, y, z) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
export function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), f = t => t * t * (3 - 2 * t);
  const u = f(x - xi), v = f(y - yi), w = f(z - zi), h = (a, b, c) => hash(xi + a, yi + b, zi + c);
  return mix(mix(mix(h(0, 0, 0), h(1, 0, 0), u), mix(h(0, 1, 0), h(1, 1, 0), u), v), mix(mix(h(0, 0, 1), h(1, 0, 1), u), mix(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
export function spline(pts) {
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0], N = 600, t = new Float32Array(N + 1);
  for (let i = 0; i <= N; i++) {
    const x = x0 + (x1 - x0) * i / N; let k = 0; while (k < pts.length - 2 && x > pts[k + 1][0]) k++;
    const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(pts.length - 1, k + 2)];
    const h = p2[0] - p1[0], s = (x - p1[0]) / h, m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * h, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * h, s2 = s * s, s3 = s2 * s;
    t[i] = (2 * s3 - 3 * s2 + 1) * p1[1] + (s3 - 2 * s2 + s) * m1 + (-2 * s3 + 3 * s2) * p2[1] + (s3 - s2) * m2;
  }
  return x => { const u = clamp((x - x0) / (x1 - x0), 0, 1) * N, i = Math.min(N - 1, u | 0); return t[i] + (t[i + 1] - t[i]) * (u - i); };
}
export function segDist(px, pz, ax, az, bx, bz) { const dx = bx - ax, dz = bz - az, t = clamp(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(px - ax - dx * t, pz - az - dz * t); }
export function polyDist(P, px, py) {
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
export function outline(x, z, a, b, n) { return (Math.pow(Math.pow(Math.abs(x / a), n) + Math.pow(Math.abs(z / b), n), 1 / n) - 1) * Math.min(a, b); }
export function singleRoot(o) {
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
export function premolar(k) {
  const grooves = (x, z) => Math.min(segDist(x, z, .25, -1.9, .1, 1.9), segDist(x, z, .1, 1.9, -1.1, 2.6), segDist(x, z, .25, -1.9, 1.3, -2.5));
  return singleRoot({
    a: [[-14.5, .3], [-13.6, 1.0], [-11, 1.7], [-7, 2.4], [-3, 2.95], [0, 3.2], [1.6, 3.65], [3.6, 3.95], [5.6, 3.75], [7.4, 3.2], [10, 2.2]].map(p => [p[0], p[1] * k]),
    b: [[-14.5, .3], [-13.6, .8], [-11, 1.35], [-7, 1.85], [-3, 2.2], [0, 2.45], [1.6, 3.15], [3.6, 3.55], [5.6, 3.45], [7.4, 2.9], [10, 2.0]].map(p => [p[0], p[1] * k]),
    n: 2.45, len: 14.5 * k, H: 8.6, r: 4.6, bend: -1.1, grooves,
    top: (x, z) => 6.55 + 2.05 * g2(x + 1.9, z - .1, 2.0) + (k < 1 ? .5 : 1.35) * g2(x - 2.0, z - .4, 1.7) + .75 * (g2(x, z - 2.9, 1.35) + g2(x, z + 2.9, 1.35)) - .55 * Math.exp(-Math.pow(grooves(x, z) / .42, 2))
  });
}
export const canine = () => singleRoot({
  a: [[-17, .3], [-14, 1.4], [-9, 2.4], [-3, 3.2], [0, 3.45], [3, 3.6], [6, 2.95], [8.5, 2.0], [11, 1.0]],
  b: [[-17, .3], [-14, 1.0], [-9, 1.75], [-3, 2.35], [0, 2.6], [3, 3.25], [6, 3.25], [8.5, 2.45], [11, 1.2]],
  n: 2.2, len: 16, H: 9.6, r: 4.2, bend: -.8, top: (x, z) => 9.6 - .55 * Math.abs(z) - .24 * x * x
});
export const incisor = (w, h, len) => singleRoot({
  a: [[-len - .5, .3], [-len + 1, 1.0], [-9, 1.9], [-3, 2.65], [0, 2.85], [2.5, 2.9], [5, 2.2], [7, 1.45], [h, .75], [h + 2, .6]],
  b: [[-len - .5, .2], [-len + 1, .5], [-9, .85], [-3, 1.25], [0, 1.55], [3, 2.1 * w], [6, 2.5 * w], [h, 2.6 * w], [h + 2, 2.5 * w]],
  n: 2.6, len, H: h, r: 3.6, bend: -.4, k: .5, top: (x, z) => h - .06 * z * z
});
export function molar() {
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

// ---------- maillage (surface nets) ----------
export function mesh(f, lo, hi, h) {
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
export function grad(f, x, y, z) {
  const e = .1, gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1;
  return [gx / l, gy / l, gz / l];
}
export function compact(P, I) {
  const map = new Map(), np = [], ni = new Uint32Array(I.length);
  for (let i = 0; i < I.length; i++) { let m = map.get(I[i]); if (m === undefined) { m = map.size; map.set(I[i], m); np.push(P[I[i] * 3], P[I[i] * 3 + 1], P[I[i] * 3 + 2]); } ni[i] = m; }
  return { P: new Float32Array(np), I: ni };
}
export function simplify(m, tris, flags) {
  if (m.I.length / 3 <= tris) return m;
  const [ind] = MeshoptSimplifier.simplify(m.I, m.P, 3, tris * 3, 1, flags);
  return compact(m.P, ind);
}

// ---------- couleurs ----------
export const hex = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
export const cmix = (a, b, t) => { t = clamp(t, 0, 1); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
export function toothColor(t) {
  return (x, y, z) => {
    const s = z * z / (x * x + z * z + .01), line = 1.3 * s * s - .25, n = noise(x * 1.6 + t.n, y * .7, z * 1.6) - .5;
    const root = cmix(hex(0xe6cf9f), hex(0xcdab72), -y / t.T.len);
    let en = cmix(hex(0xefe4c4), hex(0xfaf7ee), sstep(line, line + 3.5, y));
    en = cmix(en, hex(0xf1f4f4), sstep(t.T.H - 3.2, t.T.H - .3, y));
    if (y > t.T.H - 4) en = cmix(en, hex(0xbfa776), .55 * Math.exp(-Math.pow(t.T.grooves(x, z) / .28, 2)));
    return cmix(root, en, sstep(line - .2, line + .2, y + n * .25)).map(v => v + n * 9);
  };
}
export function occlusion(occ, p, n) {
  let o = 0;
  for (const [h, w] of [[.35, .34], [.8, .3], [1.6, .22], [3.2, .14]]) o += w * clamp((h - occ(p[0] + n[0] * h, p[1] + n[1] * h, p[2] + n[2] * h)) / h, 0, 1);
  return clamp(1 - .6 * o, .44, 1);
}

// ---------- assemblage ----------
export const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
export function pack(P, N, C, I) {
  if (P.length / 3 > 65535) throw new Error('trop de sommets');
  return { p: b64(Int16Array.from(P, v => Math.round(v * 500))), n: b64(Int8Array.from(N, v => Math.round(v * 127))), c: b64(Uint8Array.from(C, v => clamp(Math.round(v), 0, 255))), i: b64(Uint16Array.from(I)) };
}
export function paint(m, normalOf, color, ao) {
  const N = [], C = [];
  for (let i = 0; i < m.P.length; i += 3) {
    const x = m.P[i], y = m.P[i + 1], z = m.P[i + 2], n = normalOf(x, y, z);
    N.push(...n);
    const k = ao(x, y, z, n), c = color(x, y, z, n);
    C.push(c[0] * k, c[1] * k * (.985 + .015 * k), c[2] * k);
  }
  return pack(m.P, N, C, m.I);
}

// image RGBA -> PNG
const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4); data.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
export function png(raw, w, h) {            // raw : lignes précédées d'un octet de filtre
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

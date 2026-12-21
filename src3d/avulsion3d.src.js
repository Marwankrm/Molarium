/* Avulsion dentaire simple : animation 3D pas à pas (Three.js, licence MIT).
   Hémi-mandibule droite : avulsion de la 45, voisines 44, 43 (mésiales) et 46, 47 (distales), coupe vestibulo-linguale au niveau de la 45.
   Les volumes (dents, os, gencive) sont générés par src3d/modele.mjs ; les instruments sont modélisés ici.
   Schéma pédagogique, pas un modèle anatomique exact. Compilé par src3d/build.sh en js/vendor/avulsion3d.js. */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Color, Group, Mesh, Vector2, Vector3, Quaternion, Matrix4, Plane, CatmullRomCurve3,
  BufferGeometry, BufferAttribute, LatheGeometry, CylinderGeometry, SphereGeometry, TubeGeometry, CircleGeometry, TorusGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, ShadowMaterial, SpriteMaterial, Sprite, CanvasTexture, TextureLoader,
  DirectionalLight, HemisphereLight, PMREMGenerator, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, DoubleSide, BackSide
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import DATA from './mesh-data.js';

var STEPS = [
  { t: 'Anesthésie', tag: 'Articaïne adrénalinée 1/200 000', x: 'Anesthésie para-apicale, tronculaire ou intraligamentaire selon la dent. Attendre que l\'anesthésie soit efficace avant de commencer.' },
  { t: 'Syndesmotomie', tag: 'Syndesmotome', x: 'Le syndesmotome désinsère l\'attache gingivale autour du collet de la dent, pour préparer la luxation.' },
  { t: 'Luxation', tag: 'Élévateur', x: 'L\'élévateur prend appui sur l\'os, jamais sur la dent voisine. Il rompt les fibres du ligament et ébranle la dent dans son alvéole.' },
  { t: 'Extraction', tag: 'Davier à prémolaire mandibulaire', x: 'Le davier saisit la dent au plus près du collet. Mouvements adaptés à l\'anatomie radiculaire (ici : de latéralité, puis traction). En cas de résistance, chercher la cause plutôt que forcer.' },
  { t: 'Contrôle de l\'alvéole', tag: 'Curette de Lucas · chlorhexidine', x: 'Curetage du tissu de granulation, irrigation à la chlorhexidine et vérification de la dent extraite : la racine doit être entière.' },
  { t: 'Hémostase et suture', tag: 'Éponge résorbable · Polysorb 4-0', x: 'Compression, éponge résorbable dans l\'alvéole si besoin, rapprochement des berges et suture (points simples ou en croix).' }
];
var CAMS = [
  { p: [-52, 16, 80], t: [-8, -8, -3] },
  { p: [-38, 30, 46], t: [-2, -2, -2] },
  { p: [-40, 28, 48], t: [-3, 0, -1] },
  { p: [-76, 38, 72], t: [0, 10.5, 3] },
  { p: [-44, 36, 72], t: [-6, -1, 0] },
  { p: [-34, 44, 54], t: [-4, -2, -2] }
];
var ROOT_PIVOT = new Vector3(0, -9, 0), Y = new Vector3(0, 1, 0);

// ---------- petits outils ----------
function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
function lerp(a, b, k) { return a + (b - a) * k; }
function V(a) { return new Vector3(a[0], a[1], a[2] || 0); }
function el(tag, attrs, kids) {
  var n = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k === 'class') n.className = attrs[k]; else if (k === 'text') n.textContent = attrs[k];
    else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
  });
  (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return n;
}

// ---------- décodage des modèles générés ----------
function bytes(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }
var LIN = null;
function geometry(d) {
  if (!LIN) { LIN = new Float32Array(256); for (var k = 0; k < 256; k++) { var c = k / 255; LIN[k] = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); } }
  var p = new Int16Array(bytes(d.p)), n = new Int8Array(bytes(d.n)), g = new BufferGeometry();
  var P = new Float32Array(p.length), N = new Float32Array(n.length);
  for (var i = 0; i < p.length; i++) { P[i] = p[i] / 500; N[i] = n[i] / 127; }
  g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3));
  if (d.c) { var cu = new Uint8Array(bytes(d.c)), C = new Float32Array(cu.length); for (var j = 0; j < cu.length; j++) C[j] = LIN[cu[j]]; g.setAttribute('color', new BufferAttribute(C, 3)); }
  g.setIndex(new BufferAttribute(new Uint16Array(bytes(d.i)), 1));
  return g;
}
function planarUV(g, T) {
  var p = g.attributes.position, uv = new Float32Array(p.count * 2);
  for (var i = 0; i < p.count; i++) { uv[2 * i] = (p.getX(i) - T.x0) / (T.x1 - T.x0); uv[2 * i + 1] = (p.getY(i) - T.y0) / (T.y1 - T.y0); }
  g.setAttribute('uv', new BufferAttribute(uv, 2)); return g;
}

// ---------- outils de modélisation des instruments ----------
// balayage d'une section elliptique le long d'une courbe ; a(t) largeur, b(t) épaisseur ; ref oriente la section
function sweep(pts, a, b, mat, ref, n, m) {
  n = n || 60; m = m || 16; var c = new CatmullRomCurve3(pts.map(V), false, 'catmullrom', .4), up = V(ref || [0, 0, 1]);
  var P = [], I = [], s = new Vector3(), u = new Vector3(), t = new Vector3(), q = new Vector3();
  for (var i = 0; i <= n; i++) {
    var k = i / n; c.getPointAt(k, q); c.getTangentAt(k, t);
    s.crossVectors(t, up).normalize(); u.crossVectors(s, t).normalize();
    var ra = a(k), rb = b(k);
    for (var j = 0; j < m; j++) { var th = j / m * Math.PI * 2, cs = Math.cos(th) * ra, sn = Math.sin(th) * rb; P.push(q.x + s.x * cs + u.x * sn, q.y + s.y * cs + u.y * sn, q.z + s.z * cs + u.z * sn); }
  }
  for (var i2 = 0; i2 < n; i2++) for (var j2 = 0; j2 < m; j2++) { var o = i2 * m + j2, o1 = i2 * m + (j2 + 1) % m; I.push(o, o + m, o1, o1, o + m, o1 + m); }
  var last = n * m, c0 = P.length / 3; c.getPointAt(0, q); P.push(q.x, q.y, q.z); c.getPointAt(1, q); P.push(q.x, q.y, q.z);
  for (var j3 = 0; j3 < m; j3++) { I.push(c0, j3, (j3 + 1) % m); I.push(c0 + 1, last + (j3 + 1) % m, last + j3); }
  var g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals();
  var mesh = new Mesh(g, mat); mesh.castShadow = true; return mesh;
}
function lathe(prof, mat, sides, flat) {
  var g = new LatheGeometry(prof.map(function (p) { return new Vector2(p[0], p[1]); }), sides || 40);
  if (flat) { g = g.toNonIndexed(); g.computeVertexNormals(); }
  var m = new Mesh(g, mat); m.castShadow = true; return m;
}
function cyl(r1, r2, h, y, mat, s) { var m = new Mesh(new CylinderGeometry(r1, r2, h, s || 24), mat); m.position.y = y; m.castShadow = true; return m; }
function ring(r, th, y, mat) { var m = new Mesh(new TorusGeometry(r, th, 12, 32), mat); m.rotation.x = Math.PI / 2; m.position.y = y; m.castShadow = true; return m; }
function add(g) { for (var i = 1; i < arguments.length; i++) g.add(arguments[i]); return g; }
function aim(o, tip, dir, roll) {          // place l'instrument : pointe en tip, manche vers dir
  o.position.copy(tip); o.quaternion.setFromUnitVectors(Y, dir.clone().normalize());
  if (roll) o.quaternion.multiply(new Quaternion().setFromAxisAngle(Y, roll));
  o.visible = true;
}

function instruments(M) {
  var I = {};
  // seringue à carpule
  var syr = new Group();
  add(syr, cyl(.2, .2, 15.5, 7.9, M.metal, 10), cyl(.02, .2, .8, .4, M.metal, 10),
    lathe([[0, 15.2], [.55, 15.2], [.75, 16.2], [1.5, 16.6], [1.5, 18.6], [1.1, 19], [1.1, 20.2], [0, 20.2]], M.metalDark),
    lathe([[2.2, 20.2], [3.5, 20.6], [3.5, 23.4], [2.9, 23.8]], M.metal), lathe([[2.9, 48], [3.5, 48.4], [3.5, 51.5], [1.6, 52], [1.6, 52.6]], M.metal));
  [-1, 1].forEach(function (s) { add(syr, sweep([[s * 3.2, 23], [s * 3.2, 36], [s * 3.2, 49]], function () { return .5; }, function () { return 1.5; }, M.metal, [0, 0, 1], 8, 14)); });
  add(syr, cyl(2.45, 2.45, 25, 36, M.glass), cyl(1.2, 1.2, 1.4, 23, M.metalDark));
  var liq = cyl(2.15, 2.15, 19, 33, M.anest); add(syr, liq);
  [-1, 1].forEach(function (s) { add(syr, sweep([[s * 2.8, 50.5], [s * 6, 50], [s * 8.6, 47.8], [s * 9.4, 45.4]], function (t) { return 1.25 - .35 * t; }, function (t) { return 1.6 - .5 * t; }, M.metal, [0, 0, 1], 20, 12)); });
  var plg = new Group(), tr = new Mesh(new TorusGeometry(3.4, .75, 14, 36), M.metal); tr.position.y = 22; tr.castShadow = true;
  add(plg, cyl(.75, .75, 17, 9.5, M.metal), tr, cyl(1.5, 1.5, 1.2, 1, M.rubber)); plg.position.y = 45; add(syr, plg);
  syr.userData = { plg: plg, liq: liq }; I.syr = syr;

  // manche octogonal à gorges (syndesmotome, curette)
  function handle(g, y0) {
    add(g, lathe([[0, y0], [.9, y0], [1.15, y0 + 3], [1.8, y0 + 5], [1.8, y0 + 25], [1.45, y0 + 27], [1.45, y0 + 29], [0, y0 + 29.6]], M.metal, 8, true));
    for (var k = 0; k < 5; k++) add(g, ring(1.84, .16, y0 + 8 + k * 1.5, M.metalDark));
  }
  var syn = new Group();
  add(syn, sweep([[.0, 0], [-.35, 1.8], [-.3, 4.6], [.0, 7.2]], function (t) { return .22 + 1.05 * Math.sin(Math.min(1, t * 1.6) * Math.PI / 2) * (1 - .55 * Math.max(0, t - .55) / .45); }, function (t) { return .12 + .3 * t; }, M.metal, [1, 0, 0], 40, 20),
    sweep([[0, 7], [.15, 11], [0, 17]], function (t) { return .45 + .35 * t; }, function (t) { return .45 + .35 * t; }, M.metal));
  handle(syn, 16.5); I.syn = syn;

  var elv = new Group();
  add(elv, sweep([[0, 0], [-.1, 1.5], [-.2, 5], [0, 9]], function (t) { return .25 + 1.6 * Math.sin(Math.min(1, t * 2.2) * Math.PI / 2) * (1 - .45 * t); }, function (t) { return .12 + .75 * t; }, M.metal, [1, 0, 0], 40, 20),
    cyl(.72, .85, 14, 15.5, M.metal),
    lathe([[0, 22], [1.7, 22], [1.9, 23.5], [1.55, 26], [2.4, 30], [3.3, 36], [3.5, 40], [3.1, 43], [1.8, 44.6], [0, 45]], M.metalMat));
  add(elv, ring(1.75, .22, 23.2, M.metalDark)); I.elv = elv;

  // davier à prémolaire mandibulaire : mors à angle droit, charnière à axe vertical, branches vers l'avant
  var fx = new Group(), J = [0, 10.2, 6.2];
  function arm(s) {
    var piv = new Group(); piv.position.set(J[0], J[1], J[2]);
    var rel = function (p) { return [p[0] - J[0], p[1] - J[1], p[2] - J[2]]; };
    var beak = sweep([[s * 3.55, .2, 0], [s * 4.15, 2.4, 0], [s * 4.3, 6, .4], [s * 2.6, 9.4, 2.6], [s * .7, 10.2 + s * .35, 5]].map(rel),
      function (t) { return lerp(1.55, 1.05, t); }, function (t) { return lerp(.22, 1.0, Math.sqrt(t)); }, M.metal, [s, 0, 0], 48, 18);
    // section : largeur selon z (mésio-distal), épaisseur selon x
    var grip = sweep([[s * .7, 10.2 + s * .35, 5], [-s * 1.2, 10.2 + s * .35, 7.6], [-s * 3.4, 10.2, 12], [-s * 5.6, 10.2, 22], [-s * 5.9, 10.2, 34], [-s * 4.4, 10.2, 45]].map(rel),
      function (t) { return 1.05 + .55 * Math.min(1, t * 2.5); }, function (t) { return 1.0 + .45 * Math.min(1, t * 2.5); }, M.metal, [0, 1, 0], 64, 18);
    add(piv, beak, grip);
    for (var k = 0; k < 7; k++) { var rg = new Mesh(new TorusGeometry(1.62, .14, 8, 24), M.metalDark), z = 27 + k * 1.7; rg.position.set(-s * 5.85 + s * .045 * Math.max(0, z - 32) * 2, 10.2 - J[1], z - J[2]); piv.add(rg); }
    return piv;
  }
  var armA = arm(1), armB = arm(-1);
  add(fx, armA, armB);
  var pin = cyl(.95, .95, 3.4, J[1], M.metalDark); pin.position.set(J[0], J[1], J[2]); add(fx, pin);
  fx.userData = { a: armA, b: armB }; I.fx = fx;

  // curette de Lucas
  var cur = new Group();
  var spoon = new Mesh(new SphereGeometry(1.25, 28, 18, 0, Math.PI), M.metalDS); spoon.scale.set(.85, 1.35, .75); spoon.position.set(0, 1.6, .35); spoon.castShadow = true;
  add(cur, spoon, sweep([[0, 2.9], [0, 5], [.5, 8], [1.1, 11], [.4, 14], [0, 17]], function (t) { return .33 + .45 * t; }, function (t) { return .33 + .45 * t; }, M.metal, [0, 0, 1], 48, 12));
  handle(cur, 16.5); I.cur = cur;

  // seringue d'irrigation à aiguille courbe
  var irr = new Group();
  add(irr, sweep([[0, 0], [0, 4], [.8, 8], [2.6, 12]], function () { return .34; }, function () { return .34; }, M.metal, [0, 0, 1], 30, 10));
  var barrelG = new Group(); barrelG.position.set(2.6, 11.6, 0); barrelG.rotation.z = -.42;
  add(barrelG, lathe([[0, 0], [.9, .2], [.9, 2.4], [2.9, 4.2], [2.9, 24], [3.4, 24.4], [3.4, 25.2], [0, 25.2]], M.glass), cyl(2.55, 2.55, 15, 12, M.chx), cyl(2.6, 2.6, 1.6, 20.4, M.rubber), cyl(.8, .8, 12, 27, M.plastic), cyl(3, 3, 1, 33.2, M.plastic));
  add(irr, barrelG); I.irr = irr;
  return I;
}

// ---------- scène ----------
function build(renderer) {
  var M = {
    tooth: new MeshPhysicalMaterial({ vertexColors: true, roughness: .34, clearcoat: .7, clearcoatRoughness: .22, sheen: .15, sheenColor: new Color(0xfff4dc) }),
    bone: new MeshStandardMaterial({ vertexColors: true, roughness: .72 }),
    gum: new MeshPhysicalMaterial({ vertexColors: true, roughness: .42, clearcoat: .35, clearcoatRoughness: .42 }),
    gumCap: new MeshStandardMaterial({ vertexColors: true, roughness: .75 }),
    metal: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24 }),
    metalMat: new MeshStandardMaterial({ color: 0xc3cbd2, metalness: 1, roughness: .42 }),
    metalDark: new MeshStandardMaterial({ color: 0x8b959e, metalness: 1, roughness: .33 }),
    metalDS: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24, side: DoubleSide }),
    rubber: new MeshStandardMaterial({ color: 0x3a4248, roughness: .8 }),
    plastic: new MeshStandardMaterial({ color: 0xeef2f4, roughness: .4 }),
    glass: new MeshPhysicalMaterial({ color: 0xe8f8fa, roughness: .04, transparent: true, opacity: .26, clearcoat: 1, depthWrite: false }),
    anest: new MeshPhysicalMaterial({ color: 0x9fd9e0, roughness: .15, transparent: true, opacity: .62 }),
    chx: new MeshPhysicalMaterial({ color: 0x1f9fb0, roughness: .15, transparent: true, opacity: .7 }),
    blood: new MeshPhysicalMaterial({ color: 0x8e1b22, roughness: .22, clearcoat: .8, side: BackSide, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: [new Plane(new Vector3(0, -1, 0), -1.4)] }),
    nerve: new MeshStandardMaterial({ color: 0xf0cf62, roughness: .5 }),
    artery: new MeshStandardMaterial({ color: 0xbc2f33, roughness: .45 }),
    vein: new MeshStandardMaterial({ color: 0x3f5fa8, roughness: .45 }),
    sponge: new MeshStandardMaterial({ color: 0xf3e6bd, roughness: 1 }),
    thread: new MeshStandardMaterial({ color: 0x4b2d83, roughness: .5 })
  };
  var tex = new TextureLoader().load(DATA.coupe.url); tex.colorSpace = SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  M.cut = new MeshStandardMaterial({ map: tex, roughness: .8 });

  function mesh(g, mat, cast, recv) { var m = new Mesh(g, mat); m.castShadow = cast !== false; m.receiveShadow = recv !== false; return m; }
  var back = new Group(), front = new Group(), caps = new Group(), teeth = {};
  ['t45', 't46', 't47', 't44', 't43'].forEach(function (id) { teeth[id] = mesh(geometry(DATA[id]), M.tooth); });
  add(back, mesh(geometry(DATA.boneB), M.bone), mesh(geometry(DATA.gumB), M.gum), teeth.t46, teeth.t47);
  add(front, mesh(geometry(DATA.boneF), M.bone), mesh(geometry(DATA.gumF), M.gum), teeth.t44, teeth.t43);
  add(caps, mesh(planarUV(geometry(DATA.boneBCap), DATA.coupe), M.cut, false, false), mesh(geometry(DATA.gumBCap), M.gumCap, false, false));
  // paquet vasculo-nerveux du canal mandibulaire
  [[1.0, -22.4, 1.05, M.nerve], [2.35, -21.25, .55, M.artery], [2.3, -23.35, .66, M.vein]].forEach(function (v) {
    var b = cyl(v[2], v[2], 26.5, 0, v[3], 20); b.rotation.x = Math.PI / 2; b.position.set(v[0], v[1], -13.2); add(back, b);
    var f = cyl(v[2], v[2], 18.5, 0, v[3], 20); f.rotation.x = Math.PI / 2; f.position.set(v[0], v[1], 9.25); add(front, f);
  });
  var lining = new Mesh(teeth.t45.geometry, M.blood); lining.scale.set(1.07, 1.0, 1.09); lining.position.z = -.02; lining.renderOrder = 2;

  // éponge hémostatique : cylindre irrégulier et poreux
  var sg = new CylinderGeometry(2.55, 1.9, 4.6, 40, 16), sp = sg.attributes.position;
  for (var i = 0; i < sp.count; i++) {
    var x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), n = Math.sin(x * 5.1 + y * 2.3) * Math.sin(z * 4.7 - y * 3.1) + .6 * Math.sin(x * 9 + z * 8 + y * 7);
    var k = 1 + n * .045; sp.setXYZ(i, x * k, y * (1 + n * .02), z * k * .86);
  }
  sg.computeVertexNormals();
  var sponge = mesh(sg, M.sponge);

  // points de suture (fil, nœud et chefs)
  function stitch(z) {
    var g = new Group();
    var c = new CatmullRomCurve3([[-6.0, -2.4, z], [-5.4, -.2, z], [-3.6, 1.15, z], [0, 1.8, z], [3.6, 1.25, z], [5.4, -.1, z], [6.2, -2.4, z]].map(V));
    var tg = new TubeGeometry(c, 90, .17, 8, false), line = mesh(tg, M.thread);
    var knot = new Group(); knot.position.set(-3.6, 1.32, z);
    var k1 = mesh(new TorusGeometry(.34, .17, 8, 20), M.thread); k1.rotation.set(1.2, .5, 0);
    var k2 = mesh(new TorusGeometry(.28, .17, 8, 20), M.thread); k2.rotation.set(.3, 1.3, 0);
    add(knot, k1, k2,
      mesh(new TubeGeometry(new CatmullRomCurve3([[0, 0, 0], [-.5, 1.1, .3], [-1.4, 1.5, .7]].map(V)), 20, .13, 6, false), M.thread),
      mesh(new TubeGeometry(new CatmullRomCurve3([[0, 0, 0], [.3, 1.2, -.3], [.2, 2.0, -.9]].map(V)), 20, .13, 6, false), M.thread));
    add(g, line, knot); g.userData = { geo: tg, count: tg.index.count, knot: knot }; return g;
  }
  var stitches = [stitch(-.75), stitch(-2.5)];

  var cc = document.createElement('canvas'); cc.width = cc.height = 128; var cg = cc.getContext('2d'), gr = cg.createRadialGradient(64, 64, 2, 64, 64, 62);
  gr.addColorStop(0, 'rgba(23,162,180,.9)'); gr.addColorStop(.55, 'rgba(23,162,180,.4)'); gr.addColorStop(1, 'rgba(23,162,180,0)'); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
  var cloud = new Sprite(new SpriteMaterial({ map: new CanvasTexture(cc), transparent: true, opacity: 0, depthWrite: false, depthTest: false }));

  var drops = []; for (var d = 0; d < 6; d++) drops.push(new Mesh(new SphereGeometry(.42, 14, 10), M.chx));
  return { M: M, back: back, front: front, caps: caps, teeth: teeth, lining: lining, sponge: sponge, stitches: stitches, cloud: cloud, drops: drops, I: instruments(M) };
}

// ---------- module ----------
export function renderAvulsion3D(host) {
  var canvas = el('canvas', { class: 'av3-canvas' }), renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
  if (!renderer.getContext()) return false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.localClippingEnabled = true;
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = SRGBColorSpace; renderer.setClearColor(0x000000, 0);

  var scene = new Scene(), pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = .62;
  scene.add(new HemisphereLight(0xffffff, 0xb9aaa0, .45));
  var sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-38, 56, 34); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -45; sc.right = 45; sc.top = 45; sc.bottom = -45; sc.near = 20; sc.far = 160; sun.shadow.bias = -.0005; sun.shadow.normalBias = .05; sun.shadow.radius = 4;
  scene.add(sun);
  var rim = new DirectionalLight(0xcfeef3, .9); rim.position.set(36, 18, -44); scene.add(rim);
  var fill = new DirectionalLight(0xffffff, .45); fill.position.set(30, 10, 50); scene.add(fill);

  var W;
  try { W = build(renderer); } catch (e) { console.error(e); return false; }
  var I = W.I, tooth = W.teeth.t45;
  scene.add(W.back, W.front, W.caps, tooth, W.lining, W.sponge, W.cloud);
  Object.keys(I).forEach(function (k) { scene.add(I[k]); });
  W.drops.forEach(function (d) { scene.add(d); });
  W.stitches.forEach(function (s) { scene.add(s); });
  var floor = new Mesh(new CircleGeometry(80, 64), new ShadowMaterial({ opacity: .13 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -35; floor.receiveShadow = true; scene.add(floor);

  var camera = new PerspectiveCamera(28, 1, 2, 600);
  var controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.minDistance = 28; controls.maxDistance = 210; controls.enablePan = false;
  canvas.style.touchAction = 'pan-y'; controls.maxPolarAngle = Math.PI * .66; controls.minPolarAngle = Math.PI * .08;
  camera.position.fromArray(CAMS[0].p); controls.target.fromArray(CAMS[0].t);

  // ---------- interface superposée ----------
  var stage = el('div', { class: 'av-stage av3-stage' }); stage.appendChild(canvas);
  var labels = [
    { t: '43', p: [-.5, 12, 13.9], c: 'num', full: true }, { t: '44', p: [-.2, 10.5, 7.2], c: 'num', full: true },
    { t: '45', p: [0, 10.8, 0], c: 'num', intact: true }, { t: '46', p: [.3, 9.6, -9.2], c: 'num' }, { t: '47', p: [.8, 9.6, -20], c: 'num' },
    { t: 'Gencive', p: [-7.2, -3.6, 0], cut: true }, { t: 'Os cortical', p: [-5.9, -16.5, 0], cut: true },
    { t: 'Os spongieux', p: [4.4, -12, 0], cut: true, right: true }, { t: 'Nerf alvéolaire inférieur', p: [1.2, -22.4, 0], cut: true, right: true }
  ];
  labels.forEach(function (l) { l.v = V(l.p); l.el = el('span', { class: 'av3-lbl' + (l.c ? ' ' + l.c : ''), text: l.t }); stage.appendChild(l.el); });
  var badge = el('span', { class: 'av-tag' }), hint = el('span', { class: 'av-hint', text: 'Glissez pour tourner · pincez pour zoomer' });
  var cutMode = true;
  var bView = el('button', { type: 'button', class: 'av3-view', onclick: function () { cutMode = !cutMode; paintView(); } });
  function paintView() {
    W.front.visible = !cutMode; W.caps.visible = cutMode;
    bView.textContent = cutMode ? 'Voir l\'arcade entière' : 'Voir en coupe'; bView.setAttribute('aria-pressed', cutMode ? 'false' : 'true');
  }
  var replay = el('button', { type: 'button', class: 'av-replay', 'aria-label': 'Rejouer', onclick: function () { t0 = 0; } }, ['↻ Rejouer']);
  add2(stage, [badge, hint, replay, bView]);
  function add2(n, k) { k.forEach(function (x) { n.appendChild(x); }); }

  // ---------- états ----------
  var step = 1, t0 = 0, playing = false, timer = null, camTween = null;
  var tmpM = new Matrix4(), tmpQ = new Quaternion(), Z = new Vector3(0, 0, 1);
  function poseTooth(o, a, lift) {       // bascule vestibulo-linguale autour d'un point de la racine, puis traction
    o.quaternion.setFromAxisAngle(Z, a);
    o.position.copy(ROOT_PIVOT).applyQuaternion(o.quaternion).multiplyScalar(-1).add(ROOT_PIVOT); o.position.y += lift;
  }
  function reset() {
    Object.keys(I).forEach(function (k) { I[k].visible = false; });
    W.drops.forEach(function (d) { d.visible = false; });
    W.stitches.forEach(function (s) { s.visible = false; });
    W.sponge.visible = false; W.cloud.visible = false; W.lining.visible = false; W.M.blood.opacity = 0;
    tooth.visible = true; tooth.position.set(0, 0, 0); tooth.quaternion.identity(); tooth.scale.setScalar(1);
  }
  function showExtracted(t) { tooth.position.set(-15.5, 0, 7); tooth.rotation.set(0, t * .55, -.3); tooth.scale.setScalar(.82); }

  function update(t) {
    reset();
    if (step === 1) {
      var k = easeOut(seg(t, 0, 1.4)), push = ease(seg(t, 1.7, 5)), dir = V([-1, .26, .06]).normalize();
      aim(I.syr, V([-6.1, -11.2, .5]).addScaledVector(dir, (1 - k) * 36), dir, 1.35);
      I.syr.userData.plg.position.y = 45 - push * 8; I.syr.userData.liq.scale.y = 1 - push * .42; I.syr.userData.liq.position.y = 33 - push * 4;
      W.cloud.visible = push > 0; var r = 1.5 + 11 * ease(seg(t, 1.8, 6)); W.cloud.position.set(-4.4, -12.6, .2); W.cloud.scale.set(r, r, 1);
      W.cloud.material.opacity = .85 * seg(t, 1.7, 2.5) * (1 - .4 * seg(t, 6, 8));
    } else if (step === 2) {
      var k2 = easeOut(seg(t, 0, 1.1)), phi = lerp(-.25, 1.15, Math.sin(t * 1.5 - 1.3) * .5 + .5), dip = (Math.sin(t * 5) * .5 + .5) * k2;
      var out = V([-Math.cos(phi), 0, Math.sin(phi)]), d2 = V([out.x * .42, 1, out.z * .42]).normalize();
      var tip = V([-3.45 * Math.cos(phi), .7 - 2.0 * dip, 2.75 * Math.sin(phi)]).addScaledVector(d2, (1 - k2) * 30);
      aim(I.syn, tip, d2, -phi);
    } else if (step === 3) {
      var k3 = easeOut(seg(t, 0, 1.2)), sw = Math.sin(t * 2.4) * k3, d3 = V([-.62 - .08 * sw, .72, .42 + .04 * sw]).normalize();
      aim(I.elv, V([-3.0, -.9, 2.0]).addScaledVector(d3, (1 - k3) * 36), d3, .9 + sw * .5);
      poseTooth(tooth, -sw * .028 * seg(t, 1, 2), 0);
    } else if (step === 4) {
      var enter = easeOut(seg(t, 0, 1.6)), close = ease(seg(t, 1.4, 2.3)), rock = 0, lift = 0;
      if (t > 2.6 && t < 7) rock = Math.sin((t - 2.6) * Math.PI * .9) * .085 * seg(t, 2.6, 3.2) * (1 - seg(t, 5.8, 7));
      if (t >= 7) lift = ease(seg(t, 7, 9.6)) * 23;
      poseTooth(tooth, rock, lift);
      I.fx.visible = true; I.fx.quaternion.copy(tooth.quaternion); I.fx.position.copy(tooth.position);
      I.fx.position.y += (1 - enter) * 24; I.fx.position.z += (1 - enter) * 8;
      var open = (1 - close) * .24; I.fx.userData.a.rotation.y = -open; I.fx.userData.b.rotation.y = open;
    } else if (step === 5) {
      showExtracted(t);
      W.lining.visible = true; W.M.blood.opacity = .8 * ease(seg(t, 0, 1.2));
      var k5 = easeOut(seg(t, .3, 1.5)), sc2 = Math.sin(t * 2.6) * .5 + .5, sw5 = Math.sin(t * 1.3);
      var d5 = V([-.28 + .1 * sw5, 1, .2]).normalize();
      aim(I.cur, V([-.6 + .9 * sw5 * sc2, -2 - 7 * sc2, -.5]).addScaledVector(d5, (1 - k5) * 34), d5, .3);
      var nz = V([2.6 + (1 - k5) * 10, 4.2 + (1 - k5) * 16, 2.2]);
      I.irr.visible = true; I.irr.position.copy(nz); I.irr.quaternion.identity(); I.irr.rotation.set(.12, 0, .06);
      W.drops.forEach(function (dr, i) {
        var ph = (t * 1.1 + i / 6) % 1; dr.visible = k5 > .9;
        dr.position.set(lerp(nz.x, .7, ph), nz.y - .3 - (nz.y + 4.5) * ph * ph, lerp(nz.z, -.3, ph)); dr.scale.set(1 - ph * .3, 1.2, 1 - ph * .3);
      });
    } else {
      showExtracted(t);
      W.lining.visible = true; W.M.blood.opacity = .8;
      var ks = easeOut(seg(t, .2, 1.6));
      W.sponge.visible = true; W.sponge.position.set(0, lerp(18, -2.4, ks), -.1);
      W.stitches.forEach(function (s, i) {
        var kk = ease(seg(t, 1.9 + i * 1.5, 3.3 + i * 1.5)), u = s.userData;
        s.visible = kk > 0; u.geo.setDrawRange(0, Math.floor(u.count * kk / 3) * 3); u.knot.visible = kk >= 1;
      });
    }
  }

  var v = new Vector3();
  function placeLabels(w, h) {
    labels.forEach(function (l) {
      v.copy(l.v).project(camera);
      var vis = v.z < 1 && Math.abs(v.x) < .97 && Math.abs(v.y) < .97;
      var hide = (l.full && cutMode) || (l.cut && !cutMode) || (l.intact && step >= 4) || (l.cut && step >= 4);
      l.el.style.display = vis && !hide ? '' : 'none';
      l.el.style.transform = 'translate(' + ((v.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-v.y * .5 + .5) * h).toFixed(1) + 'px) translate(' + (l.c ? '-50%' : l.right ? '10px' : 'calc(-100% - 10px)') + ',-50%)';
    });
  }

  // ---------- boucle ----------
  var alive = true, last = performance.now(), seen = true;
  function frame(now) {
    if (!alive) return;
    if (!document.body.contains(host)) { dispose(); return; }
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen) return;
    t0 += dt;
    if (camTween) {
      camTween.t += dt / 1.4; var kc = ease(clamp01(camTween.t));
      camera.position.lerpVectors(camTween.p0, camTween.p1, kc); controls.target.lerpVectors(camTween.t0, camTween.t1, kc);
      if (camTween.t >= 1) camTween = null;
    }
    controls.update();
    update(t0);
    renderer.render(scene, camera);
    placeLabels(stage.clientWidth, stage.clientHeight);
  }
  function resize() {
    var w = stage.clientWidth || 640, h = Math.round(w * (w < 560 ? 1.08 : .66));
    stage.style.height = h + 'px'; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    canvas.style.width = '100%'; canvas.style.height = '100%'; camera.aspect = w / h; camera.fov = w < 560 ? 34 : 28; camera.updateProjectionMatrix();
  }
  function dispose() { alive = false; window.removeEventListener('resize', resize); try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} }
  controls.addEventListener('start', function () { camTween = null; });

  // ---------- commandes ----------
  var title = el('h2', { class: 'av-title' }), text = el('p', { class: 'av-text' }), dots = el('ol', { class: 'av-dots' });
  STEPS.forEach(function (s, i) { dots.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { stop(); go(i + 1); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s.t })])])); });
  var bPrev = el('button', { type: 'button', class: 'btn', onclick: function () { stop(); go(step - 1); } }, ['Précédent']);
  var bNext = el('button', { type: 'button', class: 'btn primary', onclick: function () { stop(); go(step + 1); } }, ['Suivant']);
  var bPlay = el('button', { type: 'button', class: 'btn', onclick: function () { playing ? stop() : play(); } });
  function go(n) {
    n = Math.max(1, Math.min(STEPS.length, n)); step = n; t0 = 0;
    var cp = CAMS[n - 1], tg = V(cp.t), zf = stage.clientWidth < 560 ? .9 : 1;
    camTween = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: V(cp.p).sub(tg).multiplyScalar(zf).add(tg), t1: tg };
    title.textContent = 'Étape ' + n + ' sur ' + STEPS.length + ' · ' + STEPS[n - 1].t; text.textContent = STEPS[n - 1].x; badge.textContent = STEPS[n - 1].tag;
    Array.prototype.forEach.call(dots.children, function (li, i) { li.className = (i + 1 === n ? 'on' : '') + (i + 1 < n ? ' done' : ''); });
    bPrev.disabled = n === 1; bNext.disabled = n === STEPS.length; replay.hidden = n !== 4;
  }
  function paintPlay() { bPlay.textContent = playing ? '❚❚ Pause' : '▶ Lecture automatique'; }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!playing) return; if (step >= STEPS.length) { stop(); return; } go(step + 1); schedule(); }, step === 4 ? 12000 : 8000); }
  function play() { if (step >= STEPS.length) go(1); playing = true; paintPlay(); schedule(); }
  function stop() { playing = false; clearTimeout(timer); paintPlay(); }
  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(host)) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'ArrowRight') { stop(); go(step + 1); } else if (e.key === 'ArrowLeft') { stop(); go(step - 1); }
  });
  host.appendChild(stage); host.appendChild(dots);
  host.appendChild(el('div', { class: 'av-card' }, [title, text, el('div', { class: 'av-ctrl' }, [bPrev, bNext, bPlay])]));
  host.appendChild(el('p', { class: 'av-note', text: 'Schéma pédagogique en 3D : avulsion d\'une 45, coupe vestibulo-linguale de la mandibule (modélisation simplifiée, instruments raccourcis). Les instruments, les appuis et les mouvements varient selon la dent. Contenu à faire valider par l\'encadrant.' }));
  paintPlay(); paintView(); resize(); go(1); window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(stage);
  requestAnimationFrame(frame);
  return true;
}
window.renderAvulsion3D = renderAvulsion3D;

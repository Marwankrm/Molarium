/* Avulsion dentaire simple : animation 3D pas à pas (Three.js + three-bvh-csg, licences MIT).
   Prémolaire mandibulaire à une racine dans une coupe de mandibule (plan vestibulo-lingual).
   Tous les volumes sont modélisés par programmation : schéma pédagogique, pas un modèle anatomique exact.
   Compilé par src3d/build.sh en js/vendor/avulsion3d.js. */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Color, Group, Mesh, Vector2, Vector3, CatmullRomCurve3, Shape,
  ExtrudeGeometry, LatheGeometry, CylinderGeometry, BoxGeometry, SphereGeometry, TubeGeometry, CircleGeometry, TorusGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, ShadowMaterial, MeshBasicMaterial,
  DirectionalLight, HemisphereLight, PMREMGenerator, CanvasTexture, RepeatWrapping, SRGBColorSpace, ACESFilmicToneMapping,
  PCFShadowMap, MathUtils, DoubleSide, Sprite, SpriteMaterial
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';

var STEPS = [
  { t: 'Anesthésie', tag: 'Articaïne adrénalinée 1/200 000', x: 'Anesthésie para-apicale, tronculaire ou intraligamentaire selon la dent. Attendre que l\'anesthésie soit efficace avant de commencer.' },
  { t: 'Syndesmotomie', tag: 'Syndesmotome', x: 'Le syndesmotome désinsère l\'attache gingivale autour du collet de la dent, pour préparer la luxation.' },
  { t: 'Luxation', tag: 'Élévateur', x: 'L\'élévateur prend appui sur l\'os, jamais sur la dent voisine. Il rompt les fibres du ligament et ébranle la dent dans son alvéole.' },
  { t: 'Extraction', tag: 'Davier adapté à la dent', x: 'Le davier saisit la dent au plus près du collet. Mouvements adaptés à l\'anatomie radiculaire (ici : de latéralité, puis traction). En cas de résistance, chercher la cause plutôt que forcer.' },
  { t: 'Contrôle de l\'alvéole', tag: 'Curette de Lucas · chlorhexidine', x: 'Curetage du tissu de granulation, irrigation à la chlorhexidine et vérification de la dent extraite : la racine doit être entière.' },
  { t: 'Hémostase et suture', tag: 'Éponge résorbable · Polysorb 4-0', x: 'Compression, éponge résorbable dans l\'alvéole si besoin, rapprochement des berges et suture (points simples ou en croix).' }
];
var CAMS = [
  { p: [-52, 14, 92], t: [-3, -9, 0] },
  { p: [-34, 22, 76], t: [-2, -4, 0] },
  { p: [-38, 20, 78], t: [-1, -3, 0] },
  { p: [36, 30, 128], t: [0, 10, 0] },
  { p: [30, 28, 100], t: [14, 4, 0] },
  { p: [22, 28, 84], t: [10, -2, 0] }
];

// ---------- petits outils ----------
function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
function lerp(a, b, k) { return a + (b - a) * k; }
function smooth(a, b, x) { var k = clamp01((x - a) / (b - a)); return k * k * (3 - 2 * k); }
function el(tag, attrs, kids) {
  var n = document.createElement(tag);
  Object.keys(attrs || {}).forEach(function (k) {
    if (k === 'class') n.className = attrs[k]; else if (k === 'text') n.textContent = attrs[k];
    else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
  });
  (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return n;
}
function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

function boneTexture() {
  var c = document.createElement('canvas'); c.width = c.height = 512;
  var g = c.getContext('2d'), r = rnd(7);
  g.fillStyle = '#efe3c9'; g.fillRect(0, 0, 512, 512);
  for (var i = 0; i < 900; i++) {
    var x = r() * 512, y = r() * 512, w = 3 + r() * 14, h = 2 + r() * 6;
    g.fillStyle = 'rgba(' + (150 + r() * 40 | 0) + ',' + (120 + r() * 30 | 0) + ',' + (80 + r() * 30 | 0) + ',' + (.12 + r() * .28) + ')';
    g.save(); g.translate(x, y); g.rotate(r() * 3.14); g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, 6.3); g.fill(); g.restore();
  }
  for (var j = 0; j < 260; j++) {
    g.strokeStyle = 'rgba(255,255,255,' + (.25 + r() * .3) + ')'; g.lineWidth = 1 + r() * 2;
    var x0 = r() * 512, y0 = r() * 512; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (r() - .5) * 40, y0 + (r() - .5) * 40); g.stroke();
  }
  var t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t;
}

// ---------- géométries ----------
var ROOT_LEN = 13.7, CROWN_H = 7.9;
function bendZ(y) { return y < 0 ? 1.0 * Math.pow(-y / ROOT_LEN, 2) : 0; }     // courbure distale de la racine
function lathe(pts, seg2) { return new LatheGeometry(pts.map(function (p) { return new Vector2(p[0], p[1]); }), seg2 || 56); }
function finish(g, zs) {
  var p = g.attributes.position;
  for (var i = 0; i < p.count; i++) { var y = p.getY(i); p.setZ(i, p.getZ(i) * zs + bendZ(y)); }
  g.computeVertexNormals(); return g;
}
var ROOT_PTS = [[0, -13.7], [.3, -13.55], [.8, -13.15], [1.45, -12], [2.0, -9.8], [2.45, -7], [2.8, -4], [3.0, -1.5], [3.05, 0]];
function crownGeom() {
  var pts = [[3.05, 0], [3.25, 1], [3.6, 2.2], [3.85, 3.6], [3.85, 5.0], [3.6, 6.3], [3.1, 7.3], [2.4, 7.9], [1.7, 7.8], [1.2, 7.3], [.6, 6.95], [0, 6.85]];
  var g = lathe(pts, 72), p = g.attributes.position;
  for (var i = 0; i < p.count; i++) {
    var x = p.getX(i), y = p.getY(i), z = p.getZ(i), th = Math.atan2(z, x), r = Math.sqrt(x * x + z * z);
    var k = smooth(6.0, 7.9, y) * smooth(0, 1.2, r);
    p.setY(i, y + k * (.75 * Math.cos(2 * th) + .15 * Math.cos(4 * th)));
  }
  return finish(g, .86);
}
function rootGeom() { return finish(lathe(ROOT_PTS.slice().reverse().reverse(), 56), .86); }
function socketGeom() {
  var pts = [[0, -14.15]];
  ROOT_PTS.slice(0, -1).forEach(function (p) { pts.push([p[0] + .3, p[1] - .12]); });
  pts.push([3.4, 0.6], [3.4, 3.4], [0, 3.4]);
  pts.sort(function (a, b) { return 0; });
  return finish(lathe(pts, 56), .86);
}

// ---------- modèle principal ----------
function build() {
  var M = {};
  M.enamel = new MeshPhysicalMaterial({ color: 0xf7f0df, roughness: .3, clearcoat: .65, clearcoatRoughness: .22 });
  M.root = new MeshStandardMaterial({ color: 0xdfc99c, roughness: .62 });
  M.gum = new MeshPhysicalMaterial({ color: 0xc9626a, roughness: .5, sheen: 1, sheenColor: new Color(0xffaaa8), sheenRoughness: .4 });
  M.gumCut = new MeshStandardMaterial({ color: 0xd97f84, roughness: .7 });
  M.bone = new MeshStandardMaterial({ color: 0xe9dcc0, roughness: .75 });
  M.boneCut = new MeshStandardMaterial({ color: 0xffffff, map: boneTexture(), roughness: .85 });
  M.socket = new MeshStandardMaterial({ color: 0xc27d6c, roughness: .8, side: DoubleSide });
  M.canal = new MeshStandardMaterial({ color: 0xb59b78, roughness: .9, side: DoubleSide });
  M.metal = new MeshStandardMaterial({ color: 0xdfe4e8, metalness: 1, roughness: .2 });
  M.metalDark = new MeshStandardMaterial({ color: 0x8c97a1, metalness: 1, roughness: .32 });
  M.grip = new MeshStandardMaterial({ color: 0x2f4e57, metalness: .6, roughness: .45 });
  M.glass = new MeshPhysicalMaterial({ color: 0xdff6f8, roughness: .05, transparent: true, opacity: .35, clearcoat: 1 });
  M.liquid = new MeshPhysicalMaterial({ color: 0x17a2b4, roughness: .2, transparent: true, opacity: .75 });
  M.nerve = new MeshStandardMaterial({ color: 0xf3d77a, roughness: .5 });
  M.sponge = new MeshStandardMaterial({ color: 0xf2e5c1, roughness: 1 });
  M.thread = new MeshStandardMaterial({ color: 0x0b4a56, roughness: .5 });
  M.cloud = new MeshBasicMaterial({ color: 0x17a2b4, transparent: true, opacity: 0, depthWrite: false });
  M.boneCut.map.repeat.set(1 / 14, 1 / 14);

  var ev = new Evaluator(); ev.useGroups = true; ev.attributes = ['position', 'normal', 'uv'];
  function brush(geo, mat, x, y, z) { var b = new Brush(geo, mat); b.position.set(x || 0, y || 0, z || 0); b.updateMatrixWorld(); return b; }
  function sub(a, b) { var r = ev.evaluate(a, b, SUBTRACTION); r.updateMatrixWorld(); return r; }
  function box(mat, w, h, d, x, y, z, texScale) {
    var g = new BoxGeometry(w, h, d);
    if (texScale) { var uv = g.attributes.uv; for (var i = 0; i < uv.count; i++) { uv.setXY(i, uv.getX(i) * w, uv.getY(i) * h); } }
    return brush(g, mat, x, y, z);
  }
  var jaw = new Group();

  // os : profil vestibulo-lingual d'une mandibule au niveau des prémolaires (vestibulaire à gauche)
  var bs = new Shape(); bs.moveTo(-5.2, 0); bs.lineTo(5.6, 0);
  new CatmullRomCurve3([[5.6, 0], [6.4, -3], [7.4, -9], [7.9, -15], [7.6, -22], [5.6, -28], [1.5, -30.6], [-3.2, -29.6], [-6.0, -25], [-6.6, -17], [-6.0, -9], [-5.5, -4], [-5.2, 0]].map(function (p) { return new Vector3(p[0], p[1], 0); }), false, 'centripetal').getPoints(70).forEach(function (p) { bs.lineTo(p.x, p.y); });
  var boneG = new ExtrudeGeometry(bs, { depth: 48, bevelEnabled: false, curveSegments: 8 }); boneG.translate(0, 0, -24);
  var boneB = new Brush(boneG, [M.bone, M.bone]);
  var gs = new Shape(); gs.moveTo(-7.4, -16);
  [[-7.2, -8], [-6.9, -2], [-6.2, .5], [-5.3, .95]].forEach(function (p) { gs.lineTo(p[0], p[1]); });
  gs.lineTo(6.4, .95);
  [[7.3, .4], [8.0, -3], [8.7, -7], [9.0, -12]].forEach(function (p) { gs.lineTo(p[0], p[1]); });
  gs.lineTo(9.0, -12.1); gs.lineTo(-7.4, -16);
  var gumG = new ExtrudeGeometry(gs, { depth: 48, bevelEnabled: false }); gumG.translate(0, 0, -24);
  var gumB = new Brush(gumG, [M.gum, M.gum]);
  var sock = brush(socketGeom(), M.socket, 0, 0, 0);
  var canal = brush(new CylinderGeometry(1.95, 1.95, 60, 28), M.canal, 1.2, -21.5, 0); canal.rotation.x = Math.PI / 2; canal.updateMatrixWorld();
  var cutBone = box(M.boneCut, 140, 140, 60, 0, 0, 30, true);
  var cutGum = box(M.gumCut, 140, 140, 60, 0, 0, 30, false);
  var gumC = sub(sub(sub(gumB, boneB), sock), cutGum);
  var boneC = sub(sub(sub(boneB, sock), canal), cutBone);
  [boneC, gumC].forEach(function (m) { m.castShadow = true; m.receiveShadow = true; jaw.add(m); });
  var nerve = new Mesh(new CylinderGeometry(1.2, 1.2, 24, 20), M.nerve); nerve.rotation.x = Math.PI / 2; nerve.position.set(1.2, -21.5, -12); nerve.castShadow = true; jaw.add(nerve);
  M.jaw = jaw;

  // dent
  var tooth = new Group();
  var crown = new Mesh(crownGeom(), M.enamel), root = new Mesh(rootGeom(), M.root);
  crown.castShadow = root.castShadow = true; tooth.add(crown, root);
  M.tooth = tooth;

  // ---------- instruments ----------
  function cyl(r1, r2, h, mat, seg2) { var m = new Mesh(new CylinderGeometry(r1, r2, h, seg2 || 24), mat); m.castShadow = true; return m; }
  function at(m, x, y, z) { m.position.set(x || 0, y || 0, z || 0); return m; }
  function rings(g, y0, n, gap, r, mat) { for (var i = 0; i < n; i++) g.add(at(new Mesh(new TorusGeometry(r, .35, 8, 24), mat), 0, y0 + i * gap, 0)); }
  function tube(pts, rad, mat, seg2) { var m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts.map(function (p) { return new Vector3(p[0], p[1], p[2] || 0); })), seg2 || 40, rad, 12, false), mat); m.castShadow = true; return m; }

  // seringue à carpule (pointe de l'aiguille à l'origine, corps selon +Y)
  var syr = new Group(); syr.add(at(cyl(.1, .38, 17, M.metal, 12), 0, 8.5), at(cyl(1.3, 1.3, 2.6, M.metalDark, 16), 0, 18.3));
  var barrel = at(cyl(3.3, 3.3, 36, M.glass, 28), 0, 38); syr.add(barrel);
  var liq = at(cyl(2.7, 2.7, 26, M.liquid, 24), 0, 33); syr.add(liq);
  syr.add(at(new Mesh(new BoxGeometry(13, 1.4, 4.5), M.metal), 0, 57.5), at(cyl(1, 1, 24, M.metalDark, 12), 0, 70));
  var plunger = new Group(); plunger.add(at(cyl(.9, .9, 22, M.metal, 12), 0, 12), at(cyl(3.4, 3.4, 1.4, M.metal, 24), 0, 24)); plunger.position.y = 58; syr.add(plunger);
  syr.userData.plunger = plunger; syr.userData.liq = liq;
  M.syr = syr;

  // syndesmotome (pointe à l'origine)
  var syn = new Group();
  var blade = new Mesh(new SphereGeometry(1, 20, 12), M.metal); blade.scale.set(1.0, 3.2, .22); blade.position.set(-.25, 3.0, 0); blade.castShadow = true; syn.add(blade);
  syn.add(tube([[0, 4, 0], [.2, 9, 0], [.3, 22, 0]], .55, M.metal), at(cyl(1.7, 1.7, 22, M.grip, 24), 0, 33)); rings(syn, 24, 4, 1.4, 1.75, M.metalDark); syn.children.forEach(function (c, i) { if (i > 3) c.rotation.x = Math.PI / 2; });
  M.syn = syn;

  // élévateur droit
  var elv = new Group();
  var spoon = new Mesh(new CylinderGeometry(2.2, 2.2, 9, 20, 1, true, 0, Math.PI), M.metal); spoon.material = M.metal.clone(); spoon.material.side = DoubleSide; spoon.position.set(0, 4.4, 0); spoon.rotation.y = Math.PI / 2; spoon.scale.set(.55, 1, 1); spoon.castShadow = true; elv.add(spoon);
  elv.add(tube([[0, 8.5, 0], [0, 26, 0]], .8, M.metal), at(cyl(2.2, 2.0, 24, M.grip, 24), 0, 38));
  for (var q = 0; q < 6; q++) elv.add(at(cyl(2.35, 2.35, .5, M.metalDark, 24), 0, 29 + q * 1.8));
  elv.add(at(new Mesh(new SphereGeometry(2.5, 20, 14), M.grip), 0, 51));
  M.elv = elv;

  // davier (origine = charnière ; les mors se referment sur le collet à y = -22)
  var fx = new Group();
  function arm(sgn) {
    var g = new Group();
    var pts = [[-4.0, -21.8], [-4.2, -17], [-5.6, -9], [-2.6, -3], [0, 0], [5, 8], [12, 23], [17, 36]];
    var P = pts.map(function (p) { return [sgn * p[0], p[1]]; });
    var a = tube(P.slice(0, 6), .95, M.metal, 50), b = tube(P.slice(4), 1.5, M.metalDark, 30);
    var bk = new Mesh(new BoxGeometry(.9, 5.2, 6), M.metal); bk.position.set(sgn * -3.9, -20.8, 0); bk.castShadow = true;
    var gripEnd = new Mesh(new SphereGeometry(2.2, 16, 12), M.grip); gripEnd.position.set(P[7][0], P[7][1], 0); gripEnd.scale.set(1, 1.6, 1);
    gripEnd.rotation.z = sgn * -.5; g.add(a, b, bk, gripEnd); return g;
  }
  var armL = arm(1), armR = arm(-1);
  fx.add(armL, armR, at(cyl(1.5, 1.5, 6, M.metalDark, 16), 0, 0, 0)); fx.children[2].rotation.x = Math.PI / 2;
  fx.userData = { armL: armL, armR: armR };
  M.fx = fx;

  // curette de Lucas
  var cur = new Group();
  var spn = new Mesh(new SphereGeometry(1.5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), M.metal); spn.material = M.metal.clone(); spn.material.side = DoubleSide; spn.rotation.x = Math.PI; spn.scale.set(1, 1.2, .7); spn.position.set(0, 1.4, 0); spn.castShadow = true; cur.add(spn);
  cur.add(tube([[0, 1.5, 0], [.4, 8, 0], [.6, 24, 0]], .5, M.metal), at(cyl(1.8, 1.8, 22, M.grip, 24), .6, 36)); rings(cur, 27, 3, 1.5, 1.85, M.metalDark);
  cur.children.forEach(function (c, i) { if (i > 2) { c.position.x = .6; c.rotation.x = Math.PI / 2; } });
  M.cur = cur;

  // seringue d'irrigation (aiguille mousse)
  var irr = new Group(); irr.add(at(cyl(.45, .45, 16, M.metal, 12), 0, 8), at(cyl(1.2, 1.2, 2, M.metalDark, 16), 0, 17), at(cyl(3.6, 3.6, 40, M.glass, 28), 0, 38), at(cyl(3.0, 3.0, 30, M.liquid, 24), 0, 33), at(cyl(1, 1, 24, M.metalDark, 12), 0, 70));
  M.irr = irr;
  M.drops = []; for (var d = 0; d < 4; d++) { var dr = new Mesh(new SphereGeometry(.55, 12, 10), M.liquid); dr.visible = false; M.drops.push(dr); }

  // éponge et suture
  var sponge = new Mesh(new CylinderGeometry(2.9, 2.5, 5.2, 28), M.sponge); sponge.scale.z = .86; sponge.castShadow = true; M.sponge = sponge;
  function stitch(z) {
    var curve = new CatmullRomCurve3([new Vector3(-5.4, .2, z), new Vector3(-4, 2.2, z), new Vector3(0, 3.1, z), new Vector3(4, 2.2, z), new Vector3(5.4, .2, z)]);
    var g = new TubeGeometry(curve, 60, .22, 8, false), m = new Mesh(g, M.thread); m.castShadow = true;
    var knot = new Mesh(new SphereGeometry(.6, 12, 10), M.thread); knot.position.set(0, 3.2, z); m.userData.knot = knot; m.userData.count = g.index.count; return m;
  }
  M.stitches = [stitch(-4.6), stitch(-8.6)];
  var cc = document.createElement('canvas'); cc.width = cc.height = 128; var cg = cc.getContext('2d'), gr = cg.createRadialGradient(64, 64, 2, 64, 64, 62);
  gr.addColorStop(0, 'rgba(23,162,180,.85)'); gr.addColorStop(.55, 'rgba(23,162,180,.35)'); gr.addColorStop(1, 'rgba(23,162,180,0)'); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
  M.cloud = new Sprite(new SpriteMaterial({ map: new CanvasTexture(cc), transparent: true, opacity: 0, depthWrite: false }));
  return M;
}

// ---------- module ----------
export function renderAvulsion3D(host) {
  var canvas = el('canvas', { class: 'av3-canvas' });
  var renderer;
  try {
    renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return false; }
  if (!renderer.getContext()) return false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  var scene = new Scene();
  var pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = .75;
  scene.add(new HemisphereLight(0xffffff, 0xcfd8dc, .35));
  var sun = new DirectionalLight(0xffffff, 2.2); sun.position.set(-30, 60, 45); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -60; sc.right = 60; sc.top = 60; sc.bottom = -60; sc.near = 10; sc.far = 220; sun.shadow.bias = -.0004; sun.shadow.normalBias = .04;
  scene.add(sun);
  var rim = new DirectionalLight(0xbfe9ef, .8); rim.position.set(40, 20, -40); scene.add(rim);

  var M;
  try { M = build(); } catch (e) { console.error(e); return false; }
  scene.add(M.jaw, M.tooth, M.syr, M.syn, M.elv, M.fx, M.cur, M.irr, M.sponge, M.cloud);
  M.drops.forEach(function (d) { scene.add(d); });
  M.stitches.forEach(function (s) { scene.add(s, s.userData.knot); });
  var floor = new Mesh(new CircleGeometry(90, 64), new ShadowMaterial({ opacity: .16 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -34; floor.receiveShadow = true; scene.add(floor);

  var camera = new PerspectiveCamera(30, 1, 1, 400);
  var controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.minDistance = 25; controls.maxDistance = 140; controls.enablePan = false;
  canvas.style.touchAction = 'pan-y'; controls.maxPolarAngle = Math.PI * .62; controls.minPolarAngle = Math.PI * .12;
  camera.position.fromArray(CAMS[0].p); controls.target.fromArray(CAMS[0].t);

  // ---------- étiquettes ----------
  var stage = el('div', { class: 'av-stage av3-stage' });
  stage.appendChild(canvas);
  var labels = [
    { t: 'Gencive', p: new Vector3(-7.6, -6, 0) }, { t: 'Os alvéolaire', p: new Vector3(-6.4, -17, 0) },
    { t: 'Ligament (alvéole)', p: new Vector3(3.2, -9, 0), step: 'empty' }, { t: 'Nerf alvéolaire inférieur', p: new Vector3(1.2, -21.5, 0) }
  ];
  labels.forEach(function (l) { l.el = el('span', { class: 'av3-lbl', text: l.t }); stage.appendChild(l.el); });
  var badge = el('span', { class: 'av-tag' }), hint = el('span', { class: 'av-hint', text: 'Glissez pour tourner · pincez pour zoomer' });
  stage.appendChild(badge); stage.appendChild(hint);

  // ---------- états ----------
  var step = 1, t0 = 0, playing = false, timer = null, camTween = null, toothState = 'in';
  var TOOTH_PIVOT = new Vector3(0, -8, 0);
  function hideAll() {
    [M.syr, M.syn, M.elv, M.fx, M.cur, M.irr, M.sponge].forEach(function (o) { o.visible = false; });
    M.stitches.forEach(function (s) { s.visible = false; s.userData.knot.visible = false; });
    M.drops.forEach(function (d) { d.visible = false; }); M.cloud.visible = false; M.cloud.material.opacity = 0;
    M.tooth.visible = true; M.tooth.position.set(0, 0, 0); M.tooth.rotation.set(0, 0, 0);
    M.socket.color.set(0xc27d6c);
  }
  function setToothPose(a, dy) {   // rotation autour d'un point de la racine, puis translation verticale
    var c = Math.cos(a), sn = Math.sin(a), px = TOOTH_PIVOT.x, py = TOOTH_PIVOT.y;
    M.tooth.rotation.set(0, 0, a);
    M.tooth.position.set(px - (c * px - sn * py), py - (sn * px + c * py) + dy, 0);
  }
  function place(o, x, y, z, rz, ry) { o.position.set(x, y, z); o.rotation.set(0, ry || 0, rz || 0); o.visible = true; }

  function update(t) {
    hideAll();
    if (step === 1) {
      var k = easeOut(seg(t, 0, 1.3));
      place(M.syr, lerp(-70, -6.4, k), -12.8, 0, Math.PI / 2 + .03);
      var push = ease(seg(t, 1.5, 4.5));
      M.syr.userData.plunger.position.y = 58 - push * 7; M.syr.userData.liq.scale.y = 1 - push * .25; M.syr.userData.liq.position.y = 33 - push * 3.2;
      M.cloud.visible = true; M.cloud.position.set(-4.2, -12.2, 0);
      var rr = 1 + 6.0 * ease(seg(t, 1.6, 6)); M.cloud.scale.set(rr * 2, rr * 2, 1);
      M.cloud.material.opacity = .9 * smooth(1.5, 2.2, t) * (1 - .5 * seg(t, 6, 8));
    } else if (step === 2) {
      M.cloud.visible = true; M.cloud.position.set(-4.2, -12.2, 0); M.cloud.scale.set(15, 15, 1); M.cloud.material.opacity = .35;
      var k2 = easeOut(seg(t, 0, 1.1)), phi = lerp(.1, 1.2, Math.sin(t * 1.7 - 1.2) * .5 + .5), rN = 3.5;
      var yTip = .5 - 1.4 * (Math.sin(t * 5) * .5 + .5) * k2, back = (1 - k2) * 26;
      place(M.syn, -rN * Math.cos(phi) - back * Math.cos(phi), yTip + back, -rN * Math.sin(phi) - back * Math.sin(phi), .42, -phi);
    } else if (step === 3) {
      var k3 = easeOut(seg(t, 0, 1.2)), sw = (Math.sin(t * 2.4 - 1) * .5 + .5) * k3;
      place(M.elv, lerp(-40, -4.1, k3), lerp(30, .3, k3), -2.2, .5 - sw * .3);
      setToothPose(-sw * .04, 0);
    } else if (step === 4) {
      var enter = easeOut(seg(t, 0, 1.4)), close = ease(seg(t, 1.2, 2.0)), rock = 0, pull = 0;
      if (t > 2.2 && t < 6.2) rock = Math.sin((t - 2.2) * Math.PI) * .1 * (1 - seg(t, 5.2, 6.2));
      if (t >= 6.2) pull = ease(seg(t, 6.2, 8.4)) * 21;
      setToothPose(rock, pull); M.tooth.updateMatrix();
      var hinge = new Vector3(0, 22.4, 0).applyMatrix4(M.tooth.matrix);
      var open = (1 - close) * .16;
      M.fx.visible = true; M.fx.userData.armL.rotation.z = open; M.fx.userData.armR.rotation.z = -open;
      M.fx.rotation.set(0, 0, rock); M.fx.position.set(hinge.x, hinge.y + (1 - enter) * 46, 0);
    } else if (step === 5) {
      M.tooth.position.set(34, 22, 6); M.tooth.rotation.set(0, t * .6, 0);
      M.socket.color.set(new Color(0xc27d6c).lerp(new Color(0xa82f38), ease(seg(t, 0, 1.4))));
      var k5 = easeOut(seg(t, 0, 1.2)), sc2 = Math.sin(t * 2.3) * .5 + .5;
      place(M.cur, lerp(-12, -.2, k5), lerp(40, 3.5 - sc2 * 6.5, k5), 0, .05 - .08 * sc2);
      place(M.irr, 5.2 + (1 - k5) * 8, 14 + (1 - k5) * 14, 0, -.35);
      M.drops.forEach(function (dr, i) {
        var ph = (t * .9 + i * .27) % 1; dr.visible = k5 > .9;
        dr.position.set(5.0 - 4.0 * ph, 13 - 12 * ph, 0); dr.scale.setScalar(1 - ph * .3);
      });
    } else {
      M.tooth.position.set(34, 22, 6); M.tooth.rotation.set(0, t * .6, 0);
      M.socket.color.set(0xa82f38);
      var ks = easeOut(seg(t, 0, 1.3));
      place(M.sponge, 0, lerp(26, -.4, ks), 0, 0);
      M.stitches.forEach(function (st, i) {
        var kk = ease(seg(t, 1.6 + i * 1.2, 2.8 + i * 1.2));
        st.visible = kk > 0; st.geometry.setDrawRange(0, Math.floor(st.userData.count * kk / 3) * 3);
        st.userData.knot.visible = kk >= 1;
      });
    }
  }

  // ---------- projection des étiquettes ----------
  var v = new Vector3();
  function placeLabels(w, h) {
    labels.forEach(function (l) {
      v.copy(l.p).project(camera);
      var vis = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
      var hide = (l.step === 'empty' && (step < 5)) ;
      l.el.style.display = vis && !hide ? '' : 'none';
      l.el.style.transform = 'translate(' + ((v.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-v.y * .5 + .5) * h).toFixed(1) + 'px) translate(-100%,-50%)';
    });
  }

  // ---------- boucle ----------
  var alive = true, last = performance.now();
  function frame(now) {
    if (!alive) return;
    if (!document.body.contains(host)) { dispose(); return; }
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    t0 += dt;
    if (camTween) {
      camTween.t += dt / 1.3; var kc = ease(clamp01(camTween.t));
      camera.position.lerpVectors(camTween.p0, camTween.p1, kc); controls.target.lerpVectors(camTween.t0, camTween.t1, kc);
      if (camTween.t >= 1) camTween = null;
    }
    controls.update();
    update(t0);
    renderer.render(scene, camera);
    placeLabels(stage.clientWidth, stage.clientHeight);
  }
  function resize() {
    var w = stage.clientWidth || 640, h = Math.round(w * (w < 560 ? .95 : .62));
    stage.style.height = h + 'px'; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); renderer.setSize(w, h, false);
    canvas.style.width = '100%'; canvas.style.height = '100%'; camera.aspect = w / h; camera.fov = w < 560 ? 38 : 30; camera.updateProjectionMatrix();
  }
  function dispose() { alive = false; window.removeEventListener('resize', resize); try { renderer.dispose(); } catch (e) {} }

  // ---------- interface (même principe que la version 2D) ----------
  var replay = el('button', { type: 'button', class: 'av-replay', 'aria-label': 'Rejouer', onclick: function () { t0 = 0; } }, ['↻ Rejouer']);
  stage.appendChild(replay);
  var title = el('h2', { class: 'av-title' }), text = el('p', { class: 'av-text' });
  var dots = el('ol', { class: 'av-dots' });
  STEPS.forEach(function (s, i) { dots.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { stop(); go(i + 1); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s.t })])])); });
  var bPrev = el('button', { type: 'button', class: 'btn', onclick: function () { stop(); go(step - 1); } }, ['Précédent']);
  var bNext = el('button', { type: 'button', class: 'btn primary', onclick: function () { stop(); go(step + 1); } }, ['Suivant']);
  var bPlay = el('button', { type: 'button', class: 'btn', onclick: function () { playing ? stop() : play(); } });
  function go(n) {
    n = Math.max(1, Math.min(STEPS.length, n)); var changed = n !== step; step = n; t0 = 0;
    var cp = CAMS[n - 1], tg = new Vector3().fromArray(cp.t), zf = stage.clientWidth < 560 ? .72 : 1;
    camTween = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: new Vector3().fromArray(cp.p).sub(tg).multiplyScalar(zf).add(tg), t1: tg };
    title.textContent = 'Étape ' + n + ' sur ' + STEPS.length + ' · ' + STEPS[n - 1].t; text.textContent = STEPS[n - 1].x; badge.textContent = STEPS[n - 1].tag;
    Array.prototype.forEach.call(dots.children, function (li, i) { li.className = (i + 1 === n ? 'on' : '') + (i + 1 < n ? ' done' : ''); });
    bPrev.disabled = n === 1; bNext.disabled = n === STEPS.length; replay.hidden = n !== 4;
  }
  function paintPlay() { bPlay.textContent = playing ? '❚❚ Pause' : '▶ Lecture automatique'; }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!playing) return; if (step >= STEPS.length) { stop(); return; } go(step + 1); schedule(); }, step === 4 ? 11000 : 7500); }
  function play() { if (step >= STEPS.length) go(1); playing = true; paintPlay(); schedule(); }
  function stop() { playing = false; clearTimeout(timer); paintPlay(); }
  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(host)) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'ArrowRight') { stop(); go(step + 1); } else if (e.key === 'ArrowLeft') { stop(); go(step - 1); }
  });
  host.appendChild(stage); host.appendChild(dots);
  host.appendChild(el('div', { class: 'av-card' }, [title, text, el('div', { class: 'av-ctrl' }, [bPrev, bNext, bPlay])]));
  host.appendChild(el('p', { class: 'av-note', text: 'Schéma pédagogique en 3D : coupe vestibulo-linguale d\'une prémolaire mandibulaire à une racine (modélisation simplifiée, instruments agrandis). Les instruments, les appuis et les mouvements varient selon la dent. Contenu à faire valider par l\'encadrant.' }));
  paintPlay(); resize(); go(1); window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  requestAnimationFrame(frame);
  return true;
}
window.renderAvulsion3D = renderAvulsion3D;

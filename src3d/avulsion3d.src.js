/* Avulsion dentaire simple : animation 3D pas à pas (Three.js, licence MIT).
   Une bouche à l'arcade mandibulaire (dents, gencive, vestibule, joue, langue) : avulsion de la 45.
   « Voir en coupe » montre une coupe vestibulo-linguale au niveau de la 45.
   Les tissus et les dents sont générés par src3d/modele.mjs ; les instruments sont modélisés ici.
   Schéma pédagogique, pas un modèle anatomique exact. Compilé par src3d/build.sh en js/vendor/avulsion3d.js. */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Color, Group, Mesh, Vector2, Vector3, Quaternion, Matrix4, Plane, CatmullRomCurve3,
  BufferGeometry, BufferAttribute, BoxGeometry, PlaneGeometry, ConeGeometry, LatheGeometry, CylinderGeometry, SphereGeometry, TubeGeometry, CircleGeometry, TorusGeometry,
  MeshStandardMaterial, MeshPhysicalMaterial, ShadowMaterial, SpriteMaterial, Sprite, CanvasTexture, TextureLoader,
  DirectionalLight, HemisphereLight, PMREMGenerator, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, DoubleSide, BackSide
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import DATA from './mesh-data.js';
import { clamp01, seg, ease, easeOut, lerp, V, el, geometry, lathe, add, aim, instruments } from './commun3d.js';

var STEPS = [
  { t: 'Anesthésie para-apicale', short: 'Para-apicale', tag: 'Articaïne adrénalinée 1/200 000', x: 'L\'aiguille pique au fond du vestibule, en regard de l\'apex, inclinée vers la racine, biseau face à l\'os. Injection lente, puis attendre que l\'anesthésie soit efficace.' },
  { t: 'Anesthésie intraligamentaire', short: 'Intraligamentaire', tag: 'Dans le sulcus : mésial puis distal', x: 'En complément : l\'aiguille entre dans le sulcus et suit la racine jusque dans le ligament, en mésial puis en distal. La HAS 2026 la réserve à la 2e intention, surtout chez le patient à haut risque d\'ostéonécrose.' },
  { t: 'Syndesmotomie', tag: 'Syndesmotome', x: 'Le syndesmotome désinsère l\'attache gingivale en faisant tout le tour de la dent : vestibulaire, mésial, lingual, distal.' },
  { t: 'Luxation', tag: 'Élévateur (luxateur)', x: 'L\'élévateur s\'enfonce progressivement entre la racine et l\'os, dans l\'espace du ligament, avec de petits mouvements de rotation. Appui sur l\'os, jamais sur la dent voisine.' },
  { t: 'Extraction', tag: 'Davier à prémolaire mandibulaire', x: 'Le davier saisit la dent au plus près du collet. Mouvements adaptés à l\'anatomie radiculaire (ici : de latéralité, puis traction). En cas de résistance, chercher la cause plutôt que forcer.' },
  { t: 'Contrôle de l\'alvéole', short: 'Alvéole', tag: 'Curette de Lucas · chlorhexidine', x: 'Curetage du tissu de granulation, irrigation à la chlorhexidine et vérification de la dent extraite : la racine doit être entière.' },
  { t: 'Hémostase', tag: 'Compression', x: 'Compression avec une compresse. Une éponge résorbable dans l\'alvéole n\'est pas systématique : seulement si besoin, par exemple chez un patient à risque hémorragique.' },
  { t: 'Suture en croix', tag: 'Polysorb 4-0', x: 'Point en croix : le fil passe d\'une berge à l\'autre et se croise au-dessus de l\'alvéole, nœud du côté vestibulaire. Des points simples sont possibles selon le cas.' }
];
var CAMS = [
  { p: [-50, 66, 48], t: [-5, -6, 1] },
  { p: [-50, 40, 26], t: [-2, -1, 0] },
  { p: [-38, 52, 26], t: [0, 0, 0] },
  { p: [-48, 36, 34], t: [-2, -1, 1] },
  { p: [-62, 50, 56], t: [0, 7, 3] },
  { p: [-40, 54, 34], t: [-4, -1, 2] },
  { p: [-30, 50, 30], t: [-1, 0, 0] },
  { p: [-20, 60, 12], t: [0, -1, 0] }
];
var CUT_CAM = { p: [-26, 14, 82], t: [-4, -13, -3] };
var ROOT_PIVOT = new Vector3(0, -9, 0), Y = new Vector3(0, 1, 0);

// ---------- scène ----------
function build(renderer) {
  var M = {
    tooth: new MeshPhysicalMaterial({ vertexColors: true, roughness: .34, clearcoat: .7, clearcoatRoughness: .22, sheen: .15, sheenColor: new Color(0xfff4dc) }),
    soft: new MeshPhysicalMaterial({ vertexColors: true, roughness: .44, clearcoat: .45, clearcoatRoughness: .36 }),
    metal: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24 }),
    metalMat: new MeshStandardMaterial({ color: 0xc3cbd2, metalness: 1, roughness: .42 }),
    metalDark: new MeshStandardMaterial({ color: 0x8b959e, metalness: 1, roughness: .33 }),
    satin: new MeshStandardMaterial({ color: 0xd3d9de, metalness: 1, roughness: .3 }),
    metalDS: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24, side: DoubleSide }),
    rubber: new MeshStandardMaterial({ color: 0x3a4248, roughness: .8 }),
    plastic: new MeshStandardMaterial({ color: 0xeef2f4, roughness: .4 }),
    glass: new MeshPhysicalMaterial({ color: 0xe8f8fa, roughness: .04, transparent: true, opacity: .26, clearcoat: 1, depthWrite: false }),
    anest: new MeshPhysicalMaterial({ color: 0x9fd9e0, roughness: .15, transparent: true, opacity: .62 }),
    chx: new MeshPhysicalMaterial({ color: 0xc41f3a, roughness: .15, transparent: true, opacity: .82 }),
    blood: new MeshPhysicalMaterial({ color: 0x8e1b22, roughness: .22, clearcoat: .8, side: BackSide, transparent: true, opacity: 0, depthWrite: false }),
    sponge: new MeshStandardMaterial({ color: 0xf3e6bd, roughness: 1 }),
    thread: new MeshStandardMaterial({ color: 0x4b2d83, roughness: .5 }),
    trace: new MeshStandardMaterial({ color: 0xb3202b, roughness: .4 }),
    arrow: new MeshStandardMaterial({ color: 0x0b6e7f, roughness: .5 })
  };
  function mesh(g, mat, cast, recv) { var m = new Mesh(g, mat); m.castShadow = cast !== false; m.receiveShadow = recv !== false; return m; }
  var back = new Group(), front = new Group(), teeth = {};
  DATA.teeth.forEach(function (t) {
    var m = mesh(geometry(t.m), M.tooth); m.position.set(t.x, 0, t.z); m.rotation.y = t.ry; teeth[t.n] = m;
    if (t.n >= 46) back.add(m); else if (t.n <= 44) front.add(m);
  });
  back.add(mesh(geometry(DATA.softB), M.soft)); front.add(mesh(geometry(DATA.softF), M.soft));
  var tongue = mesh(geometry(DATA.tongue), M.soft);

  // côté gauche : reflet de l'hémi-arc droit (avec une 35 à la place de la 45)
  var left = new Group(), nx = DATA.mirror.n[0], nz = DATA.mirror.n[1], d = DATA.mirror.d;
  left.add(back.clone(), front.clone(), teeth[45].clone());
  left.matrixAutoUpdate = false;
  left.matrix.set(1 - 2 * nx * nx, 0, -2 * nx * nz, 2 * d * nx, 0, 1, 0, 0, -2 * nx * nz, 0, 1 - 2 * nz * nz, 2 * d * nz, 0, 0, 0, 1);

  // plan de coupe : image de la section (transparente hors des tissus et au niveau de l'alvéole)
  var T = DATA.coupe, tex = new TextureLoader().load(T.url); tex.colorSpace = SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  var cap = mesh(new PlaneGeometry(T.x1 - T.x0, T.y1 - T.y0), new MeshStandardMaterial({ map: tex, roughness: .8, alphaTest: .5 }), false, false);
  cap.position.set((T.x0 + T.x1) / 2, (T.y0 + T.y1) / 2, .24);

  var lining = new Mesh(teeth[45].geometry, M.blood); lining.scale.set(1.07, 1.0, 1.09); lining.renderOrder = 2;

  // éponge hémostatique : cylindre irrégulier et poreux
  var sg = new CylinderGeometry(2.45, 1.8, 4.2, 40, 16), sp = sg.attributes.position;
  for (var i = 0; i < sp.count; i++) {
    var x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), n = Math.sin(x * 5.1 + y * 2.3) * Math.sin(z * 4.7 - y * 3.1) + .6 * Math.sin(x * 9 + z * 8 + y * 7);
    var k = 1 + n * .05; sp.setXYZ(i, x * k, y * (1 + n * .02), z * k * .86);
  }
  sg.computeVertexNormals();
  var sponge = mesh(sg, M.sponge);

  // compresse pliée (texture de gaze) et flèches d'appui
  var cv = document.createElement('canvas'); cv.width = cv.height = 128; var g2 = cv.getContext('2d');
  g2.fillStyle = '#f6f5f0'; g2.fillRect(0, 0, 128, 128); g2.strokeStyle = 'rgba(150,150,140,.55)'; g2.lineWidth = 1.6;
  for (var u = 3; u < 128; u += 7) { g2.beginPath(); g2.moveTo(u, 0); g2.lineTo(u + 2, 128); g2.stroke(); g2.beginPath(); g2.moveTo(0, u); g2.lineTo(128, u - 2); g2.stroke(); }
  var gz = new CanvasTexture(cv); gz.colorSpace = SRGBColorSpace;
  var bg = new BoxGeometry(6.4, 2.6, 6.0, 20, 8, 20), bp = bg.attributes.position;
  for (var j = 0; j < bp.count; j++) {
    var px = bp.getX(j), py = bp.getY(j), pz = bp.getZ(j), ex = Math.pow(Math.abs(px) / 3.2, 6), ez = Math.pow(Math.abs(pz) / 3, 6);
    var puff = 1 - .45 * Math.max(ex, ez);
    bp.setXYZ(j, px * (1 - .08 * ez), py * puff + .12 * Math.sin(px * 3.1) * Math.sin(pz * 2.7), pz * (1 - .08 * ex));
  }
  bg.computeVertexNormals();
  var gauze = mesh(bg, new MeshStandardMaterial({ map: gz, roughness: 1 }));
  var arrows = new Group();
  [-2.1, 2.1].forEach(function (ax) {
    var head = mesh(new ConeGeometry(1.0, 1.8, 20), M.arrow); head.rotation.x = Math.PI; head.position.set(0, .9, ax);
    var shaft = mesh(new CylinderGeometry(.38, .38, 3, 16), M.arrow); shaft.position.set(0, 3.2, ax); arrows.add(head, shaft);
  });

  // trajet du syndesmotome autour du collet
  var ringPts = []; for (var a = 0; a <= 72; a++) { var th = a / 72 * Math.PI * 2; ringPts.push(new Vector3(-3.32 * Math.cos(th), .62 + 1.2 * Math.pow(Math.sin(th), 4), 2.6 * Math.sin(th))); }
  var ringGeo = new TubeGeometry(new CatmullRomCurve3(ringPts), 144, .19, 8, false), trace = mesh(ringGeo, M.trace, false, false);
  trace.userData = { count: ringGeo.index.count };

  // suture en croix : deux diagonales au-dessus de l'alvéole, liées côté vestibulaire, puis le nœud
  function strand(pts) {
    var tg = new TubeGeometry(new CatmullRomCurve3(pts.map(V)), 90, .2, 8, false), m = mesh(tg, M.thread);
    m.userData = { geo: tg, count: tg.index.count }; return m;
  }
  var strands = [
    strand([[-4.9, -.9, 2.25], [-4.35, 1.15, 2.2], [-2.3, 1.75, 1.25], [0, 1.7, 0], [2.3, 1.55, -1.25], [4.2, 1.15, -2.2], [4.9, -.9, -2.3]]),
    strand([[-4.35, 1.15, 2.2], [-4.85, 1.75, 1.1], [-5.0, 1.9, 0], [-4.85, 1.75, -1.1], [-4.35, 1.15, -2.2]]),
    strand([[-4.9, -.9, -2.3], [-4.35, 1.15, -2.2], [-2.3, 2.05, -1.25], [0, 2.3, 0], [2.3, 1.85, 1.25], [4.2, 1.15, 2.2], [4.9, -.9, 2.25]])
  ];
  var knot = new Group(); knot.position.set(-5.0, 1.95, 0);
  var k1 = mesh(new TorusGeometry(.38, .19, 10, 24), M.thread); k1.rotation.set(1.2, .5, 0);
  var k2 = mesh(new TorusGeometry(.3, .19, 10, 24), M.thread); k2.rotation.set(.3, 1.3, 0);
  add(knot, k1, k2,
    mesh(new TubeGeometry(new CatmullRomCurve3([[0, 0, 0], [-.7, 1.0, .5], [-1.8, 1.3, 1.1]].map(V)), 24, .15, 6, false), M.thread),
    mesh(new TubeGeometry(new CatmullRomCurve3([[0, 0, 0], [-.7, 1.0, -.5], [-1.8, 1.3, -1.1]].map(V)), 24, .15, 6, false), M.thread));

  var cc = document.createElement('canvas'); cc.width = cc.height = 128; var cg = cc.getContext('2d'), gr = cg.createRadialGradient(64, 64, 2, 64, 64, 62);
  gr.addColorStop(0, 'rgba(23,162,180,.9)'); gr.addColorStop(.55, 'rgba(23,162,180,.4)'); gr.addColorStop(1, 'rgba(23,162,180,0)'); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
  var cloud = new Sprite(new SpriteMaterial({ map: new CanvasTexture(cc), transparent: true, opacity: 0, depthWrite: false, depthTest: false }));

  var drops = []; for (var q = 0; q < 8; q++) drops.push(new Mesh(new SphereGeometry(.46, 14, 10), M.chx));
  return { M: M, back: back, front: front, left: left, tongue: tongue, cap: cap, teeth: teeth, lining: lining, sponge: sponge, gauze: gauze, arrows: arrows, trace: trace, strands: strands, knot: knot, cloud: cloud, drops: drops, I: instruments(M) };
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
  sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -55; sc.right = 55; sc.top = 55; sc.bottom = -55; sc.near = 20; sc.far = 160; sun.shadow.bias = -.0005; sun.shadow.normalBias = .05; sun.shadow.radius = 4;
  scene.add(sun);
  var rim = new DirectionalLight(0xcfeef3, .9); rim.position.set(36, 18, -44); scene.add(rim);
  var fill = new DirectionalLight(0xffffff, .45); fill.position.set(30, 10, 50); scene.add(fill);

  var W;
  try { W = build(renderer); } catch (e) { console.error(e); return false; }
  ['metal', 'metalMat', 'metalDark', 'satin', 'metalDS'].forEach(function (k) { W.M[k].envMap = scene.environment; W.M[k].envMapIntensity = .92; });
  var I = W.I, tooth = W.teeth[45];
  scene.add(W.back, W.front, W.left, W.tongue, W.cap, tooth, W.lining, W.sponge, W.gauze, W.arrows, W.trace, W.knot, W.cloud);
  Object.keys(I).forEach(function (k) { scene.add(I[k]); });
  W.drops.forEach(function (d) { scene.add(d); });
  W.strands.forEach(function (s) { scene.add(s); });
  var floor = new Mesh(new CircleGeometry(80, 64), new ShadowMaterial({ opacity: .13 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -35; floor.receiveShadow = true; scene.add(floor);

  var camera = new PerspectiveCamera(30, 1, 2, 700);
  var controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.minDistance = 24; controls.maxDistance = 240; controls.enablePan = false;
  canvas.style.touchAction = 'pan-y'; controls.maxPolarAngle = Math.PI * .66; controls.minPolarAngle = Math.PI * .08;
  camera.position.fromArray(CAMS[0].p); controls.target.fromArray(CAMS[0].t);

  // ---------- interface superposée ----------
  var stage = el('div', { class: 'av-stage av3-stage' }); stage.appendChild(canvas);
  var num = DATA.teeth.filter(function (t) { return t.n >= 43 && t.n <= 47; }).map(function (t) { return { t: String(t.n), p: [t.x, t.n === 43 ? 12 : 10.6, t.z], c: 'num', tooth: t.n }; });
  var labels = num.concat([
    { t: 'Fond du vestibule', p: [-9, -13.2, 5], view: 'mouth', steps: [1] }, { t: 'Gencive attachée', p: [-7.2, -3.4, -9], view: 'mouth', steps: [1, 2, 3] },
    { t: 'Joue', p: [-19.5, -6, -13], view: 'mouth', steps: [1, 4, 5] }, { t: 'Langue', p: DATA.tonguePoint, view: 'mouth', steps: [1, 2, 3, 4, 6, 7, 8], right: true },
    { t: 'Vestibule', p: [-9.4, -10, 0], view: 'cut' }, { t: 'Os cortical', p: [-6, -18, 0], view: 'cut' },
    { t: 'Os spongieux', p: [4.4, -12, 0], view: 'cut', right: true }, { t: 'Nerf alvéolaire inférieur', p: [1.2, -22.4, 0], view: 'cut', right: true }
  ]);
  labels.forEach(function (l) { l.v = V(l.p); l.el = el('span', { class: 'av3-lbl' + (l.c ? ' ' + l.c : ''), text: l.t }); stage.appendChild(l.el); });
  var badge = el('span', { class: 'av-tag' }), hint = el('span', { class: 'av-hint', text: 'Glissez pour tourner · pincez pour zoomer' });
  var cutMode = false, withSponge = false;
  var bView = el('button', { type: 'button', class: 'av3-view', onclick: function () { cutMode = !cutMode; paintView(); frameCamera(); } });
  var bSponge = el('button', { type: 'button', class: 'av3-view av3-opt', onclick: function () { withSponge = !withSponge; paintSponge(); t0 = 0; } });
  function paintView() {
    W.front.visible = W.left.visible = W.tongue.visible = !cutMode; W.cap.visible = cutMode;
    var planes = [new Plane(new Vector3(0, -1, 0), -1.4)]; if (cutMode) planes.push(new Plane(new Vector3(0, 0, -1), 0));
    W.M.blood.clippingPlanes = planes;
    bView.textContent = cutMode ? 'Voir la bouche entière' : 'Voir en coupe'; bView.setAttribute('aria-pressed', cutMode ? 'true' : 'false');
  }
  function paintSponge() { bSponge.textContent = withSponge ? 'Sans éponge' : 'Avec éponge (si besoin)'; bSponge.setAttribute('aria-pressed', withSponge ? 'true' : 'false'); }
  var replay = el('button', { type: 'button', class: 'av-replay', 'aria-label': 'Rejouer', onclick: function () { t0 = 0; } }, ['↻ Rejouer']);
  [badge, hint, replay, bView, bSponge].forEach(function (x) { stage.appendChild(x); });

  // ---------- états ----------
  var step = 1, t0 = 0, playing = false, timer = null, camTween = null;
  var tmpV = new Vector3(), Z = new Vector3(0, 0, 1);
  function poseTooth(o, a, lift) {       // bascule vestibulo-linguale autour d'un point de la racine, puis traction
    o.quaternion.setFromAxisAngle(Z, a);
    o.position.copy(ROOT_PIVOT).applyQuaternion(o.quaternion).multiplyScalar(-1).add(ROOT_PIVOT); o.position.y += lift;
  }
  function reset() {
    Object.keys(I).forEach(function (k) { I[k].visible = false; });
    W.drops.forEach(function (d) { d.visible = false; });
    W.strands.forEach(function (s) { s.visible = false; });
    W.knot.visible = W.sponge.visible = W.gauze.visible = W.arrows.visible = W.trace.visible = W.cloud.visible = W.lining.visible = false; W.M.blood.opacity = 0;
    tooth.visible = true; tooth.position.set(0, 0, 0); tooth.quaternion.identity(); tooth.scale.setScalar(1);
  }
  function showExtracted(t) { tooth.position.set(-16.5, 5.5, 9.5); tooth.rotation.set(.5, t * .55, -1.15); tooth.scale.setScalar(.62); }
  function socketBlood(o) { W.lining.visible = o > 0; W.M.blood.opacity = o; }
  function draw(m, k) { var u = m.userData; m.visible = k > 0; u.geo.setDrawRange(0, Math.floor(u.count * k / 3) * 3); }
  function cloudAt(x, y, z, size, op) { W.cloud.visible = op > 0; W.cloud.position.set(x, y, z); W.cloud.scale.set(size, size, 1); W.cloud.material.opacity = op; }
  function syringe(tip, dir, k, push) {
    I.syr.scale.setScalar(step === 2 ? .62 : .82);
    aim(I.syr, tip.clone().addScaledVector(dir, (1 - k) * 22), dir, 1.35);
    I.syr.userData.plg.position.y = 45 - push * 8; I.syr.userData.liq.scale.y = 1 - push * .42; I.syr.userData.liq.position.y = 33 - push * 4;
  }

  function update(t) {
    reset();
    if (step === 1) {                       // para-apicale : au fond du vestibule, vers l'apex
      var push = ease(seg(t, 2.4, 6)), dir = V([-.36, 1, .2]).normalize();
      var tip = V([-6.7, -14.0, .4]).addScaledVector(dir, 3.6 * (1 - ease(seg(t, 1.5, 2.4))));
      syringe(tip, dir, easeOut(seg(t, 0, 1.5)), push);
      cloudAt(tip.x + .4, tip.y - .2, tip.z, 1.5 + 8 * ease(seg(t, 2.5, 6.5)), .85 * seg(t, 2.4, 3.2) * (1 - .4 * seg(t, 7, 9)));
    } else if (step === 2) {                // intraligamentaire : sulcus mésial puis distal
      var tt = t % 9, side = tt < 4.5 ? 1 : -1, u = tt % 4.5, go2 = easeOut(seg(u, 0, 1.2)), deep = ease(seg(u, 1.2, 2.4));
      var d2 = V([-.42, 1, side * .34]).normalize(), tip2 = V([-2.45, 1.1 - 2.6 * deep, side * 1.95 - side * .35 * deep]);
      var p2 = ease(seg(u, 2.4, 4));
      syringe(tip2, d2, go2, p2);
      cloudAt(tip2.x + .2, tip2.y - 1.2 * p2, tip2.z, 1 + 3.2 * p2, .8 * seg(u, 2.3, 2.8) * (1 - seg(u, 3.9, 4.45)));
    } else if (step === 3) {                // syndesmotomie : tour complet
      var enter = easeOut(seg(t, 0, 1)), phi = Math.max(0, t - 1) * .9, sa = Math.sin(phi), ca = Math.cos(phi);
      var out = V([-ca, 0, sa]), dS = out.clone().multiplyScalar(.45 - .27 * Math.abs(sa)).add(Y).normalize();
      var saw = (Math.sin(t * 9) * .5 + .5) * enter;
      var tS = V([-3.3 * ca, .9 + 1.2 * Math.pow(sa, 4) - 1.5 * saw, 2.6 * sa]).addScaledVector(dS, (1 - enter) * 24);
      aim(I.syn, tS, dS, phi + Math.PI);
      W.trace.visible = phi > 0; W.trace.geometry.setDrawRange(0, Math.floor(W.trace.userData.count * clamp01(phi / (Math.PI * 2)) / 3) * 3);
    } else if (step === 4) {                // luxation : l'élévateur s'enfonce entre racine et os
      var k4 = easeOut(seg(t, 0, 1.2)), sink = ease(seg(t, 1.4, 6)), wob = Math.sin(t * 2.8) * seg(t, 1.2, 2);
      var y4 = .9 - 5.6 * sink, rx = 3.3 - .075 * Math.max(0, -y4), rz = 2.55 - .055 * Math.max(0, -y4);
      var f = .82, tip4 = V([-.64 * rx - .25, y4, .77 * rz + .2]), d4 = V([-.26 - .03 * wob, 1, .24]).normalize();
      aim(I.elv, tip4.addScaledVector(d4, (1 - k4) * 30), d4, -2.3 + wob * .55);
      poseTooth(tooth, -wob * .022 * (.3 + sink), sink * .5);
    } else if (step === 5) {
      var enter5 = easeOut(seg(t, 0, 1.6)), close = ease(seg(t, 1.4, 2.3)), rock = 0, lift = 0;
      if (t > 2.6 && t < 7) rock = Math.sin((t - 2.6) * Math.PI * .9) * .085 * seg(t, 2.6, 3.2) * (1 - seg(t, 5.8, 7));
      if (t >= 7) lift = ease(seg(t, 7, 9.6)) * 23;
      poseTooth(tooth, rock, .5 + lift);
      I.fx.visible = true; I.fx.quaternion.copy(tooth.quaternion); I.fx.position.copy(tooth.position);
      I.fx.position.y += (1 - enter5) * 24; I.fx.position.z += (1 - enter5) * 8;
      var open = (1 - close) * .24; I.fx.userData.a.rotation.y = -open; I.fx.userData.b.rotation.y = open;
      if (t > 7.6) socketBlood(.55 * seg(t, 7.6, 9.5));
    } else if (step === 6) {
      showExtracted(t);
      socketBlood(.8);
      var k6 = easeOut(seg(t, .3, 1.5)), sc2 = Math.sin(t * 2.6) * .5 + .5, sw = Math.sin(t * 1.3);
      var d6 = V([-.28 + .1 * sw, 1, .2]).normalize();
      aim(I.cur, V([-.6 + .9 * sw * sc2, -2 - 7 * sc2, -.5]).addScaledVector(d6, (1 - k6) * 34), d6, .3);
      var nzl = V([2.6 + (1 - k6) * 10, 4.6 + (1 - k6) * 16, 2.0]);
      I.irr.visible = true; I.irr.position.copy(nzl); I.irr.rotation.set(.12, 0, .06);
      W.drops.forEach(function (dr, i) {
        var ph = (t * 1.2 + i / 8) % 1; dr.visible = k6 > .9;
        dr.position.set(lerp(nzl.x, .6, ph), nzl.y - .3 - (nzl.y + 4.5) * ph * ph, lerp(nzl.z, -.3, ph)); dr.scale.set(1 - ph * .3, 1.25, 1 - ph * .3);
      });
    } else if (step === 7) {                // hémostase : compression, éponge seulement si demandée
      showExtracted(t);
      socketBlood(.8);
      var t7 = t;
      if (withSponge) { W.sponge.visible = true; W.sponge.position.set(0, lerp(16, -2.3, easeOut(seg(t, .2, 2))), 0); t7 = t - 2.2; }
      var down = easeOut(seg(t7, .2, 1.8)), press = ease(seg(t7, 1.8, 2.6)) * (.8 + .2 * Math.sin(t * 2.2));
      W.gauze.visible = t7 > .2; W.gauze.position.set(-.2, lerp(17, 2.6, down) - .55 * press, 0); W.gauze.scale.set(1 + .05 * press, 1 - .22 * press, 1 + .05 * press);
      W.gauze.material.color.set(0xffffff).lerp(tmpColor, .5 * seg(t7, 2.5, 8));
      W.arrows.visible = down > .98; W.arrows.position.set(-.2, 4.6 - .6 * press, 0);
    } else {                                // suture en croix
      showExtracted(t);
      socketBlood(.85);
      if (withSponge) { W.sponge.visible = true; W.sponge.position.set(0, -2.6, 0); }
      draw(W.strands[0], ease(seg(t, 1.2, 2.8)));
      draw(W.strands[1], ease(seg(t, 2.8, 3.8)));
      draw(W.strands[2], ease(seg(t, 3.8, 5.4)));
      var kn = seg(t, 5.5, 6.1); W.knot.visible = kn > 0; W.knot.scale.setScalar(Math.max(.01, easeOut(kn)));
    }
    if (tooth.scale.x === 1 && step >= 6) tooth.visible = false;
  }
  var tmpColor = new Color(0xd9707a);

  var v = new Vector3();
  function placeLabels(w, h) {
    labels.forEach(function (l) {
      v.copy(l.v).project(camera);
      var vis = v.z < 1 && Math.abs(v.x) < .96 && Math.abs(v.y) < .96;
      var hide = (l.view === 'mouth' && (cutMode || l.steps.indexOf(step) < 0)) || (l.view === 'cut' && (!cutMode || step >= 5)) ||
        (l.tooth === 45 && step >= 5) || (l.tooth && cutMode && l.tooth < 45) || (l.tooth && !cutMode && step > 3);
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
    canvas.style.width = '100%'; canvas.style.height = '100%'; camera.aspect = w / h; camera.fov = w < 560 ? 36 : 30; camera.updateProjectionMatrix();
  }
  function dispose() { alive = false; window.removeEventListener('resize', resize); try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} }
  controls.addEventListener('start', function () { camTween = null; });
  function frameCamera() {
    var cp = cutMode ? CUT_CAM : CAMS[step - 1], tg = V(cp.t), zf = stage.clientWidth < 560 ? .92 : 1;
    camTween = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: V(cp.p).sub(tg).multiplyScalar(zf).add(tg), t1: tg };
  }

  // ---------- commandes ----------
  var title = el('h2', { class: 'av-title' }), text = el('p', { class: 'av-text' }), dots = el('ol', { class: 'av-dots' });
  STEPS.forEach(function (s, i) { dots.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { stop(); go(i + 1); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s.short || s.t })])])); });
  var bPrev = el('button', { type: 'button', class: 'btn', onclick: function () { stop(); go(step - 1); } }, ['Précédent']);
  var bNext = el('button', { type: 'button', class: 'btn primary', onclick: function () { stop(); go(step + 1); } }, ['Suivant']);
  var bPlay = el('button', { type: 'button', class: 'btn', onclick: function () { playing ? stop() : play(); } });
  function go(n) {
    n = Math.max(1, Math.min(STEPS.length, n)); step = n; t0 = 0;
    frameCamera();
    title.textContent = 'Étape ' + n + ' sur ' + STEPS.length + ' · ' + STEPS[n - 1].t; text.textContent = STEPS[n - 1].x; badge.textContent = STEPS[n - 1].tag;
    Array.prototype.forEach.call(dots.children, function (li, i) { li.className = (i + 1 === n ? 'on' : '') + (i + 1 < n ? ' done' : ''); });
    bPrev.disabled = n === 1; bNext.disabled = n === STEPS.length; replay.hidden = n !== 5; bSponge.hidden = n < 7;
    var cur = dots.children[n - 1]; dots.scrollTo({ left: cur.offsetLeft - dots.offsetLeft - (dots.clientWidth - cur.clientWidth) / 2, behavior: 'smooth' });
  }
  function paintPlay() { bPlay.textContent = playing ? '❚❚ Pause' : '▶ Lecture automatique'; }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!playing) return; if (step >= STEPS.length) { stop(); return; } go(step + 1); schedule(); }, step === 5 ? 12500 : step === 2 || step === 3 ? 10500 : 8500); }
  function play() { if (step >= STEPS.length) go(1); playing = true; paintPlay(); schedule(); }
  function stop() { playing = false; clearTimeout(timer); paintPlay(); }
  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(host)) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'ArrowRight') { stop(); go(step + 1); } else if (e.key === 'ArrowLeft') { stop(); go(step - 1); }
  });
  host.appendChild(stage); host.appendChild(dots);
  host.appendChild(el('div', { class: 'av-card' }, [title, text, el('div', { class: 'av-ctrl' }, [bPrev, bNext, bPlay])]));
  host.appendChild(el('p', { class: 'av-note', text: 'Schéma pédagogique en 3D : avulsion d\'une 45 (modélisation simplifiée, instruments raccourcis). Les instruments, les appuis et les mouvements varient selon la dent. Contenu à faire valider par l\'encadrant.' }));
  paintPlay(); paintView(); paintSponge(); resize(); go(1); window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(stage);
  requestAnimationFrame(frame);
  return true;
}
window.renderAvulsion3D = renderAvulsion3D;

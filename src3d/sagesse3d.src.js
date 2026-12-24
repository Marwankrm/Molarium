/* Avulsion d'une 3e molaire mandibulaire incluse : animation 3D pas à pas (Three.js, licence MIT).
   Déroulé d'après la vidéo French Tooth « Maîtriser l'extraction de la dent de sagesse » (partie 38) et la fiche du service.
   Modèles générés par src3d/modele-sagesse.mjs, instruments modélisés par programmation.
   Schéma pédagogique, pas un modèle anatomique exact. Compilé par src3d/build.sh en js/vendor/sagesse3d.js. */
import {
  Group, Mesh, Vector3, Quaternion, Color, CatmullRomCurve3, BufferAttribute, BoxGeometry, CylinderGeometry, SphereGeometry,
  TubeGeometry, TorusGeometry, ConeGeometry, MeshStandardMaterial, MeshPhysicalMaterial, ShadowMaterial, CircleGeometry, DoubleSide
} from 'three';
import DATA from './mesh-sagesse.js';
import { clamp01, seg, ease, easeOut, lerp, V, geometry, sweep, lathe, cyl, ring, add, aim, instruments, viewer } from './commun3d.js';

var STEPS = [
  { t: 'Incision', tag: 'Bistouri', s: 9, x: 'Après anesthésie tronculaire et locale. Incision distale au contact de l\'os, dirigée vers le vestibule, jusqu\'à la face distale de la 7, puis incision sulculaire en vestibulaire de la 7.' },
  { t: 'Décollement du lambeau', short: 'Décollement', tag: 'Syndesmotome', s: 9, x: 'Premier marquage au syndesmotome, puis décollement du lambeau en épaisseur complète (muco-périosté).' },
  { t: 'Écarteur', tag: 'Écarteur · aspiration', s: 7, x: 'Le lambeau est chargé sur l\'écarteur, en épaisseur complète : on devine la zone de la dent. Pas de rétracteur sous-périosté du côté lingual (risque pour le nerf lingual, HAS 2019).' },
  { t: 'Ostéotomie', tag: 'Fraise Zekrya · moteur chirurgical', s: 11, x: 'À la fraise sous irrigation, libérer la couronne jusqu\'à son plus grand contour : vestibulaire, distal et mésial (accès à la face mésiale). Bien dégager le point d\'appui, sans aller en lingual.' },
  { t: 'Sortie de la dent', short: 'Avulsion', tag: 'Élévateur', s: 11, x: 'La dent est mobilisée vers la crête et vers le haut. Ici les racines se rapprochent : elle sort en un seul morceau. Sinon, séparer couronne et racines (bouton « Avec section »).' },
  { t: 'Sac péricoronaire', short: 'Curetage', tag: 'Curette de Lucas', s: 9, x: 'Curetage du sac péricoronaire, situé juste derrière la 7 : bien enlever les restes de tissus.' },
  { t: 'Lissage et rinçage', short: 'Lissage', tag: 'Fraise · irrigation à la chlorhexidine', s: 9, x: 'Petit lissage de l\'os vestibulaire, puis rinçage abondant de la loge.' },
  { t: 'Point de repositionnement', short: 'Point distal', tag: 'Polysorb 4-0', s: 9, x: 'Le lambeau est rabattu. Un premier point, en distal, le repositionne.' },
  { t: 'Point de cerclage', short: 'Cerclage', tag: 'Polysorb 4-0', s: 10, x: 'Point de cerclage en distal de la 7 : l\'aiguille prend la petite bande de gencive kératinisée vestibulo-distale et fait le tour. Le lambeau est plaqué : fermeture étanche.' }
];
var CAMS = [
  { p: [-32, 44, 22], t: [-2, -2, -12] },
  { p: [-42, 36, 18], t: [-3, -2, -9] },
  { p: [-40, 38, 20], t: [-4, -3, -10] },
  { p: [-32, 40, 14], t: [-1, -4, -10] },
  { p: [-46, 36, 24], t: [-3, 3, -9] },
  { p: [-30, 40, 12], t: [-1, -3, -9] },
  { p: [-36, 36, 14], t: [-2, -4, -10] },
  { p: [-26, 48, 8], t: [-1, -2, -11] },
  { p: [-22, 50, 14], t: [0, -1, -6] }
];

function smooth(a, b, x) { var k = clamp01((x - a) / (b - a)); return k * k * (3 - 2 * k); }

function sceneSagesse(renderer) {
  var M = {
    tooth: new MeshPhysicalMaterial({ vertexColors: true, roughness: .34, clearcoat: .7, clearcoatRoughness: .22 }),
    soft: new MeshPhysicalMaterial({ vertexColors: true, roughness: .44, clearcoat: .45, clearcoatRoughness: .36 }),
    flap: new MeshPhysicalMaterial({ vertexColors: true, roughness: .42, clearcoat: .45, clearcoatRoughness: .36, side: DoubleSide }),
    follicle: new MeshPhysicalMaterial({ vertexColors: true, roughness: .35, clearcoat: .6, transparent: true, opacity: .9 }),
    metal: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24 }),
    metalMat: new MeshStandardMaterial({ color: 0xc3cbd2, metalness: 1, roughness: .42 }),
    metalDark: new MeshStandardMaterial({ color: 0x8b959e, metalness: 1, roughness: .33 }),
    satin: new MeshStandardMaterial({ color: 0xd3d9de, metalness: 1, roughness: .3 }),
    metalDS: new MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: .24, side: DoubleSide }),
    rubber: new MeshStandardMaterial({ color: 0x3a4248, roughness: .8 }),
    plastic: new MeshStandardMaterial({ color: 0xeef2f4, roughness: .4 }),
    blue: new MeshStandardMaterial({ color: 0x2458b8, roughness: .4 }),
    glass: new MeshPhysicalMaterial({ color: 0xe8f8fa, roughness: .04, transparent: true, opacity: .26, clearcoat: 1, depthWrite: false }),
    anest: new MeshPhysicalMaterial({ color: 0x9fd9e0, roughness: .15, transparent: true, opacity: .62 }),
    chx: new MeshPhysicalMaterial({ color: 0xc41f3a, roughness: .15, transparent: true, opacity: .82 }),
    cut: new MeshStandardMaterial({ color: 0x8f141c, roughness: .35 }),
    thread: new MeshStandardMaterial({ color: 0x4b2d83, roughness: .5 }),
    dust: new MeshStandardMaterial({ color: 0xf0e4c4, roughness: 1 }),
    nerve: new MeshStandardMaterial({ color: 0xf2cc3f, roughness: .5, transparent: true, opacity: .75, depthTest: false, depthWrite: false })
  };
  function mesh(g, mat, cast) { var m = new Mesh(g, mat); m.castShadow = cast !== false; m.receiveShadow = true; return m; }
  var root = new Group();

  root.add(mesh(geometry(DATA.main), M.soft), mesh(geometry(DATA.tongue), M.soft));
  DATA.teeth.forEach(function (t) { var m = mesh(geometry(t.m), M.tooth); m.position.set(t.x, 0, t.z); root.add(m); });

  // dent de sagesse : entière, ou couronne et racines (variante avec section)
  var C = DATA.wisePos, TILT = DATA.tilt;
  function toothGroup(d) { var g = new Group(); g.add(mesh(geometry(d), M.tooth)); g.position.set(C[0], C[1], C[2]); g.rotation.x = TILT; root.add(g); return g; }
  var wise = toothGroup(DATA.wise), crown = toothGroup(DATA.wiseCrown), roots = toothGroup(DATA.wiseRoot);
  var follicle = mesh(geometry(DATA.follicle), M.follicle, false); root.add(follicle);
  var pieces = DATA.pieces.map(function (d) { var m = mesh(geometry(d), M.soft.clone()); m.material.transparent = true; root.add(m); return m; });

  var lingual = mesh(geometry(DATA.lingual), M.soft); root.add(lingual);

  // lambeau : déformé autour d'une charnière située au fond du vestibule
  var flapGeo = geometry(DATA.flap), rest = flapGeo.attributes.position.array.slice(), flap = mesh(flapGeo, M.flap);
  root.add(flap);
  var flapState = '';
  function setFlap(k, tri) {
    var key = k.toFixed(3) + (tri ? 't' : 'e'); if (key === flapState) return; flapState = key;
    var p = flapGeo.attributes.position.array, hx = -8.3, hy = -11.2;
    for (var i = 0; i < p.length; i += 3) {
      var x = rest[i], y = rest[i + 1], z = rest[i + 2];
      var w = smooth(-11, -1.5, y) * smooth(-22.4, -15, z) * (tri ? 1 : 1 - smooth(-2.5, 5.2, z));
      var a = 1.3 * k * w, c = Math.cos(a), s = Math.sin(a), rx = x - hx, ry = y - hy;
      p[i] = hx + rx * c - ry * s - 1.2 * k * w; p[i + 1] = hy + rx * s + ry * c; p[i + 2] = z - .8 * k * w;
    }
    flapGeo.attributes.position.needsUpdate = true; flapGeo.computeVertexNormals(); flapGeo.computeBoundingSphere();
  }

  // tracé d'incision (et décharge mésiale du lambeau triangulaire)
  function line(pts, rad, mat) {
    var g = new TubeGeometry(new CatmullRomCurve3(pts.map(V)), Math.max(24, pts.length * 5), rad, 8, false), m = mesh(g, mat, false);
    m.userData = { geo: g, count: g.index.count, curve: new CatmullRomCurve3(pts.map(V)) }; root.add(m); return m;
  }
  function draw(m, k) { var u = m.userData; m.visible = k > 0; u.geo.setDrawRange(0, Math.floor(u.count * clamp01(k) / 3) * 3); }
  var inc = line(DATA.incision, .24, M.cut), rel = line(DATA.release, .24, M.cut);

  // ---------- instruments ----------
  var I = instruments(M), own = {};
  // bistouri : manche plat et lame courbe
  own.scalpel = new Group();
  add(own.scalpel, sweep([[0, 0], [.55, 1.2], [.6, 3.2], [0, 5.6]], function (t) { return .06 + 1.05 * Math.sin(Math.min(1, t * 1.3) * Math.PI * .62); }, function () { return .1; }, M.metal, [0, 0, 1], 40, 16),
    sweep([[0, 5.3], [0, 9]], function () { return .5; }, function () { return .25; }, M.metal, [0, 0, 1], 6, 12),
    sweep([[0, 8.6], [0, 14], [0, 30], [0, 44]], function (t) { return .75 + .65 * Math.sin(Math.min(1, t * 1.2) * Math.PI); }, function () { return .42; }, M.satin, [0, 0, 1], 60, 14));
  // écarteur coudé
  own.retract = new Group();
  add(own.retract, sweep([[-1.6, .2], [0, .6], [.3, 3], [.2, 8], [-.6, 11]], function (t) { return 4.2 - 1.6 * t; }, function () { return .35; }, M.satin, [0, 0, 1], 40, 20),
    sweep([[-.6, 10.6], [-3, 14], [-5, 24], [-5.4, 40]], function (t) { return 2.4 - 1.1 * Math.min(1, t * 3); }, function (t) { return .4 + .9 * Math.min(1, t * 3); }, M.satin, [0, 0, 1], 50, 16));
  // canule d'aspiration : embout bleu, corps blanc
  own.suction = new Group();
  add(own.suction, sweep([[0, 0], [0, 4], [.3, 7]], function () { return .95; }, function () { return .95; }, M.blue, [0, 0, 1], 16, 16),
    sweep([[.3, 6.6], [1.6, 12], [3.6, 18], [6.5, 36]], function (t) { return 1.25 + .9 * t; }, function (t) { return 1.25 + .9 * t; }, M.plastic, [0, 0, 1], 40, 18));
  // pièce à main droite et fraise Zekrya
  own.drill = new Group();
  var bur = new Group();
  add(bur, lathe([[0, 0], [.34, .25], [.52, 1], [.82, 6], [.55, 6.4], [.5, 12], [0, 12]], M.metalDark, 20));
  for (var f = 0; f < 3; f++) add(bur, sweep([[.36, .4], [.72, 3], [.8, 5.8]].map(function (p) { var a = f * 2.094; return [p[0] * Math.cos(a), p[1], p[0] * Math.sin(a)]; }), function () { return .12; }, function () { return .12; }, M.metal, [0, 0, 1], 12, 8));
  add(own.drill, bur, lathe([[0, 11], [1.2, 11], [1.5, 12], [2.5, 19], [2.9, 20], [2.9, 38], [2.4, 40], [2.4, 46], [0, 46]], M.satin, 28));
  for (var r = 0; r < 9; r++) add(own.drill, ring(2.95, .1, 23 + r * 1.2, M.metalDark));
  // porte-aiguille et aiguille courbe
  own.holder = new Group();
  [-1, 1].forEach(function (sg) {
    add(own.holder, sweep([[sg * .25, 0], [sg * .5, 6], [sg * .1, 11], [-sg * 1.6, 18], [-sg * 3, 30]], function (t) { return .28 + .5 * Math.min(1, t * 3); }, function (t) { return .28 + .45 * Math.min(1, t * 3); }, M.satin, [0, 0, 1], 48, 14));
    var eye = new Mesh(new TorusGeometry(1.7, .42, 10, 24), M.satin); eye.position.set(-sg * 3.3, 31.6, 0); eye.castShadow = true; own.holder.add(eye);
  });
  var needle = new Mesh(new TorusGeometry(1.7, .13, 8, 40, Math.PI * 1.15), M.metalDark); needle.position.set(0, -1.6, 0); needle.castShadow = true; own.holder.add(needle);
  Object.keys(own).forEach(function (k) { I[k] = own[k]; });
  I.drill.scale.setScalar(.62); I.elv.scale.setScalar(.7); I.retract.scale.setScalar(.9); I.holder.scale.setScalar(.5);
  Object.keys(I).forEach(function (k) { root.add(I[k]); });

  // éclats d'os, gouttes d'irrigation
  var dust = [], drops = [];
  for (var i = 0; i < 14; i++) { var du = new Mesh(new SphereGeometry(.2, 8, 6), M.dust); dust.push(du); root.add(du); }
  for (var j = 0; j < 8; j++) { var dr = new Mesh(new SphereGeometry(.42, 12, 10), M.chx); drops.push(dr); root.add(dr); }

  // sutures
  function incAt(z) { var pts = DATA.incision, best = pts[0]; pts.forEach(function (p) { if (Math.abs(p[2] - z) < Math.abs(best[2] - z)) best = p; }); return V(best); }
  function thread(pts) { var g = new TubeGeometry(new CatmullRomCurve3(pts), 90, .2, 8, false), m = mesh(g, M.thread); m.userData = { geo: g, count: g.index.count, curve: new CatmullRomCurve3(pts) }; root.add(m); return m; }
  function knot(pos, dir) {
    var g = new Group(); g.position.copy(pos);
    var a = new Mesh(new TorusGeometry(.4, .19, 10, 24), M.thread); a.rotation.set(1.3, .4, 0);
    var b = new Mesh(new TorusGeometry(.3, .19, 10, 24), M.thread); b.rotation.set(.2, 1.4, 0);
    add(g, a, b);
    [1, -1].forEach(function (s) { g.add(mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(), new Vector3(dir.x * .7, 1.0, s * .5), new Vector3(dir.x * 1.8, 1.3, s * 1.1)]), 20, .15, 6, false), M.thread)); });
    root.add(g); return g;
  }
  var P = incAt(-13);
  var s1 = thread([P.clone().add(V([-2.8, -.7, 0])), P.clone().add(V([-1.7, .75, 0])), P.clone().add(V([0, 1.0, 0])), P.clone().add(V([1.7, .75, 0])), P.clone().add(V([2.8, -.7, 0]))]);
  var k1 = knot(P.clone().add(V([-1.7, .95, 0])), V([-1, 0, 0]));
  var s2 = thread([[-6.0, -.6, -2.6], [-5.0, 1.25, -3.6], [-3.4, 2.1, -5.4], [-1.0, 2.6, -6.3], [1.6, 2.5, -6.2], [3.9, 1.9, -5.0], [5.0, 1.0, -3.6], [5.6, -.4, -5.0], [3.2, .9, -7.4], [0, 1.45, -7.9], [-2.8, 1.5, -6.6], [-4.6, 1.6, -4.6], [-5.0, 1.3, -3.6]].map(V));
  var k2 = knot(V([-5.1, 1.55, -3.9]), V([-1, 0, 0]));

  // nerfs vus par transparence
  function nerve(pts, rad) { var m = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts.map(V)), 80, rad, 12, false), M.nerve); m.renderOrder = 10; root.add(m); return m; }
  var nerves = [nerve([[1.0, -20.2, -30], [1.1, -20.6, -18], [1.2, -20.4, -8], [.6, -20.8, 6], [-1, -20.4, 18], [-4, -19, 27]], 1.15),
    nerve([[7.2, -.5, -27], [6.6, -2.6, -16], [6.4, -6.5, -9], [7.4, -10.5, 0], [10, -12.8, 9]], .8)];

  var floor = new Mesh(new CircleGeometry(80, 64), new ShadowMaterial({ opacity: .12 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -36; floor.receiveShadow = true; root.add(floor);

  // ---------- états ----------
  var side = -1, tri = false, section = false, showNerves = false;
  var bcurve = new CatmullRomCurve3([[0, -.2, -14.6], [-3.4, -1.4, -14], [-4.9, -2.8, -11.6], [-5.1, -3.8, -9.2], [-4.2, -4.2, -7.2], [-2.4, -2.2, -6.4]].map(V));
  var socketMid = V([-.6, -3.4, -10.6]);

  function tool(o, tip, dir, k, dist, roll) { aim(o, tip.clone().addScaledVector(dir, (1 - k) * (dist || 24)), dir, roll || 0); }
  function irrigate(from, to, t, k) {
    if (k <= 0) return;
    drops.forEach(function (d, i) { var ph = (t * 1.3 + i / drops.length) % 1; d.visible = true; d.position.lerpVectors(from, to, ph); d.position.y -= 1.2 * ph * ph; d.scale.set(1 - ph * .3, 1.2, 1 - ph * .3); });
  }
  function spray(at, t) {
    dust.forEach(function (d, i) { var ph = (t * 2.2 + i * .137) % 1, a = i * 2.4; d.visible = true; d.position.set(at.x + Math.cos(a) * ph * 3 - ph, at.y + 2.2 * ph - 2.6 * ph * ph + .4, at.z + Math.sin(a) * ph * 3); d.scale.setScalar(1 - ph * .6); });
  }
  function suck(t, k) { var d = V([.5, .75, .45]).normalize(); tool(I.suction, V([1.2, 1.2 + .25 * Math.sin(t * 3), -12.6]), d, k, 20); }
  function retract(k) { tool(I.retract, V([-10.6, -6.6, -8.5]), V([-.95, .72, .05]).normalize(), k, 14); }
  function pose(g, lift, back, upright, wob) { g.visible = true; g.position.set(C[0] - lift * .28, C[1] + lift, C[2] - back); g.rotation.set(TILT * (1 - upright), 0, wob || 0); }
  function burWork(t, k, tip) {
    var d = V([-.12, .62, .78]).normalize();
    tool(I.drill, tip, d, k, 26);
    bur.rotation.y = t * 40;
    if (k > .97) { spray(tip, t); irrigate(tip.clone().addScaledVector(d, 9).add(V([1.5, 1, 0])), tip, t, k); }
  }

  function reset() {
    Object.keys(I).forEach(function (k) { I[k].visible = false; });
    dust.concat(drops).forEach(function (d) { d.visible = false; });
    [inc, rel, s1, s2].forEach(function (m) { m.visible = false; });
    k1.visible = k2.visible = false;
    wise.visible = crown.visible = roots.visible = false;
    nerves.forEach(function (n) { n.visible = showNerves; });
  }
  function boneRemoved(n, k) { pieces.forEach(function (p, i) { var o = i < n ? 0 : i === n ? 1 - k : 1; p.visible = o > .02; p.material.opacity = o; }); }

  function update(t, step) {
    reset();
    var done = step > 4;
    if (step < 4) boneRemoved(0, 0); else if (done) boneRemoved(4, 0);
    follicle.visible = step >= 4 && step <= 6; follicle.scale.setScalar(1); follicle.position.set(0, 0, 0); M.follicle.opacity = .9;
    if (step <= 4) pose(wise, 0, 0, 0);
    var flapK = step <= 1 ? 0 : step === 2 ? ease(seg(t, 2.6, 6.5)) * .85 : step < 8 ? 1 : step === 8 ? 1 - ease(seg(t, .4, 2.4)) : 0;
    setFlap(flapK, tri);
    var open = flapK / 1;                    // la berge linguale s'écarte avec le lambeau
    lingual.position.set(2.6 * open, .5 * open, 0);

    if (step === 1) {
      var k = seg(t, 1.2, 6), lenA = tri ? .78 : 1, ka = clamp01(k / lenA);
      draw(inc, ka);
      var pt, dir = V([-.3, 1, .35]).normalize();
      if (tri && k > lenA) { var kr = seg(k, lenA, 1); draw(rel, kr); pt = rel.userData.curve.getPointAt(kr); dir = V([-.75, .6, .3]).normalize(); }
      else pt = inc.userData.curve.getPointAt(ka);
      tool(I.scalpel, pt, dir, easeOut(seg(t, 0, 1.1)), 20, 1.2);
    } else if (step === 2) {
      draw(inc, 1 - seg(t, 2.6, 3.2)); if (tri) draw(rel, 1 - seg(t, 2.6, 3.2));
      var mark = seg(t, .8, 2.6), lift = ease(seg(t, 2.6, 6.5));
      var base = inc.userData.curve.getPointAt(lerp(.85, .3, mark));
      var tip = base.clone().add(V([-3 * lift, -1.6 * lift + .2 * Math.sin(t * 9) * lift, 0]));
      tool(I.syn, tip, V([.15 - .5 * (1 - lift), 1, .45]).normalize(), easeOut(seg(t, 0, .8)), 22, 1.6);
    } else if (step === 3) {
      retract(easeOut(seg(t, 0, 1.4))); suck(t, easeOut(seg(t, .8, 2)));
    } else if (step === 4) {
      retract(1);
      var n = Math.min(3, Math.floor(seg(t, 1.2, 9) * 4)), kk = clamp01(seg(t, 1.2, 9) * 4 - n);
      boneRemoved(n, ease(kk));
      var u = seg(t, 1.2, 9), tipB = bcurve.getPointAt(u).add(V([.35 * Math.sin(t * 11), .25 * Math.sin(t * 7), .35 * Math.cos(t * 9)]));
      if (t < 9.6) burWork(t, easeOut(seg(t, 0, 1.2)), tipB);
      suck(t, 1);
    } else if (step === 5) {
      retract(1);
      var el0 = easeOut(seg(t, 0, 1.2)), rock = Math.sin(t * 3.4) * seg(t, 1.2, 1.8) * (1 - seg(t, 4, 4.6));
      var d5 = V([-.3, .66, .69]).normalize(), eTip = V([-1.7, -5.6, -6.2]);
      if (!section) {
        var up = ease(seg(t, 2, 4.4)), out = ease(seg(t, 4.4, 7.5));
        pose(wise, 2.4 * up + 15 * out, .8 * up + 2.2 * out, .45 * up + .55 * out, rock * .05);
        if (out >= 1) wise.rotation.y = (t - 7.5) * .6;
        tool(I.elv, eTip.clone().add(V([0, 1.8 * up, -.8 * up])), d5, el0 * (1 - seg(t, 4.6, 5.6)), 30, rock * .6);
        if (t > 5.6) I.elv.visible = false;
      } else {
        var cutK = seg(t, .6, 2.8), cOut = ease(seg(t, 3, 4.8)), rUp = ease(seg(t, 5.4, 8.2));
        if (t < 3) { pose(wise, 0, 0, 0); burWork(t, easeOut(seg(t, 0, .8)), V([lerp(-4.2, -1.2, cutK), -5.0 + .2 * Math.sin(t * 12), -9.9])); }
        else {
          pose(crown, 11 * cOut, -.5 * cOut, .6 * cOut); crown.position.x -= 9 * cOut; if (cOut >= 1) crown.rotation.y = t * .5;
          pose(roots, 13 * rUp, 3.2 * rUp, rUp, rock * .03); if (rUp >= 1) roots.position.x -= 3.5;
          tool(I.elv, eTip.clone().add(V([0, -1.4 + 2.6 * rUp, -.6])), d5, seg(t, 4.8, 5.4) * (1 - seg(t, 7.4, 8.4)), 30, rock * .6);
          if (t < 4.8 || t > 8.4) I.elv.visible = false;
        }
      }
      follicle.visible = true;
    } else if (step === 6) {
      retract(1); suck(t, 1);
      if (!section) { pose(wise, 17.4, 3, 1); wise.rotation.y = t * .6; }
      var k6 = easeOut(seg(t, 0, 1.2)), sc = Math.sin(t * 3.2), gone = ease(seg(t, 2.4, 6.5));
      follicle.visible = gone < 1; follicle.position.set(-2 * gone, 9 * gone, -1 * gone); follicle.scale.setScalar(1 - .55 * gone); M.follicle.opacity = .9 * (1 - gone * .8);
      if (gone > 0) { follicle.position.x += C[0] * (.55 * gone); follicle.position.y += -5 * .55 * gone; follicle.position.z += -10 * .55 * gone; }
      var tip6 = V([-.8 + 1.2 * sc * (1 - gone), -5.2 + 9 * gone + .5 * Math.sin(t * 7), -10.8 - .8 * sc]);
      tool(I.cur, tip6, V([-.3, 1, .3]).normalize(), k6, 26, .3);
    } else if (step === 7) {
      retract(1);
      var w = Math.sin(t * 1.6) * .5 + .5, tip7 = V([-4.6 + .2 * Math.sin(t * 13), -2.7 + .25 * Math.sin(t * 9), lerp(-13, -7.8, w)]);
      if (t < 5.2) burWork(t, easeOut(seg(t, 0, 1)), tip7);
      else { var nz = V([2.4, 4.2, -9.4]); I.irr.visible = true; I.irr.position.copy(nz); I.irr.rotation.set(.15, 0, .05); irrigate(nz, socketMid, t, 1); }
      suck(t, 1);
    } else if (step === 8) {
      var kt = ease(seg(t, 3, 5.6)); draw(s1, kt);
      if (t < 2.4) retract(1 - seg(t, .2, 1));
      var at = kt > 0 && kt < 1 ? s1.userData.curve.getPointAt(kt) : P.clone().add(V([kt >= 1 ? -2.2 : -4, 2.5, 0]));
      if (t > 2.4 && t < 7.2) tool(I.holder, at.add(V([0, 1.4, 0])), V([.62, .74, .24]).normalize(), easeOut(seg(t, 2.4, 3.2)), 16);
      var kn = seg(t, 5.8, 6.4); k1.visible = kn > 0; k1.scale.setScalar(Math.max(.01, easeOut(kn)));
    } else {
      draw(s1, 1); k1.visible = true; k1.scale.setScalar(1);
      var k9 = ease(seg(t, 1, 6.4)); draw(s2, k9);
      var at9 = k9 > 0 && k9 < 1 ? s2.userData.curve.getPointAt(k9) : V([-5.8, 3.6, -3.4]);
      if (t > .4 && t < 7.8) tool(I.holder, at9.add(V([0, 1.4, 0])), V([.62, .74, .24]).normalize(), easeOut(seg(t, .4, 1.2)), 16);
      var kn2 = seg(t, 6.6, 7.2); k2.visible = kn2 > 0; k2.scale.setScalar(Math.max(.01, easeOut(kn2)));
    }
  }

  function num(n) { return function () { return String((side < 0 ? 30 : 40) + n); }; }
  var labels = [
    { t: num(5), p: [-.2, 11.4, 19.8], c: 'num', show: function (s) { return s < 4; } },
    { t: num(6), p: [0, 10.2, 10.6], c: 'num', show: function (s) { return s < 4; } },
    { t: num(7), p: [0, 10.2, 0], c: 'num' },
    { t: num(8), p: [0, 3.2, -10], c: 'num', show: function (s) { return s === 4; } },
    { t: 'Branche montante', p: [-1, 9.5, -27], show: function (s) { return s === 1; } },
    { t: 'Langue', p: [13, -3, 4], right: true, show: function (s) { return s <= 3; } },
    { t: 'Joue', p: [-19.6, -6, -10], show: function (s) { return s === 1; } },
    { t: 'Nerf alvéolaire inférieur', p: [1.1, -20.4, -6], show: function () { return showNerves; } },
    { t: 'Nerf lingual', p: [6.4, -6.5, -9], right: true, show: function () { return showNerves; } }
  ];
  var buttons = [
    { label: function () { return side < 0 ? 'Côté 38' : 'Côté 48'; }, on: function () { return false; }, toggle: function () { side = -side; }, reframe: true },
    { label: function () { return 'Nerfs'; }, on: function () { return showNerves; }, toggle: function () { showNerves = !showNerves; } },
    { label: function () { return tri ? 'Lambeau de la vidéo' : 'Lambeau triangulaire'; }, on: function () { return tri; }, toggle: function () { tri = !tri; }, restart: true, show: function (s) { return s <= 3; } },
    { label: function () { return section ? 'Sans section' : 'Avec section (si besoin)'; }, on: function () { return section; }, toggle: function () { section = !section; }, restart: true, show: function (s) { return s === 5; } }
  ];
  return { root: root, update: update, labels: labels, buttons: buttons, side: function () { return side; } };
}

export function renderSagesse3D(host) {
  return viewer(host, {
    steps: STEPS, cams: CAMS, build: sceneSagesse,
    note: 'Déroulé d\'après la vidéo French Tooth « Maîtriser l\'extraction de la dent de sagesse » (partie 38) et la fiche du service. Le lambeau de la vidéo comporte une incision distale et sulculaire ; la fiche du service indique un lambeau triangulaire (bouton dédié). Schéma pédagogique en 3D (formes simplifiées, instruments raccourcis), à faire valider par l\'encadrant.'
  });
}
window.renderSagesse3D = renderSagesse3D;

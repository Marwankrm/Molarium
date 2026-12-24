/* Outils communs aux animations 3D : petites fonctions, décodage des modèles générés et instruments. */
import {
  Group, Mesh, Vector2, Vector3, Quaternion, CatmullRomCurve3, BufferGeometry, BufferAttribute, BoxGeometry, LatheGeometry,
  CylinderGeometry, SphereGeometry, TorusGeometry, Scene, PerspectiveCamera, WebGLRenderer, DirectionalLight, HemisphereLight,
  PMREMGenerator, SRGBColorSpace, NeutralToneMapping, PCFShadowMap, DoubleSide
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

var Y = new Vector3(0, 1, 0);

// ---------- petits outils ----------
export function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
export function seg(t, a, b) { return clamp01((t - a) / (b - a)); }
export function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
export function easeOut(x) { return 1 - Math.pow(1 - x, 3); }
export function lerp(a, b, k) { return a + (b - a) * k; }
export function V(a) { return new Vector3(a[0], a[1], a[2] || 0); }
export function el(tag, attrs, kids) {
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
export function geometry(d) {
  if (!LIN) { LIN = new Float32Array(256); for (var k = 0; k < 256; k++) { var c = k / 255; LIN[k] = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); } }
  var p = new Int16Array(bytes(d.p)), n = new Int8Array(bytes(d.n)), g = new BufferGeometry();
  var P = new Float32Array(p.length), N = new Float32Array(n.length);
  for (var i = 0; i < p.length; i++) { P[i] = p[i] / 500; N[i] = n[i] / 127; }
  g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3));
  if (d.c) { var cu = new Uint8Array(bytes(d.c)), C = new Float32Array(cu.length); for (var j = 0; j < cu.length; j++) C[j] = LIN[cu[j]]; g.setAttribute('color', new BufferAttribute(C, 3)); }
  g.setIndex(new BufferAttribute(new Uint16Array(bytes(d.i)), 1));
  return g;
}
// ---------- outils de modélisation des instruments ----------
// balayage d'une section elliptique le long d'une courbe ; a(t) largeur, b(t) épaisseur ; ref oriente la section
export function sweep(pts, a, b, mat, ref, n, m, gutter) {
  n = n || 60; m = m || 16; var c = new CatmullRomCurve3(pts.map(V), false, 'catmullrom', .4), up = V(ref || [0, 0, 1]);
  var P = [], I = [], s = new Vector3(), u = new Vector3(), t = new Vector3(), q = new Vector3();
  for (var i = 0; i <= n; i++) {
    var k = i / n; c.getPointAt(k, q); c.getTangentAt(k, t);
    s.crossVectors(t, up).normalize(); u.crossVectors(s, t).normalize();
    var ra = a(k), rb = b(k);
    for (var j = 0; j < m; j++) { var th = j / m * Math.PI * 2, cs = Math.cos(th) * ra, sn = Math.sin(th) * rb; if (gutter) sn -= gutter(k) * Math.pow(Math.cos(th), 2);
      P.push(q.x + s.x * cs + u.x * sn, q.y + s.y * cs + u.y * sn, q.z + s.z * cs + u.z * sn); }
  }
  for (var i2 = 0; i2 < n; i2++) for (var j2 = 0; j2 < m; j2++) { var o = i2 * m + j2, o1 = i2 * m + (j2 + 1) % m; I.push(o, o + m, o1, o1, o + m, o1 + m); }
  var last = n * m, c0 = P.length / 3; c.getPointAt(0, q); P.push(q.x, q.y, q.z); c.getPointAt(1, q); P.push(q.x, q.y, q.z);
  for (var j3 = 0; j3 < m; j3++) { I.push(c0, j3, (j3 + 1) % m); I.push(c0 + 1, last + (j3 + 1) % m, last + j3); }
  var g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals();
  var mesh = new Mesh(g, mat); mesh.castShadow = true; return mesh;
}
export function lathe(prof, mat, sides, flat) {
  var g = new LatheGeometry(prof.map(function (p) { return new Vector2(p[0], p[1]); }), sides || 40);
  if (flat) { g = g.toNonIndexed(); g.computeVertexNormals(); }
  var m = new Mesh(g, mat); m.castShadow = true; return m;
}
export function cyl(r1, r2, h, y, mat, s) { var m = new Mesh(new CylinderGeometry(r1, r2, h, s || 24), mat); m.position.y = y; m.castShadow = true; return m; }
export function ring(r, th, y, mat) { var m = new Mesh(new TorusGeometry(r, th, 12, 32), mat); m.rotation.x = Math.PI / 2; m.position.y = y; m.castShadow = true; return m; }
export function add(g) { for (var i = 1; i < arguments.length; i++) g.add(arguments[i]); return g; }
export function aim(o, tip, dir, roll) {          // place l'instrument : pointe en tip, manche vers dir
  o.position.copy(tip); o.quaternion.setFromUnitVectors(Y, dir.clone().normalize());
  if (roll) o.quaternion.multiply(new Quaternion().setFromAxisAngle(Y, roll));
  o.visible = true;
}

export function instruments(M) {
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
  syr.scale.setScalar(.82); syr.userData = { plg: plg, liq: liq }; I.syr = syr;

  // manche octogonal à gorges (syndesmotome, curette)
  function handle(g, y0) {
    add(g, lathe([[0, y0], [.9, y0], [1.15, y0 + 3], [1.8, y0 + 5], [1.8, y0 + 25], [1.45, y0 + 27], [1.45, y0 + 29], [0, y0 + 29.6]], M.metal, 8, true));
    for (var k = 0; k < 5; k++) add(g, ring(1.84, .16, y0 + 8 + k * 1.5, M.metalDark));
  }
  // syndesmotome : lame plate en amande, col en baïonnette, manche hexagonal
  var syn = new Group();
  add(syn, sweep([[0, 0], [-.05, 1.6], [-.15, 3.6], [0, 6], [0, 7.2]],
    function (t) { return t < .3 ? .08 + 1.62 * Math.sin(t / .3 * Math.PI / 2) : 1.7 - 1.25 * (t - .3) / .7; },
    function (t) { return .08 + .34 * t * t; }, M.metal, [1, 0, 0], 48, 24, function (t) { return .22 * (1 - t); }),
    sweep([[0, 7], [.3, 9], [1.7, 11.5], [1.8, 14], [.4, 16.6], [0, 18.5]], function (t) { return .42 + .42 * t * t; }, function (t) { return .42 + .42 * t * t; }, M.metal, [0, 0, 1], 60, 14),
    lathe([[0, 18], [.7, 18], [1.0, 20], [1.5, 23], [1.5, 41], [1.2, 44], [1.45, 45.5], [1.1, 47], [0, 47.4]], M.metal, 8, true));
  for (var q = 0; q < 4; q++) add(syn, ring(1.52, .1, 26 + q * 1.3, M.metalDark));
  I.syn = syn;

  var elv = new Group();
  add(elv, sweep([[0, 0], [-.1, 1.5], [-.2, 5], [0, 9]], function (t) { return .25 + 1.6 * Math.sin(Math.min(1, t * 2.2) * Math.PI / 2) * (1 - .45 * t); }, function (t) { return .12 + .75 * t; }, M.metal, [1, 0, 0], 40, 20),
    cyl(.72, .85, 14, 15.5, M.metal),
    lathe([[0, 22], [1.7, 22], [1.9, 23.5], [1.55, 26], [2.4, 30], [3.3, 36], [3.5, 40], [3.1, 43], [1.8, 44.6], [0, 45]], M.metalMat));
  add(elv, ring(1.75, .22, 23.2, M.metalDark)); I.elv = elv;

  // davier à prémolaire mandibulaire : mors concaves à angle droit, charnière à axe vertical, poignées striées
  var fx = new Group(), J = [0, 10.2, 6.4];
  function arm(sg) {
    var piv = new Group(); piv.position.set(J[0], J[1], J[2]);
    var rel = function (p) { return [p[0] - J[0], p[1] - J[1], p[2] - J[2]]; };
    var beak = sweep([[sg * 3.3, -.3, 0], [sg * 3.95, 1.6, 0], [sg * 4.4, 4.8, .2], [sg * 3.5, 8.2, 1.8], [sg * 1.2, 10.2 + sg * .55, 4.8]].map(rel),
      function (t) { return t < .14 ? .45 + 1.35 * Math.sin(t / .14 * Math.PI / 2) : 1.8 - .6 * (t - .14) / .86; },
      function (t) { return .16 + 1.0 * Math.pow(t, .6); }, M.satin, [sg, 0, 0], 70, 28, function (t) { return .75 * Math.max(0, 1 - t / .45); });
    var serr = function (t) { return t > .42 && t < .9 ? 1 + .1 * Math.abs(Math.sin(t * 150)) : 1; };
    var grip = sweep([[sg * 1.2, 10.2 + sg * .55, 4.8], [-sg * .9, 10.2 + sg * .5, 8], [-sg * 3.2, 10.2, 12.5], [-sg * 5.3, 10.2, 22], [-sg * 6.0, 10.2, 33], [-sg * 5.0, 10.2, 43], [-sg * 3.2, 10.2, 47.5]].map(rel),
      function (t) { return (1.05 + .4 * Math.min(1, t * 3) - .25 * Math.max(0, t - .92) / .08) * serr(t); },
      function (t) { return (1.0 + .85 * Math.min(1, t * 2.2) - .4 * Math.max(0, t - .92) / .08) * serr(t); }, M.satin, [0, 1, 0], 220, 22);
    var boss = cyl(2.15, 2.15, 1.15, sg * .62, M.satin, 36); boss.position.z = -.2;
    add(piv, beak, grip, boss);
    return piv;
  }
  var armA = arm(1), armB = arm(-1);
  add(fx, armA, armB);
  var screw = cyl(1.05, 1.15, .5, 0, M.metalDark, 28); screw.position.set(J[0], J[1] + 1.4, J[2] - .2);
  var slot = new Mesh(new BoxGeometry(1.7, .16, .26), M.rubber); slot.position.set(J[0], J[1] + 1.66, J[2] - .2); slot.rotation.y = .7;
  add(fx, screw, slot);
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


/* Visionneuse commune : scène, caméra, étiquettes, étapes et commandes.
   o = { steps, cams, note, build(renderer, scene) -> { root, update(t, step), labels, buttons, side() } }
   « side() » vaut 1 ou -1 : la scène (root) est alors affichée en miroir. */
export function viewer(host, o) {
  var canvas = el('canvas', { class: 'av3-canvas' }), renderer;
  try { renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
  if (!renderer.getContext()) return false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap; renderer.localClippingEnabled = true;
  renderer.toneMapping = NeutralToneMapping; renderer.outputColorSpace = SRGBColorSpace; renderer.setClearColor(0x000000, 0);
  var scene = new Scene(), pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = .62;
  scene.add(new HemisphereLight(0xffffff, 0xb9aaa0, .45));
  var sun = new DirectionalLight(0xfff6ea, 1.9); sun.position.set(-38, 56, 34); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); var sc = sun.shadow.camera; sc.left = -55; sc.right = 55; sc.top = 55; sc.bottom = -55; sc.near = 20; sc.far = 160; sun.shadow.bias = -.0005; sun.shadow.normalBias = .05; sun.shadow.radius = 4;
  scene.add(sun);
  var rim = new DirectionalLight(0xcfeef3, .9); rim.position.set(36, 18, -44); scene.add(rim);
  var fill = new DirectionalLight(0xffffff, .45); fill.position.set(30, 10, 50); scene.add(fill);

  var W;
  try { W = o.build(renderer, scene); } catch (e) { console.error(e); return false; }
  scene.add(W.root);

  var camera = new PerspectiveCamera(30, 1, 2, 700), controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.minDistance = 22; controls.maxDistance = 220; controls.enablePan = false;
  canvas.style.touchAction = 'pan-y'; controls.maxPolarAngle = Math.PI * .66; controls.minPolarAngle = Math.PI * .05;

  var stage = el('div', { class: 'av-stage av3-stage' }); stage.appendChild(canvas);
  W.labels.forEach(function (l) { l.el = el('span', { class: 'av3-lbl' + (l.c ? ' ' + l.c : '') }); stage.appendChild(l.el); });
  var badge = el('span', { class: 'av-tag' }), hint = el('span', { class: 'av-hint', text: 'Glissez pour tourner · pincez pour zoomer' });
  var replay = el('button', { type: 'button', class: 'av-replay', 'aria-label': 'Rejouer', onclick: function () { t0 = 0; } }, ['↻ Rejouer']);
  var tools = el('div', { class: 'av3-tools' });
  [badge, hint, replay, tools].forEach(function (x) { stage.appendChild(x); });
  var btns = W.buttons.map(function (b) {
    var n = el('button', { type: 'button', class: 'av3-view', onclick: function () { b.toggle(); paintButtons(); if (b.restart) t0 = 0; if (b.reframe) frameCamera(true); } });
    tools.appendChild(n); return { b: b, n: n };
  });
  function paintButtons() { btns.forEach(function (x) { x.n.hidden = x.b.show ? !x.b.show(step) : false; x.n.textContent = x.b.label(); x.n.setAttribute('aria-pressed', x.b.on() ? 'true' : 'false'); }); }

  var step = 1, t0 = 0, playing = false, timer = null, camTween = null;
  var N = o.steps.length;
  function camOf(n) {
    var cp = o.cams[n - 1], s = W.side(), tg = new Vector3(cp.t[0] * s, cp.t[1], cp.t[2]), zf = stage.clientWidth < 560 ? .94 : 1;
    return { t: tg, p: new Vector3(cp.p[0] * s, cp.p[1], cp.p[2]).sub(tg).multiplyScalar(zf).add(tg) };
  }
  function frameCamera(jump) {
    var c = camOf(step);
    if (jump) { camera.position.copy(c.p); controls.target.copy(c.t); camTween = null; return; }
    camTween = { t: 0, p0: camera.position.clone(), t0: controls.target.clone(), p1: c.p, t1: c.t };
  }
  controls.addEventListener('start', function () { camTween = null; });

  var v = new Vector3();
  function placeLabels(w, h) {
    var s = W.side();
    W.labels.forEach(function (l) {
      var show = l.show ? l.show(step) : true;
      if (show) { v.set(l.p[0] * s, l.p[1], l.p[2]).project(camera); show = v.z < 1 && Math.abs(v.x) < .96 && Math.abs(v.y) < .96; }
      l.el.style.display = show ? '' : 'none'; if (!show) return;
      var text = typeof l.t === 'function' ? l.t() : l.t; if (l.el.textContent !== text) l.el.textContent = text;
      var anchor = l.c ? '-50%' : (l.right ? s > 0 : s < 0) ? '10px' : 'calc(-100% - 10px)';
      l.el.style.transform = 'translate(' + ((v.x * .5 + .5) * w).toFixed(1) + 'px,' + ((-v.y * .5 + .5) * h).toFixed(1) + 'px) translate(' + anchor + ',-50%)';
    });
  }
  var alive = true, last = performance.now(), seen = true;
  function frame(now) {
    if (!alive) return;
    if (!document.body.contains(host)) { dispose(); return; }
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!seen) return;
    t0 += dt;
    if (camTween) {
      camTween.t += dt / 1.4; var k = ease(clamp01(camTween.t));
      camera.position.lerpVectors(camTween.p0, camTween.p1, k); controls.target.lerpVectors(camTween.t0, camTween.t1, k);
      if (camTween.t >= 1) camTween = null;
    }
    controls.update();
    W.root.scale.x = W.side();
    W.update(t0, step);
    renderer.render(scene, camera);
    placeLabels(stage.clientWidth, stage.clientHeight);
  }
  function resize() {
    var w = stage.clientWidth || 640, h = Math.round(w * (w < 560 ? 1.14 : .66));
    stage.style.height = h + 'px'; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false);
    canvas.style.width = '100%'; canvas.style.height = '100%'; camera.aspect = w / h; camera.fov = w < 560 ? 36 : 30; camera.updateProjectionMatrix();
  }
  function dispose() { alive = false; window.removeEventListener('resize', resize); try { renderer.dispose(); renderer.forceContextLoss(); } catch (e) {} }

  var title = el('h2', { class: 'av-title' }), text = el('p', { class: 'av-text' }), dots = el('ol', { class: 'av-dots' });
  o.steps.forEach(function (s, i) { dots.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { stop(); go(i + 1); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s.short || s.t })])])); });
  var bPrev = el('button', { type: 'button', class: 'btn', onclick: function () { stop(); go(step - 1); } }, ['Précédent']);
  var bNext = el('button', { type: 'button', class: 'btn primary', onclick: function () { stop(); go(step + 1); } }, ['Suivant']);
  var bPlay = el('button', { type: 'button', class: 'btn', onclick: function () { playing ? stop() : play(); } });
  function go(n) {
    n = Math.max(1, Math.min(N, n)); step = n; t0 = 0; frameCamera();
    var s = o.steps[n - 1];
    title.textContent = 'Étape ' + n + ' sur ' + N + ' · ' + s.t; text.textContent = s.x; badge.textContent = s.tag;
    Array.prototype.forEach.call(dots.children, function (li, i) { li.className = (i + 1 === n ? 'on' : '') + (i + 1 < n ? ' done' : ''); });
    bPrev.disabled = n === 1; bNext.disabled = n === N; paintButtons();
    var cur = dots.children[n - 1]; dots.scrollTo({ left: cur.offsetLeft - dots.offsetLeft - (dots.clientWidth - cur.clientWidth) / 2, behavior: 'smooth' });
  }
  function paintPlay() { bPlay.textContent = playing ? '❚❚ Pause' : '▶ Lecture automatique'; }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!playing) return; if (step >= N) { stop(); return; } go(step + 1); schedule(); }, (o.steps[step - 1].s || 9) * 1000); }
  function play() { if (step >= N) go(1); playing = true; paintPlay(); schedule(); }
  function stop() { playing = false; clearTimeout(timer); paintPlay(); }
  document.addEventListener('keydown', function onKey(e) {
    if (!document.body.contains(host)) { document.removeEventListener('keydown', onKey); return; }
    if (e.key === 'ArrowRight') { stop(); go(step + 1); } else if (e.key === 'ArrowLeft') { stop(); go(step - 1); }
  });
  host.appendChild(stage); host.appendChild(dots);
  host.appendChild(el('div', { class: 'av-card' }, [title, text, el('div', { class: 'av-ctrl' }, [bPrev, bNext, bPlay])]));
  host.appendChild(el('p', { class: 'av-note', text: o.note }));
  paintPlay(); resize(); frameCamera(true); go(1); window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
  if (window.IntersectionObserver) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }).observe(stage);
  requestAnimationFrame(frame);
  return true;
}

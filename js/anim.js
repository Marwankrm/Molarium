/* Animation pas à pas : avulsion dentaire simple.
   Schéma pédagogique en coupe vestibulo-palatine d'une prémolaire maxillaire à une racine (pas un modèle anatomique exact).
   Dessiné en SVG, animé en CSS (css/v6.css, bloc « Animation »). Les étapes suivent la fiche « Avulsion dentaire simple ». */
(function () {
  'use strict';
  var STEPS = [
    { t: 'Anesthésie', tag: 'Articaïne adrénalinée 1/200 000', x: 'Anesthésie para-apicale, tronculaire ou intraligamentaire selon la dent. Attendre que l\'anesthésie soit efficace avant de commencer.' },
    { t: 'Syndesmotomie', tag: 'Syndesmotome', x: 'Le syndesmotome désinsère l\'attache gingivale autour du collet de la dent, pour préparer la luxation.' },
    { t: 'Luxation', tag: 'Élévateur', x: 'L\'élévateur prend appui sur l\'os, jamais sur la dent voisine. Il rompt les fibres du ligament et ébranle la dent dans son alvéole.' },
    { t: 'Extraction', tag: 'Davier adapté à la dent', x: 'Le davier saisit la dent au plus près du collet. Mouvements adaptés à l\'anatomie radiculaire (ici : de latéralité, puis traction). En cas de résistance, chercher la cause plutôt que forcer.' },
    { t: 'Contrôle de l\'alvéole', tag: 'Curette de Lucas · chlorhexidine', x: 'Curetage du tissu de granulation, irrigation à la chlorhexidine et vérification de la dent extraite : la racine doit être entière.' },
    { t: 'Hémostase et suture', tag: 'Éponge résorbable · Polysorb 4-0', x: 'Compression, éponge résorbable dans l\'alvéole si besoin, rapprochement des berges et suture (points simples ou en croix).' }
  ];

  var SVG = '' +
  '<svg class="av-svg" viewBox="0 0 640 464" role="img" aria-label="Schéma en coupe d\'une avulsion dentaire, animé étape par étape">' +
  '<defs>' +
  '<linearGradient id="avTooth" x1="0" x2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset=".55" stop-color="#f1e7d2"/><stop offset="1" stop-color="#d8c7a6"/></linearGradient>' +
  '<linearGradient id="avRoot" x1="0" x2="1"><stop offset="0" stop-color="#f3e8cf"/><stop offset=".6" stop-color="#e3d2ae"/><stop offset="1" stop-color="#c9b48b"/></linearGradient>' +
  '<linearGradient id="avBone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e4cd"/><stop offset="1" stop-color="#d6c19c"/></linearGradient>' +
  '<linearGradient id="avGum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eb9a94"/><stop offset="1" stop-color="#cb706d"/></linearGradient>' +
  '<linearGradient id="avMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".45" stop-color="#b1bbc3"/><stop offset=".75" stop-color="#7a8691"/><stop offset="1" stop-color="#cfd7dd"/></linearGradient>' +
  '<linearGradient id="avBlood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c24a54"/><stop offset="1" stop-color="#8a262d"/></linearGradient>' +
  '<radialGradient id="avCloud"><stop offset="0" stop-color="#17a2b4" stop-opacity=".75"/><stop offset="1" stop-color="#17a2b4" stop-opacity="0"/></radialGradient>' +
  '<pattern id="avTrab" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1.3" fill="#b79f78" opacity=".55"/><circle cx="11" cy="9" r="1.7" fill="#b79f78" opacity=".45"/><circle cx="6" cy="13" r="1" fill="#b79f78" opacity=".5"/></pattern>' +
  '<pattern id="avPore" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#cdb98c"/><circle cx="8" cy="7" r="1.3" fill="#cdb98c"/></pattern>' +
  '<clipPath id="avSockClip"><path d="M266 248 C271 300 292 362 320 398 C348 362 369 300 374 248 Z"/></clipPath>' +
  '<filter id="avSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#2b1f12" flood-opacity=".28"/></filter>' +
  '<g id="avToothG">' +
    '<path d="M270 238 C276 292 296 352 320 390 C344 352 364 292 370 238 Z" fill="url(#avRoot)" stroke="#b9a37d" stroke-width="1.5"/>' +
    '<path d="M266 238 C258 200 268 164 290 152 C306 145 334 145 350 152 C372 164 382 200 374 238 Z" fill="url(#avTooth)" stroke="#b9a37d" stroke-width="1.5"/>' +
    '<path d="M302 198 C306 182 334 182 338 198 L333 238 C330 300 324 352 320 374 C316 352 310 300 307 238 Z" fill="#d98a8a" opacity=".5"/>' +
    '<path d="M273 236 C266 204 276 174 296 161" stroke="#fff" stroke-width="4" opacity=".6" fill="none" stroke-linecap="round"/>' +
  '</g>' +
  '</defs>' +

  /* ---- scène (dessinée couronne en haut, puis retournée : maxillaire) ---- */
  '<g transform="translate(0 440) scale(1 -1)">' +
    '<path d="M246 256 L264 250 L376 250 L560 262 L560 440 L246 440 Z" fill="url(#avBone)"/>' +
    '<path d="M246 256 L264 250 L376 250 L560 262 L560 440 L246 440 Z" fill="url(#avTrab)"/>' +
    '<path d="M246 258 V440" stroke="#b69f77" stroke-width="3.5" fill="none"/>' +
    '<path class="av-socket" d="M266 248 C271 300 292 362 320 398 C348 362 369 300 374 248 Z" fill="#e5c3aa" stroke="#c4977c" stroke-width="1.5"/>' +
    '<g class="av-pdl-l"><path d="M270 262 L278 270 M268 282 L277 290 M272 304 L281 311 M278 326 L287 332" stroke="#b07a62" stroke-width="1.3" fill="none"/></g>' +
    '<g class="av-pdl-r"><path d="M370 262 L362 270 M372 282 L363 290 M368 304 L359 311 M362 326 L353 332" stroke="#b07a62" stroke-width="1.3" fill="none"/></g>' +
    '<path class="av-gum" d="M234 440 L234 236 C234 226 244 224 252 226 L268 230 C275 236 272 246 266 252 L264 252 L246 256 L246 440 Z" fill="url(#avGum)" stroke="#b8605e" stroke-width="1.2"/>' +
    '<path class="av-gum" d="M372 252 C366 246 367 236 374 231 L394 225 C450 222 520 232 560 240 L560 262 L376 250 Z" fill="url(#avGum)" stroke="#b8605e" stroke-width="1.2"/>' +
    '<ellipse class="av-cloud" cx="262" cy="348" rx="72" ry="84" fill="url(#avCloud)"/>' +
    '<g clip-path="url(#avSockClip)"><g class="av-sponge"><rect x="262" y="246" width="116" height="92" rx="14" fill="#f4e8c8"/><rect x="262" y="246" width="116" height="92" rx="14" fill="url(#avPore)"/></g></g>' +
    '<g class="av-tooth" filter="url(#avSh)"><use href="#avToothG"/></g>' +
    '<g class="av-fib av-fib-b"><path d="M262 228 L271 240 M257 238 L268 249" stroke="#8c4f3f" stroke-width="1.4" fill="none"/></g>' +
    '<g class="av-fib av-fib-p"><path d="M378 228 L369 240 M383 238 L372 249" stroke="#8c4f3f" stroke-width="1.4" fill="none"/></g>' +

    /* 1 · seringue (vient du vestibule) */
    '<g class="t t-syr"><g transform="translate(246 350) rotate(2)"><g class="a-plg">' +
      '<path d="M0 0 H-64" stroke="#8d98a2" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="-76" y="-6" width="14" height="12" rx="2" fill="#6f7b86"/>' +
      '<rect x="-196" y="-15" width="122" height="30" rx="7" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1.2"/>' +
      '<rect x="-190" y="-9" width="72" height="18" rx="4" fill="#17a2b4" opacity=".55"/>' +
      '<g class="a-plg-rod"><rect x="-236" y="-3.5" width="42" height="7" fill="#8d98a2"/><rect x="-241" y="-13" width="7" height="26" rx="3" fill="#6f7b86"/></g>' +
    '</g></g></g>' +

    /* 2 · syndesmotome */
    '<g class="t t-syn"><g transform="translate(268 247) rotate(-38)"><g class="a-syn">' +
      '<path d="M0 0 C-3 -8 -3 -16 0 -24" stroke="#8d98a2" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<rect x="-2" y="-100" width="4.4" height="80" fill="#8d98a2"/>' +
      '<rect x="-8" y="-190" width="16" height="92" rx="7" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/>' +
    '</g></g></g>' +

    /* 3 · élévateur */
    '<g class="t t-elev"><g transform="translate(262 252) rotate(-30)"><g class="a-elev">' +
      '<path d="M0 0 L3 -10 L7 -64 L-1 -64 L-3 -10 Z" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/>' +
      '<rect x="-2" y="-120" width="5" height="58" fill="#8d98a2"/>' +
      '<rect x="-10" y="-210" width="20" height="92" rx="8" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/>' +
    '</g></g></g>' +

    /* 4 · davier */
    '<g class="t t-fx"><g class="a-fx">' +
      '<g class="a-armL"><path d="M262 240 L248 196 L326 78 L372 -34" stroke="#7a8691" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="M262 240 L248 196 L326 78 L372 -34" stroke="#c9d1d8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none" opacity=".8"/><rect x="256" y="206" width="9" height="36" rx="3" fill="#5f6b76"/></g>' +
      '<g class="a-armR"><path d="M378 240 L392 196 L314 78 L268 -34" stroke="#7a8691" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="M378 240 L392 196 L314 78 L268 -34" stroke="#c9d1d8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none" opacity=".8"/><rect x="375" y="206" width="9" height="36" rx="3" fill="#5f6b76"/></g>' +
      '<circle cx="320" cy="78" r="7" fill="#5f6b76" stroke="#c9d1d8" stroke-width="2"/>' +
    '</g></g>' +

    /* 5 · curette + gouttes d'irrigation */
    '<g class="t t-cur"><g transform="translate(318 300) rotate(-6)"><g class="a-cur">' +
      '<rect x="-2" y="-170" width="4.5" height="150" fill="#8d98a2"/>' +
      '<path d="M0 0 C-7 -2 -7 -22 0 -26 C7 -22 7 -2 0 0 Z" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/>' +
      '<rect x="-10" y="-262" width="20" height="94" rx="8" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/>' +
    '</g></g></g>' +
    '<g class="t t-irr"><g class="a-drop"><circle cx="344" cy="150" r="4.5"/></g><g class="a-drop d2"><circle cx="344" cy="150" r="4.5"/></g><g class="a-drop d3"><circle cx="344" cy="150" r="4.5"/></g><rect x="340" y="104" width="8" height="38" rx="3" fill="url(#avMetal)" stroke="#6f7b86" stroke-width="1"/><rect x="336" y="40" width="16" height="66" rx="6" fill="#17a2b4" opacity=".35" stroke="#6f7b86" stroke-width="1"/></g>' +

    /* 6 · suture */
    '<g class="t t-sut"><path class="a-thread" d="M256 240 C268 204 372 204 384 240" stroke="#0b4a56" stroke-width="3" fill="none" stroke-linecap="round"/><path class="a-thread t2" d="M246 236 C262 190 378 190 394 236" stroke="#0b4a56" stroke-width="3" fill="none" stroke-linecap="round"/><circle class="a-knot" cx="320" cy="213" r="5" fill="#0b4a56"/><circle class="a-knot" cx="320" cy="199" r="5" fill="#0b4a56"/></g>' +
  '</g>' +

  /* ---- repères et étiquettes (non retournés) ---- */
  '<g class="av-labels" font-size="12" fill="#5c6b72">' +
    '<g stroke="#9aa8ae" stroke-width="1" fill="none"><path d="M92 208 H240"/><path d="M110 150 H252"/><path d="M432 110 H356"/></g>' +
    '<text x="20" y="212">Gencive</text><text x="20" y="154">Os alvéolaire</text><text x="438" y="114">Ligament</text>' +
    '<text x="20" y="450" font-weight="700">← Vestibule</text><text x="620" y="450" text-anchor="end" font-weight="700">Palais →</text>' +
  '</g>' +
  /* dent extraite, à vérifier */
  '<g class="av-inspect"><g transform="translate(408 208) scale(.44)"><use href="#avToothG"/></g>' +
    '<text x="549" y="251" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0b6e7f">✓ Racine entière ?</text><text x="549" y="265" text-anchor="middle" font-size="11" fill="#5c6b72">à vérifier sur la dent</text></g>' +
  '</svg>';

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') n.className = attrs[k]; else if (k === 'text') n.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  window.renderAvulsionAnim = function (host) {
    var step = 1, timer = null, playing = false;
    var stage = el('div', { class: 'av-stage' });
    stage.innerHTML = SVG;           // chaîne statique écrite ci-dessus, aucune donnée saisie
    var svg = stage.querySelector('svg');
    var badge = el('span', { class: 'av-tag' });
    stage.appendChild(badge);
    stage.appendChild(el('span', { class: 'av-hint', text: 'Glissez pour incliner' }));
    var replay = el('button', { type: 'button', class: 'av-replay', 'aria-label': 'Rejouer l\'animation', onclick: function () { go(step, true); } }, ['↻ Rejouer']);
    stage.appendChild(replay);

    var title = el('h2', { class: 'av-title' }), text = el('p', { class: 'av-text' });
    var dots = el('ol', { class: 'av-dots' });
    STEPS.forEach(function (s, i) {
      dots.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { stop(); go(i + 1); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s.t })])]));
    });
    var bPrev = el('button', { type: 'button', class: 'btn', onclick: function () { stop(); go(step - 1); } }, ['Précédent']);
    var bNext = el('button', { type: 'button', class: 'btn primary', onclick: function () { stop(); go(step + 1); } }, ['Suivant']);
    var bPlay = el('button', { type: 'button', class: 'btn', onclick: function () { playing ? stop() : play(); } });

    function go(n, force) {
      n = Math.max(1, Math.min(STEPS.length, n));
      if (n !== step || force) {
        svg.removeAttribute('data-s'); void svg.getBoundingClientRect();      // relance les animations
      }
      step = n; svg.setAttribute('data-s', String(n));
      title.textContent = 'Étape ' + n + ' sur ' + STEPS.length + ' · ' + STEPS[n - 1].t;
      text.textContent = STEPS[n - 1].x; badge.textContent = STEPS[n - 1].tag;
      Array.prototype.forEach.call(dots.children, function (li, i) { li.className = (i + 1 === n ? 'on' : '') + (i + 1 < n ? ' done' : ''); });
      bPrev.disabled = n === 1; bNext.disabled = n === STEPS.length;
      replay.hidden = n !== 4;
    }
    function paintPlay() { bPlay.textContent = playing ? '❚❚ Pause' : '▶ Lecture automatique'; }
    function tick() {
      if (!document.body.contains(host)) { stop(); return; }
      if (step >= STEPS.length) { stop(); return; }
      go(step + 1);
    }
    function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!playing) return; tick(); if (playing) schedule(); }, step === 4 ? 9500 : 6500); }
    function play() { if (step >= STEPS.length) go(1); playing = true; paintPlay(); schedule(); }
    function stop() { playing = false; clearTimeout(timer); paintPlay(); }

    // petit effet de relief : le schéma s'incline légèrement avec le doigt ou la souris
    var down = false;
    function tilt(e) {
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      svg.style.transform = 'rotateY(' + (x * 16).toFixed(1) + 'deg) rotateX(' + (-y * 12).toFixed(1) + 'deg)';
    }
    stage.addEventListener('pointerdown', function (e) { down = true; tilt(e); });
    stage.addEventListener('pointermove', function (e) { if (down || e.pointerType === 'mouse') tilt(e); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { stage.addEventListener(ev, function () { down = false; svg.style.transform = ''; }); });
    document.addEventListener('keydown', function onKey(e) {
      if (!document.body.contains(host)) { document.removeEventListener('keydown', onKey); return; }
      if (e.key === 'ArrowRight') { stop(); go(step + 1); } else if (e.key === 'ArrowLeft') { stop(); go(step - 1); }
    });

    host.appendChild(stage);
    host.appendChild(dots);
    host.appendChild(el('div', { class: 'av-card' }, [title, text, el('div', { class: 'av-ctrl' }, [bPrev, bNext, bPlay])]));
    host.appendChild(el('p', { class: 'av-note', text: 'Schéma pédagogique : coupe vestibulo-palatine d\'une prémolaire maxillaire à une racine. Les instruments, les appuis et les mouvements varient selon la dent. Contenu à faire valider par l\'encadrant.' }));
    paintPlay(); go(1);
  };
})();

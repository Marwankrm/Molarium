/* Protocoles cliniques – application statique (sans dépendance).
   Les contenus sont dans /data/*.js ; voir README.md pour ajouter un protocole. */
(function () {
  'use strict';

  // ---------- données ----------
  var DISCIPLINES = (window.DISCIPLINES || []).slice().sort(function (a, b) { return (a.ordre || 99) - (b.ordre || 99); });
  var $ = function (id) { return document.getElementById(id); };
  var $main = $('main'), $q = $('q'), $suggest = $('suggest'), $sidebar = $('sidebar'), $scrim = $('scrim'), $tabbar = $('tabbar');

  // ---------- utilitaires ----------
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k === 'style') n.setAttribute('style', attrs[k]);
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c != null) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  // **gras**, [[à préciser]], [texte](https://lien) -> DOM (sans innerHTML)
  function rich(text) {
    var frag = document.createDocumentFragment();
    String(text).split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\[[^\[\]]+\]\((?:https?:\/\/|#\/|#annexe-)[^)\s]+\))/g).forEach(function (part) {
      if (!part) return;
      var link = /^\[([^\[\]]+)\]\(((?:https?:\/\/|#\/|#annexe-)[^)\s]+)\)$/.exec(part);
      if (part.slice(0, 2) === '**') frag.appendChild(el('strong', { text: part.slice(2, -2) }));
      else if (part.slice(0, 2) === '[[') frag.appendChild(el('span', { class: 'todo', text: part.slice(2, -2) }));
      else if (link) frag.appendChild(link[2].charAt(0) === '#' ? el('a', { href: link[2], text: link[1] }) : el('a', { href: link[2], target: '_blank', rel: 'noopener noreferrer', text: link[1] }));
      else frag.appendChild(document.createTextNode(part));
    });
    return frag;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#annexe-"]'); if (!a) return;
    e.preventDefault();
    var box = document.getElementById('s-annexe-' + a.getAttribute('href').slice(8)); if (!box) return;
    box.setAttribute('open', '');
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  // un élément de matériel qui énumère plusieurs produits (séparés par « ; ») s'affiche avec un tiret par produit
  function partsOf(t) {
    var out = [], d = 0, cur = '';
    String(t).split('').forEach(function (c, i, arr) {
      if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d = Math.max(0, d - 1);
      if (c === ';' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
    });
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function richParts(t) {
    var ps = partsOf(t);
    if (ps.length < 2) return rich(t);
    return el('ul', { class: 'mat-dash' }, ps.map(function (x) { return el('li', null, [rich(x)]); }));
  }
  function plain(text) { return String(text).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\[([^\[\]]+)\]\((?:https?:\/\/|#\/|#annexe-)[^)\s]+\)/g, '$1'); }
  // schémas (petites images) placés à côté du nom d'un traumatisme
  function injImgs(img, txt) {
    var M = window.TRAUMA_IMG; if (!M || !img) return null;
    var list = Array.isArray(img) ? img : [img], box = el('span', { class: 'inj', role: 'img', 'aria-label': 'Schéma : ' + String(plain(txt || '')).split(/[:(,]/)[0].trim().slice(0, 70) });
    list.forEach(function (n) { var m = M[n]; if (m) box.appendChild(el('img', { src: m.f, alt: '', loading: 'lazy', decoding: 'async', width: String(m.w || ''), height: String(m.h || '') })); });
    return box.children.length ? box : null;
  }
  function ul(items) {
    return el('ul', null, items.map(function (t) {
      var obj = t && typeof t === 'object', txt = obj ? t.t : t;
      var fig = obj ? injImgs(t.img, txt) : null, li;
      if (fig) {
        li = el('li', { class: 'has-img' }, [fig, el('div', { class: 'li-body' }, [rich(txt), ul(t.sub || [])])]);
      } else {
        li = el('li', null, obj ? [rich(txt), ul(t.sub || [])] : [rich(txt)]);
      }
      if (/^\*\*\d+\./.test(txt)) li.className = 'num';
      return li;
    }));
  }
  function flatItems(items) {
    var out = [];
    (items || []).forEach(function (x) { if (x && typeof x === 'object') { out.push(x.t); out = out.concat(flatItems(x.sub)); } else out.push(x); });
    return out;
  }

  function annexeBody(x) {
    var box = el('div', { class: 'annexe' });
    if (x.intro) box.appendChild(el('p', { class: 'hint' }, [rich(x.intro)]));
    if (x.table) {
      var cols = x.table.cols, tb = el('table', { class: 'rtable' });
      tb.appendChild(el('thead', null, [el('tr', null, cols.map(function (c) { return el('th', { scope: 'col', text: c }); }))]));
      tb.appendChild(el('tbody', null, x.table.rows.map(function (r) {
        return el('tr', null, r.map(function (c, j) { return el(j === 0 ? 'th' : 'td', j === 0 ? { scope: 'row', 'data-label': cols[j] } : { 'data-label': cols[j] }, [rich(c)]); }));
      })));
      box.appendChild(el('div', { class: 'rtable-wrap' }, [tb]));
    }
    if (x.liens && x.liens.length) {
      var vl = el('ul', { class: 'vlinks' });
      x.liens.forEach(function (l, i) {
        vl.appendChild(el('li', null, [el('a', { href: l.u, target: '_blank', rel: 'noopener noreferrer' }, [
          el('span', { class: 'vn', text: pad2(i + 1) }), el('span', { class: 'vt', text: l.t }), l.d ? el('span', { class: 'vd', text: l.d }) : null, icon('play', 20, '1.8')
        ])]));
      });
      box.appendChild(vl);
    }
    (x.sections || []).forEach(function (z) {
      var sec = el('div', { class: 'asec' }, [el('h3', { text: z.titre })]);
      if (z.texte) sec.appendChild(el('p', null, [rich(z.texte)]));
      if (z.items && z.items.length) sec.appendChild(ul(z.items));
      if (z.alerte) sec.appendChild(el('div', { class: 'tip' }, [icon('warn', 18, '2'), el('span', null, [rich(z.alerte)])]));
      box.appendChild(sec);
    });
    return box;
  }
  function stepLabel(titre, i) {
    var m = titre.match(/^(Séance|Temps|Étape|Phase)\s*(\d+[A-Z]?)\s*(\([^)]*\))?\s*[–-]\s*(.+)$/);
    return m ? { kind: m[1], n: m[2], note: m[3] ? m[3].slice(1, -1) : '', title: m[4] } : { kind: null, n: String(i + 1), note: '', title: titre };
  }
  function rawSvg(str) { var w = document.createElement('span'); w.innerHTML = str; return w.firstChild; }
  function discIco(id, cls) { var A = window.MOLARIUM_ART; return A ? rawSvg(A.discIcon(id, cls || 'dico')) : null; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function plural(n, s, p) { return n + ' ' + (n > 1 ? (p || s + 's') : s); }

  var ICONS = {
    search: 'M21 21l-4.3-4.3M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z',
    menu: 'M4 6h16M4 12h16M4 18h16',
    close: 'M6 6l12 12M18 6L6 18',
    star: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9L12 3.5z',
    sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
    print: 'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
    link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
    share: 'M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13',
    chev: 'M6 9l6 6 6-6',
    check: 'M5 13l4 4L19 7',
    warn: 'M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    tasks: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    textsize: 'M3 19L8 6l5 13M5 14h6M15 19l3-7 3 7M16 17h4',
    bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    play: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5v7l6-3.5-6-3.5z',
    hospital: 'M3 21h18M5 21V8l7-5 7 5v13M10 12h4M12 10v4M10 21v-4h4v4',
    box: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
    list: 'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',
    steps: 'M5 4v16M5 7h9M5 12h14M5 17h7',
    clip: 'M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1zM8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 12l2 2 4-4',
    chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM19 19v2H6',
    clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0',
    bellOff: 'M6.3 6.3A6 6 0 0 0 6 8c0 7-3 8-3 8h13M18 8a6 6 0 0 0-9.3-5M10 21a2 2 0 0 0 4 0M3 3l18 18',
    user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    tooth: 'M12 6.5C11 5.3 9.8 4.5 8.3 4.5 6 4.5 4.5 6.3 4.5 8.8c0 2 .8 3.2 1.3 5 .5 1.9.6 4.2 1.2 5.7.3.8 1.3.8 1.6 0 .5-1.3.9-3.5 3.4-3.5s2.9 2.2 3.4 3.5c.3.8 1.3.8 1.6 0 .6-1.5.7-3.8 1.2-5.7.5-1.8 1.3-3 1.3-5 0-2.5-1.5-4.3-3.8-4.3-1.5 0-2.7.8-3.7 2z'
  };
  function icon(name, size, sw) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size || 20); s.setAttribute('height', size || 20);
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', sw || '1.9');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICONS[name]); s.appendChild(p);
    return s;
  }
  function put(node, ic, size) { node.textContent = ''; node.appendChild(icon(ic, size)); }

  // stockage local
  function load(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var favs = load('favs', []), recents = load('recents', []);

  function toast(msg) {
    var t = el('div', { class: 'toast', role: 'status', text: msg }); document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1800);
  }

  // ---------- préparation des données ----------
  var ALL = [];
  DISCIPLINES.forEach(function (d) {
    d.protocoles.forEach(function (p) {
      p._d = d; p._key = d.id + '/' + p.id;
      var parts = [d.nom, p.titre, p.resume, flatItems(p.indications).join(' '), (p.materiel || []).map(matT).join(' '), flatItems(p.alertes).join(' '), (p.consignes || []).join(' ')];
      (p.annexes || []).forEach(function (x) { parts.push(x.titre, x.intro || ''); (x.table ? x.table.rows : []).forEach(function (r) { parts.push(r.join(' ')); }); (x.sections || []).forEach(function (z) { parts.push(z.titre, z.texte || '', (z.items || []).join(' ')); }); });
      (p.etapes || []).forEach(function (s) { parts.push(s.titre, flatItems(s.details).join(' '), (s.materiel || []).map(matT).join(' '), s.astuce || ''); });
      p._hay = norm(plain(parts.join(' ')));
      ALL.push(p);
    });
  });
  var TOTAL = ALL.length;
  function byKey(k) { return ALL.filter(function (p) { return p._key === k; })[0]; }
  function findDisc(id) { return DISCIPLINES.filter(function (d) { return d.id === id; })[0]; }
  function findProto(d, pid) { return d && d.protocoles.filter(function (p) { return p.id === pid; })[0]; }
  function setTitle(t) { document.title = (t ? t + ' – ' : '') + 'Dentadi · Protocoles d\'odontologie'; }
  function setDisc(d) { document.documentElement.style.setProperty('--d', d ? (d.couleur || '#0b6e7f') : '#0b6e7f'); }
  function colorStyle(d) { return '--d:var(--brand)'; }
  function isNarrow() { return window.matchMedia('(max-width:1000px)').matches; }

  // ---------- pastilles ----------
  function statusChip(p) {
    return p.statut === 'valide' ? el('span', { class: 'chip valid', text: 'Validé' + (p.validePar ? ' · ' + p.validePar : '') }) : el('span', { class: 'chip draft', text: 'À valider' });
  }
  function cardChips(p) {
    var c = [statusChip(p)];
    if (p.duree) c.push(el('span', { class: 'chip plain', text: p.duree }));
    return el('div', { class: 'chips' }, c);
  }

  // ---------- favoris, récents ----------
  function isFav(k) { return favs.indexOf(k) !== -1; }
  function toggleFav(k) {
    var i = favs.indexOf(k); if (i === -1) favs.unshift(k); else favs.splice(i, 1);
    save('favs', favs); refreshChrome(); return isFav(k);
  }
  function pushRecent(k) {
    recents = recents.filter(function (x) { return x !== k; }); recents.unshift(k); recents = recents.slice(0, 8); save('recents', recents);
  }
  function favButton(p, cls) {
    var b = el('button', { class: 'fav-btn' + (isFav(p._key) ? ' on' : ''), type: 'button', 'aria-label': 'Ajouter aux favoris', 'aria-pressed': isFav(p._key) ? 'true' : 'false', title: 'Favori', onclick: function (e) {
      e.preventDefault(); e.stopPropagation();
      var on = toggleFav(p._key); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    } });
    b.appendChild(icon('star', 20)); return b;
  }
  function protoCard(p, showDisc) {
    var a = el('a', { class: 'pcard', href: '#/' + p._d.id + '/' + p.id, style: colorStyle(p._d) }, [
      showDisc ? el('span', { class: 'disc', text: p._d.nom }) : null,
      el('h3', { text: p.titre }),
      el('p', { text: p.resume }),
      cardChips(p),
      el('span', { class: 'go' }, [document.createTextNode('Ouvrir la fiche'), icon('arrow', 16, '2.4')])
    ]);
    var f = favButton(p); f.classList.add('fav'); a.appendChild(f);
    return a;
  }

  // ---------- chrome (barre, menu latéral, barre mobile) ----------
  function buildSidebar(active, activeProto) {
    $sidebar.textContent = '';
    var route = location.hash || '#/';
    function link(href, ic, label, badge, on) {
      var a = el('a', { class: 'side-link' + (on ? ' on' : ''), href: href }, [icon(ic, 19), el('span', { text: label })]);
      if (badge) a.appendChild(el('span', { class: 'badge', text: String(badge) })); return a;
    }
    $sidebar.appendChild(link('#/', 'home', 'Accueil', null, route === '#/' || route === '#' || route === ''));
    $sidebar.appendChild(link('#/favoris', 'star', 'Favoris', favs.length || null, /favoris/.test(route)));
    if (window.MATERIAUX) $sidebar.appendChild(link('#/materiaux', 'box', 'Matériaux', MAT_TOTAL || null, /materiaux/.test(route)));
    if (window.CONSEILS) $sidebar.appendChild(link('#/conseils', 'clip', 'Conseils post-opératoires', null, /conseils/.test(route)));
    $sidebar.appendChild(link('#/depistage', 'tasks', 'Dépistage', null, /depistage/.test(route)));
    $sidebar.appendChild(el('div', { class: 'side-title', text: 'Disciplines' }));
    DISCIPLINES.forEach(function (d) {
      var on = d.id === active;
      $sidebar.appendChild(el('a', { class: 'side-disc' + (on ? ' on' : ''), href: '#/' + d.id, style: colorStyle(d) }, [
        discIco(d.id, 'side-ico'), el('span', { text: d.nom }), el('span', { class: 'badge', text: String(d.protocoles.length) })
      ]));
      var sub = el('div', { class: 'side-sub' });
      d.protocoles.forEach(function (p) { sub.appendChild(el('a', { href: '#/' + d.id + '/' + p.id, class: p.id === activeProto && on ? 'on' : '', text: p.titre })); });
      $sidebar.appendChild(sub);
    });
  }
  function buildTabbar() {
    var route = location.hash || '#/';
    $tabbar.textContent = '';
    function tab(href, ic, label, on, badge) {
      var a = el('a', { href: href, class: on ? 'on' : '' }, [icon(ic, 22), el('span', { text: label })]);
      if (badge) a.appendChild(el('span', { class: 'n', text: String(badge) })); return a;
    }
    $tabbar.appendChild(tab('#/', 'home', 'Accueil', route === '#/' || route === '#' || route === ''));
    var b = el('button', { type: 'button', onclick: function () { openMenu(true); } }, [icon('grid', 22), el('span', { text: 'Disciplines' })]);
    $tabbar.appendChild(b);
    $tabbar.appendChild(tab('#/favoris', 'star', 'Favoris', /favoris/.test(route), favs.length || null));
    if (window.MATERIAUX) $tabbar.appendChild(tab('#/materiaux', 'box', 'Matériaux', /materiaux/.test(route), null));
    if (window.CONSEILS) { $tabbar.appendChild(tab('#/conseils', 'clip', 'Post-op', /conseils/.test(route), null)); $tabbar.style.gridTemplateColumns = 'repeat(5,1fr)'; }
  }
  function openMenu(on) {
    $sidebar.classList.toggle('open', on); $scrim.classList.toggle('on', on); document.body.classList.toggle('menu-open', !!on);
    $('menuBtn').setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function refreshChrome(active, proto) {
    if (typeof markNav === 'function') markNav();
    if (arguments.length === 0) { active = currentDisc; proto = currentProto; }
    currentDisc = active; currentProto = proto;
    buildSidebar(active, proto); buildTabbar();
  }
  var currentDisc = null, currentProto = null;

  // ---------- pages ----------
  function crumbs(parts) {
    var nav = el('nav', { class: 'crumbs', 'aria-label': "Fil d'Ariane" });
    parts.forEach(function (p, i) {
      if (i) nav.appendChild(el('span', { 'aria-hidden': 'true', text: '/' }));
      nav.appendChild(p.href ? el('a', { href: p.href, text: p.label }) : el('span', { text: p.label }));
    });
    return nav;
  }
  function mount(node, full) {
    $main.textContent = ''; $main.className = '';
    if (full) $main.appendChild(node); else { var w = el('div', { class: 'wrap' }); w.appendChild(node); $main.appendChild(w); }
    if (window.UIFX) window.UIFX.page($main);
  }
  // bandeau d'en-tête pleine largeur (fil d'Ariane, repère, titre, éléments en plus)
  function band(o) {
    var inner = [];
    if (o.crumbs) inner.push(crumbs(o.crumbs));
    if (o.kicker) inner.push(el('p', { class: 'kicker', text: o.kicker }));
    inner.push(el('h1', { text: o.title }));
    (o.extra || []).forEach(function (x) { if (x) inner.push(x); });
    var kids = [el('div', { class: 'wrap' }, inner)];
    if (o.art) kids.unshift(el('span', { class: 'band-art', 'aria-hidden': 'true' }, [o.art]));
    return el('header', { class: 'band ' + (o.cls || '') }, kids);
  }
  function banner() {
    try { if (sessionStorage.getItem('bannerOff')) return null; } catch (e) {}
    var b = el('div', { class: 'banner', role: 'note' }, [
      icon('warn', 20),
      el('p', null, [el('strong', { text: 'Contenu à valider. ' }), document.createTextNode('Ces fiches sont des brouillons rédigés d\'après les recommandations et la pratique du service. Elles doivent être relues et validées par les référents avant toute utilisation en consultation.')]),
      el('button', { type: 'button', 'aria-label': 'Masquer', onclick: function () { try { sessionStorage.setItem('bannerOff', '1'); } catch (e) {} b.remove(); } }, [icon('close', 18)])
    ]);
    return b;
  }

  function renderHome() {
    setTitle(''); setDisc(null); refreshChrome(null, null);
    var A = window.MOLARIUM_ART, out = document.createDocumentFragment();
    var heroBtns = el('div', { class: 'hero-cta' }, [
      el('button', { type: 'button', class: 'hero-btn main', onclick: function () { window.scrollTo(0, 0); $q.focus(); } }, [icon('search', 18), el('span', { text: 'Rechercher un protocole' })]),
      el('a', { class: 'hero-btn', href: '#/materiaux' }, [icon('box', 18), el('span', { text: 'Voir les matériaux' })])
    ]);
    var counts = {}; DISCIPLINES.forEach(function (d) { counts[d.id] = plural(d.protocoles.length, 'fiche'); });
    var molar = el('figure', { class: 'molar' });
    if (A) {
      var svgNode = rawSvg(A.molar(counts));
      var touchUI = window.matchMedia('(hover: none)').matches;
      if (touchUI && window.innerWidth <= 760) svgNode.setAttribute('viewBox', '48 40 364 352');
      var cap = el('figcaption', { class: 'molar-cap' }, [el('span', { class: 'mc-k', text: 'Molaire interactive' }), el('a', { class: 'mc-t', href: '#/', text: touchUI ? 'Maintiens le doigt sur une zone de la dent' : 'Touchez ou survolez une zone' }), el('span', { class: 'mc-d' })]);
      var capK = cap.firstChild, capT = cap.childNodes[1], capD = cap.lastChild, defaultT = capT.textContent, activeId = null, held = false;
      function setOn(z, id, d) {
        Array.prototype.forEach.call(svgNode.querySelectorAll('.m-zone.is-on'), function (o) { o.classList.remove('is-on'); });
        z.classList.add('is-on'); activeId = id; molar.classList.add('is-active');
        svgNode.setAttribute('data-active', id);
        if (touchUI) { capK.textContent = (d ? d.nom : '') + ' · ' + (d ? plural(d.protocoles.length, 'fiche') : ''); capT.textContent = 'Voir les fiches →'; capD.textContent = d && d.description ? d.description : ''; }
        else { capK.textContent = d ? plural(d.protocoles.length, 'fiche') : ''; capT.textContent = (d ? d.nom : '') + ' →'; }
        capT.setAttribute('href', '#/' + id);
      }
      function setOff() {
        Array.prototype.forEach.call(svgNode.querySelectorAll('.m-zone.is-on'), function (o) { o.classList.remove('is-on'); });
        activeId = null; molar.classList.remove('is-active'); svgNode.removeAttribute('data-active');
        capK.textContent = 'Molaire interactive'; capT.textContent = defaultT; capT.setAttribute('href', '#/'); capD.textContent = '';
      }
      Array.prototype.forEach.call(svgNode.querySelectorAll('.m-zone'), function (z) {
        var id = z.getAttribute('data-disc'), d = findDisc(id), timer = null, sx = 0, sy = 0, moved = false;
        function on() { setOn(z, id, d); }
        if (!touchUI) {
          z.addEventListener('mouseenter', on); z.addEventListener('mouseleave', setOff);
          z.addEventListener('click', function () { location.hash = '#/' + id; });
        } else {
          z.addEventListener('pointerdown', function (e) {
            sx = e.clientX; sy = e.clientY; moved = false; held = false;
            z.classList.add('is-press');
            clearTimeout(timer);
            timer = setTimeout(function () { held = true; z.classList.remove('is-press'); on(); if (navigator.vibrate) { try { navigator.vibrate(18); } catch (er) {} } }, 380);
          });
          z.addEventListener('pointermove', function (e) {
            if (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10) { moved = true; clearTimeout(timer); z.classList.remove('is-press'); }
          });
          function end() { clearTimeout(timer); z.classList.remove('is-press'); }
          z.addEventListener('pointerup', function () {
            var wasHeld = held; end();
            if (moved || wasHeld) return;
            if (activeId === id) location.hash = '#/' + id; else on();
          });
          z.addEventListener('pointercancel', end);
          z.addEventListener('contextmenu', function (e) { e.preventDefault(); });
        }
        z.addEventListener('focus', function () { if (!touchUI || z.matches(':focus-visible')) on(); }); z.addEventListener('blur', function () { if (!touchUI && activeId === id) setOff(); });
        z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.hash = '#/' + id; } });
      });
      if (touchUI) document.addEventListener('pointerdown', function (e) { if (activeId && !molar.contains(e.target)) setOff(); });
      var more = el('div', { class: 'molar-more' }, [el('span', { text: 'Aussi' })]);
      ['prothese-amovible', 'pedodontie', 'tronc-commun'].forEach(function (id) { var d = findDisc(id); if (d) more.appendChild(el('a', { href: '#/' + id, text: d.nom })); });
      molar.appendChild(svgNode); molar.appendChild(cap); molar.appendChild(more);
    }
    out.appendChild(el('section', { class: 'hero' }, [el('div', { class: 'wrap hero-in' }, [
      el('div', { class: 'hero-copy' }, [
        el('p', { class: 'kicker', text: 'Atlas clinique · Odontologie' }),
        el('h1', null, [document.createTextNode('Les protocoles '), el('span', { class: 'hl', text: 'cliniques' }), document.createTextNode(' du service')]),
        el('p', { class: 'lead', text: 'Chaque séance, pas à pas : matériel, points de vigilance et consignes au patient, discipline par discipline.' }),
        heroBtns,
        el('div', { class: 'hero-meta' }, [
          el('div', null, [el('b', { text: pad2(DISCIPLINES.length) }), el('span', { text: 'disciplines' })]),
          el('div', null, [el('b', { text: String(TOTAL) }), el('span', { text: 'protocoles' })]),
          el('a', { href: '#/materiaux' }, [el('b', { text: String(MAT_TOTAL) }), el('span', { text: 'matériaux' })])
        ])
      ]),
      molar
    ])]));

    var wrap = el('div', { class: 'wrap home-body' });
    var rec = recents.map(byKey).filter(Boolean).slice(0, 6);
    if (rec.length) {
      wrap.appendChild(el('div', { class: 'section-title' }, [el('span', { class: 'sec-k', text: 'Reprendre' }), el('h2', { text: 'Récemment consultés' })]));
      var rail = el('div', { class: 'rail' }); rec.forEach(function (p) { rail.appendChild(protoCard(p, true)); }); wrap.appendChild(rail);
    }
    var fv = favs.map(byKey).filter(Boolean);
    if (fv.length) {
      wrap.appendChild(el('div', { class: 'section-title' }, [el('span', { class: 'sec-k', text: 'Favoris' }), el('h2', { text: 'Vos fiches favorites' }), el('a', { href: '#/favoris', text: 'Tout voir' })]));
      var rail2 = el('div', { class: 'rail' }); fv.slice(0, 6).forEach(function (p) { rail2.appendChild(protoCard(p, true)); }); wrap.appendChild(rail2);
    }
    wrap.appendChild(el('div', { class: 'section-title' }, [el('span', { class: 'sec-k', text: '01' }), el('h2', { text: 'Choisir une discipline' })]));
    var bento = el('div', { class: 'bento' });
    DISCIPLINES.forEach(function (d, i) {
      bento.appendChild(el('a', { class: 'tile tile-' + d.id, href: '#/' + d.id }, [
        el('span', { class: 'tile-ico', 'aria-hidden': 'true' }, [discIco(d.id)]),
        el('span', { class: 'tile-idx', text: pad2(i + 1) }),
        el('h3', { text: d.nom }),
        el('p', { class: 'tile-sub', text: d.description }),
        el('span', { class: 'tile-go' }, [el('b', { text: plural(d.protocoles.length, 'fiche') }), el('i', null, [icon('arrow', 18, '2.2')])])
      ]));
    });
    if (window.MATERIAUX) {
      var thumbs = el('span', { class: 'tile-thumbs', 'aria-hidden': 'true' });
      var ids = ['irm-dentsply-sirona', 'biodentine-septodont', 'pulp-canal-sealer-ewt-kerr', 'futar-d-kettenbach'];
      ids.forEach(function (id) { var im = window.MATERIAUX_IMG && window.MATERIAUX_IMG[id]; if (im) thumbs.appendChild(el('img', { src: im.f, alt: '', loading: 'lazy', width: '64', height: '64' })); });
      bento.appendChild(el('a', { class: 'tile tile-materiaux', href: '#/materiaux' }, [
        thumbs,
        el('span', { class: 'tile-idx', text: pad2(DISCIPLINES.length + 1) }),
        el('h3', { text: 'Matériaux du service' }),
        el('p', { class: 'tile-sub', text: 'Indications, précautions et méthode d\'utilisation de chaque produit.' }),
        el('span', { class: 'tile-go' }, [el('b', { text: plural(MAT_TOTAL, 'produit') }), el('i', null, [icon('arrow', 18, '2.2')])])
      ]));
    }
    wrap.appendChild(bento);
    out.appendChild(wrap);
    mount(out, true); $main.classList.add('home');
  }

  function renderDiscipline(d) {
    setTitle(d.nom); setDisc(d); refreshChrome(d.id, null);
    var out = document.createDocumentFragment();
    var di = DISCIPLINES.indexOf(d) + 1;
    out.appendChild(band({ cls: 'band-disc', art: discIco(d.id), crumbs: [{ href: '#/', label: 'Accueil' }, { label: d.nom }], kicker: 'Discipline ' + pad2(di) + ' · ' + plural(d.protocoles.length, 'fiche'), title: d.nom }));
    var list = el('div', { class: 'plist' });
    var lastG = null;
    d.protocoles.forEach(function (p) {
      if (p.groupe && p.groupe !== lastG) { list.appendChild(el('h2', { class: 'plist-group', text: p.groupe })); lastG = p.groupe; }
      list.appendChild(protoCard(p, false));
    });
    out.appendChild(el('div', { class: 'wrap' }, [d.id === 'pedodontie' ? depCard() : null, list]));
    mount(out, true);
  }

  // ---------- dépistage des troubles de la sphère orale : outil intégré ----------
  var DEP_URL = 'outils/education-fonctionnelle/index.html';
  function depCard() {
    return el('a', { class: 'dep-card', href: '#/depistage' }, [
      el('span', { class: 'dep-ic' }, [icon('tasks', 24, '2')]),
      el('span', { class: 'dep-txt' }, [
        el('strong', { text: 'Outil : dépistage des troubles de la sphère orale' }),
        el('small', { text: 'Ventilation et sommeil, structures crânio-faciales, fonctions oro-myofaciales : orientation recommandée et courrier d\'adressage.' })
      ]),
      el('span', { class: 'dep-go' }, [icon('arrow', 20, '2.4')])
    ]);
  }
  function renderDepistage() {
    setTitle('Dépistage des troubles de la sphère orale'); setDisc(null); refreshChrome(null, null);
    var out = document.createDocumentFragment();
    out.appendChild(band({ cls: 'band-disc', art: discIco('pedodontie'), crumbs: [{ href: '#/', label: 'Accueil' }, { label: 'Dépistage' }], kicker: 'Odontologie pédiatrique', title: 'Dépistage des troubles de la sphère orale',
      extra: [el('p', { class: 'band-sub', text: 'Trois questionnaires à cocher en consultation (ventilation et sommeil, structures crânio-faciales, fonctions oro-myofaciales), l\'orientation recommandée et des courriers d\'adressage motivés pour l\'ORL, l\'orthodontiste ou le rééducateur.' })] }));
    var frame = el('iframe', { class: 'dep-frame', src: DEP_URL + '?embed=1', title: 'Aide à la consultation : éducation fonctionnelle', loading: 'lazy' });
    out.appendChild(el('div', { class: 'wrap dep-wrap' }, [
      el('div', { class: 'dep-bar' }, [
        el('p', { class: 'dep-note' }, [icon('warn', 16, '2'), document.createTextNode(' Outil d\'aide à la décision : à valider avec l\'encadrant avant tout adressage.')]),
        el('a', { class: 'btn', href: DEP_URL, target: '_blank', rel: 'noopener' }, [icon('arrow', 16, '2.2'), el('span', { text: 'Ouvrir en plein écran' })])
      ]),
      frame
    ]));
    mount(out, true);
  }

  // --- page protocole ---
  function acc(id, titre, body, opts) {
    opts = opts || {};
    var d = el('details', { class: 'acc ' + (opts.cls || ''), id: id });
    if (opts.open) d.setAttribute('open', '');
    var sum = el('summary', null, [opts.icon ? el('span', { class: 'acc-ico' }, [icon(opts.icon, 20, '2')]) : null, el('h2', { text: titre }), opts.count ? el('span', { class: 'cnt', text: String(opts.count) }) : null, el('span', { class: 'chev' }, [icon('chev', 20)])]);
    d.appendChild(sum); d.appendChild(el('div', { class: 'acc-body' }, [body])); return d;
  }

  function renderProtocol(d, p) {
    setTitle(p.titre); setDisc(d); refreshChrome(d.id, p.id); pushRecent(p._key);
    var storeKey = 'proto:' + d.id + ':' + p.id;
    var done = load(storeKey, {});
    var actsKey = 'acts:' + d.id + ':' + p.id;
    var narrow = isNarrow();
    var frag = document.createDocumentFragment();

    frag.appendChild(el('div', { class: 'print-head' }, [document.createTextNode('Dentadi · Protocoles d\'odontologie · ' + d.nom + (p.statut === 'valide' ? '' : ' · DOCUMENT À VALIDER'))]));
    var bandIn = document.createDocumentFragment();
    bandIn.appendChild(crumbs([{ href: '#/', label: 'Accueil' }, { href: '#/' + d.id, label: d.nom }, { label: p.titre }]));

    // en-tête
    var chips = [statusChip(p)];
    var favB = el('button', { class: 'btn' + (isFav(p._key) ? ' fav-on on' : ''), type: 'button', onclick: function () {
      var on = toggleFav(p._key); favB.classList.toggle('fav-on', on); favB.classList.toggle('on', on); if (on && window.UIFX) window.UIFX.pop(favB); favB.lastChild.textContent = on ? 'Dans mes favoris' : 'Favori';
    } }, [icon('star', 18), el('span', { text: isFav(p._key) ? 'Dans mes favoris' : 'Favori' })]);
    var wake = null, wakeBtn = null;
    var actions = [favB];
    if (navigator.wakeLock) {
      wakeBtn = el('button', { class: 'btn', type: 'button', 'aria-pressed': 'false', onclick: function () {
        if (wake) { wake.release(); wake = null; wakeBtn.classList.remove('on'); wakeBtn.setAttribute('aria-pressed', 'false'); return; }
        navigator.wakeLock.request('screen').then(function (l) { wake = l; wakeBtn.classList.add('on'); wakeBtn.setAttribute('aria-pressed', 'true'); toast('Écran maintenu allumé'); l.addEventListener('release', function () { wake = null; wakeBtn.classList.remove('on'); }); }, function () { toast('Non disponible sur cet appareil'); });
      } }, [icon('bulb', 18), el('span', { text: 'Écran allumé' })]);
      actions.push(wakeBtn);
    }
    if ((p.materiel && p.materiel.length) || (p.etapes || []).some(function (x) { return x.materiel && x.materiel.length; })) {
      actions.unshift(el('button', { class: 'btn', type: 'button', onclick: function () { openPrep(d, p); } }, [icon('box', 18), el('span', { text: 'Préparer la séance (matériel)' })]));
    }
    if (p.etapes && p.etapes.length) {
      actions.unshift(el('button', { class: 'btn primary', type: 'button', onclick: function () { var b = document.querySelector('.soin-launch'); if (b) b.click(); } }, [icon('play', 18), el('span', { text: 'Mode soin' })]));
    }
    if (p.anim && ANIMS[p.anim]) actions.unshift(el('a', { class: 'btn', href: '#/animation/' + p.anim }, [icon('play', 18), el('span', { text: 'Voir l\'animation pas à pas' })]));
    if (p.cmi && window.CMI) actions.unshift(el('a', { class: 'btn', href: '#/cmi' }, [icon('clip', 18), el('span', { text: 'Rédiger le certificat médical initial' })]));
    if (p.patient && window.CONSEILS) actions.unshift(el('a', { class: 'btn', href: '#/conseils/' + p.patient }, [icon('clip', 18), el('span', { text: 'Conseils post-opératoires (à imprimer)' })]));
    actions.push(el('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, [icon('print', 18), el('span', { text: 'Imprimer / PDF' })]));
    actions.push(el('button', { class: 'btn', type: 'button', onclick: function () {
      var data = { title: p.titre, text: p.resume, url: location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { toast('Lien copié'); }, function () { prompt('Copiez le lien :', location.href); });
      else prompt('Copiez le lien :', location.href);
    } }, [icon(navigator.share ? 'share' : 'link', 18), el('span', { text: navigator.share ? 'Partager' : 'Copier le lien' })]));

    var pi = d.protocoles.indexOf(p) + 1;
    bandIn.appendChild(el('div', { class: 'page-head', style: colorStyle(d) }, [
      el('p', { class: 'kicker', text: d.nom + ' · Fiche ' + pad2(pi) + '/' + pad2(d.protocoles.length) }),
      el('h1', { text: p.titre }),
      el('div', { class: 'chips' }, chips), el('div', { class: 'actions' }, actions),
      (p.anim && ANIMS[p.anim]) ? el('a', { class: 'anim-card', href: '#/animation/' + p.anim }, [el('span', { class: 'anim-ico' }, [icon('play', 22)]), el('span', { class: 'anim-txt' }, [el('b', { text: 'Animation pas à pas' }), el('small', { text: ANIMS[p.anim].carte })]), icon('arrow', 18)]) : null
    ]));

    // sections
    var secs = [], toc = [], items = [];
    function add(id, label, node) { items.push({ id: id, label: label, node: node, i: items.length }); }
    var RANK = { 's-etapes': 0, 's-alertes': 1, 's-mat': 2, 's-prereq': 3, 's-indic': 4 };

    if (p.etapes && p.etapes.length) {
      var nVal = p.etapes.filter(function (x) { return x.validation; }).length;
      var facts = el('div', { class: 'facts' });
      function fact(ic, big, small) { facts.appendChild(el('div', { class: 'fact' }, [icon(ic, 20, '2'), el('div', null, [el('b', { text: big }), el('small', { text: small })])])); }
      if (p.duree) fact('clock', p.duree, 'durée');
      fact('steps', String(p.etapes.length), p.etapes.length > 1 ? 'étapes' : 'étape');
      if (nVal) fact('check', String(nVal), nVal > 1 ? 'validations encadrant' : 'validation encadrant');
      var ovl = el('ol', { class: 'ov-steps' });
      p.etapes.forEach(function (x, i) {
        var lab = stepLabel(x.titre, i);
        ovl.appendChild(el('li', null, [el('a', { href: '#step-' + i, 'data-step': String(i) }, [el('span', { class: 'ov-n', text: lab.n }), el('span', { class: 'ov-t' }, [document.createTextNode(lab.title)]), x.validation ? el('span', { class: 'ov-v', title: 'Validation encadrant' }, [icon('check', 14, '3')]) : null])]));
      });
      ovl.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[data-step]'); if (!a) return; e.preventDefault();
        var box = document.getElementById('s-etapes'); if (box) box.setAttribute('open', '');
        var st = document.getElementById('step-' + a.getAttribute('data-step')); if (st) st.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      void ('s-apercu', 'Aperçu', el('section', { class: 'overview', id: 's-apercu' }, [el('h2', { text: 'Aperçu de la fiche' }), facts, el('h3', { class: 'ov-h', text: 'Les étapes d\'un coup d\'œil' }), ovl]));
    }
    if (p.alertes && p.alertes.length) add('s-alertes', 'Vigilance', acc('s-alertes', 'Points de vigilance', ul(p.alertes), { cls: 'alert', open: false, icon: 'warn' }));
    if (p.indications || p.contreIndications) {
      var two = el('div', { class: 'two' });
      if (p.indications) two.appendChild(el('div', null, [el('h3', { text: 'Indications' }), ul(p.indications)]));
      if (p.contreIndications) two.appendChild(el('div', null, [el('h3', { text: 'Contre-indications / précautions' }), ul(p.contreIndications)]));
      add('s-indic', 'Indications', acc('s-indic', 'Indications et précautions', two, { open: false, icon: 'clip', cls: 'sec-blue' }));
    }

    if (p.etapes && p.etapes.length) {
      var bar = el('i'), label = el('span');
      var prog = el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(p.etapes.length) }, [label, el('div', { class: 'bar' }, [bar])]);
      var steps = el('ol', { class: 'steps' });
      var save2 = function () { save(storeKey, done); };
      var update = function () {
        var n = Object.keys(done).filter(function (k) { return done[k]; }).length;
        bar.style.transform = 'scaleX(' + (n / p.etapes.length) + ')'; label.textContent = n + ' / ' + p.etapes.length + ' faites';
        prog.setAttribute('aria-valuenow', String(n));
      };
      var syncActs = function (i, val) {
        var a = load(actsKey, {}), n = (p.etapes[i].details || []).length;
        for (var j = 0; j < n; j++) { if (val) a[i + '.' + j] = true; else delete a[i + '.' + j]; }
        save(actsKey, a);
      };
      var syncFromStore = function () {
        done = load(storeKey, {});
        Array.prototype.forEach.call(steps.querySelectorAll('.step'), function (li, i) {
          li.classList.toggle('done', !!done[i]); li.querySelector('.step-n').setAttribute('aria-pressed', done[i] ? 'true' : 'false');
        });
        update();
      };
      var reset = el('button', { class: 'reset', type: 'button', text: 'Réinitialiser le suivi', onclick: function () {
        done = {}; save2(); save(actsKey, {}); syncFromStore();
      } });
      p.etapes.forEach(function (s, i) {
        var lab = stepLabel(s.titre, i);
        if (s.cas && (i === 0 || p.etapes[i - 1].cas !== s.cas)) steps.appendChild(el('li', { class: 'step-cas' }, [el('h3', { text: s.cas })]));
        var li = el('li', { class: 'step' + (done[i] ? ' done' : ''), id: 'step-' + i });
        var n = el('button', { class: 'step-n', type: 'button', 'data-n': lab.n, 'aria-pressed': done[i] ? 'true' : 'false', 'aria-label': 'Marquer l\'étape ' + lab.n + ' comme faite', onclick: function () {
          done[i] = !done[i]; li.classList.toggle('done', !!done[i]); n.setAttribute('aria-pressed', done[i] ? 'true' : 'false'); save2(); syncActs(i, !!done[i]); update(); if (done[i] && window.UIFX) window.UIFX.done(li, n);
        } });
        var head = el('div', { class: 'step-head' }, [lab.kind ? el('span', { class: 'eyebrow', text: lab.kind + ' ' + lab.n }) : null, el('h3', { text: lab.title }), lab.note ? el('p', { class: 'step-note', text: lab.note.charAt(0).toUpperCase() + lab.note.slice(1) }) : null]);
        var body = el('div', { class: 'step-body' }, [head]);
        if (s.details && s.details.length) body.appendChild(ul(s.details));
        if (s.materiel && s.materiel.length) {
          var m = el('div', { class: 'mat' }, [el('span', { class: 'lbl' }, [icon('box', 15, '2'), document.createTextNode('Matériel')])]);
          s.materiel.forEach(function (x) { m.appendChild(el('span', { class: 'm' }, [rich(matT(x))])); }); body.appendChild(m);
        }
        if (s.validation) body.appendChild(el('div', { class: 'valid' }, [icon('check', 18, '2.6'), el('span', null, [el('strong', { text: 'À faire valider par l\'encadrant' }), document.createTextNode(typeof s.validation === 'string' ? ' : ' + s.validation : '')])]));
        if (s.astuce) body.appendChild(el('div', { class: 'tip' }, [icon('bulb', 18, '2'), el('span', null, [el('strong', { text: 'À retenir : ' }), rich(s.astuce)])]));
        li.appendChild(n); li.appendChild(body); steps.appendChild(li);
      });
      update();
      var soinB = el('button', { class: 'btn primary soin-launch', type: 'button', onclick: function () { openSoin(d, p, { onClose: syncFromStore }); } }, [icon('play', 18), el('span', { text: 'Lancer le mode soin' })]);
      add('s-etapes', 'Déroulement', acc('s-etapes', 'Déroulement', el('div', null, [el('div', { class: 'progress-wrap' }, [prog]), el('div', { class: 'soin-launch-row' }, [soinB]), steps, reset]), { open: false, count: p.etapes.length, icon: 'steps', cls: 'main-acc' }));
    }
    (p.annexes || []).forEach(function (x, i) {
      add('s-annexe-' + i, x.court || x.titre, acc('s-annexe-' + i, x.titre, annexeBody(x), { open: false, icon: x.icone || 'book', cls: 'sec-blue' }));
    });
    if (p.consignes && p.consignes.length) add('s-consignes', 'Consignes patient', acc('s-consignes', 'Consignes à donner au patient', ul(p.consignes), { open: false, icon: 'chat', cls: 'sec-ok' }));
    if (p.suivi && p.suivi.length) add('s-suivi', 'Suivi', acc('s-suivi', 'Suivi', ul(p.suivi), { open: false, icon: 'cal', cls: 'sec-blue' }));
    if (p.complications && p.complications.length) add('s-compl', 'Complications', acc('s-compl', 'Complications et conduite à tenir', ul(p.complications), { open: false, icon: 'warn', cls: 'sec-warn' }));
    if (p.erreurs && p.erreurs.length) add('s-erreurs', 'Erreurs fréquentes', acc('s-erreurs', 'Erreurs fréquentes à éviter', ul(p.erreurs), { open: false, icon: 'close', cls: 'sec-danger' }));
    if (p.references && p.references.length) add('s-refs', 'Références', acc('s-refs', 'Références', el('div', { class: 'refs' }, [ul(p.references)]), { open: false, icon: 'book', cls: 'sec-grey' }));

    var ORD = d.ordreSections || ['s-indic', 's-etapes', 's-suivi', 's-consignes', 's-compl', 's-annexe', 's-alertes', 's-erreurs', 's-refs', 's-todo'];
    function rk(it) {
      if (ORD) { var k = ORD.indexOf(it.id.indexOf('s-annexe') === 0 ? 's-annexe' : it.id); return (k < 0 ? 100 : k) * 100 + it.i; }
      return it.id in RANK ? RANK[it.id] : 10 + it.i;
    }
    items.sort(function (x, y) { return rk(x) - rk(y); });
    items.forEach(function (it) { secs.push(it.node); toc.push({ id: it.id, label: it.label }); });

    // sommaire (barre mobile + colonne desktop)
    function tocLinks(cls) {
      return toc.map(function (t) { return el('a', { href: '#' + t.id, 'data-t': t.id, text: t.label }); });
    }
    var bar2 = el('nav', { class: 'toc-bar', 'aria-label': 'Sommaire' }, tocLinks());
    var side = el('nav', { class: 'toc-side', 'aria-label': 'Sommaire' }, [el('strong', { text: 'Sommaire' })].concat(tocLinks()));
    function jump(e) {
      var t = e.target.closest && e.target.closest('a[data-t]'); if (!t) return;
      e.preventDefault();
      var node = document.getElementById(t.getAttribute('data-t'));
      if (node) { if (node.tagName === 'DETAILS') node.setAttribute('open', ''); node.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
    bar2.addEventListener('click', jump); side.addEventListener('click', jump);

    frag.appendChild(bar2);
    frag.appendChild(el('div', { class: 'pwrap', style: colorStyle(d) }, [el('div', null, secs), side]));
    var outP = document.createDocumentFragment();
    var bw = el('div', { class: 'wrap' }); bw.appendChild(bandIn);
    outP.appendChild(el('header', { class: 'band band-fiche' }, [el('span', { class: 'band-art', 'aria-hidden': 'true' }, [discIco(d.id)]), bw]));
    var cw = el('div', { class: 'wrap' }); cw.appendChild(frag); outP.appendChild(cw);
    mount(outP, true);
    linkifyIn($main);

    // section active dans le sommaire
    if ('IntersectionObserver' in window) {
      if (window._io) window._io.disconnect();
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = en.target.id;
          [bar2, side].forEach(function (nav) {
            Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) { var on = a.getAttribute('data-t') === id; a.classList.toggle('on', on); if (on && nav === bar2) { try { nav.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' }); } catch (e) {} } });
          });
        });
      }, { rootMargin: '-25% 0px -65% 0px' });
      toc.forEach(function (t) { var n = document.getElementById(t.id); if (n) io.observe(n); });
      window._io = io;
    }
  }


  // --- liste de matériel (« Préparer la séance ») ---
  // ---------- mode soin : plein écran, préparation du matériel, une étape à la fois, minuteurs ----------
  // ---------- options d'une fiche (techniques ou matériaux alternatifs) ----------
  function varOpts(p) { return p.variantes && p.variantes.options && p.variantes.options.length > 1 ? p.variantes.options : null; }
  function varKey(d, p) { return 'var:' + d.id + ':' + p.id; }
  function varMatch(v, c) { if (v == null || !c) return true; return Array.isArray(v) ? v.indexOf(c) >= 0 : v === c; }
  function varText(it, c) {
    if (it && typeof it === 'object') { var sn = it.soin; if (c && sn) return typeof sn === 'object' ? (sn[c] || it.t) : sn; return it.t; }
    return it;
  }
  function varList(items, c) {
    var out = [];
    (items || []).forEach(function (it) {
      if (it && typeof it === 'object') {
        if (!varMatch(it.v, c)) return;
        var o = { t: varText(it, c) }; if (it.img) o.img = it.img; if (it.sub) o.sub = varList(it.sub, c); out.push(o);
      } else out.push(it);
    });
    return out;
  }
  function mats(items, c) {
    var out = [];
    (items || []).forEach(function (x) { if (x && typeof x === 'object' && !varMatch(x.v, c)) return; out.push(varText(x, c)); });
    return out;
  }
  function matT(x) { return x && typeof x === 'object' ? x.t : x; }
  function stepIn(p, st, c) {
    var o = varOpts(p); if (!o || !c || !st.cas) return true;
    for (var i = 0; i < o.length; i++) if ((o[i].cas || []).indexOf(st.cas) >= 0) return o[i].id === c;
    return true;
  }

  var DUR_SKIP = /\/\s*min\b|moins de|plus de|mW|par jour|en continu|au plus|au maximum|maximum|séance|\bmL\b|×|jours?\b|semaines?|mois\b|\bans\b|°/i;
  function parseDurs(raw) {
    var t = String(raw || '').replace(/[\d\s]+(?:à\s*[\d\s]+)?oscillations\s*\/\s*min/i, ' ');
    var out = [];
    if (DUR_SKIP.test(t)) return out;
    var re = /(\d+)\s*min(?:utes?)?\s*(\d+)\s*s(?![a-zà-ÿ])|(?:(\d+(?:[.,]\d+)?)\s*(?:à|-|–)\s*)?(\d+(?:[.,]\d+)?)\s*(secondes?|sec(?![a-zà-ÿ])|s(?![a-zà-ÿ])|minutes?|min(?![a-zà-ÿ]))/gi, m;
    while ((m = re.exec(t))) {
      var sec, txt;
      if (m[1]) { sec = +m[1] * 60 + +m[2]; txt = m[1] + ' min ' + m[2] + ' s'; }
      else {
        var hi = parseFloat(m[4].replace(',', '.')), isMin = /^m/i.test(m[5]);
        sec = Math.round(hi * (isMin ? 60 : 1)); txt = (m[3] ? m[3] + '–' : '') + m[4] + ' ' + (isMin ? 'min' : 's');
      }
      if (sec < 2 || sec > 1800) continue;
      var clause = t.slice(0, m.index).split(/[,;:()]| puis /).pop().replace(/\s+/g, ' ').trim();
      out.push({ sec: sec, txt: txt, clause: clause });
    }
    return out;
  }
  function fmtClock(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function openSoin(d, p, o) {
    o = o || {};
    var storeKey = 'proto:' + d.id + ':' + p.id, actsKey = 'acts:' + d.id + ':' + p.id, prepKey = 'prep:' + d.id + ':' + p.id;
    var done = load(storeKey, {}), acts = load(actsKey, {}), prepChecked = load(prepKey, {});
    var E = p.etapes || [];
    var opener = document.activeElement, closed = false, wake = null;

    // options (techniques ou matériaux alternatifs) : le matériel et les étapes ne montrent que l'option choisie
    var opts = varOpts(p), varKeyS = varKey(d, p), choice = null;
    if (opts) { choice = load(varKeyS, null); var okc = false; opts.forEach(function (x) { if (x.id === choice) okc = true; }); if (!okc) choice = null; }
    var vis = [];
    function computeVis() { vis = []; E.forEach(function (s, i) { if (stepIn(p, s, choice)) vis.push(i); }); }
    computeVis();
    function dets(i) {
      var out = [];
      (E[i].details || []).forEach(function (t, j) {
        if (t && typeof t === 'object' && !varMatch(t.v, choice)) return;
        out.push({ j: j, item: varList([t], choice)[0] });
      });
      return out;
    }
    function posOf(i) { return vis.indexOf(i); }
    function nextOf(i) { if (i === -2) return null; if (i === -1) return vis.length ? vis[0] : null; var q = posOf(i); return q >= 0 && q < vis.length - 1 ? vis[q + 1] : null; }
    function prevOf(i) { if (i <= -1) return null; var q = posOf(i); if (q > 0) return vis[q - 1]; return hasPrep ? -1 : null; }
    function isLast(i) { return i >= 0 && nextOf(i) === null; }

    // matériel à préparer : liste générale, puis matériel propre à chaque étape (sans doublon)
    var prepGroups = [], prepTotal = 0, hasPrep = false;
    function computePrep() {
      prepGroups = []; prepTotal = 0;
      var seen = [];
      function add(title, items) {
        var out = [];
        mats(items, choice).forEach(function (t) {
          var kk = norm(plain(t)), dup = false;
          var toks = kk.split(/[^a-z0-9]+/).filter(function (w) { return w.length >= 4; });
          seen.forEach(function (x) { if (x.indexOf(kk) >= 0 || (toks.length && toks.every(function (w) { return x.indexOf(w) >= 0; }))) dup = true; });
          if (!dup) { seen.push(kk); out.push({ t: t, k: kk }); }
        });
        if (out.length) { prepGroups.push({ title: title, items: out }); prepTotal += out.length; }
      }
      add(p.materiel && p.materiel.length ? 'Pour toute la séance' : null, p.materiel);
      E.forEach(function (s, i) { if (vis.indexOf(i) < 0) return; var lab = stepLabel(s.titre, i); add((lab.kind ? lab.kind + ' ' + lab.n + ' · ' : '') + lab.title, s.materiel); });
      hasPrep = prepTotal > 0;
    }
    computePrep();
    function firstPos() { return opts && !choice ? -2 : (hasPrep ? -1 : (vis.length ? vis[0] : 0)); }
    var FIRST = firstPos();

    function nAct(i) { return dets(i).length; }
    function nChecked(i) { var c = 0; dets(i).forEach(function (x) { if (acts[i + '.' + x.j]) c++; }); return c; }
    function isDone(i) { return !!done[i]; }
    function persist() { save(storeKey, done); save(actsKey, acts); }
    function nDone() { var c = 0; vis.forEach(function (i) { if (isDone(i)) c++; }); return c; }
    function nPrep() { var c = 0; prepGroups.forEach(function (g) { g.items.forEach(function (x) { if (prepChecked[x.k]) c++; }); }); return c; }
    var cur = FIRST;
    if (o.start != null && (!opts || choice)) cur = o.start;
    else if (!opts || choice) {
      var started = false; vis.forEach(function (i) { if (isDone(i) || nChecked(i)) started = true; });
      if (started || !hasPrep) { cur = vis.length ? vis[0] : 0; for (var s1 = 0; s1 < vis.length; s1++) if (!isDone(vis[s1])) { cur = vis[s1]; break; } }
    }

    var wrap = el('div', { class: 'soin', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Mode soin' });
    var scrim = el('div', { class: 'soin-scrim', onclick: function () { wrap.classList.remove('side-open'); } });
    var side = el('aside', { class: 'soin-side', 'aria-label': 'Liste des étapes' });
    var main = el('main', { class: 'soin-main' });
    var progLbl = el('span', { class: 'l' }), progRight = el('span', { class: 'r' }), segsBox = el('div', { class: 'soin-segs', role: 'presentation' });
    var prevB = el('button', { class: 'soin-btn soin-prev', type: 'button', 'aria-label': 'Étape précédente', onclick: function () { var q = prevOf(cur); if (q != null) go(q); } });
    var nextB = el('button', { class: 'soin-btn primary', type: 'button', onclick: function () { if (cur === -2) return; var q = nextOf(cur); if (q == null) close(); else go(q); } });
    var varBar = el('div', { class: 'soin-var', hidden: true });
    var rows = [], sideItems = [], segs = [], doneBox = null, stepBtn = null, countLbl = null, prepRows = [], prepAllB = null, prepCount = null;

    function arrow(dir) { return el('span', { class: 'soin-arr ' + dir }, [icon('chev', 22, '2.6')]); }

    function go(i) {
      if (i === -2) { if (!opts) return; }
      else if (i === -1) { if (!hasPrep) return; }
      else if (vis.indexOf(i) < 0) return;
      var dir = i > cur ? 'next' : 'prev';
      cur = i; wrap.classList.remove('side-open'); build(dir); main.scrollTop = 0;
    }

    function replay(node, cls) { if (!node) return; node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }
    function toggleAct(j) {
      var dj = dets(cur)[j], k = cur + '.' + dj.j, was = !!done[cur];
      if (acts[k]) delete acts[k]; else acts[k] = true;
      if (nAct(cur) && nChecked(cur) === nAct(cur)) done[cur] = true; else delete done[cur];
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
      persist(); paint();
      if (acts[k]) replay(rows[j], 'pop');
      if (!was && done[cur]) { replay(doneBox, 'show'); replay(nextB, 'ping'); }
    }
    function toggleStep() {
      var was = !!done[cur];
      if (done[cur]) delete done[cur]; else done[cur] = true;
      persist(); paint();
      if (done[cur]) replay(stepBtn, 'pop');
      if (!was && done[cur]) { replay(doneBox, 'show'); replay(nextB, 'ping'); }
    }
    function togglePrep(x, row) {
      if (prepChecked[x.k]) delete prepChecked[x.k]; else prepChecked[x.k] = true;
      try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
      save(prepKey, prepChecked); paint();
      if (prepChecked[x.k]) replay(row, 'pop');
      if (nPrep() === prepTotal) { replay(doneBox, 'show'); replay(nextB, 'ping'); }
    }
    function prepAll() {
      var all = nPrep() === prepTotal;
      prepGroups.forEach(function (g) { g.items.forEach(function (x) { if (all) delete prepChecked[x.k]; else prepChecked[x.k] = true; }); });
      save(prepKey, prepChecked); paint();
      if (!all) { prepRows.forEach(function (r, i) { setTimeout(function () { replay(r.row, 'pop'); }, i * 40); }); replay(doneBox, 'show'); replay(nextB, 'ping'); }
    }

    function paint() {
      var total = vis.length, n = nDone();
      varBar.hidden = !(opts && choice && cur !== -2);
      if (cur === -2) {
        progLbl.textContent = 'Choix de l\'option'; progRight.textContent = '';
        nextB.classList.remove('ready'); nextB.disabled = true;
      } else if (cur === -1) {
        nextB.disabled = false;
        progLbl.textContent = 'Préparation du matériel';
        progRight.textContent = nPrep() + ' / ' + prepTotal + ' prêts';
        prepRows.forEach(function (r) {
          var on = !!prepChecked[r.x.k];
          r.row.classList.toggle('on', on); r.row.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        if (prepCount) prepCount.textContent = nPrep() + ' / ' + prepTotal;
        var all = nPrep() === prepTotal;
        if (prepAllB) { prepAllB.querySelector('span').textContent = all ? 'Tout décocher' : 'Tout préparer'; prepAllB.classList.toggle('on', all); }
        if (doneBox) doneBox.hidden = !all;
        nextB.classList.toggle('ready', all);
      } else {
        nextB.disabled = false;
        progLbl.textContent = 'Étape ' + (posOf(cur) + 1) + ' sur ' + total;
        progRight.textContent = n + ' terminée' + (n > 1 ? 's' : '');
        var dd = dets(cur);
        rows.forEach(function (r, j) {
          var on = !!(dd[j] && acts[cur + '.' + dd[j].j]);
          r.classList.toggle('on', on); r.setAttribute('aria-checked', on ? 'true' : 'false');
        });
        var firstOpen = -1; rows.forEach(function (r, j) { if (firstOpen < 0 && !(dd[j] && acts[cur + '.' + dd[j].j])) firstOpen = j; });
        rows.forEach(function (r, j) { r.classList.toggle('next', j === firstOpen); });
        if (countLbl) countLbl.textContent = nChecked(cur) + ' / ' + nAct(cur);
        if (doneBox) doneBox.hidden = !isDone(cur);
        if (stepBtn) { stepBtn.classList.toggle('on', isDone(cur)); stepBtn.setAttribute('aria-checked', isDone(cur) ? 'true' : 'false'); }
        nextB.classList.toggle('ready', isDone(cur));
      }
      segs.forEach(function (sg) {
        var i = sg.i, isCur = i === cur;
        var dn = i === -1 ? (prepTotal && nPrep() === prepTotal) : isDone(i);
        sg.b.classList.toggle('cur', isCur); sg.b.classList.toggle('done', !!dn);
      });
      sideItems.forEach(function (it) {
        var i = it.i, dn, txt;
        if (i === -1) { dn = prepTotal && nPrep() === prepTotal; txt = nPrep() + '/' + prepTotal; }
        else { dn = isDone(i); txt = nAct(i) ? nChecked(i) + '/' + nAct(i) : (dn ? 'fait' : ''); }
        it.b.classList.toggle('cur', i === cur); it.b.classList.toggle('done', !!dn);
        it.c.textContent = txt;
        if (i === cur) it.b.setAttribute('aria-current', 'step'); else it.b.removeAttribute('aria-current');
      });
      prevB.disabled = prevOf(cur) == null;
      if (opts && choice) { varBar.textContent = ''; varBar.appendChild(el('span', { class: 'vl', text: optOf(choice).titre })); varBar.appendChild(el('button', { type: 'button', class: 'vc', onclick: function () { go(-2); } }, [document.createTextNode('Changer')])); }
    }
    function optOf(id) { var r = null; (opts || []).forEach(function (x) { if (x.id === id) r = x; }); return r || { titre: '' }; }

    function buildSegs() {
      segsBox.textContent = ''; segs = [];
      var seq2 = []; if (hasPrep) seq2.push(-1); vis.forEach(function (i) { seq2.push(i); });
      seq2.forEach(function (i) {
        var b = el('button', { class: 'seg', type: 'button', 'aria-label': i === -1 ? 'Préparation du matériel' : 'Aller à l\'étape ' + (posOf(i) + 1), onclick: function () { go(i); } }, [el('i')]);
        segsBox.appendChild(b); segs.push({ i: i, b: b });
      });
    }

    function buildSide() {
      side.textContent = ''; sideItems = [];
      side.appendChild(el('div', { class: 'soin-side-head' }, [el('h2', { text: 'Étapes' }), el('button', { class: 'soin-x', type: 'button', 'aria-label': 'Fermer la liste', onclick: function () { wrap.classList.remove('side-open'); } }, [icon('close', 20)])]));
      var list = el('ol', { class: 'soin-steps' });
      if (opts) {
        var b00 = el('button', { type: 'button', class: 'prep', onclick: function () { go(-2); } }, [
          el('span', { class: 'dot' }, [icon('list', 15, '2.4')]),
          el('span', { class: 'ttl' }, [el('small', { text: 'Option choisie' }), document.createTextNode(choice ? optOf(choice).titre : 'Choisir l\'option')]),
          el('span', { class: 'cnt', text: choice ? 'changer' : '' })
        ]);
        list.appendChild(el('li', null, [b00]));
      }
      if (hasPrep) {
        var c0 = el('span', { class: 'cnt' });
        var b0 = el('button', { type: 'button', class: 'prep', onclick: function () { go(-1); } }, [
          el('span', { class: 'dot' }, [icon('box', 15, '2.4')]),
          el('span', { class: 'ttl' }, [el('small', { text: 'Avant le soin' }), document.createTextNode('Préparer le matériel')]),
          c0
        ]);
        list.appendChild(el('li', null, [b0])); sideItems.push({ i: -1, b: b0, c: c0 });
      }
      var lastCas = null;
      vis.forEach(function (i) {
        var s = E[i], lab = stepLabel(s.titre, i);
        if (s.cas && s.cas !== lastCas) list.appendChild(el('li', { class: 'soin-cas', text: s.cas }));
        lastCas = s.cas || null;
        var c = el('span', { class: 'cnt' });
        var b = el('button', { type: 'button', onclick: function () { go(i); } }, [
          el('span', { class: 'dot' }, [icon('check', 14, '3')]),
          el('span', { class: 'ttl' }, [lab.kind ? el('small', { text: lab.kind + ' ' + lab.n }) : null, document.createTextNode(lab.title)]),
          c
        ]);
        list.appendChild(el('li', null, [b])); sideItems.push({ i: i, b: b, c: c });
      });
      side.appendChild(list);
      side.appendChild(el('button', { class: 'soin-reset', type: 'button', text: 'Remettre à zéro', onclick: function () {
        if (!window.confirm('Remettre toutes les cases de cette fiche à zéro ?')) return;
        done = {}; acts = {}; prepChecked = {}; persist(); save(prepKey, prepChecked);
        if (opts) { choice = null; save(varKeyS, null); }
        rebuildAll(); go(FIRST);
      } }));
    }

    // ----- minuteurs -----
    var timers = [], tick = null, actx = null, sound = true, seq = 0, dockPop = null;
    try { sound = localStorage.getItem('soin:snd') !== '0'; } catch (e) {}
    var dock = el('div', { class: 'soin-dock', hidden: true });
    var dockList = el('div', { class: 'soin-timers' });
    var addB = el('button', { class: 'soin-tadd', type: 'button', 'aria-label': 'Lancer un minuteur', onclick: function (e) { e.stopPropagation(); togglePop(); } }, [icon('clock', 22, '2.2')]);
    var sndB = el('button', { class: 'soin-tsnd', type: 'button', onclick: function () { sound = !sound; try { localStorage.setItem('soin:snd', sound ? '1' : '0'); } catch (e) {} paintSnd(); } });
    function paintSnd() { sndB.textContent = ''; sndB.appendChild(icon(sound ? 'bell' : 'bellOff', 20, '2')); sndB.setAttribute('aria-label', sound ? 'Son activé : couper' : 'Son coupé : activer'); sndB.classList.toggle('off', !sound); }
    paintSnd();
    dock.appendChild(dockList); dock.appendChild(sndB);
    function audio() {
      if (!actx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) { try { actx = new AC(); } catch (e) {} } }
      if (actx && actx.state === 'suspended') { try { actx.resume(); } catch (e) {} }
    }
    function beep() {
      if (!sound || !actx) return;
      try {
        var t0 = actx.currentTime;
        for (var k = 0; k < 3; k++) {
          var osc = actx.createOscillator(), g = actx.createGain(), t = t0 + k * 0.28;
          osc.type = 'sine'; osc.frequency.value = k === 2 ? 1175 : 880;
          g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          osc.connect(g); g.connect(actx.destination); osc.start(t); osc.stop(t + 0.25);
        }
      } catch (e) {}
    }
    function ring(t) {
      t.done = true; t.left = 0;
      try { if (navigator.vibrate) navigator.vibrate([220, 110, 220, 110, 460]); } catch (e) {}
      beep();
    }
    function paintTimers() {
      var now = Date.now(), anyRun = false;
      timers.forEach(function (t) {
        if (!t.done && !t.paused) {
          t.left = t.end - now;
          if (t.left <= 0) { ring(t); t.pill.classList.add('fin'); }
        }
        if (!t.done && !t.paused) anyRun = true;
        var frac = t.total ? Math.max(0, Math.min(1, t.left / t.total)) : 0;
        t.clock.textContent = t.done ? 'Terminé' : fmtClock(t.left);
        t.pill.style.setProperty('--f', frac);
        t.pill.classList.toggle('paused', !!t.paused && !t.done);
        t.pill.setAttribute('aria-label', t.label + ' : ' + (t.done ? 'terminé' : fmtClock(t.left) + (t.paused ? ', en pause' : '')));
      });
      dock.hidden = !timers.length;
      wrap.classList.toggle('has-dock', timers.length > 0);
      if (!anyRun && tick) { clearInterval(tick); tick = null; }
    }
    function startTick() { if (!tick) tick = setInterval(paintTimers, 250); }
    function removeTimer(t) { var i = timers.indexOf(t); if (i >= 0) timers.splice(i, 1); t.pill.remove(); paintTimers(); }
    function addTimer(sec, label, key) {
      audio(); closePop();
      timers.forEach(function (t) { if (key && t.key === key) removeTimer(t); });
      var t = { id: ++seq, key: key || ('t' + seq), label: label, total: sec * 1000, left: sec * 1000, end: Date.now() + sec * 1000, paused: false, done: false };
      t.clock = el('span', { class: 'tc' });
      var rm = el('button', { class: 'tx', type: 'button', 'aria-label': 'Supprimer le minuteur', onclick: function (e) { e.stopPropagation(); removeTimer(t); } }, [icon('close', 16, '2.6')]);
      t.pill = el('div', { class: 'soin-timer', role: 'timer', tabindex: '0' }, [el('span', { class: 'tl', text: label }), t.clock, rm]);
      function toggle() {
        if (t.done) { removeTimer(t); return; }
        if (t.paused) { t.paused = false; t.end = Date.now() + t.left; startTick(); } else { t.paused = true; t.left = Math.max(0, t.end - Date.now()); }
        paintTimers();
      }
      t.pill.addEventListener('click', toggle);
      t.pill.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
      timers.push(t); dockList.appendChild(t.pill);
      t.pill.classList.add('in');
      paintTimers(); startTick();
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
    }
    function closePop() { if (dockPop) { dockPop.remove(); dockPop = null; addB.classList.remove('on'); } }
    function togglePop() {
      if (dockPop) { closePop(); return; }
      audio();
      dockPop = el('div', { class: 'soin-pop', role: 'menu' });
      [[15, '15 s'], [30, '30 s'], [60, '1 min'], [120, '2 min'], [180, '3 min'], [300, '5 min']].forEach(function (x) {
        dockPop.appendChild(el('button', { type: 'button', role: 'menuitem', text: x[1], onclick: function (e) { e.stopPropagation(); addTimer(x[0], 'Minuteur ' + x[1]); } }));
      });
      wrap.appendChild(dockPop); addB.classList.add('on');
    }
    wrap.addEventListener('click', function (e) { if (dockPop && !e.target.closest('.soin-pop') && !e.target.closest('.soin-tadd')) closePop(); });
    // pastille « minuteur » à côté d'une durée citée dans une action
    function addChips(box, ctx) {
      var found = [];
      Array.prototype.forEach.call(box.querySelectorAll('.main, li'), function (nd) {
        var c = nd.cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('ul,.soin-chip'), function (u) { u.remove(); });
        parseDurs(c.textContent).forEach(function (d) { found.push({ nd: nd, d: d }); });
      });
      var base = ctx.length > 30 ? ctx.slice(0, 29).trim() + '…' : ctx;
      found.forEach(function (f, n) {
        var d = f.d, label = base;
        if (found.length > 1 && d.clause.length > 2) { var cl = d.clause.charAt(0).toUpperCase() + d.clause.slice(1); label = cl.length > 30 ? cl.slice(0, 29).trim() + '…' : cl; }
        var chip = el('button', { class: 'soin-chip', type: 'button', 'aria-label': 'Lancer un minuteur de ' + d.txt, onclick: function (e) { e.preventDefault(); e.stopPropagation(); addTimer(d.sec, label, ctx + '|' + n); } }, [icon('clock', 15, '2.3'), el('span', { text: d.txt })]);
        var sub = f.nd.querySelector(':scope > ul');
        if (sub) f.nd.insertBefore(chip, sub); else f.nd.appendChild(chip);
      });
    }

    function build(dir) {
      main.textContent = ''; rows = []; doneBox = null; stepBtn = null; countLbl = null; prepRows = []; prepAllB = null; prepCount = null;
      closePop();
      var inner = el('div', { class: 'soin-in' });
      if (cur === -2) buildChoice(inner); else if (cur === -1) buildPrep(inner); else buildStep(inner);
      if (dir) inner.classList.add('enter-' + dir);
      main.appendChild(inner);
      prevB.textContent = ''; prevB.appendChild(arrow('l'));
      nextB.textContent = '';
      if (cur === -2) { nextB.appendChild(el('span', { text: 'Choisissez une option' })); }
      else if (cur === -1) { nextB.appendChild(el('span', { text: 'Commencer le soin' })); nextB.appendChild(arrow('r')); }
      else { nextB.appendChild(el('span', { text: isLast(cur) ? 'Terminer' : 'Étape suivante' })); if (!isLast(cur)) nextB.appendChild(arrow('r')); }
      paint();
    }

    // choix de l'option : le matériel et les étapes s'adaptent
    function choose(id) {
      choice = id; save(varKeyS, id);
      rebuildAll();
      var first = hasPrep ? -1 : (vis.length ? vis[0] : 0);
      cur = -99; go(first);
    }
    function rebuildAll() { computeVis(); computePrep(); FIRST = firstPos(); buildSegs(); buildSide(); }
    function buildChoice(inner) {
      var V = p.variantes;
      inner.appendChild(el('div', { class: 'soin-head' }, [
        el('span', { class: 'soin-num prep' }, [icon('list', 26, '2.1')]),
        el('div', { class: 'soin-head-t' }, [el('p', { class: 'soin-eyebrow', text: 'Avant de commencer' }), el('h2', { class: 'soin-h', text: V.question || 'Quelle option ?' })])
      ]));
      if (V.aide) inner.appendChild(el('p', { class: 'soin-note', text: V.aide }));
      var list = el('ul', { class: 'soin-opts' });
      opts.forEach(function (x) {
        var card = el('button', { class: 'soin-opt' + (choice === x.id ? ' on' : ''), type: 'button', onclick: function () { choose(x.id); } }, [
          el('span', { class: 'ot' }, [el('strong', { text: x.titre }), x.sous ? el('small', { text: x.sous }) : null]),
          el('span', { class: 'oc' }, [icon('chev', 22, '2.6')])
        ]);
        list.appendChild(el('li', null, [card]));
      });
      inner.appendChild(list);
      if (V.annexe != null && (p.annexes || [])[V.annexe]) {
        inner.appendChild(el('button', { class: 'soin-optinfo', type: 'button', onclick: function () { openAnnexe(V.annexe); } }, [icon('book', 18, '2'), el('span', { text: 'Comment choisir ? Voir le tableau' })]));
      }
    }

    function buildPrep(inner) {
      inner.appendChild(el('div', { class: 'soin-head' }, [
        el('span', { class: 'soin-num prep' }, [icon('box', 26, '2.1')]),
        el('div', { class: 'soin-head-t' }, [el('p', { class: 'soin-eyebrow', text: 'Avant le soin' }), el('h2', { class: 'soin-h', text: 'Préparer le matériel' })])
      ]));
      inner.appendChild(el('p', { class: 'soin-note', text: 'Cochez ce qui est sur le plateau, ou touchez « Tout préparer ».' }));
      prepCount = el('span', { class: 'soin-count' });
      prepAllB = el('button', { class: 'soin-all', type: 'button', onclick: prepAll }, [icon('check', 18, '2.8'), el('span', { text: 'Tout préparer' })]);
      inner.appendChild(el('div', { class: 'soin-countrow' }, [el('span', null, [document.createTextNode('Matériel '), prepCount]), prepAllB]));
      prepGroups.forEach(function (g) {
        var box = el('section', { class: 'soin-pgroup' });
        if (g.title) box.appendChild(el('h3', { text: g.title }));
        var list = el('ul', { class: 'soin-acts soin-prep' });
        g.items.forEach(function (x) {
          var row = el('div', { class: 'soin-act soin-pitem', role: 'checkbox', tabindex: '0', 'aria-checked': 'false' }, [el('span', { class: 'box' }, [icon('check', 22, '3.2')]), el('div', { class: 'txt' }, [el('div', { class: 'main' }, [richParts(x.t)])])]);
          row.addEventListener('click', function (e) { if (e.target.closest('a')) return; togglePrep(x, row); });
          row.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePrep(x, row); } });
          prepRows.push({ x: x, row: row }); list.appendChild(el('li', null, [row]));
        });
        box.appendChild(list); inner.appendChild(box);
      });
      doneBox = el('div', { class: 'soin-donebox', hidden: true }, [icon('check', 26, '3'), el('span', { text: 'Tout est prêt. Bonne séance !' })]);
      inner.appendChild(doneBox);
    }

    function buildStep(inner) {
      var s = E[cur], lab = stepLabel(s.titre, cur);
      inner.appendChild(el('div', { class: 'soin-head' }, [
        el('span', { class: 'soin-num' }, [document.createTextNode(String(lab.n))]),
        el('div', { class: 'soin-head-t' }, [
          el('p', { class: 'soin-eyebrow', text: s.cas || (lab.kind ? lab.kind + ' ' + lab.n : 'Étape ' + lab.n) }),
          el('h2', { class: 'soin-h', text: lab.title })
        ])
      ]));
      if (lab.note) inner.appendChild(el('p', { class: 'soin-note', text: lab.note.charAt(0).toUpperCase() + lab.note.slice(1) }));
      if (nAct(cur)) {
        countLbl = el('span', { class: 'soin-count' });
        inner.appendChild(el('div', { class: 'soin-countrow' }, [el('span', { text: 'Actions' }), countLbl]));
        var list = el('ul', { class: 'soin-acts' });
        dets(cur).forEach(function (dj, j) {
          var t = dj.item, obj = t && typeof t === 'object', txt = obj ? t.t : t;
          var txtBox = el('div', { class: 'txt' }, [el('div', { class: 'main' }, [rich(txt)])]);
          var figS = obj ? injImgs(t.img, txt) : null; if (figS) txtBox.insertBefore(figS, txtBox.firstChild);
          if (obj && t.sub && t.sub.length) txtBox.appendChild(ul(t.sub));
          addChips(txtBox, plain(txt).replace(/\s+/g, ' ').trim());
          var row = el('div', { class: 'soin-act', role: 'checkbox', tabindex: '0', 'aria-checked': 'false' }, [el('span', { class: 'box' }, [icon('check', 22, '3.2')]), txtBox]);
          row.addEventListener('click', function (e) { if (e.target.closest('a') || e.target.closest('.soin-chip')) return; toggleAct(j); });
          row.addEventListener('keydown', function (e) { if (e.target !== row) return; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleAct(j); } });
          rows.push(row); list.appendChild(el('li', null, [row]));
        });
        inner.appendChild(list);
      } else {
        stepBtn = el('button', { class: 'soin-act soin-single', type: 'button', role: 'checkbox', 'aria-checked': 'false', onclick: toggleStep }, [el('span', { class: 'box' }, [icon('check', 22, '3.2')]), el('div', { class: 'txt' }, [el('div', { class: 'main' }, [document.createTextNode('Étape faite')])])]);
        inner.appendChild(stepBtn);
      }
      if (s.materiel && s.materiel.length) {
        var m = el('div', { class: 'soin-mat' }, [el('span', { class: 'lbl' }, [icon('box', 18, '2'), document.createTextNode('Matériel')])]);
        mats(s.materiel, choice).forEach(function (x) { m.appendChild(el('span', { class: 'm' }, [rich(x)])); });
        if (m.children.length > 1) inner.appendChild(m);
      }
      if (s.validation) inner.appendChild(el('div', { class: 'soin-valid' }, [el('span', { class: 'ic' }, [icon('check', 20, '2.8')]), el('span', null, [el('strong', { text: 'À faire valider par l\'encadrant' }), document.createTextNode(typeof s.validation === 'string' ? ' : ' + s.validation : '')])]));
      if (s.astuce) inner.appendChild(el('div', { class: 'soin-tip' }, [el('span', { class: 'ic' }, [icon('bulb', 20, '2.2')]), el('span', null, [el('strong', { text: 'À retenir : ' }), rich(s.astuce)])]));
      doneBox = el('div', { class: 'soin-donebox', hidden: true }, [icon('check', 26, '3'), el('span', { text: isLast(cur) ? 'Dernière étape terminée' : 'Étape terminée' })]);
      inner.appendChild(doneBox);
    }

    function openAnnexe(idx) {
      var x = (p.annexes || [])[idx]; if (!x) return;
      var sh = el('div', { class: 'soin-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': x.titre }, [
        el('div', { class: 'soin-sheet-in' }, [
          el('div', { class: 'soin-sheet-head' }, [el('h2', { text: x.titre }), el('button', { class: 'soin-x', type: 'button', 'aria-label': 'Fermer', onclick: function () { sh.remove(); } }, [icon('close', 22)])]),
          el('div', { class: 'soin-sheet-body' }, [annexeBody(x)])
        ])
      ]);
      sh.addEventListener('click', function (e) { if (e.target === sh) sh.remove(); });
      wrap.appendChild(sh);
    }
    wrap.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#annexe-"]'); if (!a) return;
      e.preventDefault(); e.stopPropagation(); openAnnexe(parseInt(a.getAttribute('href').slice(8), 10));
    });

    function lock() {
      if (!navigator.wakeLock || closed) return;
      navigator.wakeLock.request('screen').then(function (l) { wake = l; l.addEventListener('release', function () { wake = null; }); }, function () {});
    }
    function onVis() { if (document.visibilityState === 'visible') { if (!wake) lock(); paintTimers(); } }
    function onKey(e) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (e.key === 'Escape') {
        var sh = wrap.querySelector('.soin-sheet');
        if (sh) sh.remove(); else if (dockPop) closePop(); else if (wrap.classList.contains('side-open')) wrap.classList.remove('side-open'); else close();
        return;
      }
      if (/INPUT|TEXTAREA/.test(tag)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); var qn = nextOf(cur); if (qn != null) go(qn); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); var qp = prevOf(cur); if (qp != null) go(qp); }
    }
    function onPop() { close(true); }
    function onHash() { close(true); }
    function close(fromNav) {
      if (closed) return; closed = true;
      document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('popstate', onPop); window.removeEventListener('hashchange', onHash);
      if (tick) { clearInterval(tick); tick = null; }
      if (actx) { try { actx.close(); } catch (e) {} actx = null; }
      if (wake) { try { wake.release(); } catch (e) {} wake = null; }
      wrap.remove(); document.body.classList.remove('no-scroll');
      if (!fromNav) { try { if (history.state && history.state.soin) history.back(); } catch (e) {} }
      if (o.onClose) o.onClose();
      if (opener && opener.focus) try { opener.focus(); } catch (e) {}
    }

    var topbar = el('header', { class: 'soin-top' }, [
      el('button', { class: 'soin-quit', type: 'button', 'aria-label': 'Quitter le mode soin', onclick: function () { close(); } }, [icon('close', 22, '2.4')]),
      el('div', { class: 'soin-title' }, [el('small', { text: 'Mode soin' }), el('strong', { text: p.titre })]),
      addB,
      el('button', { class: 'soin-listbtn', type: 'button', onclick: function () { wrap.classList.add('side-open'); } }, [icon('list', 20, '2'), el('span', { text: 'Étapes' })])
    ]);
    var prog = el('div', { class: 'soin-prog' }, [segsBox, el('div', { class: 'soin-proglbl' }, [progLbl, progRight]), varBar]);
    var nav = el('footer', { class: 'soin-nav' }, [prevB, nextB]);
    wrap.appendChild(topbar); wrap.appendChild(prog);
    wrap.appendChild(el('div', { class: 'soin-body' }, [side, main]));
    wrap.appendChild(dock); wrap.appendChild(nav); wrap.appendChild(scrim);
    buildSegs(); buildSide(); build();
    document.body.appendChild(wrap); document.body.classList.add('no-scroll');
    document.addEventListener('keydown', onKey); document.addEventListener('visibilitychange', onVis);
    try { history.pushState({ soin: 1 }, '', location.href); } catch (e) {}
    window.addEventListener('popstate', onPop); window.addEventListener('hashchange', onHash);
    lock();
    var f = wrap.querySelector('.soin-act'); if (f && f.focus) try { f.focus({ preventScroll: true }); } catch (e) {}
  }


  function openPrep(d, p) {
    var key = 'prep:' + d.id + ':' + p.id;
    var checked = load(key, {});
    var ch = varOpts(p) ? load(varKey(d, p), null) : null;
    var stepsWith = (p.etapes || []).map(function (st, i) { return { i: i, lab: stepLabel(st.titre, i), items: stepIn(p, st, ch) ? mats(st.materiel, ch) : [] }; }).filter(function (x) { return x.items.length; });
    var general = mats(p.materiel, ch);
    var mode = stepsWith.length ? 'steps' : 'gen', sel = null;
    var opener = document.activeElement;
    var wrap = el('div', { class: 'sheet-wrap' });
    var sheet = el('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Préparer la séance' });
    wrap.appendChild(sheet);
    function k(t) { return norm(plain(t)); }
    function visibleGroups() {
      if (mode === 'gen') return [{ title: null, items: general }];
      return stepsWith.filter(function (x) { return sel == null || sel === x.i; }).map(function (x) { return { title: (x.lab.kind ? x.lab.kind + ' ' + x.lab.n + ' · ' : '') + x.lab.title, items: x.items }; });
    }
    function uniqueKeys(groups) {
      var seen = {}, out = [];
      groups.forEach(function (g) { g.items.forEach(function (t) { var kk = k(t); if (!seen[kk]) { seen[kk] = 1; out.push(kk); } }); });
      return out;
    }
    function close() {
      document.removeEventListener('keydown', onKey); wrap.remove(); document.body.classList.remove('no-scroll');
      if (opener && opener.focus) try { opener.focus(); } catch (e) {}
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = sheet.querySelectorAll('button,input,[tabindex]:not([tabindex="-1"])'); if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    function render(focusSel) {
      var groups = visibleGroups(), keys = uniqueKeys(groups);
      var n = keys.filter(function (kk) { return checked[kk]; }).length;
      sheet.textContent = '';
      var closeB = el('button', { class: 'icon-btn sheet-x', type: 'button', 'aria-label': 'Fermer', onclick: close }, [icon('close', 20)]);
      sheet.appendChild(el('div', { class: 'sheet-head' }, [el('div', null, [el('h2', { text: 'Préparer la séance' }), el('p', { class: 'muted', text: p.titre })]), closeB]));
      var body = el('div', { class: 'sheet-body' });
      if (stepsWith.length && general.length) {
        var tabs = el('div', { class: 'seg', role: 'tablist' });
        [['steps', 'Par séance'], ['gen', 'Liste générale']].forEach(function (t) {
          tabs.appendChild(el('button', { type: 'button', role: 'tab', class: mode === t[0] ? 'on' : '', 'aria-selected': mode === t[0] ? 'true' : 'false', text: t[1], onclick: function () { mode = t[0]; render('seg'); } }));
        });
        body.appendChild(tabs);
      }
      if (mode === 'steps' && stepsWith.length > 1) {
        var chips = el('div', { class: 'pchips' });
        chips.appendChild(el('button', { type: 'button', class: 'pchip' + (sel == null ? ' on' : ''), text: 'Tout', onclick: function () { sel = null; render('chip'); } }));
        stepsWith.forEach(function (x) {
          chips.appendChild(el('button', { type: 'button', class: 'pchip' + (sel === x.i ? ' on' : ''), text: x.lab.kind ? x.lab.kind + ' ' + x.lab.n : String(x.lab.n), title: x.lab.title, onclick: function () { sel = x.i; render('chip'); } }));
        });
        body.appendChild(chips);
      }
      var prog = el('div', { class: 'prep-prog' }, [el('strong', { text: n + ' / ' + keys.length + ' prêts' }), el('div', { class: 'bar' }, [el('i', { style: 'transform:scaleX(' + (keys.length ? n / keys.length : 0) + ')' })])]);
      body.appendChild(prog);
      if (n === keys.length && keys.length) body.appendChild(el('p', { class: 'prep-done', text: 'Tout est prêt. Bonne séance !' }));
      groups.forEach(function (g) {
        var box = el('div', { class: 'prep-group' });
        if (g.title) box.appendChild(el('h3', { text: g.title }));
        var list = el('ul', { class: 'prep-list' });
        g.items.forEach(function (t) {
          var kk = k(t), id = 'pp' + Math.random().toString(36).slice(2, 8);
          var cb = el('input', { type: 'checkbox', id: id });
          cb.checked = !!checked[kk];
          cb.addEventListener('change', function () { if (cb.checked) checked[kk] = true; else delete checked[kk]; save(key, checked); render('cb:' + kk); });
          list.appendChild(el('li', { class: checked[kk] ? 'on' : '' }, [el('label', { 'for': id }, [cb, el('div', { class: 'prep-t' }, [richParts(t)])])]));
        });
        box.appendChild(list); body.appendChild(box);
      });
      if (!keys.length) body.appendChild(el('p', { class: 'muted', text: 'Aucun matériel renseigné pour cette fiche.' }));
      sheet.appendChild(body);
      var copyB = el('button', { class: 'btn', type: 'button', onclick: function () {
        var lines = [p.titre];
        groups.forEach(function (g) { if (g.title) lines.push('', g.title); g.items.forEach(function (t) { lines.push((checked[k(t)] ? '[x] ' : '[ ] ') + plain(t)); }); });
        var txt = lines.join('\n');
        var ok = function () { copyB.lastChild.textContent = 'Copié'; setTimeout(function () { copyB.lastChild.textContent = 'Copier la liste'; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, function () { prompt('Copiez la liste :', txt); }); else prompt('Copiez la liste :', txt);
      } }, [icon('link', 16), el('span', { text: 'Copier la liste' })]);
      sheet.appendChild(el('div', { class: 'sheet-foot' }, [
        el('button', { class: 'btn', type: 'button', text: 'Tout cocher', onclick: function () { keys.forEach(function (kk) { checked[kk] = true; }); save(key, checked); render('foot'); } }),
        el('button', { class: 'btn', type: 'button', text: 'Réinitialiser', onclick: function () { keys.forEach(function (kk) { delete checked[kk]; }); save(key, checked); render('foot'); } }),
        copyB,
        el('button', { class: 'btn primary', type: 'button', text: 'Fermer', onclick: close })
      ]));
      var target = null, keepScroll = false;
      if (focusSel && focusSel.slice(0, 3) === 'cb:') {
        var want = focusSel.slice(3), boxes = sheet.querySelectorAll('.prep-list input'), gi = 0;
        groups.forEach(function (g) { g.items.forEach(function (t) { if (!target && k(t) === want) target = boxes[gi]; gi++; }); });
        keepScroll = true;
      }
      else if (focusSel === 'seg') target = sheet.querySelector('.seg .on');
      else if (focusSel === 'chip') target = sheet.querySelector('.pchip.on');
      else if (focusSel === 'foot') target = sheet.querySelector('.sheet-foot .btn');
      else target = sheet.querySelector('.sheet-x');
      if (target) try { target.focus({ preventScroll: keepScroll }); } catch (e) {}
    }
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    document.body.appendChild(wrap);
    render();
  }

  // --- recherche ---
  function highlight(text, terms) {
    var frag = document.createDocumentFragment();
    if (!terms.length) { frag.appendChild(document.createTextNode(text)); return frag; }
    var nt = norm(text), ranges = [];
    terms.forEach(function (t) { var i = -1; while ((i = nt.indexOf(t, i + 1)) !== -1) ranges.push([i, i + t.length]); });
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var pos = 0;
    ranges.forEach(function (r) {
      if (r[0] < pos) return;
      frag.appendChild(document.createTextNode(text.slice(pos, r[0]))); frag.appendChild(el('mark', { text: text.slice(r[0], r[1]) })); pos = r[1];
    });
    frag.appendChild(document.createTextNode(text.slice(pos)));
    return frag;
  }
  function search(query) {
    var terms = norm(query).split(/\s+/).filter(Boolean), hits = [];
    ALL.forEach(function (p) {
      if (!terms.every(function (t) { return p._hay.indexOf(t) !== -1; })) return;
      var tn = norm(p.titre), score = terms.reduce(function (s, t) { return s + (tn.indexOf(t) !== -1 ? 4 : 0) + (norm(p._d.nom).indexOf(t) !== -1 ? 1 : 0) + (norm(p.resume).indexOf(t) !== -1 ? 1 : 0); }, 0);
      hits.push({ p: p, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    return { terms: terms, hits: hits };
  }
  function renderSearch(query) {
    setTitle('Recherche : ' + query); setDisc(null); refreshChrome(null, null);
    var r = search(query), frag = document.createDocumentFragment();
    frag.appendChild(band({ cls: 'band-slim', crumbs: [{ href: '#/', label: 'Accueil' }, { label: 'Recherche' }], kicker: plural(r.hits.length, 'protocole trouvé', 'protocoles trouvés'), title: 'Résultats pour « ' + query + ' »' }));
    var rw = el('div', { class: 'wrap' }); frag.appendChild(rw);
    if (!r.hits.length) rw.appendChild(el('div', { class: 'empty', text: 'Aucun protocole ne correspond. Essayez un autre terme (ex. « digue », « empreinte », « sondage »).' }));
    var list = el('div', { class: 'plist', style: 'margin-top:16px' });
    r.hits.forEach(function (h) {
      var p = h.p;
      var a = el('a', { class: 'pcard', href: '#/' + p._d.id + '/' + p.id, style: colorStyle(p._d) }, [
        el('span', { class: 'disc', text: p._d.nom }), el('h3', null, [highlight(p.titre, r.terms)]), el('p', null, [highlight(p.resume, r.terms)]), cardChips(p)
      ]);
      var f = favButton(p); f.classList.add('fav'); a.appendChild(f); list.appendChild(a);
    });
    rw.appendChild(list); mount(frag, true);
  }

  // suggestions instantanées
  var sugIndex = -1;
  function closeSuggest() { $suggest.hidden = true; $suggest.textContent = ''; sugIndex = -1; }
  function showSuggest(v) {
    var r = search(v); $suggest.textContent = '';
    if (!r.hits.length) { $suggest.appendChild(el('div', { class: 'empty', style: 'padding:16px', text: 'Aucun résultat' })); $suggest.hidden = false; return; }
    r.hits.slice(0, 6).forEach(function (h) {
      $suggest.appendChild(el('a', { href: '#/' + h.p._d.id + '/' + h.p.id, role: 'option', style: colorStyle(h.p._d), onclick: closeSuggest }, [
        el('span', { class: 'dot' }), el('span', null, [highlight(h.p.titre, r.terms), el('small', { text: h.p._d.nom })])
      ]));
    });
    if (r.hits.length > 6) $suggest.appendChild(el('a', { class: 'all', href: '#/recherche/' + encodeURIComponent(v), onclick: closeSuggest, text: 'Voir les ' + r.hits.length + ' résultats' }));
    $suggest.hidden = false; sugIndex = -1;
  }

  // --- favoris ---
  function renderFavs() {
    setTitle('Favoris'); setDisc(null); refreshChrome(null, null);
    var frag = document.createDocumentFragment();
    var list = favs.map(byKey).filter(Boolean);
    frag.appendChild(band({ cls: 'band-slim', crumbs: [{ href: '#/', label: 'Accueil' }, { label: 'Favoris' }], kicker: plural(list.length, 'fiche'), title: 'Favoris' }));
    if (!list.length) frag.appendChild(el('div', { class: 'empty', text: 'Aucun favori pour le moment. Touchez l\'étoile d\'une fiche pour l\'ajouter ici.' }));
    var g = el('div', { class: 'plist' }); list.forEach(function (p) { g.appendChild(protoCard(p, true)); });
    var cw2 = el('div', { class: 'wrap' }, [list.length ? null : frag.lastChild, g]); frag.appendChild(cw2); mount(frag, true);
  }

  // --- matériaux du service ---
  var MAT_TOTAL = window.MATERIAUX ? window.MATERIAUX.sections.reduce(function (n, x) { return n + x.produits.length; }, 0) : 0;
  function matBlock(cls, titre, items) {
    return items && items.length ? el('div', { class: 'mblk ' + cls }, [el('h3', { text: titre }), ul(items)]) : null;
  }
  function matCard(p) {
    var src = p.src && p.src.length ? el('p', { class: 'msrc' }, [document.createTextNode('Source : ')].concat(p.src.reduce(function (acc2, x, i) {
      if (i) acc2.push(document.createTextNode(' · '));
      acc2.push(x.u === '#/materiaux' ? document.createTextNode(x.t) : /^https?:/.test(x.u) ? el('a', { href: x.u, target: '_blank', rel: 'noopener noreferrer', text: x.t }) : el('a', { href: x.u, text: x.t }));
      return acc2;
    }, []))) : null;
    var im = window.MATERIAUX_IMG && window.MATERIAUX_IMG[p.id];
    var fig = im ? el('figure', { class: 'mfig' }, [
      el('img', { src: im.f, alt: 'Photo : ' + p.nom.replace(/\*\*/g, ''), loading: 'lazy', width: '180', height: '180' }),
      im.credit ? el('figcaption', null, [document.createTextNode((im.note ? im.note + ' ' : '') + 'Image : ' + im.credit + (im.page ? ' · ' : '')), im.page ? el('a', { href: im.page, target: '_blank', rel: 'noopener noreferrer', text: 'page du produit' }) : null]) : null
    ]) : null;
    var body = el('div', null, [fig, el('p', { class: 'mtype', text: p.type }), matBlock('m-ind', 'Indications', p.ind), matBlock('m-ci', 'Contre-indications et précautions', p.ci), matBlock('m-met', 'Méthode d\'utilisation', p.met), matBlock('m-ret', 'À retenir', p.ret), src]);
    var d = acc('mat-' + p.id, p.nom.replace(/\*\*/g, ''), body, { open: false, icon: 'box', cls: 'mat-acc' });
    d.firstChild.insertBefore(el('span', { class: 'mtype-s', text: p.type.replace(/\s*\(.*$/, '') }), d.firstChild.lastChild);
    if (im && im.f) { var ico = d.querySelector('.acc-ico'); if (ico) { ico.textContent = ''; ico.appendChild(el('img', { src: im.f, alt: '', loading: 'lazy', width: '56', height: '56' })); } }
    d._hay = plain([p.nom, p.type, (p.ind || []).join(' '), (p.ci || []).join(' '), (p.met || []).join(' '), (p.ret || []).join(' ')].join(' ')).toLowerCase();
    return d;
  }
  function renderMateriaux() {
    setTitle('Matériaux'); setDisc(null); refreshChrome(null, null);
    var M = window.MATERIAUX; if (!M) return renderNotFound();
    var frag = document.createDocumentFragment();
    var q = el('input', { type: 'search', class: 'mat-search', placeholder: 'Filtrer : produit ou usage…', 'aria-label': 'Filtrer les matériaux' });
    var body = document.createDocumentFragment();
    frag.appendChild(band({ cls: 'band-mat', art: discIco('materiaux'), crumbs: [{ href: '#/', label: 'Accueil' }, { label: 'Matériaux' }], kicker: plural(MAT_TOTAL, 'produit'), title: 'Matériaux du service', extra: [el('p', { class: 'band-sub', text: 'Indications, contre-indications, méthode d\'utilisation et choix selon la situation, d\'après les notices des fabricants. Vérifier la notice du lot et faire valider par l\'encadrant.' }), q] }));

    var catLabel = { provisoires: 'Provisoires, scellement et résines', restauration: 'Protection pulpaire, verres ionomères et restauration', endo: 'Endodontie', prothese: 'Prothèse amovible', prevention: 'Prévention et prophylaxie' };
    var choix = el('div', { class: 'mchoix' }), choixCards = [];
    M.choix.forEach(function (c) {
      var card = el('div', { class: 'mc' }, [el('h3', { text: c.t }), el('ul', null, c.l.map(function (t) { return el('li', null, [rich(t)]); }))]);
      card._cat = c.cat; choixCards.push(card); choix.appendChild(card);
    });
    var choixAcc = acc('mat-choix', 'Quel matériau dans quelle situation ?', choix, { open: false, icon: 'list', cls: 'sec-blue', count: M.choix.length });

    // menu des catégories
    var curCat = 'all', menu = el('nav', { class: 'mat-menu', 'aria-label': 'Catégories de matériaux' }), menuBtns = [];
    function addTab(id, label, n) {
      var b = el('button', { type: 'button', class: 'mat-tab' + (id === 'all' ? ' on' : ''), 'aria-pressed': id === 'all' ? 'true' : 'false' }, [el('span', { text: label }), el('span', { class: 'n', text: String(n) })]);
      b._id = id; b.addEventListener('click', function () { curCat = id; apply(); }); menuBtns.push(b); menu.appendChild(b);
    }
    addTab('all', 'Tout', MAT_TOTAL);
    M.sections.forEach(function (sec) { addTab(sec.id, catLabel[sec.id] || sec.titre, sec.produits.length); });
    body.appendChild(menu);
    body.appendChild(choixAcc);

    var groups = [];
    M.sections.forEach(function (sec) {
      var head = el('div', { class: 'section-title mat-sec', id: 'mat-sec-' + sec.id }, [el('h2', { text: catLabel[sec.id] || sec.titre })]);
      var cards = sec.produits.map(matCard), grid = el('div', { class: 'mat-grid' });
      body.appendChild(head); cards.forEach(function (c) { grid.appendChild(c); }); body.appendChild(grid);
      groups.push({ id: sec.id, head: head, cards: cards, grid: grid });
    });
    var none = el('div', { class: 'empty', text: 'Aucun produit ne correspond.', hidden: 'hidden' });
    body.appendChild(none);
    function apply() {
      var v = q.value.trim().toLowerCase(), any = false;
      menuBtns.forEach(function (b) { var on = b._id === curCat; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      var nChoix = 0;
      choixCards.forEach(function (c) { var ok = curCat === 'all' || c._cat === curCat; c.hidden = !ok; if (ok) nChoix++; });
      choixAcc.hidden = !!v || !nChoix;
      var cn = choixAcc.querySelector('.cnt'); if (cn) cn.textContent = String(nChoix);
      groups.forEach(function (g) {
        var n = 0, inCat = curCat === 'all' || curCat === g.id;
        g.cards.forEach(function (c) { var ok = inCat && (!v || c._hay.indexOf(v) >= 0); c.hidden = !ok; if (ok) n++; if (v && ok) c.setAttribute('open', ''); });
        g.head.hidden = !n; g.grid.hidden = !n; any = any || n > 0;
      });
      none.hidden = any || !v;
    }
    q.addEventListener('input', function () { if (q.value.trim()) curCat = 'all'; apply(); });
    frag.appendChild(el('div', { class: 'wrap' }, [body])); mount(frag, true);
  }

  // ---------- animation pas à pas (essai : avulsion dentaire simple) ----------
  var ANIMS = {
    avulsion: {
      titre: 'Avulsion dentaire simple', fiche: '#/chirurgie/avulsion-simple', fn: 'renderAvulsion3D', fichier: 'js/vendor/avulsion3d.js', repli: 'renderAvulsionAnim',
      lead: 'Les temps de l\'avulsion, en 3D : tournez la scène avec le doigt ou la souris, avancez à votre rythme ou lancez la lecture automatique.',
      carte: 'Les temps de l\'acte en 3D, à faire tourner : anesthésie, luxation, extraction, suture'
    },
    sagesse: {
      titre: 'Avulsion d\'une dent de sagesse incluse', fiche: '#/chirurgie/troisieme-molaire', fn: 'renderSagesse3D', fichier: 'js/vendor/sagesse3d.js',
      lead: 'Du tracé d\'incision au point de cerclage, en 3D : lambeau, ostéotomie, avulsion et sutures. Tournez la scène avec le doigt ou la souris.',
      carte: 'Dent incluse en 3D : incision, lambeau, ostéotomie, sortie de la dent, sutures'
    }
  };
  function renderAnim(id) {
    var an = ANIMS[id] || (!id && ANIMS.avulsion); if (!an) return renderNotFound();
    setTitle('Animation : ' + an.titre.toLowerCase()); setDisc(null); refreshChrome(null, null);
    var wrap = el('div', { class: 'wrap av-page' });
    wrap.appendChild(crumbs([{ href: '#/', label: 'Accueil' }, { href: an.fiche, label: an.titre }, { label: 'Animation' }]));
    wrap.appendChild(el('h1', { class: 'pt-h1', text: an.titre + ', pas à pas' }));
    wrap.appendChild(el('p', { class: 'pt-lead', text: an.lead }));
    var host = el('div', { class: 'av' });
    wrap.appendChild(host);
    wrap.appendChild(el('p', null, [el('a', { class: 'btn', href: an.fiche }, [icon('book', 18), el('span', { text: 'Voir la fiche complète' })])]));
    // version 3D chargée à la demande ; sinon repli sur le schéma 2D quand il existe
    function fallback() {
      host.textContent = '';
      if (an.repli && window[an.repli]) window[an.repli](host);
      else host.appendChild(el('p', { class: 'av-loading', text: 'La 3D ne peut pas s\'afficher sur cet appareil. La fiche complète détaille les étapes.' }));
    }
    function start3d() { var ok = false; try { ok = window[an.fn](host); } catch (e) { console.error(e); } if (!ok) fallback(); }
    if (window[an.fn]) start3d();
    else {
      host.appendChild(el('p', { class: 'av-loading', text: 'Chargement de la 3D…' }));
      var me = document.querySelector('script[src^="js/app.js"]'), ver = me && /\?.*/.exec(me.getAttribute('src'));
      var sc = document.createElement('script'); sc.src = an.fichier + (ver ? ver[0] : '');
      sc.onload = function () { host.textContent = ''; start3d(); };
      sc.onerror = fallback;
      document.head.appendChild(sc);
    }
    mount(wrap);
  }

  // Imprimer : window.print() ne fait rien dans une application installée sur l'écran d'accueil d'un iPad ou iPhone.
  // Dans ce cas (et en bouton secondaire ailleurs), on fabrique un PDF et on l'ouvre dans la feuille de partage.
  function printButtons(makePdf, filename, title) {
    function pdf(msgEl) {
      try { var how = window.MiniPDF.deliver(makePdf(), filename, title); if (msgEl) msgEl.textContent = how === 'share' ? '' : 'PDF téléchargé.'; }
      catch (e) { console.error(e); if (msgEl) msgEl.textContent = 'Impossible de créer le PDF.'; else alert('Impossible de créer le PDF.'); }
    }
    var out = [];
    if (window.MiniPDF && window.MiniPDF.needsPdf()) {
      out.push(el('button', { class: 'btn primary', type: 'button', onclick: function () { pdf(); } }, [icon('print', 18), el('span', { text: 'Imprimer / enregistrer en PDF' })]));
    } else {
      out.push(el('button', { class: 'btn primary', type: 'button', onclick: function () { window.print(); } }, [icon('print', 18), el('span', { text: 'Imprimer' })]));
      if (window.MiniPDF) out.push(el('button', { class: 'btn', type: 'button', onclick: function () { pdf(); } }, [icon('link', 18), el('span', { text: 'Télécharger le PDF' })]));
    }
    return out;
  }

  // ---------- aide à la rédaction du certificat médical initial (traumatologie) ----------
  function renderCMI() {
    var K = window.CMI; if (!K) return renderNotFound();
    setTitle('Certificat médical initial'); setDisc(null); refreshChrome(null, null);
    var saved = load('cmi:praticien', {});
    function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function nowT() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    // Les données du patient restent en mémoire de la page : rien n'est enregistré, sauf le nom du praticien et de l'établissement.
    var S = { prat: saved.prat || '', qual: saved.qual != null ? saved.qual : 'chirurgien-dentiste', etab: saved.etab != null ? saved.etab : ((window.CONSEILS && window.CONSEILS.etablissementDefaut) || ''), ville: saved.ville || '',
      dexam: today(), hexam: nowT(), civ: '', nom: '', ddn: '', rep: '', repq: '', accomp: '',
      dtrauma: '', htrauma: '', lieu: '', meca: '', recit: '', dol: '', soinsAvant: '', teta: '',
      neuro: {}, neuroNote: '', face: [], faceNormal: false, faceNote: '',
      mous: [], mousNormal: false, dents: [{}], autresSaines: false, alv: '',
      radios: [], radioRes: '', photos: '', soins: [], soinsNote: '', suivi: true, suiviNote: '', reserves: [], itt: '' };
    var step = 0;
    var STEPS = ['Le patient', 'Les circonstances', 'État général', 'Bouche et dents', 'Examens et soins', 'Pronostic', 'Certificat'];

    function persistPrat() { save('cmi:praticien', { prat: S.prat, qual: S.qual, etab: S.etab, ville: S.ville }); }
    function inp(o, k, type, ph, onch) {
      var i = el('input', { type: type || 'text', value: o[k] || '', placeholder: ph || '' });
      i.addEventListener('input', function () { o[k] = i.value; if (onch) onch(); });
      return i;
    }
    function ta(o, k, ph, rows) {
      var t = el('textarea', { rows: rows || 3, placeholder: ph || '' }); t.value = o[k] || '';
      t.addEventListener('input', function () { o[k] = t.value; });
      return t;
    }
    function sel(o, k, options, ph, onch) {
      var s = el('select', null, [el('option', { value: '', text: ph || 'Choisir…' })].concat(options.map(function (x) { return el('option', { value: x, text: x }); })));
      s.value = o[k] || '';
      s.addEventListener('change', function () { o[k] = s.value; if (onch) onch(); });
      return s;
    }
    function chips(o, k, options, multi, onch) {
      var box = el('div', { class: 'cmi-chips', role: multi ? 'group' : 'radiogroup' });
      function paint() {
        Array.prototype.forEach.call(box.children, function (b, i) {
          var on = multi ? (o[k] || []).indexOf(options[i]) >= 0 : o[k] === options[i];
          b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      options.forEach(function (x) {
        box.appendChild(el('button', { type: 'button', class: 'cmi-chip', text: x, onclick: function () {
          if (multi) { var a = o[k] || (o[k] = []), j = a.indexOf(x); if (j >= 0) a.splice(j, 1); else a.push(x); }
          else o[k] = (o[k] === x) ? '' : x;
          paint(); if (onch) onch();
        } }));
      });
      paint(); return box;
    }
    function q(label, control, hint, cls) {
      return el('div', { class: 'cmi-q' + (cls ? ' ' + cls : '') }, [el('span', { class: 'cmi-ql', text: label }), control, hint ? el('small', { text: hint }) : null]);
    }
    function check(o, k, label, onch) {
      var cb = el('input', { type: 'checkbox' }); cb.checked = !!o[k];
      cb.addEventListener('change', function () { o[k] = cb.checked; if (onch) onch(); });
      return el('label', { class: 'cmi-check' }, [cb, el('span', { text: label })]);
    }

    function fold(title, body, open, count) {
      var d = el('details', { class: 'cmi-fold' }, [el('summary', null, [el('span', { class: 'cmi-ft', text: title }), count != null ? el('span', { class: 'cnt', text: String(count) }) : null, el('span', { class: 'chev' }, [icon('chev', 18)])]), el('div', { class: 'cmi-fb' }, [body])]);
      if (open) d.setAttribute('open', '');
      return d;
    }
    // ---- calculs ----
    function age() {
      if (!S.ddn) return null;
      var b = new Date(S.ddn), e = new Date(S.dexam || today()); if (isNaN(b) || isNaN(e)) return null;
      var m = (e.getFullYear() - b.getFullYear()) * 12 + e.getMonth() - b.getMonth() - (e.getDate() < b.getDate() ? 1 : 0);
      if (m < 0) return null; return { y: Math.floor(m / 12), m: m % 12 };
    }
    function ageTxt() { var a = age(); if (!a) return ''; if (a.y < 3) return a.y ? a.y + ' an' + (a.y > 1 ? 's' : '') + (a.m ? ' et ' + a.m + ' mois' : '') : a.m + ' mois'; return a.y + ' ans'; }
    function minor() { var a = age(); return !!a && a.y < 18; }
    function fr(d) { if (!d) return ''; var p = d.split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : d; }
    function dentition(n) { n = String(n || '').trim(); if (!/^[1-8][1-8]$/.test(n)) return ''; return +n.charAt(0) >= 5 ? 'temporaire' : 'permanente'; }
    function lc(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
    function uc(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
    function list(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : (a[0] || ''); }

    // ---- les étapes (questions) ----
    function stepPatient() {
      var f = el('div', { class: 'cmi-grid' });
      var civ = q('Le patient est… ?', chips(S, 'civ', ['Monsieur', 'Madame', 'L\'enfant'], false));
      var nom = q('Nom et prénom du patient ?', inp(S, 'nom', 'text', 'NOM Prénom'));
      var ddn = q('Date de naissance ?', inp(S, 'ddn', 'date', '', function () { refreshAge(); }));
      var agel = el('div', { class: 'cmi-age' });
      var repBox = el('div', { class: 'cmi-grid cmi-rep' });
      repBox.appendChild(q('Qui est le représentant légal présent ?', inp(S, 'rep', 'text', 'NOM Prénom')));
      repBox.appendChild(q('Quel lien avec le patient ?', chips(S, 'repq', ['père', 'mère', 'tuteur ou tutrice', 'autre'], false)));
      var acc2 = q('Qui accompagne le patient ? (facultatif)', inp(S, 'accomp', 'text', 'ex. son conjoint'));
      function refreshAge() { var t = ageTxt(); agel.textContent = t ? 'Âge à la date de l\'examen : ' + t + (minor() ? ' (mineur : représentant légal à indiquer)' : '') : ''; repBox.hidden = !minor(); acc2.hidden = minor(); }
      f.appendChild(civ); f.appendChild(nom); f.appendChild(ddn); f.appendChild(agel);
      refreshAge();
      var pr = el('div', { class: 'cmi-grid' });
      pr.appendChild(q('Quel praticien signe ?', inp(S, 'prat', 'text', 'Dr …', persistPrat), 'Mémorisé sur cet appareil uniquement, avec les trois champs suivants.'));
      pr.appendChild(q('Sa qualité ?', inp(S, 'qual', 'text', 'ex. chirurgien-dentiste, interne', persistPrat)));
      pr.appendChild(q('Établissement ?', inp(S, 'etab', 'text', '', persistPrat)));
      pr.appendChild(q('Fait à (ville) ?', inp(S, 'ville', 'text', 'Dijon', persistPrat)));
      pr.appendChild(q('Date de l\'examen ?', inp(S, 'dexam', 'date', '', function () { refreshAge(); })));
      pr.appendChild(q('Heure de l\'examen ?', inp(S, 'hexam', 'time')));
      return el('div', null, [f, repBox, acc2, fold('Praticien, établissement, date et heure (pré-remplis)', pr, !S.prat)]);
    }
    function stepCirc() {
      var w = el('div');
      var f = el('div', { class: 'cmi-grid' });
      f.appendChild(q('Quand le traumatisme a-t-il eu lieu ?', inp(S, 'dtrauma', 'date')));
      f.appendChild(q('À quelle heure environ ?', inp(S, 'htrauma', 'time')));
      w.appendChild(f);
      w.appendChild(q('Quel mécanisme est rapporté ?', chips(S, 'meca', K.mecanismes, false)));
      w.appendChild(q('Que raconte le patient (ou son représentant) ? Avec ses mots.', ta(S, 'recit', 'ex. « Il est tombé de vélo ce matin et s\'est cogné la bouche sur le trottoir. »', 3), 'Cité entre guillemets. Écrire ce qui est dit, sans l\'interpréter ni conclure sur le rôle d\'un tiers.'));
      w.appendChild(q('De quoi se plaint-il ? (doléances)', ta(S, 'dol', 'ex. « Douleur à la dent de devant, ne peut pas mordre. »', 2)));
      var more = el('div');
      more.appendChild(q('Où ?', inp(S, 'lieu', 'text', 'ex. à domicile, à l\'école, dans la rue')));
      more.appendChild(q('Des soins ont-ils été faits avant la consultation ?', inp(S, 'soinsAvant', 'text', 'ex. dent remise en place par les parents, aucun'), 'Déclaration, pas constatation.'));
      more.appendChild(q('Vaccination antitétanique ?', chips(S, 'teta', ['À jour', 'Non à jour', 'Ne sait pas'], false), 'Utile si une plaie ou une terre souillée est en cause.'));
      w.appendChild(fold('Lieu, soins déjà faits, tétanos', more, false));
      return w;
    }
    function stepGeneral() {
      var w = el('div');
      w.appendChild(el('p', { class: 'cmi-note', text: 'Avant les dents : repérer un traumatisme crânien ou facial qui demanderait un avis médical.' }));
      var alert = el('div', { class: 'pt-warn', role: 'note', hidden: 'hidden' }, [icon('warn', 18), el('span', { text: 'Un signe est positif : éliminer un traumatisme crânien avant tout soin non urgent (avis médical, urgences). Le noter dans le certificat.' })]);
      function chk() { alert.hidden = !K.signesNeuro.some(function (x) { return S.neuro[x] === 'Oui'; }); }
      var rows = el('div', { class: 'cmi-rows' });
      function drawRows() {
        rows.textContent = '';
        K.signesNeuro.forEach(function (x) {
          rows.appendChild(el('div', { class: 'cmi-row' }, [el('span', { class: 'cmi-ql', text: x + ' ?' }), chips(S.neuro, x, ['Non', 'Oui', 'Ne sait pas'], false, chk)]));
        });
      }
      drawRows();
      w.appendChild(el('button', { type: 'button', class: 'btn cmi-quick', onclick: function () { K.signesNeuro.forEach(function (x) { S.neuro[x] = 'Non'; }); drawRows(); chk(); } }, [icon('check', 16, '2.4'), el('span', { text: 'Tout est négatif' })]));
      w.appendChild(rows); w.appendChild(alert); chk();
      w.appendChild(q('Précisions (durée, évolution) ?', inp(S, 'neuroNote', 'text')));
      var fb = el('div');
      fb.appendChild(q('Qu\'observe-t-on ?', chips(S, 'face', K.signesFace, true)));
      fb.appendChild(check(S, 'faceNormal', 'Examen cranio-facial sans particularité'));
      fb.appendChild(q('Précisions (siège, taille) ?', inp(S, 'faceNote', 'text', 'ex. plaie du menton de 1 cm')));
      w.appendChild(fold('Examen cranio-facial', fb, false));
      return w;
    }
    function stepBouche() {
      var w = el('div');
      // dents d'abord : c'est l'essentiel du certificat
      w.appendChild(el('h3', { class: 'cmi-h3 cmi-first', text: 'Dents atteintes' }));
      var dBox = el('div');
      var openIdx = 0;
      function lesionPick(d, onch) {
        var box = el('div', { class: 'cmi-pick' }), openG = -1;
        function paint() {
          box.textContent = '';
          if (d.lesion) {
            box.appendChild(el('div', { class: 'cmi-picked' }, [el('strong', { text: d.lesion }), el('button', { type: 'button', class: 'cmi-link', text: 'Changer', onclick: function () { d.lesion = ''; onch(); } })]));
            return;
          }
          var gb = el('div', { class: 'cmi-groups' });
          K.lesionGroupes.forEach(function (g, gi) {
            gb.appendChild(el('button', { type: 'button', class: 'cmi-group' + (openG === gi ? ' on' : ''), 'aria-expanded': openG === gi ? 'true' : 'false', onclick: function () { openG = openG === gi ? -1 : gi; paint(); } }, [el('span', { text: g.t }), el('span', { class: 'chev' }, [icon('chev', 16)])]));
          });
          box.appendChild(gb);
          if (openG >= 0) {
            var l = el('div', { class: 'cmi-opts' });
            K.lesionGroupes[openG].items.forEach(function (x) { l.appendChild(el('button', { type: 'button', class: 'cmi-chip', text: x, onclick: function () { d.lesion = x; onch(); } })); });
            box.appendChild(l);
          }
        }
        paint(); return box;
      }
      function typeOf(L) { var r = null; K.lesionGroupes.forEach(function (g, gi) { if (g.items.indexOf(L) >= 0) r = gi; }); return r; }
      function drawDents() {
        dBox.textContent = '';
        S.dents.forEach(function (d, i) {
          var det = el('details', { class: 'cmi-dent' });
          var title = el('span', { class: 'cmi-ft' }), badge = el('span', { class: 'cmi-badge' });
          det.appendChild(el('summary', null, [title, badge, el('span', { class: 'chev' }, [icon('chev', 18)])]));
          var body = el('div', { class: 'cmi-fb' });
          det.appendChild(body);
          if (i === openIdx) det.setAttribute('open', '');
          function paintDent() {
            var den = dentition(d.num), g = typeOf(d.lesion), perm = den !== 'temporaire';
            title.textContent = 'Dent ' + (d.num || '?') + (d.lesion ? ' · ' + d.lesion : '');
            badge.textContent = den ? den : ''; badge.hidden = !den;
            body.textContent = '';
            body.appendChild(q('Quelle dent ? (numéro FDI)', inp(d, 'num', 'text', 'ex. 11 ou 51', function () { var nd = dentition(d.num); title.textContent = 'Dent ' + (d.num || '?') + (d.lesion ? ' · ' + d.lesion : ''); badge.textContent = nd; badge.hidden = !nd; if (nd !== d._den) { d._den = nd; paintDent(); } }), 'Dents de lait : 51 à 85. Définitives : 11 à 48.', 'cmi-num'));
            body.appendChild(q('Quel diagnostic ?', lesionPick(d, paintDent)));
            if (!d.lesion) return;
            var specs = {
              mob: ['Mobilité ?', ['Normale', 'Augmentée']], depl: ['Déplacement ?', ['Aucun', 'Extrusion', 'Intrusion', 'Latéral', 'Dent absente']],
              saign: ['Saignement du sillon gingival ?', ['Non', 'Oui']], coul: ['Couleur ?', ['Normale', 'Modifiée (grise, jaune)']],
              perc: ['Percussion ?', ['Normale', 'Douloureuse', 'Son métallique']], froid: ['Test au froid ?', ['Positif', 'Négatif', 'Non testé']],
              stade: ['Stade radiculaire ?', ['Racine immature (apex ouvert)', 'Racine mature (apex fermé)', 'Non évalué']]
            };
            var main = g === 2 ? ['mob', 'depl', 'saign', 'perc', 'froid', 'stade'] : ['coul', 'perc', 'froid', 'stade'];
            var rest = Object.keys(specs).filter(function (k) { return main.indexOf(k) < 0; });
            function ok(k) { return !(k === 'froid' && den === 'temporaire') && !(k === 'stade' && den !== 'permanente'); }
            if (g !== 2 || d.lesion === 'Commotion') body.appendChild(el('button', { type: 'button', class: 'btn cmi-quick', onclick: function () { d.mob = 'Normale'; d.depl = 'Aucun'; d.saign = 'Non'; d.coul = 'Normale'; d.perc = d.perc || 'Normale'; paintDent(); } }, [icon('check', 16, '2.4'), el('span', { text: 'Dent stable, sans déplacement, couleur normale' })]));
            var grid = el('div', { class: 'cmi-grid' });
            main.filter(ok).forEach(function (k) { grid.appendChild(q(specs[k][0], chips(d, k, specs[k][1], false), k === 'froid' ? 'Dent permanente seulement.' : null)); });
            if (/Fracture/.test(d.lesion)) grid.appendChild(q('Fragment ?', chips(d, 'frag', ['Fragment conservé', 'Fragment non retrouvé'], false), 'Si non retrouvé : chercher dans la lèvre ou la joue (radiographie des tissus mous).'));
            if (/Expulsion/.test(d.lesion)) grid.appendChild(q('Conservation hors de la bouche ?', inp(d, 'milieu', 'text', 'ex. lait, 20 min'), 'Dent temporaire : on ne réimplante pas.'));
            body.appendChild(grid);
            var rg = el('div', { class: 'cmi-grid' });
            rest.filter(ok).forEach(function (k) { rg.appendChild(q(specs[k][0], chips(d, k, specs[k][1], false))); });
            rg.appendChild(q('Précisions (étendue, mm de déplacement…) ?', inp(d, 'note', 'text')));
            body.appendChild(fold('Autres signes et précisions', rg, !!(d.note || rest.some(function (k) { return d[k]; }))));
            if (S.dents.length > 1) body.appendChild(el('button', { type: 'button', class: 'cmi-del', onclick: function () { S.dents.splice(i, 1); openIdx = Math.max(0, i - 1); drawDents(); } }, [icon('close', 14, '2.4'), el('span', { text: 'Retirer cette dent' })]));
          }
          d._den = dentition(d.num);
          paintDent(); dBox.appendChild(det);
        });
      }
      drawDents();
      w.appendChild(dBox);
      w.appendChild(el('button', { type: 'button', class: 'btn', onclick: function () { S.dents.push({}); openIdx = S.dents.length - 1; drawDents(); } }, [el('span', { text: '+ Ajouter une dent' })]));
      w.appendChild(check(S, 'autresSaines', 'Les autres dents examinées ne présentent pas de lésion traumatique visible'));
      // tissus mous : repliés
      var mousBox = el('div');
      function drawMous() {
        mousBox.textContent = '';
        S.mous.forEach(function (m, i) {
          mousBox.appendChild(el('div', { class: 'cmi-card' }, [
            el('div', { class: 'cmi-grid' }, [q('Où ?', sel(m, 'siege', K.siegesMous)), q('Quelle lésion ?', sel(m, 'nature', K.naturesMous)), q('Taille, précisions ?', inp(m, 'note', 'text', 'ex. 8 mm, jusqu\'au plan musculaire'))]),
            el('button', { type: 'button', class: 'cmi-del', onclick: function () { S.mous.splice(i, 1); drawMous(); } }, [icon('close', 14, '2.4'), el('span', { text: 'Retirer' })])
          ]));
        });
      }
      drawMous();
      var mb = el('div', null, [check(S, 'mousNormal', 'Pas de lésion des tissus mous constatée'), mousBox, el('button', { type: 'button', class: 'btn', onclick: function () { S.mous.push({}); drawMous(); } }, [el('span', { text: '+ Ajouter une lésion' })])]);
      w.appendChild(fold('Tissus mous (lèvres, gencive, langue, joue)', mb, false));
      var ab = q('Fracture alvéolaire ou trouble de l\'occlusion suspectés ?', inp(S, 'alv', 'text', 'ex. mobilité d\'un bloc de 11 à 21, occlusion normale'));
      w.appendChild(fold('Os alvéolaire et occlusion', ab, false));
      return w;
    }
    function stepExams() {
      var w = el('div');
      w.appendChild(q('Quelles radiographies ont été faites ?', chips(S, 'radios', K.radios, true)));
      w.appendChild(q('Que montrent-elles ?', ta(S, 'radioRes', 'ex. fracture radiculaire du tiers moyen de 11, pas de lésion périapicale', 2)));
      w.appendChild(q('Des photographies ont-elles été prises ?', chips(S, 'photos', ['Oui', 'Non'], false), 'Fortement recommandées : état initial et valeur médico-légale.'));
      var sb = el('div');
      sb.appendChild(chips(S, 'soins', K.soins, true));
      sb.appendChild(q('Précisions sur les soins ?', ta(S, 'soinsNote', 'ex. contention souple 11-21 pour 2 semaines', 2)));
      w.appendChild(fold('Soins réalisés aujourd\'hui', sb, true));
      return w;
    }
    function stepPronostic() {
      var w = el('div');
      if (!S._resInit) { S._resInit = true; S.reserves = K.reserves.slice(); }
      w.appendChild(el('p', { class: 'cmi-note', text: 'Le certificat décrit l\'état initial et ne préjuge pas de l\'évolution. Les réserves sont pré-cochées : décochez celles qui ne s\'appliquent pas.' }));
      w.appendChild(check(S, 'suivi', 'Un suivi clinique et radiographique est prévu, selon le calendrier propre à chaque lésion'));
      w.appendChild(q('Précisions sur le suivi ?', inp(S, 'suiviNote', 'text', 'ex. prochain contrôle dans 1 semaine')));
      var rBox = el('div'), cnt;
      K.reserves.forEach(function (r) {
        var cb = el('input', { type: 'checkbox' }); cb.checked = S.reserves.indexOf(r) >= 0;
        cb.addEventListener('change', function () { var j2 = S.reserves.indexOf(r); if (cb.checked && j2 < 0) S.reserves.push(r); if (!cb.checked && j2 >= 0) S.reserves.splice(j2, 1); if (cnt) cnt.textContent = String(S.reserves.length); });
        rBox.appendChild(el('label', { class: 'cmi-check' }, [cb, el('span', { text: r })]));
      });
      var rf = fold('Réserves sur l\'évolution', rBox, false, S.reserves.length); cnt = rf.querySelector('.cnt');
      w.appendChild(rf);
      w.appendChild(fold('Incapacité (ITT), facultatif', q('Durée éventuelle ?', inp(S, 'itt', 'text', 'à ne remplir que si le praticien peut l\'évaluer'), 'L\'ITT relève avant tout du médecin : ne la mentionner que si vous êtes en mesure de l\'évaluer.'), false));
      return w;
    }

    // ---- le certificat ----
    function patientTxt() {
      var c = S.civ === 'L\'enfant' ? 'l\'enfant' : S.civ, t = (c ? c + ' ' : '') + (S.nom || '[nom du patient]');
      if (S.ddn) t += (S.civ === 'Monsieur' ? ', né le ' : S.civ === 'Madame' ? ', née le ' : ', né(e) le ') + fr(S.ddn) + (ageTxt() ? ' (' + ageTxt() + ')' : '');
      if (minor() && S.rep) t += ', accompagné(e) de ' + S.rep + ' (' + (S.repq ? S.repq + ', ' : '') + 'représentant légal)';
      else if (S.accomp) t += ', accompagné(e) de ' + S.accomp;
      return t;
    }
    function dentTxt(d) {
      var den = dentition(d.num), p = [];
      var head = 'Dent ' + (d.num || '[?]') + (den ? ' (' + den + ')' : '');
      if (d.lesion) p.push(lc(d.lesion));
      if (d.mob) p.push('mobilité ' + lc(d.mob));
      if (d.depl) p.push('déplacement : ' + lc(d.depl));
      if (d.saign) p.push('saignement du sillon gingival : ' + lc(d.saign));
      if (d.coul) p.push('couleur ' + lc(d.coul));
      if (d.perc) p.push('percussion ' + lc(d.perc));
      if (d.froid && den !== 'temporaire') p.push('test au froid ' + lc(d.froid));
      if (d.stade && den === 'permanente') p.push(lc(d.stade));
      if (d.frag && /Fracture/.test(d.lesion || '')) p.push(lc(d.frag));
      if (d.milieu && /Expulsion/.test(d.lesion || '')) p.push('conservation : ' + d.milieu);
      if (d.note) p.push(d.note);
      return head + ' : ' + (p.length ? p.join(' ; ') : '[à compléter]') + '.';
    }
    function quoted(t) { t = (t || '').trim().replace(/^[«"“]\s*/, '').replace(/\s*[»"”]$/, ''); return t ? '« ' + t + ' »' : ''; }
    function build() {
      var out = [], issues = [];
      var intro = 'Je soussigné(e) ' + (S.prat || '[praticien]') + (S.qual ? ', ' + S.qual : '') + (S.etab ? ', ' + S.etab : '') + ', certifie avoir examiné le ' + (fr(S.dexam) || '[date]') + (S.hexam ? ' à ' + S.hexam : '') + ' : ' + patientTxt() + '.';
      out.push({ p: [intro] });
      if (!S.prat) issues.push('Nom du praticien manquant.');
      if (!S.nom) issues.push('Identité du patient manquante.');
      if (!S.ddn) issues.push('Date de naissance manquante.');
      // circonstances
      var circ = [];
      var when = [S.dtrauma ? 'le ' + fr(S.dtrauma) : '', S.htrauma ? 'vers ' + S.htrauma : '', S.lieu ? 'lieu : ' + S.lieu : '', S.meca ? 'mécanisme : ' + lc(S.meca) : ''].filter(Boolean);
      if (when.length) circ.push('Le traumatisme est situé par le patient ' + (minor() ? '(ou son représentant) ' : '') + 'comme suit : ' + when.join(' ; ') + '.');
      if (S.recit.trim()) circ.push('Circonstances rapportées : ' + quoted(S.recit)); else issues.push('Circonstances (récit) non renseignées.');
      if (S.dol.trim()) circ.push('Doléances exprimées : ' + quoted(S.dol)); else issues.push('Doléances non renseignées.');
      if (S.soinsAvant.trim()) circ.push('Soins avant la consultation, selon les déclarations : ' + S.soinsAvant.trim() + '.');
      out.push({ h: 'Circonstances et doléances (déclarations)', p: circ });
      // état général
      var gen = [], ans = K.signesNeuro.filter(function (x) { return S.neuro[x]; });
      if (ans.length) gen.push('Interrogatoire : ' + ans.map(function (x) { return lc(x) + ' : ' + lc(S.neuro[x]); }).join(' ; ') + (S.neuroNote ? ' (' + S.neuroNote + ')' : '') + '.');
      if (S.teta) gen.push('Vaccination antitétanique : ' + lc(S.teta) + '.');
      var faceP = [];
      if (S.face.length) faceP.push('Examen cranio-facial : ' + lc(list(S.face)) + (S.faceNote ? ' (' + S.faceNote + ')' : '') + '.');
      else if (S.faceNormal) faceP.push('Examen cranio-facial sans particularité.' + (S.faceNote ? ' ' + S.faceNote + '.' : ''));
      else if (S.faceNote) faceP.push('Examen cranio-facial : ' + S.faceNote + '.');
      out.push({ h: 'État général et examen cranio-facial', p: gen.concat(faceP) });
      // clinique
      var cl = [];
      var mous = S.mous.filter(function (m) { return m.siege || m.nature || m.note; });
      if (mous.length) cl.push('Tissus mous : ' + mous.map(function (m) { return [m.nature ? lc(m.nature) : 'lésion', m.siege ? lc(m.siege) : '', m.note || ''].filter(Boolean).join(', '); }).join(' ; ') + '.');
      else if (S.mousNormal) cl.push('Tissus mous intra-buccaux : pas de lésion constatée.');
      var dents = S.dents.filter(function (d) { return d.num || d.lesion || d.note; });
      if (!dents.length) issues.push('Aucune dent décrite.');
      dents.forEach(function (d) { cl.push(dentTxt(d)); if (!d.num) issues.push('Numéro de dent manquant.'); if (!d.lesion) issues.push('Diagnostic manquant pour la dent ' + (d.num || '?') + '.'); });
      if (S.autresSaines) cl.push('Les autres dents examinées ne présentent pas de lésion traumatique visible.');
      if (S.alv.trim()) cl.push('Os alvéolaire et occlusion : ' + S.alv.trim() + '.');
      out.push({ h: 'Examen clinique bucco-dentaire', p: cl });
      // examens complémentaires
      var ex = [];
      if (S.radios.length) ex.push('Radiographies réalisées : ' + lc(list(S.radios)) + (S.radioRes.trim() ? '. Constatations : ' + S.radioRes.trim() : '') + '.');
      else if (S.radioRes.trim()) ex.push('Imagerie : ' + S.radioRes.trim() + '.');
      if (S.photos) ex.push(S.photos === 'Oui' ? 'Des photographies de l\'état initial ont été prises.' : 'Pas de photographie.');
      out.push({ h: 'Examens complémentaires', p: ex });
      // soins
      var so = [];
      if (S.soins.length) so.push('Soins réalisés ce jour : ' + lc(list(S.soins)) + '.');
      if (S.soinsNote.trim()) so.push(S.soinsNote.trim() + (/[.!?]$/.test(S.soinsNote.trim()) ? '' : '.'));
      out.push({ h: 'Soins réalisés', p: so });
      // suivi
      var su = [];
      if (S.suivi) su.push('Un suivi clinique et radiographique est nécessaire, selon le calendrier propre à chaque lésion.' + (S.suiviNote ? ' ' + S.suiviNote + (/[.!?]$/.test(S.suiviNote) ? '' : '.') : ''));
      if (S.reserves.length) su.push('Réserves : l\'évolution pourra être marquée par ' + S.reserves.map(lc).join(' ; ') + '.');
      else issues.push('Aucune réserve pronostique cochée.');
      if (S.itt.trim()) su.push('Incapacité : ' + S.itt.trim() + (/[.!?]$/.test(S.itt.trim()) ? '' : '.'));
      out.push({ h: 'Suivi et réserves', p: su });
      out.push({ p: ['Ce certificat décrit les lésions constatées à la date de l\'examen. Les circonstances et les doléances sont rapportées telles que déclarées, sans que le signataire en garantisse la réalité ni se prononce sur l\'éventuelle responsabilité d\'un tiers. Il ne préjuge pas de l\'évolution, notamment à distance.', 'Certificat établi à la demande de ' + (minor() ? 'son représentant légal' : 'l\'intéressé(e)') + ' et remis en main propre, pour faire valoir ce que de droit. Un double est conservé dans le dossier.'] });
      return { sections: out.filter(function (s) { return s.p.length; }), issues: issues, ville: S.ville };
    }
    function plain() {
      var c = build(), t = 'CERTIFICAT MÉDICAL INITIAL : TRAUMATISME DENTAIRE\n\n';
      c.sections.forEach(function (s) { if (s.h) t += s.h.toUpperCase() + '\n'; t += s.p.join('\n') + '\n\n'; });
      t += 'Fait à ' + (S.ville || '[ville]') + ', le ' + (fr(S.dexam) || '[date]') + '\nSignature et cachet\n';
      return t;
    }
    function cmiPdf() {
      var P = window.MiniPDF, d = P.doc({ margin: 48 }), c = build();
      d.add(P.para('CERTIFICAT MÉDICAL INITIAL', 16, { bold: true, align: 'center', color: '#1b2a30' }));
      d.add(P.para('Traumatisme dentaire', 10.5, { align: 'center', color: '#5c6b72' }), 12);
      c.sections.forEach(function (s) {
        if (s.h) { d.add(P.para(s.h.toUpperCase(), 8.5, { bold: true, color: '#07505c' })); d.add(P.rule('#cfe3e7', .8, 4)); }
        s.p.forEach(function (t) { d.add(P.para(t, 10.5, { lh: 1.4 }), 3); });
        d.add(P.space(6));
      });
      d.add(P.space(14));
      d.add(P.row([P.para('Fait à ' + (S.ville || '…………') + ', le ' + (fr(S.dexam) || '…………'), 10.5), P.para('Signature et cachet', 9.5, { align: 'right', color: '#5c6b72' })], [1, 1]));
      return d.bytes();
    }
    function stepCert() {
      var c = build(), w = el('div');
      if (c.issues.length) w.appendChild(el('div', { class: 'pt-warn cmi-issues cmi-np', role: 'note' }, [icon('warn', 18), el('div', null, [el('strong', { text: 'À vérifier avant de signer :' }), el('ul', null, c.issues.map(function (x) { return el('li', { text: x }); }))])]));
      var sheet = el('article', { class: 'cmi-sheet', 'aria-label': 'Certificat médical initial' });
      sheet.appendChild(el('h2', { class: 'cmi-title', text: 'Certificat médical initial' }));
      sheet.appendChild(el('p', { class: 'cmi-sub', text: 'Traumatisme dentaire' }));
      c.sections.forEach(function (s) {
        var sec = el('section', { class: 'cmi-sec' });
        if (s.h) sec.appendChild(el('h3', { text: s.h }));
        s.p.forEach(function (x) { sec.appendChild(el('p', { text: x })); });
        sheet.appendChild(sec);
      });
      sheet.appendChild(el('div', { class: 'cmi-sign' }, [el('p', { text: 'Fait à ' + (S.ville || '…………') + ', le ' + (fr(S.dexam) || '…………') }), el('p', { class: 'cmi-sig', text: 'Signature et cachet' })]));
      w.appendChild(sheet);
      var msg = el('span', { class: 'cmi-msg', role: 'status' });
      w.appendChild(el('div', { class: 'pt-actions cmi-actions cmi-np' }, [
        printButtons(cmiPdf, 'certificat-medical-initial.pdf', 'Certificat médical initial')[0],
        printButtons(cmiPdf, 'certificat-medical-initial.pdf', 'Certificat médical initial')[1] || null,
        el('button', { class: 'btn', type: 'button', onclick: function () {
          var t = plain();
          function ok() { msg.textContent = 'Texte copié.'; }
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { msg.textContent = 'Copie impossible : sélectionnez le texte à la main.'; });
          else { var ta2 = el('textarea'); ta2.value = t; document.body.appendChild(ta2); ta2.select(); try { document.execCommand('copy'); ok(); } catch (e) { msg.textContent = 'Copie impossible.'; } document.body.removeChild(ta2); }
        } }, [icon('clip', 18), el('span', { text: 'Copier le texte' })]),
        msg
      ]));
      return w;
    }

    // ---- structure de la page ----
    var wrap = el('div', { class: 'wrap pt-page cmi-page' });
    var ui = el('div', { class: 'cmi-ui' });
    var cr = crumbs([{ href: '#/', label: 'Accueil' }, { href: '#/pedodontie/traumatologie-urgence', label: 'Traumatologie dentaire' }, { label: 'Certificat médical initial' }]); cr.classList.add('cmi-np'); ui.appendChild(cr);
    ui.appendChild(el('h1', { class: 'pt-h1 cmi-np', text: 'Rédiger le certificat médical initial' }));
    ui.appendChild(el('p', { class: 'pt-lead cmi-np', text: 'Je pose les questions, le praticien répond : le certificat se rédige au fil de l\'eau, en constat objectif. Rien n\'est enregistré en ligne ; seuls le nom du praticien et de l\'établissement sont mémorisés sur cet appareil.' }));
    var nav = el('ol', { class: 'cmi-steps cmi-np' });
    var holder = el('div', { class: 'cmi-body' });
    var ctrl = el('div', { class: 'cmi-ctrl cmi-np' });
    var FN = [stepPatient, stepCirc, stepGeneral, stepBouche, stepExams, stepPronostic, stepCert];
    function draw() {
      Array.prototype.forEach.call(nav.children, function (li, i) { li.className = (i === step ? 'on' : '') + (i < step ? ' done' : ''); });
      holder.textContent = '';
      holder.appendChild(el('h2', { class: 'cmi-h2 cmi-np', text: (step + 1) + '. ' + STEPS[step] }));
      holder.appendChild(FN[step]());
      ctrl.textContent = '';
      if (step > 0) ctrl.appendChild(el('button', { type: 'button', class: 'btn', onclick: function () { step--; draw(); window.scrollTo(0, 0); } }, [el('span', { text: 'Précédent' })]));
      if (step < STEPS.length - 1) ctrl.appendChild(el('button', { type: 'button', class: 'btn primary', onclick: function () { step++; draw(); window.scrollTo(0, 0); } }, [el('span', { text: step === STEPS.length - 2 ? 'Voir le certificat' : 'Suivant' })]));
      else ctrl.appendChild(el('button', { type: 'button', class: 'btn', onclick: function () { if (confirm('Effacer toutes les réponses et recommencer ?')) { renderCMI(); window.scrollTo(0, 0); } } }, [el('span', { text: 'Nouveau certificat' })]));
    }
    STEPS.forEach(function (s, i) { nav.appendChild(el('li', null, [el('button', { type: 'button', onclick: function () { step = i; draw(); window.scrollTo(0, 0); } }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { class: 'l', text: s })])])); });
    ui.appendChild(nav); ui.appendChild(holder); ui.appendChild(ctrl);
    ui.appendChild(el('p', { class: 'pt-small cmi-disc cmi-np', text: 'Aide à la rédaction, à relire et faire valider par l\'encadrant avant toute remise. Le certificat engage son signataire : ne décrire que ce qui a été constaté.' }));
    wrap.appendChild(ui);
    draw();
    mount(wrap);
  }

  // ---------- fiches patient : conseils post-opératoires à imprimer ----------
  function renderConseils(acteId) {
    var C = window.CONSEILS; if (!C) return renderNotFound();
    setTitle('Conseils post-opératoires'); setDisc(null); refreshChrome(null, null);
    var st = load('conseils:state', {});
    var acte = null; C.actes.forEach(function (a) { if (a.id === acteId) acte = a; });
    if (!acte) acte = C.actes[0];
    var anti = st['anti:' + acte.id] != null ? !!st['anti:' + acte.id] : !!acte.antibiotiques;
    var thromb = !!st.thromb;
    var etab = st.etab != null ? st.etab : C.etablissementDefaut, rdv = st.rdv || '';
    function saveSt() { save('conseils:state', st); }

    var wrap = el('div', { class: 'wrap pt-page' });
    // --- partie écran (non imprimée) ---
    var ui = el('div', { class: 'pt-ui' });
    ui.appendChild(crumbs([{ href: '#/', label: 'Accueil' }, { label: 'Conseils post-opératoires' }]));
    ui.appendChild(el('h1', { class: 'pt-h1', text: 'Conseils post-opératoires à remettre au patient' }));
    ui.appendChild(el('p', { class: 'pt-lead', text: 'Choisissez l\'acte : la fiche s\'adapte, puis imprimez-la ou enregistrez-la en PDF pour la remettre au patient.' }));
    ui.appendChild(el('div', { class: 'pt-warn', role: 'note' }, [icon('warn', 18), el('span', { text: 'Contenu en relecture : faites valider la fiche par l\'encadrant avant de la remettre à un patient.' })]));

    var chips = el('div', { class: 'pchips pt-chips', role: 'radiogroup', 'aria-label': 'Acte réalisé' });
    C.actes.forEach(function (a) {
      chips.appendChild(el('a', { class: 'pchip' + (a.id === acte.id ? ' on' : ''), role: 'radio', 'aria-checked': a.id === acte.id ? 'true' : 'false', href: '#/conseils/' + a.id, text: a.court }));
    });
    ui.appendChild(el('div', { class: 'pt-block' }, [el('h2', { text: '1. Acte réalisé' }), chips]));

    function check(label, on, fn) {
      var id = 'ptc' + Math.random().toString(36).slice(2, 7), cb = el('input', { type: 'checkbox', id: id }); cb.checked = on;
      cb.addEventListener('change', function () { fn(cb.checked); saveSt(); paintSheet(); });
      return el('label', { class: 'pt-check', 'for': id }, [cb, el('span', { text: label })]);
    }
    var opts = el('div', { class: 'pt-opts' }, [
      check('Antibiotiques prescrits', anti, function (v) { anti = v; st['anti:' + acte.id] = v; }),
      check('Patient sous anticoagulant ou antiagrégant', thromb, function (v) { thromb = v; st.thromb = v; })
    ]);
    ui.appendChild(el('div', { class: 'pt-block' }, [el('h2', { text: '2. Options' }), opts]));

    function field(label, val, ph, fn) {
      var inp = el('input', { type: 'text', value: val || '', placeholder: ph });
      inp.addEventListener('input', function () { fn(inp.value); saveSt(); paintSheet(); });
      return el('label', { class: 'pt-field' }, [el('span', { text: label }), inp]);
    }
    ui.appendChild(el('div', { class: 'pt-block' }, [el('h2', { text: '3. Informations à faire figurer (facultatif)' }), el('div', { class: 'pt-fields' }, [
      field('En-tête (établissement, service)', etab, '', function (v) { etab = v; st.etab = v; }),
      field('Rendez-vous de contrôle', rdv, 'ex. lundi 12 mai, 9 h 30', function (v) { rdv = v; st.rdv = v; })
    ])]));
    ui.appendChild(el('div', { class: 'pt-actions' }, [].concat(printButtons(conseilsPdf, 'conseils-post-operatoires-' + acte.id + '.pdf', 'Conseils post-opératoires'), [
      acte.fiche ? el('a', { class: 'btn', href: '#/' + acte.fiche }, [icon('book', 18), el('span', { text: 'Voir la fiche du soignant' })]) : null
    ])));
    wrap.appendChild(ui);

    // version PDF de la feuille (mise en page propre à ce module, voir js/pdf.js)
    function conseilsPdf() {
      var P = window.MiniPDF, d = P.doc({ margin: 26 }), S0 = 8.6;
      d.add(P.row([P.para(etab || ' ', 11, { bold: true, color: '#0b6e7f' }), P.para('CONSEILS APRÈS UNE INTERVENTION', 7.5, { align: 'right', color: '#5c6b72' })], [1.4, 1]), 1);
      d.add(P.rule('#0b6e7f', 1.6, 6));
      d.add(P.para('Après votre intervention : ' + acte.titre.charAt(0).toLowerCase() + acte.titre.slice(1), 16, { bold: true, lh: 1.2 }), 3);
      d.add(P.para(acte.intro, 9.5, { color: '#3d4f56' }), 6);
      var top = [];
      function plainBox(title, items, o) { return P.box(Object.assign({ title: title, children: [P.list(items, S0, { style: 'dot' })], border: '#0b6e7f', fill: '#eef7f8' }, o || {})); }
      if (acte.specifique) top.push(plainBox(acte.specifique.titre, acte.specifique.items));
      if (anti) top.push(plainBox(C.modules.antibiotiques.titre, C.modules.antibiotiques.items));
      if (thromb) top.push(plainBox(C.modules.antithrombotiques.titre, C.modules.antithrombotiques.items));
      if (top.length) d.add(P.row(top), 6);
      d.add(P.row([
        P.box({ title: 'À faire', bar: true, tsize: 10.5, border: '#0b6e7f', children: [P.list(C.regles.faire, S0, { style: 'check', gap: 3 })] }),
        P.box({ title: 'À éviter', bar: true, tsize: 10.5, border: '#b3202b', children: [P.list(C.regles.eviter, S0, { style: 'cross', gap: 3 })] })
      ]), 6);
      d.add(P.row(C.cartes.map(function (c) { return P.box({ title: c.titre, tsize: 9.5, children: [P.list(c.items, S0, { style: 'dot' })] }); })), 6);
      d.add(P.row([
        P.box({ title: C.normal.titre, tsize: 9.5, children: [P.list(C.normal.items, S0, { style: 'dot' })] }),
        P.box({ title: C.saignement.titre, tsize: 9.5, children: [P.list(C.saignement.etapes, S0, { style: 'num' })] })
      ], [1.45, 1]), 6);
      var contact = C.contactCommun.concat(acte.contact || []);
      d.add(P.row([
        P.box({ title: 'Contactez-nous si vous avez', tsize: 9.5, titleColor: '#b3202b', border: '#b3202b', fill: '#fff5f5', children: [P.list(contact, S0, { style: 'dot' })] }),
        P.box({ border: '#b3202b', fill: '#ffffff', children: [P.para(C.urgence, 9, { lh: 1.3 })] })
      ], [1.25, 1]), 6);
      d.add(P.para('**Rendez-vous de contrôle :** ' + (rdv || '………………………………') + ' (en général à 7 jours)', 9.5));
      return d.bytes();
    }
    // --- la feuille remise au patient (imprimée) ---
    var sheet = el('article', { class: 'pt-sheet', 'aria-label': 'Fiche remise au patient' });
    function blank(v, minw) { var at = { class: 'pt-fill' + (v ? '' : ' empty'), text: v || '' }; if (minw) at.style = 'min-width:' + minw; return el('span', at); }
    function listOf(items, tag) { return el(tag || 'ul', null, items.map(function (t) { return el('li', null, [rich(t)]); })); }
    function block(titre, items, cls, opt) {
      opt = opt || {};
      var box = el('section', { class: 'pt-box' + (cls ? ' ' + cls : '') }, [el('h3', null, [opt.ic ? el('span', { class: 'pt-ic' }) : null, document.createTextNode(titre)])]);
      var l = opt.steps ? listOf(items, 'ol') : listOf(items);
      if (opt.cols && items.length > 3) l.classList.add('cols');
      box.appendChild(l);
      return box;
    }
    function paintSheet() {
      sheet.textContent = '';
      sheet.appendChild(el('header', { class: 'pt-head' }, [
        el('div', { class: 'pt-etab', text: etab || ' ' }),
        el('div', { class: 'pt-kicker', text: 'Conseils après une intervention' })
      ]));
      sheet.appendChild(el('h2', { class: 'pt-title', text: 'Après votre intervention : ' + acte.titre.charAt(0).toLowerCase() + acte.titre.slice(1) }));
      sheet.appendChild(el('p', { class: 'pt-intro', text: acte.intro }));
      // 1. votre intervention, antibiotiques, anticoagulants
      var top = el('div', { class: 'pt-row pt-top' });
      if (acte.specifique) top.appendChild(block(acte.specifique.titre, acte.specifique.items, 'pt-spec', { cols: true }));
      if (anti) top.appendChild(block(C.modules.antibiotiques.titre, C.modules.antibiotiques.items, 'pt-mod'));
      if (thromb) top.appendChild(block(C.modules.antithrombotiques.titre, C.modules.antithrombotiques.items, 'pt-mod', { cols: true }));
      if (top.children.length) sheet.appendChild(top);
      // 2. les règles d'or : à faire / à éviter
      sheet.appendChild(el('div', { class: 'pt-row pt-rules' }, [
        block('À faire', C.regles.faire, 'pt-do', { ic: true }),
        block('À éviter', C.regles.eviter, 'pt-dont', { ic: true })
      ]));
      // 3. alimentation, hygiène, douleur
      sheet.appendChild(el('div', { class: 'pt-row pt-cards' }, C.cartes.map(function (c) { return block(c.titre, c.items, 'pt-card'); })));
      // 4. ce qui est normal / si la plaie saigne
      sheet.appendChild(el('div', { class: 'pt-row pt-duo' }, [
        block(C.normal.titre, C.normal.items, 'pt-normal'),
        block(C.saignement.titre, C.saignement.etapes, 'pt-bleed', { steps: true })
      ]));
      // 5. quand nous contacter
      var contact = C.contactCommun.concat(acte.contact || []);
      sheet.appendChild(el('section', { class: 'pt-alert pt-row' }, [
        el('div', { class: 'pt-alert-l' }, [el('h3', { text: 'Contactez-nous si vous avez' }), listOf(contact)]),
        el('div', { class: 'pt-alert-r' }, [
          el('p', { class: 'pt-urg' }, [rich(C.urgence)])
        ])
      ]));
      sheet.appendChild(el('footer', { class: 'pt-foot' }, [
        el('p', { class: 'pt-rdv' }, [el('strong', { text: 'Rendez-vous de contrôle : ' }), blank(rdv, '14em'), document.createTextNode(' (en général à 7 jours)')])
      ]));
      sheet.classList.toggle('pt-long', sheet.querySelectorAll('li').length >= 40);
    }
    paintSheet();
    wrap.appendChild(sheet);

    var src = el('div', { class: 'pt-ui pt-src' }, [el('h2', { text: 'Sources' })]);
    var srcList = el('ul');
    C.sources.forEach(function (x) {
      srcList.appendChild(el('li', null, [/^https?:/.test(x.u) ? el('a', { href: x.u, target: '_blank', rel: 'noopener noreferrer', text: x.t }) : el('a', { href: x.u, text: x.t }), document.createTextNode(' : ' + x.n)]));
    });
    src.appendChild(srcList);
    wrap.appendChild(src);
    mount(wrap);
  }

  function renderNotFound() {
    setTitle('Introuvable'); setDisc(null); refreshChrome(null, null);
    mount(el('div', { class: 'empty' }, [el('h1', { text: 'Page introuvable' }), el('a', { href: '#/', text: 'Retour à l\'accueil' })]));
  }


  // ---------- navigation du haut : menu « Disciplines » qui s'ouvre au survol ----------
  var $mega = $('mega'), $discBtn = $('discBtn'), $navDisc = $('navDisc'), megaTimer = null;
  function buildMega() {
    $mega.textContent = '';
    var grid = el('div', { class: 'mega-grid' });
    DISCIPLINES.forEach(function (d, i) {
      var col = el('div', { class: 'mega-col' }, [el('a', { class: 'mega-head', href: '#/' + d.id }, [discIco(d.id, 'mega-ico'), el('span', null, [el('i', { text: pad2(i + 1) }), document.createTextNode(d.nom)])])]);
      var list = el('ul');
      d.protocoles.forEach(function (p) { list.appendChild(el('li', null, [el('a', { href: '#/' + d.id + '/' + p.id, title: p.titre, text: p.titre })])); });
      col.appendChild(list); grid.appendChild(col);
    });
    $mega.appendChild(grid);
  }
  function openMega(on) {
    clearTimeout(megaTimer);
    $mega.hidden = !on; $discBtn.setAttribute('aria-expanded', on ? 'true' : 'false'); $navDisc.classList.toggle('open', !!on);
  }
  $navDisc.addEventListener('mouseenter', function () { clearTimeout(megaTimer); megaTimer = setTimeout(function () { openMega(true); }, 90); });
  $navDisc.addEventListener('mouseleave', function () { clearTimeout(megaTimer); megaTimer = setTimeout(function () { openMega(false); }, 180); });
  $discBtn.addEventListener('click', function () { openMega($mega.hidden); });
  $navDisc.addEventListener('focusout', function (e) { if (!$navDisc.contains(e.relatedTarget)) openMega(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openMega(false); });
  function markNav() {
    var h = location.hash || '#/', which = (h === '#/' || h === '#' || h === '') ? 'home' : /^#\/materiaux/.test(h) ? 'materiaux' : /^#\/conseils/.test(h) ? 'conseils' : /^#\/depistage/.test(h) ? 'depistage' : /^#\/cmi|^#\/animation/.test(h) ? '' : /^#\/favoris/.test(h) ? 'favoris' : (/^#\/recherche/.test(h) ? '' : 'disc');
    Array.prototype.forEach.call(document.querySelectorAll('#mainnav [data-nav]'), function (n) { n.classList.toggle('on', n.getAttribute('data-nav') === which); });
  }
  buildMega();


  // ---------- instruments et produits cliquables dans le déroulement ----------
  var matById = {}, instRe = null, instMap = {};
  function buildInstIndex() {
    if (instRe || !window.MATERIAUX) return;
    var names = [];
    window.MATERIAUX.sections.forEach(function (sec) {
      sec.produits.forEach(function (p) {
        matById[p.id] = p;
        (p.alias || []).forEach(function (a) { var k = norm(a); if (!instMap[k]) { instMap[k] = p.id; names.push(a); } });
      });
    });
    names.sort(function (a, b) { return b.length - a.length; });
    var esc = names.map(function (a) { return a.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); });
    instRe = esc.length ? new RegExp('(^|[^\\p{L}\\p{N}])(' + esc.join('|') + ')(?![\\p{L}\\p{N}])', 'giu') : null;
  }
  function linkifyIn(root) {
    buildInstIndex(); if (!instRe || !root) return;
    var nodes = root.querySelectorAll('.step-body li, .step-body .mat .m');
    Array.prototype.forEach.call(nodes, function (box) {
      var walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null), list = [], n;
      while ((n = walker.nextNode())) { if (!n.parentNode.closest('button.inst, a')) list.push(n); }
      list.forEach(function (tn) {
        var txt = tn.nodeValue; instRe.lastIndex = 0; var m, last = 0, frag = null;
        while ((m = instRe.exec(txt))) {
          var start = m.index + m[1].length, word = m[2], pid = instMap[norm(word)]; if (!pid) continue;
          frag = frag || document.createDocumentFragment();
          frag.appendChild(document.createTextNode(txt.slice(last, start)));
          frag.appendChild(el('button', { type: 'button', class: 'inst', 'data-pid': pid, title: 'Voir la fiche : ' + plain(matById[pid].nom), text: word }));
          last = start + word.length;
        }
        if (frag) { frag.appendChild(document.createTextNode(txt.slice(last))); tn.parentNode.replaceChild(frag, tn); }
      });
    });
  }
  function openProduct(pid, opener) {
    buildInstIndex(); var p = matById[pid]; if (!p) return;
    var im = window.MATERIAUX_IMG && window.MATERIAUX_IMG[pid];
    var wrap = el('div', { class: 'sheet-wrap' });
    var sheet = el('div', { class: 'sheet prod-pop', role: 'dialog', 'aria-modal': 'true', 'aria-label': plain(p.nom) });
    function close() { document.removeEventListener('keydown', onKey); wrap.remove(); document.body.classList.remove('no-scroll'); if (opener && opener.focus) try { opener.focus(); } catch (e) {} }
    function onKey(e) { if (e.key === 'Escape') close(); }
    var photo = el('div', { class: 'pp-photo' });
    if (im && im.f) {
      photo.appendChild(el('img', { src: im.f, alt: 'Photo : ' + plain(p.nom) }));
      if (im.credit) photo.appendChild(el('small', null, [document.createTextNode('Image : ' + im.credit)]));
    } else photo.appendChild(discIco(p.instrument ? 'endodontie' : 'materiaux', 'pp-ico'));
    var xbtn = el('button', { class: 'icon-btn sheet-x', type: 'button', 'aria-label': 'Fermer', onclick: close }, [icon('close', 20)]);
    var head = el('div', { class: 'pp-head' }, [photo, el('div', { class: 'pp-title' }, [el('p', { class: 'kicker', text: p.instrument ? 'Instrument' : 'Produit' }), el('h2', { text: plain(p.nom) }), p.type ? el('p', { class: 'muted', text: plain(p.type) }) : null]), xbtn]);
    var body = el('div', { class: 'sheet-body pp-body' }, [
      matBlock('m-ind', p.instrument ? 'Usage' : 'Indications', p.ind),
      matBlock('m-met', 'Caractéristiques et méthode', p.met),
      matBlock('m-ci', 'Précautions', p.ci),
      matBlock('m-ret', 'À retenir', p.ret)
    ]);
    var foot = el('div', { class: 'sheet-foot' }, [
      el('a', { class: 'btn', href: '#/materiaux/' + pid, onclick: close }, [icon('box', 18), el('span', { text: 'Voir dans Matériaux' })]),
      el('button', { class: 'btn primary', type: 'button', text: 'Fermer', onclick: close })
    ]);
    sheet.appendChild(head); sheet.appendChild(body); sheet.appendChild(foot); wrap.appendChild(sheet);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.addEventListener('keydown', onKey); document.body.appendChild(wrap); document.body.classList.add('no-scroll');
    try { xbtn.focus(); } catch (e) {}
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button.inst'); if (b) { e.preventDefault(); openProduct(b.getAttribute('data-pid'), b); } });

  // ---------- routeur ----------
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  function toTop() {
    var h = document.documentElement; h.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0); document.body.scrollTop = 0; h.scrollTop = 0;
    requestAnimationFrame(function () { window.scrollTo(0, 0); setTimeout(function () { window.scrollTo(0, 0); h.style.scrollBehavior = ''; }, 60); });
  }
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent).filter(Boolean);
    closeSuggest(); openMenu(false); openMega(false);
    toTop();
    if (parts[0] === 'recherche') { var q = parts.slice(1).join('/'); $q.value = q; return renderSearch(q); }
    $q.value = '';
    if (!parts.length) return renderHome();
    if (parts[0] === 'favoris') return renderFavs();
    if (parts[0] === 'depistage') return renderDepistage();
    if (parts[0] === 'conseils') return renderConseils(parts[1]);
    if (parts[0] === 'cmi') return renderCMI();
    if (parts[0] === 'animation') return renderAnim(parts[1]);
    if (parts[0] === 'materiaux') { renderMateriaux(); if (parts[1]) setTimeout(function () { var dd = document.getElementById('mat-' + parts[1]); if (dd) { dd.setAttribute('open', ''); dd.scrollIntoView({ block: 'start' }); } }, 80); return; }
    var d = findDisc(parts[0]);
    if (!d) return renderNotFound();
    if (parts.length === 1) return renderDiscipline(d);
    var p = findProto(d, parts[1]);
    return p ? renderProtocol(d, p) : renderNotFound();
  }

  // ---------- interactions globales ----------
  $('searchForm').addEventListener('submit', function (e) {
    e.preventDefault(); var v = $q.value.trim(); closeSuggest();
    if (sugIndex >= 0 && $suggest.children[sugIndex]) { location.hash = $suggest.children[sugIndex].getAttribute('href'); return; }
    location.hash = v ? '#/recherche/' + encodeURIComponent(v) : '#/';
  });
  var timer;
  $q.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { var v = $q.value.trim(); if (v.length >= 2) showSuggest(v); else closeSuggest(); }, 120);
  });
  $q.addEventListener('keydown', function (e) {
    var items = $suggest.hidden ? [] : Array.prototype.filter.call($suggest.children, function (c) { return c.tagName === 'A'; });
    if (!items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sugIndex = (sugIndex + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
      items.forEach(function (a, i) { a.classList.toggle('on', i === sugIndex); });
    }
    if (e.key === 'Escape') closeSuggest();
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.search-wrap')) closeSuggest(); });
  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement && document.activeElement.tagName;
    if (e.key === '/' && !/INPUT|TEXTAREA/.test(tag)) { e.preventDefault(); $q.focus(); }
    if (e.key === 'Escape') { if (document.activeElement === $q) $q.blur(); openMenu(false); }
  });
  $scrim.addEventListener('click', function () { openMenu(false); });
  $('menuBtn').addEventListener('click', function () { openMenu(!$sidebar.classList.contains('open')); });

  // thème et taille du texte
  var root = document.documentElement;
  root.setAttribute('data-theme', 'light'); try { localStorage.removeItem('theme'); } catch (e) {}
  put($('menuBtn'), 'menu'); put($('searchIco'), 'search', 18);
  var bm = $('brandMark'); bm.appendChild(window.MOLARIUM_ART ? rawSvg(window.MOLARIUM_ART.logo()) : icon('tooth', 22, '1.8'));
  $('footStats').textContent = plural(TOTAL, 'protocole') + ' · ' + plural(DISCIPLINES.length, 'discipline') + '.';

  window.addEventListener('beforeprint', function () { Array.prototype.forEach.call(document.querySelectorAll('details.acc'), function (x) { x.setAttribute('open', ''); }); });
  window.addEventListener('hashchange', route);
  route();

  // Nouvelle version publiée ? Sur iPad/iPhone, une application installée sur l'écran d'accueil garde souvent l'ancienne page en mémoire.
  (function () {
    var me = document.querySelector('script[src^="js/app.js"]'), mv = me && /\?v=([0-9a-f]+)/.exec(me.getAttribute('src'));
    if (!mv || location.protocol === 'file:') return;
    var shown = false, last = 0;
    function check() {
      if (shown || Date.now() - last < 60000) return; last = Date.now();
      fetch('index.html?_=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
        var m = /src="js\/app\.js\?v=([0-9a-f]+)"/.exec(h);
        if (!m || m[1] === mv[1]) return;
        shown = true;
        document.body.appendChild(el('div', { class: 'upd', role: 'status' }, [
          el('span', { text: 'Une nouvelle version du site est disponible.' }),
          el('button', { type: 'button', onclick: function () { location.replace(location.pathname + '?r=' + Date.now() + location.hash); } }, ['Actualiser'])
        ]));
      }).catch(function () {});
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    window.addEventListener('pageshow', check);
    setTimeout(check, 4000);
  })();
})();

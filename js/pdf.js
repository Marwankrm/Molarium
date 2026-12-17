/* Mini-générateur de PDF (A4, polices Helvetica standard), sans dépendance.
   Sert quand l'impression du navigateur n'existe pas (application installée sur l'écran d'accueil d'un iPad ou iPhone,
   où window.print() ne fait rien) : la fiche est mise en page ici puis ouverte dans la feuille de partage (Imprimer, Enregistrer dans Fichiers…). */
(function () {
  'use strict';
  var PW = 595.28, PH = 841.89;
  var CP = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F };
  function enc(s) {
    var o = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i), b;
      if (c === 0x2192) { o += '->'; continue; } if (c === 0x2265) { o += '>='; continue; } if (c === 0x2264) { o += '<='; continue; }
      if (c < 128 || (c >= 160 && c <= 255)) b = c; else if (CP[c]) b = CP[c]; else if (c === 0x202F || c === 0x2009 || c === 0x2007) b = 32; else b = 63;
      if (b === 40 || b === 41 || b === 92) o += '\\' + String.fromCharCode(b); else o += String.fromCharCode(b);
    }
    return o;
  }
  function rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return (parseInt(h.substr(i, 2), 16) / 255).toFixed(3); }).join(' '); }
  var mctx = null;
  function width(t, size, bold) {
    if (!mctx) mctx = document.createElement('canvas').getContext('2d');
    mctx.font = (bold ? '700 ' : '400 ') + '100px Helvetica, Arial, sans-serif';
    return mctx.measureText(t).width * size / 100;
  }
  function segs(t) {
    var out = [];
    String(t).split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\[[^\[\]]+\]\([^)\s]+\))/g).forEach(function (p) {
      if (!p) return; var m;
      if (/^\*\*/.test(p)) out.push({ t: p.slice(2, -2), b: true });
      else if (/^\[\[/.test(p)) out.push({ t: p.slice(2, -2), b: false });
      else if ((m = /^\[([^\]]+)\]\(/.exec(p))) out.push({ t: m[1], b: false });
      else out.push({ t: p, b: false });
    });
    return out;
  }
  function wrap(text, size, maxW, bold) {
    var toks = [];
    segs(text).forEach(function (s) { s.t.split(/(\s+)/).forEach(function (w) { if (w) toks.push({ t: /^\s+$/.test(w) ? ' ' : w, b: s.b || bold, sp: /^\s+$/.test(w) }); }); });
    var lines = [], line = [], cur = 0;
    toks.forEach(function (k) {
      k.w = width(k.t, size, k.b);
      if (k.sp) { if (line.length) { line.push(k); cur += k.w; } return; }
      if (cur + k.w > maxW + .01 && line.length) {
        while (line.length && line[line.length - 1].sp) line.pop();
        lines.push(line); line = []; cur = 0;
      }
      line.push(k); cur += k.w;
    });
    while (line.length && line[line.length - 1].sp) line.pop();
    if (line.length) lines.push(line);
    return lines.length ? lines : [[]];
  }

  // ---------- enregistreur de page ----------
  function Page() { this.o = []; }
  Page.prototype = {
    text: function (x, y, s, size, bold, color) { this.o.push('BT /F' + (bold ? 2 : 1) + ' ' + size.toFixed(2) + ' Tf ' + rgb(color || '#1b2a30') + ' rg ' + x.toFixed(2) + ' ' + (PH - y).toFixed(2) + ' Td (' + enc(s) + ') Tj ET'); },
    rect: function (x, y, w, h, o) {
      o = o || {}; var r = Math.min(o.r || 0, w / 2, h / 2), yb = PH - y - h, k = r * .5523, c = this.o;
      if (o.fill) c.push(rgb(o.fill) + ' rg'); if (o.stroke) c.push(rgb(o.stroke) + ' RG ' + (o.lw || 1) + ' w');
      if (r > 0) {
        c.push(x + r + ' ' + yb + ' m ' + (x + w - r) + ' ' + yb + ' l ' + (x + w - r + k) + ' ' + yb + ' ' + (x + w) + ' ' + (yb + r - k) + ' ' + (x + w) + ' ' + (yb + r) + ' c ' +
          (x + w) + ' ' + (yb + h - r) + ' l ' + (x + w) + ' ' + (yb + h - r + k) + ' ' + (x + w - r + k) + ' ' + (yb + h) + ' ' + (x + w - r) + ' ' + (yb + h) + ' c ' +
          (x + r) + ' ' + (yb + h) + ' l ' + (x + r - k) + ' ' + (yb + h) + ' ' + x + ' ' + (yb + h - r + k) + ' ' + x + ' ' + (yb + h - r) + ' c ' +
          x + ' ' + (yb + r) + ' l ' + x + ' ' + (yb + r - k) + ' ' + (x + r - k) + ' ' + yb + ' ' + (x + r) + ' ' + yb + ' c h');
      } else c.push(x + ' ' + yb + ' ' + w + ' ' + h + ' re');
      c.push(o.fill && o.stroke ? 'B' : o.fill ? 'f' : 'S');
    },
    line: function (x1, y1, x2, y2, color, lw) { this.o.push(rgb(color) + ' RG ' + (lw || 1) + ' w ' + x1.toFixed(2) + ' ' + (PH - y1).toFixed(2) + ' m ' + x2.toFixed(2) + ' ' + (PH - y2).toFixed(2) + ' l S'); },
    poly: function (pts, color, lw) { this.o.push(rgb(color) + ' RG ' + (lw || 1) + ' w 1 J 1 j ' + pts.map(function (p, i) { return p[0].toFixed(2) + ' ' + (PH - p[1]).toFixed(2) + (i ? ' l' : ' m'); }).join(' ') + ' S'); },
    circle: function (cx, cy, r, fill) {
      var k = r * .5523, y = PH - cy, c = this.o;
      c.push(rgb(fill) + ' rg ' + (cx + r) + ' ' + y + ' m ' + (cx + r) + ' ' + (y + k) + ' ' + (cx + k) + ' ' + (y + r) + ' ' + cx + ' ' + (y + r) + ' c ' + (cx - k) + ' ' + (y + r) + ' ' + (cx - r) + ' ' + (y + k) + ' ' + (cx - r) + ' ' + y + ' c ' +
        (cx - r) + ' ' + (y - k) + ' ' + (cx - k) + ' ' + (y - r) + ' ' + cx + ' ' + (y - r) + ' c ' + (cx + k) + ' ' + (y - r) + ' ' + (cx + r) + ' ' + (y - k) + ' ' + (cx + r) + ' ' + y + ' c f');
    }
  };

  // ---------- blocs : chaque fabrique reçoit la largeur et renvoie { h, draw(page, x, y, hForcée) } ----------
  var INK = '#1b2a30', BRAND = '#0b6e7f', RED = '#b3202b';
  function para(t, size, o) {
    o = o || {};
    return function (w) {
      var lines = wrap(t, size, w, o.bold), lh = size * (o.lh || 1.3);
      return { h: lines.length * lh + (o.after || 0), draw: function (pg, x, y) {
        lines.forEach(function (L, i) {
          var tw = L.reduce(function (a, k) { return a + k.w; }, 0), cx = o.align === 'center' ? x + (w - tw) / 2 : o.align === 'right' ? x + w - tw : x;
          L.forEach(function (k) { pg.text(cx, y + i * lh + size * .98, k.t, size, k.b, o.color || INK); cx += k.w; });
        });
      } };
    };
  }
  function list(items, size, o) {
    o = o || {}; var ind = size * 1.55, gap = o.gap != null ? o.gap : size * .32, lh = size * 1.28;
    return function (w) {
      var rows = items.map(function (t) { return wrap(t, size, w - ind); }), h = 0;
      rows.forEach(function (L, i) { h += L.length * lh + (i < rows.length - 1 ? gap : 0); });
      return { h: h, draw: function (pg, x, y) {
        var cy = y;
        rows.forEach(function (L, i) {
          var r = size * .5, mx = x + r + 1, my = cy + size * .62;
          if (o.style === 'check' || o.style === 'cross') {
            pg.circle(mx, my, r * 1.08, o.style === 'check' ? BRAND : RED);
            if (o.style === 'check') pg.poly([[mx - r * .5, my + r * .02], [mx - r * .1, my + r * .42], [mx + r * .55, my - r * .38]], '#ffffff', 1.3);
            else { pg.line(mx - r * .38, my - r * .38, mx + r * .38, my + r * .38, '#ffffff', 1.3); pg.line(mx + r * .38, my - r * .38, mx - r * .38, my + r * .38, '#ffffff', 1.3); }
          } else if (o.style === 'num') {
            pg.circle(mx, my, r * 1.1, BRAND); var ns = String(i + 1); pg.text(mx - width(ns, size * .8, true) / 2, my + size * .28, ns, size * .8, true, '#ffffff');
          } else pg.circle(mx, cy + size * .6, size * .13, BRAND);
          var cx0 = x + ind;
          drawLines(pg, L, cx0, cy, lh, size);
          cy += L.length * lh + gap;
        });
      } };
    };
  }
  function drawLines(pg, L, x, y, lh, size) {
    // L est un tableau de lignes ; chaque ligne, un tableau de mots
    L.forEach(function (line, i) {
      var cx = x; line.forEach(function (k) { pg.text(cx, y + i * lh + size * .98, k.t, size, k.b, INK); cx += k.w; });
    });
  }
  function box(o) {
    var pad = o.pad != null ? o.pad : 7, tsize = o.tsize || 10, bar = o.bar, gp = o.gap != null ? o.gap : 4;
    return function (w, hForce) {
      var kids = o.children.map(function (f) { return f(w - 2 * pad); }), kh = 0;
      kids.forEach(function (k, i) { kh += k.h + (i < kids.length - 1 ? gp : 0); });
      var barH = tsize * 1.3 + 8, titleH = tsize * 1.3 + 6;
      var top = !o.title ? pad : bar ? barH + pad - 2 : pad + titleH;
      var H = Math.max(hForce || 0, top + kh + pad);
      return { h: H, draw: function (pg, x, y, hf) {
        var hh = Math.max(hf || 0, H);
        pg.rect(x, y, w, hh, { fill: o.fill || '#ffffff', stroke: o.border || BRAND, lw: 1.1, r: 6 });
        if (o.title) {
          if (bar) {
            pg.rect(x, y, w, barH, { fill: o.border || BRAND, r: 6 }); pg.rect(x, y + barH - 7, w, 7, { fill: o.border || BRAND });
            pg.text(x + pad + 1, y + 4 + tsize * .98, o.title, tsize, true, '#ffffff');
          } else {
            pg.text(x + pad, y + pad - 1 + tsize * .98, o.title, tsize, true, o.titleColor || BRAND);
            pg.line(x + pad, y + pad + tsize * 1.3 + 1, x + w - pad, y + pad + tsize * 1.3 + 1, '#cfe3e7', .8);
          }
        }
        var cy = y + top;
        kids.forEach(function (k) { k.draw(pg, x + pad, cy); cy += k.h + gp; });
      } };
    };
  }
  function row(cols, weights, gap) {
    gap = gap == null ? 8 : gap; weights = weights || cols.map(function () { return 1; });
    return function (w) {
      var tot = weights.reduce(function (a, b) { return a + b; }, 0), avail = w - gap * (cols.length - 1);
      var ms = cols.map(function (f, i) { return f(avail * weights[i] / tot); }), h = Math.max.apply(null, ms.map(function (m) { return m.h; }));
      return { h: h, draw: function (pg, x, y) {
        var cx = x; ms.forEach(function (m, i) { var cw = avail * weights[i] / tot; m.draw(pg, cx, y, h); cx += cw + gap; });
      } };
    };
  }
  function space(h) { return function () { return { h: h, draw: function () {} }; }; }
  function rule(color, lw, after) { return function (w) { return { h: (lw || 1) + (after || 0), draw: function (pg, x, y) { pg.line(x, y + (lw || 1) / 2, x + w, y + (lw || 1) / 2, color || BRAND, lw || 1); } }; }; }

  // ---------- document ----------
  function doc(o) {
    o = o || {}; var m = o.margin || 28, bottom = PH - m, pages = [new Page()], y = m, cw = PW - 2 * m;
    return {
      width: cw,
      add: function (f, after) {
        var blk = f(cw);
        if (y + blk.h > bottom && y > m + 1) { pages.push(new Page()); y = m; }
        blk.draw(pages[pages.length - 1], m, y); y += blk.h + (after || 0);
      },
      pageCount: function () { return pages.length; },
      bytes: function () {
        var objs = [], n;
        objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
        objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
        objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
        var kids = [];
        pages.forEach(function (pg, i) {
          var po = 5 + i * 2, co = po + 1, s = pg.o.join('\n');
          kids.push(po + ' 0 R');
          objs[po] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + co + ' 0 R >>';
          objs[co] = '<< /Length ' + s.length + ' >>\nstream\n' + s + '\nendstream';
        });
        objs[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + pages.length + ' >>';
        var out = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n', offs = [];
        for (n = 1; n < objs.length; n++) { offs[n] = out.length; out += n + ' 0 obj\n' + objs[n] + '\nendobj\n'; }
        var xr = out.length;
        out += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n';
        for (n = 1; n < objs.length; n++) out += ('0000000000' + offs[n]).slice(-10) + ' 00000 n \n';
        out += 'trailer\n<< /Size ' + objs.length + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF';
        var u = new Uint8Array(out.length); for (var i = 0; i < out.length; i++) u[i] = out.charCodeAt(i) & 255;
        return u;
      }
    };
  }

  // ---------- remise à l'utilisateur ----------
  var PdfApi = {
    doc: doc, para: para, list: list, box: box, row: row, space: space, rule: rule, last: null,
    // iPad/iPhone en application installée : window.print() est sans effet
    needsPdf: function () {
      var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      var standalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
      return ios && standalone;
    },
    deliver: function (bytes, filename, title) {
      PdfApi.last = bytes;
      var blob = new Blob([bytes], { type: 'application/pdf' });
      try {
        var file = new File([blob], filename, { type: 'application/pdf' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: title || filename }).catch(function () {}); return 'share'; }
      } catch (e) { /* on retombe sur le téléchargement */ }
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = filename; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); }, 500);
      return 'download';
    }
  };
  window.MiniPDF = PdfApi;
})();

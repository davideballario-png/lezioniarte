/* Compatibilità con browser vecchi (es. Chrome 109 su Windows 7/8, LIM, tablet Android 8).
   Le lezioni usano light-dark() per i colori (Chrome 123+) e color-mix() (Chrome 111+).
   Dove non sono supportati, quei colori diventano non validi: sfondi trasparenti, testi invisibili,
   forme SVG nere. Qui, solo su quei browser, riscriviamo stili e attributi:
   - light-dark(a, b)       -> a oppure b secondo il tema attivo (data-theme o tema del sistema);
   - color-mix(in srgb, ...) -> il colore già mescolato (rgba), calcolato come fa il browser,
     leggendo il valore reale delle variabili (--bg, --accent, ...).
   Sui browser recenti non fa nulla. */
(function () {
  var S = window.CSS && CSS.supports;
  var needLD = !(S && CSS.supports('color', 'light-dark(#000, #fff)'));
  var needMix = !(S && CSS.supports('color', 'color-mix(in srgb, #000 50%, #fff)'));
  if (!needLD && !needMix) return;
  var root = document.documentElement, mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  var dark = false;
  function isDark() { var t = root.getAttribute('data-theme'); return t === 'dark' || (t !== 'light' && !!(mq && mq.matches)); }
  function has(t) { return !!t && ((needLD && t.indexOf('light-dark(') >= 0) || (needMix && t.indexOf('color-mix(') >= 0)); }

  /* sostituisce ogni "fn(" a, b, ...) con pick(argomenti), rispettando le parentesi annidate
     (le funzioni annidate negli argomenti le risolve pick, richiamando le funzioni qui sotto) */
  function swap(css, name, pick) {
    var out = '', i = 0, k;
    while ((k = css.indexOf(name, i)) >= 0) {
      out += css.slice(i, k);
      var j = k + name.length, depth = 1, args = [], start = j;
      for (; j < css.length && depth; j++) {
        var c = css.charAt(j);
        if (c === '(') depth++;
        else if (c === ')') { depth--; if (!depth) args.push(css.slice(start, j)); }
        else if (c === ',' && depth === 1) { args.push(css.slice(start, j)); start = j + 1; }
      }
      out += pick(args.map(function (s) { return s.trim(); }));
      i = j;
    }
    return out + css.slice(i);
  }
  function fixLD(t) { return swap(t, 'light-dark(', function (a) { var v = dark ? (a[1] || a[0]) : a[0]; return has(v) ? fixLD(v) : v; }); }

  /* ---- colori: da testo CSS a [r, g, b, a] ---- */
  var ctx = null;
  function rgba(s) {
    if (!ctx) { try { ctx = document.createElement('canvas').getContext('2d'); } catch (e) {} if (!ctx) return null; }
    s = s.trim(); if (!s) return null;
    if (/^transparent$/i.test(s)) return [0, 0, 0, 0];
    ctx.fillStyle = '#010203'; ctx.fillStyle = s; var a = ctx.fillStyle;
    if (a === '#010203' && !/^#010203$/i.test(s)) { ctx.fillStyle = '#040506'; ctx.fillStyle = s; if (ctx.fillStyle === '#040506') return null; a = ctx.fillStyle; }
    if (a.charAt(0) === '#') return [parseInt(a.substr(1, 2), 16), parseInt(a.substr(3, 2), 16), parseInt(a.substr(5, 2), 16), 1];
    var m = a.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1] : null;
  }

  /* ---- variabili CSS: valore reale (prima su :root, poi definizioni trovate nei fogli) ---- */
  var defs = {}, rootCS = null;
  function collectDefs(texts) {
    defs = {};
    texts.forEach(function (t) { var re = /(--[\w-]+)\s*:\s*([^;{}]+)/g, m; while ((m = re.exec(t))) defs[m[1]] = m[2].trim(); });
  }
  function lookup(name, seen) {
    if (seen[name]) return null; seen[name] = 1;
    var v = (rootCS && rootCS.getPropertyValue(name) || '').trim();
    if (!v) v = defs[name] || '';
    return v ? resolve(v, seen) : null;
  }
  /* sostituisce var(--x, riserva) col valore; null se una variabile non si trova */
  function resolve(t, seen) {
    var ok = true;
    if (has(t)) t = fixAll(t, seen);
    if (t.indexOf('var(') >= 0) t = swap(t, 'var(', function (a) {
      var v = lookup(a[0], Object.create(seen));
      if (v == null && a.length > 1) v = resolve(a.slice(1).join(','), seen);
      if (v == null) { ok = false; return 'var(' + a.join(',') + ')'; }
      return v;
    });
    return ok ? t : null;
  }

  /* color-mix(in srgb, A p%, B q%) calcolato come da specifica (alfa premoltiplicato) */
  function mix(a, seen) {
    function part(s) {
      var p = null, m = s.match(/\s+(-?[\d.]+)%$/) || s.match(/^(-?[\d.]+)%\s+/);
      if (m) { p = parseFloat(m[1]); s = s.replace(m[0], ''); }
      return { c: s.trim(), p: p };
    }
    var A = part(a[1] || ''), B = part(a[2] || '');
    var ca = resolve(A.c, seen), cb = resolve(B.c, seen);
    var x = ca != null && rgba(ca), y = cb != null && rgba(cb);
    /* variabile non risolvibile (es. definita su un singolo elemento): si usa il primo colore */
    if (!x || !y) return ca != null && rgba(ca) ? ca : A.c || 'transparent';
    var p1 = A.p, p2 = B.p;
    if (p1 == null && p2 == null) { p1 = 50; p2 = 50; } else if (p1 == null) p1 = 100 - p2; else if (p2 == null) p2 = 100 - p1;
    var sum = p1 + p2; if (sum <= 0) return 'transparent';
    var am = sum < 100 ? sum / 100 : 1; p1 /= sum; p2 /= sum;
    var al = x[3] * p1 + y[3] * p2;
    if (al <= 0) return 'rgba(0,0,0,0)';
    var r = [0, 1, 2].map(function (i) { return Math.round((x[i] * x[3] * p1 + y[i] * y[3] * p2) / al); });
    return 'rgba(' + r.join(',') + ',' + Math.round(al * am * 1000) / 1000 + ')';
  }
  function fixAll(t, seen) {
    seen = seen || {};
    if (needLD && t.indexOf('light-dark(') >= 0) t = fixLD(t);
    if (needMix && t.indexOf('color-mix(') >= 0) t = swap(t, 'color-mix(', function (a) { return mix(a, seen); });
    return t;
  }

  /* ---- fogli di stile <style> (anche quelli creati dagli script) ---- */
  var sheets = []; /* nodi <style> con .__cxo = testo originale, .__cxn = testo scritto da noi */
  function take(st) {
    if (st.__cxo != null && st.textContent === st.__cxn) return;
    var t = st.textContent; if (!has(t)) { if (st.__cxo != null) st.__cxo = null; return; }
    if (st.__cxo == null) sheets.push(st);
    st.__cxo = t; schedule();
  }
  /* fogli esterni dello stesso sito: si scaricano e si mettono in un <style> al loro posto */
  function link(l) {
    if (l.__cx || !l.href || l.href.indexOf(location.origin) !== 0) return; l.__cx = 1;
    fetch(l.href).then(function (r) { return r.text(); }).then(function (t) {
      if (!has(t)) return;
      var base = l.href.replace(/[^/]*$/, '');
      t = t.replace(/url\((['"]?)(?![a-z]+:|\/|#)([^'")]+)\1\)/g, function (m, q, u) { return 'url(' + q + base + u + q + ')'; });
      var st = document.createElement('style'); st.textContent = t;
      if (l.media) st.media = l.media;
      l.parentNode.insertBefore(st, l); take(st); apply(); l.disabled = true;
    }).catch(function () {});
  }

  /* ---- attributi: style="...", fill="color-mix(...)" negli SVG, ecc. ---- */
  var ATTR = ['style', 'fill', 'stroke', 'stop-color', 'flood-color', 'lighting-color', 'color'];
  var SEL = ATTR.map(function (a) { return '[' + a + '*="light-dark("],[' + a + '*="color-mix("]'; }).join(',');
  var els = [];
  function takeEl(el) {
    ATTR.forEach(function (a) {
      var v = el.getAttribute(a); if (!has(v)) return;
      if (!el.__cxa) { el.__cxa = {}; els.push(el); }
      el.__cxa[a] = v; el.setAttribute(a, fixAll(v)); schedule();
    });
  }
  function scan(n) {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'STYLE') { take(n); return; }
    if (n.tagName === 'LINK') { if (/stylesheet/i.test(n.rel)) link(n); return; }
    if (n.getAttribute) takeEl(n);
    if (n.querySelectorAll) {
      [].forEach.call(n.querySelectorAll('style'), take);
      [].forEach.call(n.querySelectorAll('link[rel~=stylesheet]'), link);
      [].forEach.call(n.querySelectorAll(SEL), takeEl);
    }
  }

  /* riscrive tutto: prima light-dark (così le variabili hanno il colore del tema),
     poi color-mix, leggendo i valori delle variabili */
  function apply() {
    pending = false;
    dark = isDark();
    sheets = sheets.filter(function (st) { return st.__cxo != null; });
    var texts = sheets.map(function (st) { return needLD ? fixLD(st.__cxo) : st.__cxo; });
    if (needMix) {
      sheets.forEach(function (st, i) { if (st.textContent !== texts[i]) { st.textContent = texts[i]; st.__cxn = texts[i]; } });
      collectDefs(texts);
      rootCS = getComputedStyle(root);
      texts = texts.map(function (t) { return t.indexOf('color-mix(') >= 0 ? fixAll(t) : t; });
    }
    sheets.forEach(function (st, i) { st.__cxn = texts[i]; if (st.textContent !== texts[i]) st.textContent = texts[i]; });
    els = els.filter(function (el) { return el.isConnected; });
    els.forEach(function (el) { for (var a in el.__cxa) el.setAttribute(a, fixAll(el.__cxa[a])); });
    rootCS = null;
  }
  var pending = false;
  function schedule() { if (!pending) { pending = true; (window.queueMicrotask || setTimeout)(function () { if (pending) apply(); }); } }

  scan(root); apply();
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'attributes') { schedule(); return; }
      [].forEach.call(m.addedNodes, scan);
      var t = m.target;
      if (t && t.tagName === 'STYLE') take(t); /* testo cambiato da uno script */
    });
    if (pending) apply();
  }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme'] });
  if (mq) (mq.addEventListener ? mq.addEventListener('change', apply) : mq.addListener(apply));
})();

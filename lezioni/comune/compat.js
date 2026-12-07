/* Compatibilità con browser vecchi (es. LIM con Chrome precedente al 2024).
   Le lezioni usano light-dark() per i colori (Chrome 123+) e color-mix() (Chrome 111+).
   Dove non sono supportati, tutti i colori diventano non validi: sfondi trasparenti
   (l'indice mostra le slide sotto) e grafici senza linee. Qui, solo su quei browser,
   riscriviamo i fogli di stile con il colore del tema attivo. Sui browser recenti non fa nulla. */
(function () {
  var S = window.CSS && CSS.supports;
  var needLD = !(S && CSS.supports('color', 'light-dark(#000, #fff)'));
  var needMix = !(S && CSS.supports('color', 'color-mix(in srgb, #000 50%, #fff)'));
  if (!needLD && !needMix) return;
  var root = document.documentElement, mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() { var t = root.getAttribute('data-theme'); return t === 'dark' || (t !== 'light' && !!(mq && mq.matches)); }
  /* sostituisce "fn(" a, b, ...) con pick(argomenti) rispettando le parentesi annidate */
  function swap(css, name, pick) {
    var out = '', i = 0, k;
    while ((k = css.indexOf(name, i)) >= 0) {
      out += css.slice(i, k);
      var j = k + name.length, depth = 1, args = [], start = j;
      for (; j < css.length && depth; j++) {
        var c = css[j];
        if (c === '(') depth++;
        else if (c === ')') { depth--; if (!depth) args.push(css.slice(start, j)); }
        else if (c === ',' && depth === 1) { args.push(css.slice(start, j)); start = j + 1; }
      }
      out += pick(args.map(function (s) { return s.trim(); }));
      i = j;
    }
    return out + css.slice(i);
  }
  function fix(css, dark) {
    if (needLD && css.indexOf('light-dark(') >= 0) css = swap(css, 'light-dark(', function (a) { return dark ? (a[1] || a[0]) : a[0]; });
    /* color-mix(in srgb, X p%, Y): si usa il primo colore (approssimazione) */
    if (needMix && css.indexOf('color-mix(') >= 0) css = swap(css, 'color-mix(', function (a) { return (a[1] || '').replace(/\s+\d+(\.\d+)?%$/, '') || 'transparent'; });
    return css;
  }
  var done = []; /* [nodo <style>, testo originale] */
  function take(st) {
    if (st.__cx) return; var t = st.textContent;
    if (t.indexOf('light-dark(') < 0 && t.indexOf('color-mix(') < 0) return;
    st.__cx = 1; done.push([st, t]); st.textContent = fix(t, isDark());
  }
  function scan(n) {
    if (n.nodeType !== 1) return;
    if (n.tagName === 'STYLE') take(n);
    else if (n.tagName === 'LINK' && /stylesheet/i.test(n.rel)) link(n);
    else if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('style,link[rel~=stylesheet]'), scan);
  }
  /* fogli esterni dello stesso sito: si scaricano e si mettono in un <style> al loro posto */
  function link(l) {
    if (l.__cx || !l.href || l.href.indexOf(location.origin) !== 0) return; l.__cx = 1;
    fetch(l.href).then(function (r) { return r.text(); }).then(function (t) {
      var base = l.href.replace(/[^/]*$/, '');
      t = t.replace(/url\((['"]?)(?![a-z]+:|\/|#)([^'")]+)\1\)/g, function (m, q, u) { return 'url(' + q + base + u + q + ')'; });
      var st = document.createElement('style'); st.textContent = t; l.parentNode.insertBefore(st, l); take(st); l.disabled = true;
    }).catch(function () {});
  }
  function redo() { var d = isDark(); done.forEach(function (x) { x[0].textContent = fix(x[1], d); }); }
  scan(root);
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'attributes') { redo(); return; }
      [].forEach.call(m.addedNodes, scan);
      if (m.target && m.target.tagName === 'STYLE' && m.target.__cx) { /* testo cambiato da uno script */
        for (var i = 0; i < done.length; i++) if (done[i][0] === m.target && m.target.textContent !== fix(done[i][1], isDark())) { m.target.__cx = 0; done.splice(i, 1); take(m.target); break; }
      }
    });
  }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-theme'] });
  if (mq) (mq.addEventListener ? mq.addEventListener('change', redo) : mq.addListener(redo));
})();

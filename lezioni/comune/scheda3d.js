/* Pagine dei modelli 3D: prendono il tema della lezione che le apre. Aperte da sole mettono lo sfondo della scheda. */
(function () {
  var h = document.documentElement, p = null;
  try { if (parent !== window && parent.document) p = parent.document; } catch (e) {}
  h.classList.toggle('sola', !p);
  /* con il testo della lezione aperto a sinistra il modello si sposta a destra: quota della larghezza; avvisa quando il testo si apre o si chiude */
  var testo = p && p.getElementById('tp');
  window.Scheda3D = {
    testo: function () { return !!(testo && testo.offsetWidth && innerWidth > 900); },
    segui: function (fn) { if (!testo || !parent.ResizeObserver) return; var r = new parent.ResizeObserver(function () { h.classList.toggle('con-testo', window.Scheda3D.testo()); fn(); }); r.observe(testo); addEventListener('pagehide', function () { r.disconnect(); }); }
  };
  var buio = matchMedia('(prefers-color-scheme:dark)');
  function tema() {
    var t = p ? p.documentElement.dataset.theme : '';
    t = t === 'dark' || t === 'light' ? t : buio.matches ? 'dark' : 'light';
    if (h.dataset.theme !== t) h.dataset.theme = t;
  }
  tema();
  if (buio.addEventListener) buio.addEventListener('change', tema);
  if (p) { var o = new parent.MutationObserver(tema); o.observe(p.documentElement, {attributes: true, attributeFilter: ['data-theme']}); addEventListener('pagehide', function () { o.disconnect(); }); }
})();
/* Gli stessi comandi in tutti i modelli: +, −, «Rimetti a posto», sempre nella fila in basso a destra, e gli stessi tasti della tastiera.
   api: zoom(k) con k > 1 avvicina, ruota(dx, dy) in radianti, casa() vista iniziale.
   Dentro una lezione le frecce cambiano slide: per girare il modello si usa Maiuscolo + freccia. Nella galleria e a modello aperto da solo bastano le frecce. */
if (/[?&]galleria/.test(location.search)) document.documentElement.classList.add('galleria');
Scheda3D.solo = document.documentElement.classList.contains('sola') || /[?&]galleria/.test(location.search);
Scheda3D.comandi = function (posto, api, prima) {
  var tr = function (x) { try { var g = window.Lingue || parent !== window && parent.Lingue; return g && g.t(x) || x; } catch (e) { return x; } };
  var g = document.createElement('span'); g.className = 'c3d'; g.setAttribute('role', 'group');
  g.innerHTML = '<button type="button" class="b sq" data-c3="1.25">+</button><button type="button" class="b sq" data-c3="0.8">−</button><button type="button" class="b casa" data-c3="0"></button>';
  posto.insertBefore(g, prima === undefined ? posto.firstChild : prima);
  var scrivi = function () { var b = g.children; b[0].setAttribute('aria-label', tr('Avvicina')); b[1].setAttribute('aria-label', tr('Allontana')); b[2].textContent = tr('Rimetti a posto'); };
  scrivi(); try { if (parent !== window) parent.document.addEventListener('lingue', function () { setTimeout(scrivi, 0); }); } catch (e) {}
  g.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); var k = +b.dataset.c3; if (k) api.zoom(k); else api.casa(); });
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.getAttribute && e.target.getAttribute('role') === 'slider') return;
    var f = {ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, -.09], ArrowDown: [0, .09]}[e.key], si = true;
    if (f && (Scheda3D.solo || e.shiftKey)) { if (api.ruota(f[0], f[1]) === false) return; }
    else if (e.key === '+' || e.key === '=') api.zoom(1.15); else if (e.key === '-') api.zoom(1 / 1.15);
    else if (e.key === '0' || e.key === 'Home' && Scheda3D.solo) api.casa(); else si = false;
    if (si) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
};
/* Scarica il file di un modello: avanza(quota da 0 a 1); se la rete si ferma per 20 secondi riprova una volta, poi dà errore invece di aspettare senza fine. */
Scheda3D.scarica = async function (url, avanza) {
  for (var giro = 0; ; giro++) {
    var c = new AbortController(), t, sveglia = function () { clearTimeout(t); t = setTimeout(function () { c.abort(); }, 20000); };
    try {
      sveglia();
      var r = await fetch(url, {signal: c.signal}); if (!r.ok) throw Error(url + ' ' + r.status);
      var tot = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0, n = 0, pezzi = [], l = r.body.getReader(), p;
      while (!(p = await l.read()).done) { sveglia(); pezzi.push(p.value); n += p.value.length; avanza(tot ? Math.min(1, n / tot) : n / (n + 2e6)); }
      return new Blob(pezzi);
    } catch (e) { if (giro) throw e; } finally { clearTimeout(t); }
  }
};

/* Mappe, video e modelli 3D a tutto schermo, con un tasto "Chiudi" sempre visibile.
   Le lezioni ingrandiscono mappe e contenuti incorporati (iframe) con la funzione "schermo intero"
   del browser: dentro un iframe ingrandito non c'è nessun tasto per uscire, e sulla LIM senza tastiera
   (niente Esc) restava difficile chiudere. Qui, senza toccare le lezioni:
   - se si chiede lo schermo intero di un iframe o di un video, si ingrandisce il riquadro che lo contiene
     (l'iframe non si ricarica) e il contenuto lo riempie tutto;
   - in alto a destra compare un tasto grande "✕ Chiudi"; chiudono anche Esc e il tasto Indietro del telefono.
   Lo schermo intero di tutta la pagina (tasto in basso a destra, schermo.js) non cambia.
   Uso: <script src="/lezioni/comune/ingrandisci.js?v=1"></script> prima di </body>. */
(function () {
  var d = document, root = d.documentElement, P = Element.prototype;
  if (window.__ingrandisci) return; window.__ingrandisci = 1;
  var fsEl = function () { return d.fullscreenElement || d.webkitFullscreenElement || null; };
  var exitFs = function () { var f = d.exitFullscreen || d.webkitExitFullscreen; if (f && fsEl()) { var p = f.call(d); if (p && p.catch) p.catch(function () {}); } };

  var st = d.createElement('style');
  st.textContent =
    '.fs-host:fullscreen{background:#000;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;border-radius:0!important;margin:0!important}' +
    '.fs-host:-webkit-full-screen{background:#000;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;border-radius:0!important;margin:0!important}' +
    '.fs-host:fullscreen .fs-on{position:fixed!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;z-index:1;border:0;transform:none!important}' +
    '.fs-host:-webkit-full-screen .fs-on{position:fixed!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;z-index:1;border:0;transform:none!important}' +
    '.fs-x{display:none;position:fixed;top:12px;right:12px;z-index:2147483647;align-items:center;gap:8px;height:48px;padding:0 20px 0 16px;border:2px solid #fff;border-radius:24px;' +
    'background:rgba(20,14,10,.82);color:#fff;font:700 18px/1 "Futura","Futura PT","Jost",system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 12px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent}' +
    '.fs-x svg{width:18px;height:18px}.fs-x:hover,.fs-x:focus-visible{background:#b23f1c;border-color:#b23f1c}' +
    '.fs-host:fullscreen>.fs-x{display:inline-flex}.fs-host:-webkit-full-screen>.fs-x{display:inline-flex}';
  (d.head || root).appendChild(st);

  var hosts = [];
  function btn(host) {
    var b = host.querySelector(':scope>.fs-x');
    if (b) return;
    b = d.createElement('button'); b.type = 'button'; b.className = 'fs-x'; b.setAttribute('aria-label', 'Chiudi');
    b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>Chiudi';
    /* il tocco sul tasto non deve arrivare alla lezione (che lo prenderebbe come "avanti/indietro") */
    ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(function (t) { b.addEventListener(t, function (e) { e.stopPropagation(); }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); exitFs(); });
    host.appendChild(b);
  }
  function wrap(name) {
    var orig = P[name]; if (typeof orig !== 'function') return;
    P[name] = function () {
      var el = this;
      if (el === root || el === d.body) return orig.apply(el, arguments);
      var host = el;
      if ((el.tagName === 'IFRAME' || el.tagName === 'VIDEO' || el.tagName === 'CANVAS') && el.parentElement) { host = el.parentElement; el.classList.add('fs-on'); }
      host.classList.add('fs-host'); hosts.push([host, el]); btn(host);
      try { history.pushState({ fs: 1 }, ''); pushed = true; } catch (e) {}
      return orig.apply(host, arguments);
    };
  }
  var pushed = false;
  wrap('requestFullscreen'); wrap('webkitRequestFullscreen'); wrap('webkitRequestFullScreen');

  /* uscita dallo schermo intero (anche se resta a tutto schermo la pagina, con il tasto di schermo.js) */
  function changed() {
    var cur = fsEl();
    hosts = hosts.filter(function (h) { if (h[0] === cur) return true; h[0].classList.remove('fs-host'); h[1].classList.remove('fs-on'); return false; });
    if (!hosts.length && pushed) { pushed = false; try { if (history.state && history.state.fs) history.back(); } catch (e) {} }
  }
  d.addEventListener('fullscreenchange', changed); d.addEventListener('webkitfullscreenchange', changed);
  /* Indietro del telefono / del browser: chiude l'ingrandimento invece di lasciare la lezione */
  addEventListener('popstate', function () { if (pushed && hosts.length) { pushed = false; exitFs(); } });
})();

/* Schermo intero pensato per la LIM (touch, spesso senza tastiera).
   1. Mappe, video e modelli 3D: se si chiede lo schermo intero di un iframe o di un video, si ingrandisce
      il riquadro che lo contiene (l'iframe non si ricarica) e il contenuto lo riempie tutto.
   2. Un tasto grande "✕ Chiudi" IN BASSO al centro chiude l'ingrandimento (chiudono anche Esc e il tasto
      Indietro del telefono).
   La pagina mantiene sempre le dimensioni native del browser. */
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
    '.fs-x{display:none;position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:2147483647;align-items:center;gap:10px;height:56px;padding:0 26px 0 20px;border:2px solid #fff;border-radius:28px;' +
    'background:rgba(20,14,10,.88);color:#fff;font:700 20px/1 "Futura","Futura PT","Jost",system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 14px rgba(0,0,0,.5);-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
    '.fs-x svg{width:20px;height:20px}.fs-x:hover,.fs-x:focus-visible{background:#b23f1c;border-color:#b23f1c}' +
    '.fs-host:fullscreen>.fs-x{display:inline-flex}.fs-host:-webkit-full-screen>.fs-x{display:inline-flex}' +
    /* tasto di schermo.js, a schermo intero di tutta la pagina */
    'html.fs-root #fsb{opacity:1!important;height:48px!important;padding:0 16px!important;gap:8px!important;border-radius:24px!important;background:rgba(20,14,10,.88)!important;color:#fff!important;border:2px solid #fff!important;box-shadow:0 2px 12px rgba(0,0,0,.45)}' +
    'html.fs-root #fsb::before{content:"Esci";order:2;font:700 17px/1 "Futura","Futura PT","Jost",system-ui,sans-serif}' +
    'html.fs-root #fsth{right:150px!important}html.fs-root #fsprev{right:192px!important}';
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
      try {
        var result = orig.apply(host, arguments);
        if (result && result.catch) result.catch(changed);
        return result;
      } catch (error) { changed(); throw error; }
    };
  }
  window.apriMedia = function (element) {
    var request = element.requestFullscreen || element.webkitRequestFullscreen;
    function fallback() {
      if (!element.isConnected || d.querySelector('.fs-alternativa')) return;
      var host = element.tagName === 'IFRAME' ? element.parentElement : element, close = d.createElement('button');
      host.classList.add('fs-alternativa');
      if (host.showPopover) {
        host.setAttribute('popover','manual');
        host.showPopover();
      }
      host.querySelector(':scope > .fs-x')?.remove();
      close.className = 'fs-x'; close.textContent = '\u00d7 Chiudi'; close.setAttribute('aria-label','Chiudi');
      function leave() {
        if (host.hidePopover && host.hasAttribute('popover')) {
          host.hidePopover();
          host.removeAttribute('popover');
        }
        host.classList.remove('fs-alternativa');
        close.remove();
        d.removeEventListener('keydown', escape, true);
      }
      function escape(e) { if (e.key === 'Escape') { e.stopPropagation(); leave(); } }
      close.onclick = leave;
      d.addEventListener('keydown', escape, true);
      host.appendChild(close);
      if (host.classList.contains('lt-modello')) host.dispatchEvent(new Event('modelloaperto',{bubbles:true}));
      close.focus();
    }
    if (!request) return fallback();
    try { var p = request.call(element); if (p && p.catch) p.catch(fallback); }
    catch (error) { fallback(); }
  };
  var pushed = false;
  wrap('requestFullscreen'); wrap('webkitRequestFullscreen'); wrap('webkitRequestFullScreen');

  /* uscita dallo schermo intero (anche se resta a tutto schermo la pagina, con il tasto di schermo.js) */
  function changed() {
    var cur = fsEl();
    if (cur?.classList.contains('lt-modello')) cur.dispatchEvent(new Event('modelloaperto',{bubbles:true}));
    hosts = hosts.filter(function (h) { if (h[0] === cur) return true; h[0].classList.remove('fs-host'); h[1].classList.remove('fs-on'); return false; });
    if (!hosts.length && pushed) { pushed = false; try { if (history.state && history.state.fs) history.back(); } catch (e) {} }
    root.classList.toggle('fs-root', cur === root || cur === d.body);
  }
  d.addEventListener('fullscreenchange', changed); d.addEventListener('webkitfullscreenchange', changed);
  /* Indietro del telefono / del browser: chiude l'ingrandimento invece di lasciare la lezione */
  addEventListener('popstate', function () { if (pushed && hosts.length) { pushed = false; exitFs(); } });
  changed();
})();

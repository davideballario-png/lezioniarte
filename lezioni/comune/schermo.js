/* Tasto "schermo intero" (in basso a destra, solo il simbolo): porta la lezione a tutto schermo e,
   premuto di nuovo, torna come prima. A schermo intero compare anche un tasto "Indietro" lì accanto:
   sulle LIM il tocco sul bordo alto dello schermo viene preso dal browser (schede di Chrome) e non dalla lezione.
   Se lo schermo intero è del browser (F11 o menu di Chrome), una pagina non può farlo terminare:
   il tasto allora spiega come uscire. */
(function () {
  var d = document, el = d.documentElement;
  var req = el.requestFullscreen || el.webkitRequestFullscreen, exit = d.exitFullscreen || d.webkitExitFullscreen;
  var api = function () { return !!(d.fullscreenElement || d.webkitFullscreenElement); };
  /* schermo intero del browser (F11): la finestra occupa tutto lo schermo ma la pagina non lo ha chiesto */
  var browserFs = function () {
    if (api()) return false;
    var mm = window.matchMedia && matchMedia('(display-mode: fullscreen)').matches;
    return mm || (innerWidth >= screen.width - 2 && innerHeight >= screen.height - 2);
  };
  var on = function () { return api() || browserFs(); };
  var svg = function (p) { return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' + p + '" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; };
  var ICON_IN = svg('M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4'), ICON_OUT = svg('M7 3v4H3M17 7h-4V3M13 17v-4h4M3 13h4v4');
  var st = d.createElement('style');
  st.textContent = '.fsk{position:fixed;bottom:8px;z-index:60;display:flex;align-items:center;justify-content:center;gap:4px;height:36px;min-width:36px;padding:0 6px;border:0;border-radius:8px;background:transparent;color:inherit;cursor:pointer;opacity:.75;font:500 14px "Futura","Futura PT","Jost",system-ui,sans-serif}' +
    '.fsk svg{width:20px;height:20px;flex:none}.fsk:hover{opacity:1}.fsk:focus-visible{outline:3px solid #b23f1c;outline-offset:2px}' +
    '#fsb{right:10px}#fsprev{right:52px;padding:0 10px}#fsprev[hidden]{display:none}body.dk .fsk{color:#f2e9dc}' +
    '#fsmsg{position:fixed;right:12px;bottom:52px;z-index:61;max-width:300px;padding:10px 14px;border-radius:10px;background:#221a14;color:#f4ece0;font:500 14px/1.4 "Futura","Futura PT","Jost",system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.3)}#fsmsg[hidden]{display:none}';
  d.head.appendChild(st);
  /* LIM: i tocchi vicino al bordo sono imprecisi. I tasti a margine vengono staccati dal bordo
     e ricevono una zona sensibile più grande (invisibile) intorno. */
  var lim = d.createElement('style');
  lim.textContent =
    '#fsb{right:18px;bottom:16px}#fsth{right:60px;bottom:16px}#fsprev{right:102px;bottom:16px}#fsmsg{bottom:62px}' +
    '#tb{bottom:16px!important;z-index:8!important}#tbtn{bottom:18px!important;left:18px!important}' +
    '#idxb,#thb{margin-top:6px}#ibtn{margin-top:6px;margin-right:8px}' +
    '.fsk,#tb,#tbtn,#idxb,#ibtn,#thb,.homel,#book button,#lib button{touch-action:manipulation}' +
    '.lim-hit::after{content:""!important;position:absolute!important;inset:-12px!important;border-radius:12px}';
  d.head.appendChild(lim);
  var hitSel = '#fsb,#fsth,#fsprev,#tb,#tbtn,#idxb,#ibtn,#thb,.homel';
  var hit = function () { [].forEach.call(d.querySelectorAll(hitSel), function (e) {
    if (e.classList.contains('lim-hit')) return;
    if (getComputedStyle(e).position === 'static') e.style.position = 'relative';
    e.classList.add('lim-hit'); }); };
  var b = d.createElement('button'); b.id = 'fsb'; b.type = 'button'; b.className = 'fsk';
  var pv = d.createElement('button'); pv.id = 'fsprev'; pv.type = 'button'; pv.className = 'fsk'; pv.hidden = true;
  pv.innerHTML = svg('M12.5 4l-6 6 6 6') + '<span>Indietro</span>'; pv.title = 'Slide precedente'; pv.setAttribute('aria-label', 'Slide precedente');
  /* tema chiaro / scuro, sempre a portata di mano (nei Romani c'è già il tasto in alto) */
  var th = d.createElement('button'); th.id = 'fsth'; th.type = 'button'; th.className = 'fsk';
  th.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg>';
  th.title = 'Tema chiaro o scuro'; th.setAttribute('aria-label', th.title);
  var isDark = function () { var t = el.dataset.theme; return t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); };
  th.addEventListener('click', function () {
    var t = isDark() ? 'light' : 'dark'; el.dataset.theme = t;
    try { localStorage.setItem('prei-theme', t); } catch (e) {}
    [].forEach.call(d.querySelectorAll('#themes [data-t]'), function (x) { x.setAttribute('aria-pressed', x.dataset.t === t); });
    setTimeout(function () { th.blur(); }, 0);
  });
  /* il tema scelto (da questo tasto, dall'Indice o dal tasto dei Romani) resta anche nelle altre lezioni */
  new MutationObserver(function () { try { var t = el.dataset.theme; if (t) localStorage.setItem('lez-theme', t); else localStorage.removeItem('lez-theme'); } catch (e) {} })
    .observe(el, { attributes: true, attributeFilter: ['data-theme'] });
  var msg = d.createElement('div'); msg.id = 'fsmsg'; msg.hidden = true; msg.setAttribute('role', 'status');
  msg.textContent = 'Lo schermo intero è stato attivato dal browser: per uscire premi F11 sulla tastiera.';
  var mt;
  function paint() {
    var f = api();
    b.innerHTML = f ? ICON_OUT : ICON_IN;
    b.title = f ? 'Esci dallo schermo intero' : 'Schermo intero';
    b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', f);
    b.hidden = !f && !req;
    pv.hidden = !on();
    if (!on()) msg.hidden = true;
  }
  var stop = function (e) { e.stopPropagation(); };
  [b, pv, th, msg].forEach(function (x) { ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach(function (t) { x.addEventListener(t, stop); }); });
  b.addEventListener('click', function () {
    var p;
    /* il tasto entra ed esce SEMPRE dallo schermo intero della pagina; se dopo l'uscita la finestra
       resta a tutto schermo (F11 del browser), spiega come uscire */
    if (api()) { p = exit.call(d); setTimeout(function () { if (browserFs()) { msg.hidden = false; clearTimeout(mt); mt = setTimeout(function () { msg.hidden = true; }, 7000); } }, 400); }
    else if (req) p = req.call(el);
    if (p && p.catch) p.catch(function () {});
    setTimeout(function () { b.blur(); }, 0);
  });
  /* "Indietro": come la freccia sinistra della tastiera, vale per tutte le lezioni */
  pv.addEventListener('click', function () {
    d.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37, bubbles: true }));
    setTimeout(function () { pv.blur(); }, 0);
  });
  d.addEventListener('fullscreenchange', paint); d.addEventListener('webkitfullscreenchange', paint);
  addEventListener('resize', function () { setTimeout(paint, 150); });
  paint();
  var add = function () { d.body.appendChild(pv); if (!d.getElementById('thb')) d.body.appendChild(th); d.body.appendChild(b); d.body.appendChild(msg); hit(); setTimeout(hit, 500); setTimeout(hit, 2000); };
  d.body ? add() : d.addEventListener('DOMContentLoaded', add);
})();

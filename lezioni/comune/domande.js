/* Menu "Domande" uguale per tutte le lezioni, accanto al tasto T.
   - Tasto "?" sempre visibile in basso a sinistra; apre un riquadro con 1-2 domande sulla slide.
   - Domande in 7 lingue (it, bn, ary, ar, zh, es, wo), nel file domande.js della cartella della lezione,
     scaricato solo la prima volta che si apre il riquadro. Formato:
       window.DOMANDE = [ ["titolo slide 1", { it: ["...", "..."], bn: [...], ... }], ... ]  (una riga per slide, in ordine)
   - La lingua è la stessa del pannello T: cambiandola qui cambia anche lì, e viceversa.
   - Sostituisce il vecchio tasto "?" di Sumeri, Etruschi e Cinquecento.
   Uso: <script src="/lezioni/comune/domande.js?v=1"></script> nel <head> della lezione. */
(function () {
  var d = document, LS = window.localStorage;
  var get = function (k) { try { return LS.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { LS.setItem(k, v); } catch (e) {} };

  var LANGS = [['it', 'Italiano'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['es', 'Español'], ['wo', 'Wolof']];
  var RTL = { ar: 1, ary: 1 };
  var TITLE = { it: 'Domande', bn: 'প্রশ্ন', ary: 'أسئلة', ar: 'أسئلة', zh: '问题', es: 'Preguntas', wo: 'Laaj' };
  var NONE = { it: 'Per questa slide non ci sono domande.', bn: 'এই স্লাইডের জন্য কোনো প্রশ্ন নেই।', ary: 'ما كايناش أسئلة فهاد الشريحة.', ar: 'لا توجد أسئلة لهذه الشريحة.', zh: '这张幻灯片没有问题。', es: 'No hay preguntas para esta diapositiva.', wo: 'Amul laaj ci bii xët.' };
  var okLang = function (l) { return LANGS.some(function (x) { return x[0] === l; }); };
  var lang = get('lez-lang') || get('prei-lang') || 'it'; if (!okLang(lang)) lang = 'it';
  var open = get('lez-qon') === '1';

  var css =
    '#qb{position:fixed;z-index:41;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:#000;color:#fff;' +
    'font:700 24px/1 "Futura","Futura PT","Jost",system-ui,sans-serif;padding:0;box-shadow:0 1px 6px rgba(0,0,0,.3);cursor:pointer;touch-action:manipulation;left:76px;bottom:16px}' +
    '#qb[aria-pressed=true]{background:#b23f1c;border-color:#b23f1c}#qb:focus-visible{outline:3px solid #ea7a4b;outline-offset:2px}' +
    '#qb::after{content:"";position:absolute;inset:-10px;border-radius:50%}' +
    /* tasto T (tutte le lezioni) più grande, e tasti delle lingue più alti: si toccano col dito */
    '#tb,#tbtn{width:48px!important;height:48px!important;font-size:21px!important;border-radius:50%!important}' +
    '#tl [data-l],#tp .langs [data-l]{min-height:44px!important;min-width:44px!important;padding:0 14px!important;font-size:16px!important;touch-action:manipulation}' +
    '#tp .langs,#tl{gap:6px!important;flex-wrap:wrap!important}' +
    '#qp{position:fixed;z-index:42;left:16px;bottom:78px;width:min(620px,calc(100vw - 32px));max-height:min(70vh,calc(100vh - 110px));overflow:auto;' +
    'box-sizing:border-box;padding:16px 18px 18px;border-radius:14px;background:#221a14;color:#f4ece0;box-shadow:0 10px 34px rgba(0,0,0,.45);' +
    'font:400 16px/1.4 "Futura","Futura PT","Jost",system-ui,sans-serif;touch-action:pan-y;-webkit-user-select:text;user-select:text}' +
    '#qp[hidden]{display:none}#qp .qh{display:flex;align-items:center;gap:10px;margin:0 0 10px}' +
    '#qp .qh b{font:700 22px/1.1 "Futura","Futura PT","Jost",system-ui,sans-serif;flex:1}#qp .qh span{color:#c9b8a3;font-size:15px}' +
    '#qp .qx{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:transparent;color:#f4ece0;font:400 26px/1 system-ui,sans-serif;cursor:pointer;padding:0}' +
    '#qp .ql{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}' +
    '#qp .ql button{min-height:44px;min-width:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:transparent;color:#f4ece0;font:500 16px/1 system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '#qp .ql button[aria-pressed=true]{background:#b23f1c;border-color:#b23f1c;color:#fff}' +
    '#qp ol{margin:0;padding:0 0 0 1.4em}#qp li{font-size:clamp(19px,1.6vw,30px);line-height:1.35;margin:0 0 .55em}#qp li::marker{color:#ea7a4b;font-weight:700}' +
    '#qp [dir=rtl] ol{padding:0 1.4em 0 0}#qp .qn{color:#c9b8a3;margin:0}' +
    '@media (max-width:600px){#qp{left:8px;width:calc(100vw - 16px);bottom:74px}}';

  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* indice della slide: dall'indirizzo (#12 o #slide-12) oppure dalla variabile cur della lezione */
  var cur = function () {
    var m = /(\d+)\s*$/.exec(location.hash || '');
    if (m) return Math.max(0, +m[1] - 1);
    try { var c = (0, eval)('cur'); if (typeof c === 'number') return Math.max(0, c); } catch (e) {}
    return 0;
  };
  var data = null, loading = false;
  var load = function () {
    if (data || loading) return; loading = true;
    var s = d.createElement('script'); s.src = 'domande.js';
    s.onload = function () { data = window.DOMANDE || []; render(); };
    s.onerror = function () { data = []; render(); };
    d.head.appendChild(s);
  };

  var qb, qp, last = -1, lastLang = '';
  function render() {
    if (!qp) return;
    qb.setAttribute('aria-pressed', open);
    qp.hidden = !open;
    if (!open) return;
    if (!data) { load(); return; }
    var i = cur(); last = i; lastLang = lang;
    var row = data[i], has = !!(row && row[1] && row[1][lang] && row[1][lang].length);
    var q = row && row[1] ? (has ? row[1][lang] : row[1].it || []) : [];
    var dir = RTL[lang] ? ' dir="rtl"' : '', qdir = has && RTL[lang] ? ' dir="rtl"' : ' dir="ltr"', ql = has ? lang : 'it';
    qp.innerHTML = '<div class="qh"><b lang="' + lang + '"' + dir + '>' + esc(TITLE[lang]) + '</b><span>' + (i + 1) + '</span>' +
      '<button class="qx" type="button" aria-label="Chiudi le domande">×</button></div>' +
      '<div class="ql" dir="ltr">' + LANGS.map(function (l) { return '<button type="button" data-ql="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (l[0] === lang) + '">' + l[1] + '</button>'; }).join('') + '</div>' +
      '<div lang="' + ql + '"' + qdir + '>' + (q.length ? '<ol>' + q.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p class="qn">' + esc(NONE[lang]) + '</p>') + '</div>';
  }
  /* il tasto "?" sta subito a destra del tasto T, qualunque sia la lezione */
  function place() {
    var t = d.getElementById('tb') || d.getElementById('tbtn');
    if (!t) return;
    /* dagli stili e non dalle misure a schermo: in alcune lezioni la pagina è rimpicciolita (ingrandisci.js) */
    var cs = getComputedStyle(t), L = parseFloat(cs.left), B = parseFloat(cs.bottom);
    if (cs.display === 'none' || isNaN(L) || isNaN(B)) return;
    qb.style.left = Math.round(L + t.offsetWidth + 12) + 'px';
    qb.style.bottom = Math.round(B + (t.offsetHeight - qb.offsetHeight) / 2) + 'px';
    qp.style.left = Math.round(L) + 'px';
    qp.style.bottom = Math.round(B + t.offsetHeight + 12) + 'px';
    /* pannello T aperto con un'altra lingua (le lezioni a file unico non rileggono la scelta): lo allineo */
    var on = d.querySelector('#tl [data-l][aria-pressed=true],#tp .langs [data-l].on');
    if (on && on.dataset.l !== lang) {
      var b = d.querySelector('#tl [data-l="' + lang + '"],#tp .langs [data-l="' + lang + '"]');
      if (b) b.click();
    }
  }
  function setLang(l, fromMenu) {
    if (!okLang(l) || (l === lang && !fromMenu)) return;
    lang = l; set('lez-lang', l); set('prei-lang', l);
    if (fromMenu) {
      /* stessa lingua anche nel pannello T, se è aperto */
      var b = d.querySelector('#tl [data-l="' + l + '"],#tp [data-l="' + l + '"]');
      if (b && b.getAttribute('aria-pressed') !== 'true' && !b.classList.contains('on')) b.click();
    }
    render();
  }

  function init() {
    var st = d.createElement('style'); st.id = 'domande-css'; st.textContent = css; d.head.appendChild(st);
    qb = d.createElement('button'); qb.id = 'qb'; qb.type = 'button'; qb.textContent = '?';
    qb.title = 'Domande sulla slide'; qb.setAttribute('aria-label', 'Domande sulla slide'); qb.setAttribute('aria-controls', 'qp');
    qp = d.createElement('div'); qp.id = 'qp'; qp.hidden = true; qp.setAttribute('role', 'dialog'); qp.setAttribute('aria-label', 'Domande');
    d.body.appendChild(qb); d.body.appendChild(qp);
    /* i tocchi sul tasto e sul riquadro non devono cambiare slide */
    var stop = function (e) { e.stopPropagation(); };
    [qb, qp].forEach(function (x) { ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'wheel', 'keydown'].forEach(function (t) { x.addEventListener(t, stop); }); });
    qb.addEventListener('click', function () { open = !open; set('lez-qon', open ? '1' : '0'); render(); setTimeout(function () { qb.blur(); }, 0); });
    qp.addEventListener('click', function (e) {
      if (e.target.closest('.qx')) { open = false; set('lez-qon', '0'); render(); return; }
      var b = e.target.closest('[data-ql]'); if (b) setLang(b.dataset.ql, true);
    });
    /* lingua scelta nel pannello T: vale anche per le domande */
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('#tl [data-l],#tp [data-l]');
      if (b) setLang(b.dataset.l, false);
    }, true);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { open = false; set('lez-qon', '0'); render(); } });
    addEventListener('hashchange', function () { if (open) render(); });
    setInterval(function () { place(); if (open && (cur() !== last || lang !== lastLang)) render(); }, 300);
    place(); render();
    /* lezione senza file delle domande (ancora da scrivere): niente tasto "?" nuovo e resta quello vecchio, se c'è.
       Con il file: il vecchio menu domande (Sumeri, Etruschi, Cinquecento) si spegne e si nasconde. */
    var none = function () { qb.style.display = 'none'; open = false; render(); };
    if (!window.fetch) return none();
    fetch('domande.js', { method: 'HEAD', cache: 'no-cache' }).then(function (r) {
      if (!r.ok) return none();
      var s2 = d.createElement('style'); s2.textContent = '#qbtn,#tp .qz{display:none!important}#tp.qonly{display:none!important}'; d.head.appendChild(s2);
      var old = d.getElementById('qbtn'); if (old && old.classList.contains('on')) old.click();
    }).catch(none);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();

/* Menu "Domande" uguale per tutte le lezioni, accanto al tasto T.
   - Tasto "?" sempre visibile in basso a sinistra; apre un riquadro con 1-2 domande sulla slide.
   - Domande in 7 lingue (it, bn, ary, ar, zh, es, wo), nel file domande.js della cartella della lezione,
     scaricato solo la prima volta che si apre il riquadro. Formato:
       window.DOMANDE = [ ["titolo slide 1", { it: ["...", "..."], bn: [...], ... }], ... ]  (una riga per slide, in ordine)
   - La lingua è la stessa del pannello T: cambiandola qui cambia anche lì, e viceversa.
   - Carta che si gira: se il pannello T è aperto, "?" gira la carta e le domande compaiono al posto del testo
     (mai testo e domande insieme); "↻ Testo", "?" o T la rigirano.
   - Sostituisce il vecchio tasto "?" di Sumeri, Etruschi e Cinquecento.
   Uso: <script src="/lezioni/comune/domande.js?v=1"></script> nel <head> della lezione. */
(function () {
  var d = document, LS = window.localStorage;
  var get = function (k) { try { return LS.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { LS.setItem(k, v); } catch (e) {} };

  var G = window.Lingue, LANGS = G.elenco;
  var RTL = { ar: 1, ary: 1 };
  var TITLE = { it: 'Domande', en: 'Questions', fr: 'Questions', bn: 'প্রশ্ন', ary: 'أسئلة', ar: 'أسئلة', zh: '问题', es: 'Preguntas', wo: 'Laaj' };
  var NONE = { it: 'Per questa slide non ci sono domande.', en: 'There are no questions for this slide.', fr: 'Il n’y a pas de questions pour cette diapositive.', bn: 'এই স্লাইডের জন্য কোনো প্রশ্ন নেই।', ary: 'ما كايناش أسئلة فهاد الشريحة.', ar: 'لا توجد أسئلة لهذه الشريحة.', zh: '这张幻灯片没有问题。', es: 'No hay preguntas para esta diapositiva.', wo: 'Amul laaj ci bii xët.' };
  var BACK = { it: 'Testo', en: 'Text', fr: 'Texte', bn: 'লেখা', ary: 'النص', ar: 'النص', zh: '文字', es: 'Texto', wo: 'Mbind' };
  var okLang = function (l) { return LANGS.some(function (x) { return x[0] === l; }); };
  var lang = G.lingua;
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
    /* carta che si gira */
    'html.qflip #tp{visibility:hidden!important}' +
    '#qp.flip{max-height:none;padding-bottom:0;border:2px solid #ea7a4b;display:flex;flex-direction:column}#qp.flip .qbody{flex:1 0 auto}' +
    '#qp .qf{position:sticky;bottom:0;margin:14px -18px 0;padding:12px 18px 16px;background:#221a14;border-top:1px solid rgba(255,255,255,.15)}' +
    '#qp .qt{display:block;width:100%;min-height:56px;padding:0 18px;border-radius:999px;border:0;background:#b23f1c;color:#fff;font:700 21px/1 "Futura","Futura PT","Jost",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '#qb.pill{width:auto;min-width:48px;padding:0 18px;border-radius:24px;font-size:19px;white-space:nowrap}' +
    '@keyframes qOut{from{rotate:y 0deg}to{rotate:y 90deg}}@keyframes qIn{from{rotate:y -90deg}to{rotate:y 0deg}}' +
    '.q-out{animation:qOut .17s ease-in forwards}.q-in{animation:qIn .17s ease-out}' +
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

  var qb, qp, last = -1, lastLang = '', flip = false, busy = false;
  var tpEl = function () { return d.getElementById('tp'); };
  /* pannello T aperto (anche se nascosto dietro la carta delle domande) */
  var tpOpen = function () { var t = tpEl(); if (!t || t.hidden) return false; var cs = getComputedStyle(t); return cs.display !== 'none' && t.offsetWidth > 0 && t.offsetHeight > 0; };
  var tBtn = function () { return d.getElementById('tb') || d.getElementById('tbtn'); };
  /* la carta delle domande si mette esattamente dove sta il pannello T */
  function cover() {
    var t = tpEl(); if (!t || !qp) return;
    var r = t.getBoundingClientRect(), x = r.left, y = r.top, w = r.width, h = r.height, b = d.body;
    /* niente sovrapposizioni: la carta si accorcia sopra e sotto per lasciare liberi gli altri tasti e le fasce Indietro/Avanti */
    var top = y, bot = y + h, mid = y + h / 2;
    var els = d.querySelectorAll('button,a,[role=button],.u-right,.u-bar,#uprev,#unext');
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === qb || t.contains(e) || qp.contains(e)) continue;
      var q = e.getBoundingClientRect(); if (!q.width || !q.height || q.right <= x || q.left >= x + w || q.bottom <= y || q.top >= y + h) continue;
      var c = getComputedStyle(e); if (c.visibility === 'hidden' || c.display === 'none' || c.pointerEvents === 'none') continue;
      if (q.top + q.height / 2 < mid) top = Math.max(top, q.bottom + 8); else bot = Math.min(bot, q.top - 8);
    }
    if (bot - top > 200) { y = top; h = bot - top; }
    if (getComputedStyle(b).transform !== 'none') { var br = b.getBoundingClientRect(), k = br.width / (b.offsetWidth || br.width) || 1; x = (x - br.left) / k; y = (y - br.top) / k; w /= k; h /= k; }
    var st = qp.style; st.left = Math.round(x) + 'px'; st.top = Math.round(y) + 'px'; st.bottom = 'auto'; st.width = Math.round(w) + 'px'; st.height = Math.round(h) + 'px';
  }
  function setFlip(on) {
    flip = on; d.documentElement.classList.toggle('qflip', on); qp.classList.toggle('flip', on);
    if (on) cover(); else { qp.style.top = qp.style.width = qp.style.height = ''; place(); }
  }
  /* animazione: la faccia visibile si gira di 90°, poi compare l'altra */
  function turn(a, mid) {
    if (d.documentElement.classList.contains("lim")) { mid(); return; }
    if (busy) return; busy = true;
    var done = function () { busy = false; };
    var show = function () { mid(); var v = open ? qp : (tpOpen() ? tpEl() : null); if (v) { v.classList.add('q-in'); setTimeout(function () { v.classList.remove('q-in'); done(); }, 190); } else done(); };
    if (!a || a.hidden || !a.offsetWidth) return show();
    a.classList.add('q-out'); setTimeout(function () { a.classList.remove('q-out'); show(); }, 170);
  }
  /* testo -> domande */
  function showQ() {
    if (tpOpen()) turn(tpEl(), function () { open = true; set('lez-qon', '1'); setFlip(true); render(); });
    else turn(null, function () { open = true; set('lez-qon', '1'); render(); });
  }
  /* domande -> testo (o chiusura, se il testo non era aperto) */
  function hideQ() {
    var wasFlip = flip;
    turn(qp, function () { open = false; set('lez-qon', '0'); if (wasFlip) setFlip(false); render(); });
  }
  function render() {
    if (!qp) return;
    qb.setAttribute('aria-pressed', open);
    qp.hidden = !open;
    if (!open) return;
    if (!data) { load(); return; }
    var i = cur(); last = i; lastLang = lang;
    var row = data[i], has = !!(row && row[1] && row[1][lang] && row[1][lang].length);
    var q = row && row[1] ? (has ? row[1][lang] : row[1].it || []) : [];
    if (!has && q.length && q.every(function (x) { return G.ha(x); })) { q = q.map(function (x) { return G.t(x); }); has = true; }
    var dir = RTL[lang] ? ' dir="rtl"' : '', qdir = has && RTL[lang] ? ' dir="rtl"' : ' dir="ltr"', ql = has ? lang : 'it';
    qp.innerHTML = '<div class="qh"><b lang="' + lang + '"' + dir + '>' + esc(TITLE[lang]) + '</b><span>' + (i + 1) + '</span>' +
      (flip ? '</div>' : '<button class="qx" type="button" aria-label="Chiudi le domande">×</button></div>') +
      '<div class="ql" dir="ltr">' + LANGS.map(function (l) { return '<button type="button" data-ql="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (l[0] === lang) + '">' + l[1] + '</button>'; }).join('') + '</div>' +
      '<div class="qbody" lang="' + ql + '"' + qdir + '>' + (q.length ? '<ol>' + q.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p class="qn">' + esc(NONE[lang]) + '</p>') + '</div>' +
      (flip ? '<div class="qf"><button class="qt" type="button" lang="' + lang + '">↻ ' + esc(BACK[lang]) + '</button></div>' : '');
  }
  /* il tasto "?" sta subito a destra del tasto T, qualunque sia la lezione */
  /* il tasto "?" dice che cosa fa: "? Domande" sopra il testo, "↻ Testo" sopra le domande */
  function label() {
    var t = open && flip ? '↻ ' + BACK[lang] : (!open && tpOpen() ? '? ' + TITLE[lang] : '?');
    if (qb.textContent !== t) { qb.textContent = t; qb.classList.toggle('pill', t !== '?'); qb.setAttribute('lang', lang); }
  }
  function place() {
    if (qb) label();
    var t = d.getElementById('tb') || d.getElementById('tbtn');
    if (!t) return;
    var cs = getComputedStyle(t), L = parseFloat(cs.left), B = parseFloat(cs.bottom);
    if (cs.display === 'none' || isNaN(L) || isNaN(B)) return;
    qb.style.left = Math.round(L + t.offsetWidth + 12) + 'px';
    qb.style.bottom = Math.round(B + (t.offsetHeight - qb.offsetHeight) / 2) + 'px';
    if (flip) cover(); else {
      qp.style.left = Math.round(L) + 'px';
      qp.style.bottom = Math.round(B + t.offsetHeight + 12) + 'px';
    }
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
    qb.addEventListener('click', function () { if (open) hideQ(); else showQ(); setTimeout(function () { qb.blur(); }, 0); });
    qp.addEventListener('click', function (e) {
      if (e.target.closest('.qx,.qt')) { hideQ(); return; }
      var b = e.target.closest('[data-ql]'); if (b) setLang(b.dataset.ql, true);
    });
    /* tasto T: con la carta girata la rigira sul testo (senza chiudere il pannello);
       con le domande aperte da sole, il testo prende il loro posto */
    d.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('#tb,#tbtn'); if (!t || !open) return;
      if (flip && tpOpen()) { e.stopPropagation(); e.preventDefault(); hideQ(); return; }
      open = false; set('lez-qon', '0'); render();
    }, true);
    /* lingua scelta nel pannello T: vale anche per le domande */
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('#tl [data-l],#tp [data-l]');
      if (b) setLang(b.dataset.l, false);
    }, true);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) hideQ(); });
    addEventListener('hashchange', function () { if (open) render(); });
    d.addEventListener('lingue', function () { if (open) render(); });
    function syncPanel() {
      if (!busy && open) {
        var to = tpOpen();
        if (flip && !to) { setFlip(false); render(); }       /* pannello T chiuso dalla lezione: le domande restano da sole */
        else if (!flip && to) { setFlip(true); render(); }   /* testo e domande aperti insieme (es. dopo ricarica): carta girata */
      }
      place(); if (open && (cur() !== last || lang !== lastLang)) render();
    }
    var watch = new MutationObserver(syncPanel);
    var counter = d.getElementById('cnt');
    if (counter) watch.observe(counter, {childList:true});
    [tpEl(), d.getElementById('tbtn'), d.body].forEach(function (el) {
      if (el) watch.observe(el, {attributes:true, attributeFilter:['hidden','class']});
    });
    addEventListener('resize', syncPanel);
    place(); render();
    /* lezione senza file delle domande (ancora da scrivere): niente tasto "?" nuovo e resta quello vecchio, se c'è.
       Con il file: il vecchio menu domande (Sumeri, Etruschi, Cinquecento) si spegne e si nasconde. */
    var none = function () { qb.style.display = 'none'; open = false; if (flip) setFlip(false); render(); };
    if (!window.fetch) return none();
    fetch('domande.js', { method: 'HEAD', cache: 'no-cache' }).then(function (r) {
      if (!r.ok) return none();
      var s2 = d.createElement('style'); s2.textContent = '#qbtn,#tp .qz{display:none!important}#tp.qonly{display:none!important}'; d.head.appendChild(s2);
      var old = d.getElementById('qbtn'); if (old && old.classList.contains('on')) old.click();
    }).catch(none);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();

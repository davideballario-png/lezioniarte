/* Comandi uguali per tutte le lezioni (modello: Preistoria).
   Per le lezioni nate con una grafica diversa (oggi: Quattrocento):
   nasconde barre, indice e tasto T originali e mette quelli della Preistoria,
   collegati alle funzioni della lezione (go, cur, S, CH, IMGS).
   Uso: <script src="/lezioni/comune/uniforme.js" data-classe="terza"></script> prima di schermo.js */
(function () {
  var d = document, el = d.documentElement;
  var me = d.currentScript, classe = (me && me.dataset.classe) || 'terza';
  var NOMI = { prima: 'Prima', seconda: 'Seconda', terza: 'Terza' };
  try { var t0 = localStorage.getItem('lez-theme'); if (t0 === 'light' || t0 === 'dark') el.dataset.theme = t0; } catch (e) {}

  var css =
    "@font-face{font-family:'Archivo';font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/fonts/archivo-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}" +
    "@font-face{font-family:'ArcWide';font-weight:400;font-stretch:125%;font-display:swap;src:url(/fonts/archivo-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}" +
    "@font-face{font-family:'Archivo';font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/fonts/archivo-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}" +
    "@font-face{font-family:'ArcWide';font-weight:400;font-stretch:125%;font-display:swap;src:url(/fonts/archivo-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}" +
    "@font-face{font-family:'Archivo';font-style:italic;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url(/fonts/archivo-corsivo-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}" +
    "@font-face{font-family:'Instrument Serif';font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-corsivo-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}" +
    "@font-face{font-family:'Instrument Serif';font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/instrument-corsivo-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}" +
    "@font-face{font-family:'Instrument Serif';font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-corsivo-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}" +
    "@font-face{font-family:'Instrument Serif';font-style:italic;font-weight:400;font-display:swap;src:url(/fonts/instrument-corsivo-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}" +
    "html{font-synthesis:none}" +
    ':root{color-scheme:light dark;' +
    '--bg:light-dark(#ebe3d5,#17120f)!important;--ink:light-dark(#221a14,#f0e7d9)!important;--mut:light-dark(#6c5d4f,#b2a391)!important;' +
    '--och:light-dark(#b23f1c,#ea7a4b)!important;--card:light-dark(#f5efe5,#221a15)!important;--line:light-dark(#d3c6b2,#3b3028)!important;' +
    '--bar:50px!important;--barH:50px!important;--arc:ArcWide,Archivo,system-ui,sans-serif;--fut:Archivo,system-ui,sans-serif;--hel:Archivo,Arial,sans-serif}' +
    ':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}' +
    'body{background:var(--bg)!important}' +
    /* comandi originali nascosti */
    'body>#top,body>#bot,body>#prog,body>#tbtn,body>#idx{display:none!important}' +
    /* comandi della Preistoria */
    '.u-bar{position:fixed;left:0;right:0;z-index:5;height:50px;display:flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--mut);font:500 14px var(--fut);gap:8px;padding:0 16px;cursor:pointer}' +
    '.u-bar:hover .lab{color:var(--och)}.u-top{top:0}.u-bot{bottom:0}' +
    '.u-bar .lab{display:inline-flex;gap:6px;align-items:center}.u-bar svg{width:16px;height:16px}.u-bar small{font-size:12px;opacity:.85}' +
    '.u-prog{position:fixed;top:0;left:0;height:3px;background:var(--och);z-index:6;transition:width .5s}' +
    '.u-right{position:fixed;top:8px;right:max(4vw,16px);z-index:7;display:flex;align-items:center;gap:10px;font:500 14px var(--fut);color:var(--mut)}' +
    '#idxb{border:1px solid var(--line);background:var(--card);border-radius:999px;height:34px;padding:0 14px;font:500 13px var(--fut);color:var(--ink);cursor:pointer}' +
    '.homel{position:fixed;top:12px;left:max(4vw,16px);z-index:30;display:inline-flex;align-items:center;min-height:30px;line-height:1;padding:0 12px;margin-left:-12px;gap:.3em;border-radius:999px;' +
    'font:700 14px var(--fut);color:var(--ink);text-decoration:none;background:color-mix(in srgb,var(--bg) 82%,transparent)}.homel:hover{color:var(--och)}' +
    '#tb{position:fixed;left:max(1.5vw,10px);bottom:8px;z-index:8;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:#000;color:#fff;font:700 15px/1 var(--fut);padding:0;box-shadow:0 1px 6px rgba(0,0,0,.3);cursor:pointer}' +
    '#tb[aria-pressed=true]{background:var(--och);border-color:var(--och)}' +
    '@media(max-width:600px){.u-bar small{display:none}.homel span{display:none}}' +
    /* indice */
    '#uidx{position:fixed;inset:0;z-index:15;background:var(--bg);overflow:auto;padding:70px max(4vw,16px) 70px;color:var(--ink)}#uidx[hidden]{display:none}' +
    '#uidx .themes{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line)}' +
    '#uidx .themes span{font:700 15px var(--fut)}#uidx .seg{display:flex;border:1px solid var(--line);border-radius:999px;padding:3px;background:var(--card)}' +
    '#uidx .seg button{border:0;background:transparent;border-radius:999px;height:38px;padding:0 15px;font:500 14px var(--fut);color:var(--ink);cursor:pointer}' +
    '#uidx .seg button[aria-pressed=true]{background:var(--och);color:#fff}' +
    '#uidx h3{font:700 20px var(--fut);margin:24px 0 10px;color:var(--och)}' +
    '#uidx .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}' +
    '#uidx .g button{all:unset;cursor:pointer;position:relative;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:8px;overflow:hidden}' +
    '#uidx .g button:hover,#uidx .g button.on{border-color:var(--och)}#uidx .g button.on{box-shadow:0 0 0 2px var(--och)}' +
    '#uidx .g .im{aspect-ratio:16/10;background:light-dark(#e3dccf,#2a231d) center/cover no-repeat}' +
    '#uidx .g i{position:absolute;left:8px;top:8px;min-width:42px;height:42px;padding:0 9px;border-radius:21px;background:var(--och);color:#fff;font:700 21px/42px var(--fut);font-style:normal;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)}' +
    '#uidx .g b{padding:10px 12px;font:500 15px/1.25 var(--fut)}' +
    '#uidx .x{position:fixed;top:8px;right:max(4vw,16px);z-index:2}';
  var st = d.createElement('style'); st.id = 'uniforme'; st.textContent = css; d.head.appendChild(st);

  var up = '<svg viewBox="0 0 16 16"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var dn = '<svg viewBox="0 0 16 16"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var wrap = d.createElement('div');
  wrap.innerHTML =
    '<a class="homel" href="/' + classe + '/" aria-label="Torna alla classe">← <span>' + NOMI[classe] + '</span></a>' +
    '<div class="u-prog" id="uprog"></div>' +
    '<button class="u-bar u-top" id="uprev" aria-label="Indietro"><span class="lab">' + up + 'Indietro <small>(tocca in alto)</small></span></button>' +
    '<div class="u-right"><span id="ucnt"></span><button id="idxb">Indice</button></div>' +
    '<button id="tb" aria-label="Mostra il testo" aria-pressed="false">T</button>' +
    '<button class="u-bar u-bot" id="unext" aria-label="Avanti"><span class="lab">' + dn + 'Avanti <small>(tocca in basso)</small></span></button>' +
    '<div id="uidx" hidden><button class="x" id="idxx" style="border:1px solid var(--line);background:var(--card);border-radius:999px;height:34px;padding:0 14px;font:500 13px var(--fut);color:var(--ink);cursor:pointer">Chiudi</button>' +
    '<div class="themes" id="themes"><span>Tema</span><div class="seg"><button data-t="auto">Automatico</button><button data-t="light">Chiaro</button><button data-t="dark">Scuro</button></div></div><div id="uidxin"></div></div>';
  while (wrap.firstChild) d.body.appendChild(wrap.firstChild);

  var $ = function (s) { return d.getElementById(s); };
  /* accesso alle variabili della lezione (const/let di primo livello) */
  var get = function (n) { try { return (0, eval)(n); } catch (e) { return undefined; } };
  var N = function () { var S = get('S'); return S ? S.length : 0; };
  var C = function () { var c = get('cur'); return typeof c === 'number' ? c : 0; };
  var goto = function (i) { var n = N(); if (i < 0 || i >= n) return; var g = get('go'); if (g) g(i, i > C() ? 1 : -1); };

  $('uprev').onclick = function () { var p = get('prev'); if (p) p(); else goto(C() - 1); };
  $('unext').onclick = function () { var x = get('next'); if (x) x(); else goto(C() + 1); };
  var tnat = $('tbtn');
  $('tb').onclick = function () { if (tnat) tnat.click(); setTimeout(sync, 50); };

  /* indice nello stile della Preistoria */
  var thumb = function (s) {
    var I = get('IMGS') || {}, T = get('THUMBS') || {};
    for (var k = 0; k < (s.m || []).length; k++) { var f = s.m[k].f; if (f && (T[f] || I[f])) return T[f] || I[f]; }
    return '';
  };
  var esc = function (t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var built = false;
  var build = function () {
    var S = get('S') || [], CH = get('CH') || [], h = '', last = -1;
    S.forEach(function (s, i) {
      var ch = s.ch || 0;
      if (ch !== last) { if (last >= 0) h += '</div>'; h += '<h3>' + esc(CH[ch] || '') + '</h3><div class="g">'; last = ch; }
      var im = thumb(s), tt = String(s.h || '').replace(/<[^>]+>/g, '');
      h += '<button data-i="' + i + '"><div class="im"' + (im ? ' style="background-image:url(\'' + im + '\')"' : '') + '></div><i>' + (i + 1) + '</i><b>' + esc(tt) + '</b></button>';
    });
    if (last >= 0) h += '</div>';
    $('uidxin').innerHTML = h; built = true;
  };
  var marks = function () {
    var t = el.dataset.theme || 'auto';
    [].forEach.call(d.querySelectorAll('#themes [data-t]'), function (b) { b.setAttribute('aria-pressed', b.dataset.t === t); });
  };
  $('idxb').onclick = function () {
    if (!built) build();
    var c = C();
    [].forEach.call(d.querySelectorAll('#uidxin button'), function (b) { b.classList.toggle('on', +b.dataset.i === c); });
    marks(); $('uidx').hidden = false;
    var on = d.querySelector('#uidxin button.on'); if (on) on.scrollIntoView({ block: 'center' });
  };
  $('idxx').onclick = function () { $('uidx').hidden = true; };
  $('uidx').addEventListener('click', function (e) {
    var b = e.target.closest('#uidxin button'); if (b) { $('uidx').hidden = true; goto(+b.dataset.i); return; }
    var t = e.target.closest('#themes [data-t]');
    if (t) { var v = t.dataset.t; if (v === 'auto') delete el.dataset.theme; else el.dataset.theme = v; try { localStorage.setItem('lez-theme', v); } catch (e2) {} marks(); }
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('uidx').hidden) { $('uidx').hidden = true; e.stopPropagation(); } }, true);

  /* contatore, barra di avanzamento, stato del tasto T */
  var sync = function () {
    var n = N(), c = C();
    $('ucnt').textContent = n ? (c + 1) + ' / ' + n : '';
    $('uprog').style.width = n > 1 ? (c / (n - 1) * 100) + '%' : '0';
    $('uprev').disabled = c <= 0; $('unext').disabled = c >= n - 1;
    var on = false;
    ['tpan', 'tp'].forEach(function (id) { var p = $(id); if (p && (p.classList.contains('on') || p.classList.contains('open') || p.classList.contains('show'))) on = true; });
    if (tnat && (tnat.classList.contains('on') || tnat.getAttribute('aria-pressed') === 'true')) on = true;
    $('tb').setAttribute('aria-pressed', on);
  };
  setInterval(sync, 250); sync();
})();

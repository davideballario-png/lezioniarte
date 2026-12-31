/* Comandi e aspetto della Preistoria per le lezioni fatte con il "motore" (window.LESSON):
   Sumeri, Etruschi, Cinquecento.
   - barre "Indietro (tocca in alto)" / "Avanti (tocca in basso)", barra di avanzamento
   - in alto: link alla classe, riquadro "Libro p. N", contatore "N / tot", pulsante "Indice"
   - copertina con titolo grande in grassetto e pulsante con il nome dell'opera
   - indice a schede con numero e titolo, raggruppate per capitolo, con la scelta del tema
   - tasto T rotondo
   Il motore deve esporre window.LEZ = { go(i), next(), prev(), cur(), zoom(k) }.
   Uso: <script src="/lezioni/comune/comandi.js?v=1"></script> nel <head>. */
(function () {
  var d = document, el = d.documentElement;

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
    ':root{--u-och:light-dark(#b23f1c,#ea7a4b);--u-ink:light-dark(#221a14,#f0e7d9);--u-mut:light-dark(#6c5d4f,#b2a391);--u-card:light-dark(#f5efe5,#221a15);--u-line:light-dark(#d3c6b2,#3b3028);--u-bg:light-dark(#ebe3d5,#17120f);' +
    '--u-fut:Archivo,system-ui,sans-serif}' +
    ':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}' +
    /* comandi originali del motore: nascosti */
    '#top,#progress,#idx,.cover .chap{display:none!important}' +
    /* copertina come la Preistoria */
    /* --tpb/--tpl/--tpr: spazio occupato dal pannello del testo (in basso, a sinistra, a destra) */
    '.cover .ttl{top:auto!important;transform:none!important;left:calc(max(5vw,18px) + var(--tpl,0px))!important;right:calc(max(5vw,18px) + var(--tpr,0px))!important;bottom:calc(max(9vh,64px) + 66px + var(--tpb,0px))!important;' +
    'font-family:'+'"Instrument Serif",Georgia,serif!important;font-weight:400!important;line-height:.9!important;letter-spacing:-.015em!important}' +
    '.cover .ttl .b{font-size:clamp(48px,min(17vw,30vh),300px)}.cover .ttl .s{font-size:clamp(30px,min(7.5vw,14vh),130px);margin-top:.08em}' +
    '.cover:after{background:linear-gradient(180deg,rgba(18,13,10,.15) 30%,rgba(18,13,10,.85))!important}' +
    '.cover .ccap{left:calc(max(5vw,18px) + var(--tpl,0px))!important;right:auto!important;bottom:calc(max(9vh,64px) + var(--tpb,0px))!important;max-width:calc(100% - 2*max(5vw,18px))!important;text-align:left!important;opacity:1!important;' +
    'display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid #fff;background:rgba(0,0,0,.25);font-size:0!important;line-height:1.2}' +
    '.cover .ccap .t{font:500 15px var(--u-fut)!important;color:#fff!important}.cover .ccap:hover{background:var(--u-och);border-color:var(--u-och)}' +
    /* barre e comandi */
    '.u-bar{position:fixed;left:0;right:0;z-index:21;height:50px;display:flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--u-mut);font:500 14px var(--u-fut);gap:8px;padding:0 16px;cursor:pointer;touch-action:manipulation}' +
    '.u-bar:hover .lab{color:var(--u-och)}.u-top{top:0}.u-bot{bottom:0}.u-bar[disabled]{cursor:default}.u-bar[disabled] .lab{opacity:.3}' +
    '.u-bar .lab{display:inline-flex;gap:6px;align-items:center}.u-bar svg{width:16px;height:16px}.u-bar small{font-size:12px}' +
    '.u-prog{position:fixed;top:0;left:0;height:3px;background:var(--u-och);z-index:22;transition:width .5s;pointer-events:none}' +
    '.u-right{position:fixed;top:8px;right:max(4vw,16px);z-index:51;display:flex;align-items:center;gap:10px;font:500 14px var(--u-fut);color:var(--u-mut)}' +
    '#idxb{border:1px solid var(--u-line);background:var(--u-card);border-radius:999px;height:34px;padding:0 14px;font:500 13px var(--u-fut);color:var(--u-ink);cursor:pointer}' +
    'body.dk .u-bar,body.dk .u-right{color:#f2e9dc}body.dk .u-bar:hover .lab{color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.6)}' +
    'body.dk #idxb{background:rgba(0,0,0,.35);color:#fff;border-color:rgba(255,255,255,.35)}' +
    '.homel{color:var(--u-ink)!important}body.dk .homel{color:#f2e9dc!important;background:rgba(18,13,10,.55)!important}.homel:hover{color:var(--u-och)!important}' +
    /* riquadro del libro */
    '#lib{position:fixed;top:6px;left:calc(max(4vw,16px) + 96px);z-index:41;display:flex;align-items:center;gap:6px;height:38px;font:500 12px/1.1 var(--u-fut);color:var(--u-mut)}' +
    '#lib .lt{font-size:11px}#lib .no{font-size:11.5px;opacity:.85}' +
    '#lib button,#lib .pp{display:flex;align-items:center;gap:5px;height:38px;padding:3px 9px;border:1px solid var(--u-line);border-radius:7px;background:var(--u-card);color:var(--u-ink);font:700 12px var(--u-fut)}' +
    '#lib button{padding-left:3px;cursor:zoom-in;touch-action:manipulation}#lib button:hover{border-color:var(--u-och);color:var(--u-och)}' +
    '#lib img{height:30px;width:auto;border-radius:2px;box-shadow:0 1px 3px rgba(0,0,0,.25);display:block}' +
    'body.dk #lib{color:#e8dccb}body.dk #lib button,body.dk #lib .pp{background:rgba(0,0,0,.4);color:#fff;border-color:rgba(255,255,255,.3)}' +
    /* tasti T e ? rotondi come nella Preistoria */
    '#tbtn,#qbtn{border-radius:50%!important;font:700 15px/1 var(--u-fut)!important;width:38px!important;height:38px!important;border:1px solid rgba(255,255,255,.25)!important}' +
    '#tbtn.on,#qbtn.on{background:var(--u-och)!important;border-color:var(--u-och)!important}' +
    /* indice */
    '#uidx{position:fixed;inset:0;z-index:50;background:var(--u-bg);overflow:auto;padding:70px max(4vw,16px) 40px;color:var(--u-ink)}#uidx[hidden]{display:none}' +
    '#uidx .themes{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--u-line)}' +
    '#uidx .themes span{font:700 15px var(--u-fut)}' +
    '#themes{display:inline-flex;border:1px solid var(--u-line);border-radius:999px;padding:3px;background:var(--u-card)}' +
    '#themes button{min-height:38px;padding:0 16px;border:0;border-radius:999px;background:transparent;color:var(--u-ink);font:500 14px var(--u-fut);cursor:pointer}' +
    '#themes button[aria-pressed=true]{background:var(--u-och);color:#fff}' +
    '#uidx h3{font:700 20px var(--u-fut);margin:24px 0 10px;color:var(--u-och)}' +
    '#uidx .ig{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}' +
    '#uidx .ig button{position:relative;border:1px solid var(--u-line);background:var(--u-card);border-radius:10px;padding:0;overflow:hidden;text-align:left;color:var(--u-ink);cursor:pointer}' +
    '#uidx .ig button:hover{border-color:var(--u-och)}#uidx .ig button.on{border-color:var(--u-och);box-shadow:0 0 0 2px var(--u-och)}' +
    '#uidx .ig .im{width:100%;aspect-ratio:16/10;display:block;object-fit:cover;border:0;background:light-dark(#ddd,#2a231d)}' +
    '#uidx .ixn{position:absolute;left:8px;top:8px;min-width:42px;height:42px;padding:0 9px;border-radius:21px;background:var(--u-och);color:#fff;font:700 21px/42px var(--u-fut);font-style:normal;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)}' +
    '#uidx .ig span{display:block;padding:10px 12px;font:500 15px/1.25 var(--u-fut)}' +
    /* deviazione: tasto giallo sotto la barra */
    'html #limViews #devia{position:absolute;top:calc(100% + 8px);right:0;width:38px;height:38px;min-height:0;border-radius:50%;background:#efb93a;background-clip:padding-box;border:3px solid transparent;color:#221a14!important;opacity:1}' +
    'html #limViews #devia[hidden]{display:none}html #limViews #devia svg{width:18px;height:18px}' +
    '#uidx .ig .ixdev{background:#efb93a;color:#221a14;min-height:120px;border-color:#efb93a}#uidx .ig .ixdev span{padding:16px;font:700 18px/1.25 var(--u-fut)}#uidx .ixdev small{display:block;margin-top:8px;font:500 14px/1.3 var(--u-fut)}' +
    '#uidx .ig.dev{margin-top:12px;padding:12px;border-radius:12px;border:2px solid #efb93a}#uidx .ig.dev[hidden]{display:none}' +
    '@media(max-width:600px){.u-bar small{display:none}.homel span{display:none}#lib{left:72px;top:5px;gap:4px}#lib .lt{display:none}#lib button,#lib .pp{height:34px;padding:2px 6px 2px 2px;font-size:11px}#lib img{height:28px}#lib .no{max-width:58px;font-size:10px;line-height:1.15}}' +
    '@media(max-width:380px){.u-top .lab{font-size:0;gap:0}}';
  var st = d.createElement('style'); st.id = 'comandi'; st.textContent = css;
  (d.head || el).appendChild(st);

  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var up = '<svg viewBox="0 0 16 16"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  var dn = '<svg viewBox="0 0 16 16"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

  function start() {
    var L = window.LESSON, A = window.LEZ;
    if (!L || !A) return;
    var S = L.slides, IMG = L.img, $ = function (s) { return d.getElementById(s); };
    var stop = function (e) { e.stopPropagation(); };

    var wrap = d.createElement('div');
    wrap.innerHTML =
      '<div class="u-prog" id="uprog"></div>' +
      '<button class="u-bar u-top" id="uprev" aria-label="Indietro"><span class="lab">' + up + 'Indietro <small>(tocca in alto)</small></span></button>' +
      '<div id="lib" aria-label="Pagina del libro"></div>' +
      '<div class="u-right"><span id="ucnt"></span><button id="idxb">Indice</button></div>' +
      '<button class="u-bar u-bot" id="unext" aria-label="Avanti"><span class="lab">' + dn + '<span id="unextlab">Avanti</span> <small>(tocca in basso)</small></span></button>' +
      '<div id="uidx" hidden><div class="themes"><span>Tema</span><div id="themes"><button data-t="">Automatico</button><button data-t="light">Chiaro</button><button data-t="dark">Scuro</button></div></div><div id="uidxin"></div></div>';
    /* dentro #app, così stanno sotto al pannello del testo, ai tasti T/? e alle immagini ingrandite */
    var host = $('app') || d.body;
    while (wrap.firstChild) host.appendChild(wrap.firstChild);
    ['uprev', 'unext', 'lib', 'idxb', 'uidx'].forEach(function (id) {
      ['pointerdown', 'pointerup', 'wheel'].forEach(function (t) { $(id).addEventListener(t, stop); });
    });

    /* link alla classe: sul telefono resta solo la freccia, come nella Preistoria */
    var hl = d.querySelector('.homel');
    if (hl && !hl.querySelector('span')) {
      var nome = hl.textContent.replace(/^\s*←\s*/, '');
      hl.innerHTML = '← <span>' + esc(nome) + '</span>';
      if (!hl.getAttribute('aria-label')) hl.setAttribute('aria-label', 'Torna alla classe ' + nome.toLowerCase());
    }

    /* il titolo di copertina si sposta per non finire sotto il pannello del testo */
    var tp = $('tp');
    var tpSpace = function () {
      var r = tp ? tp.getBoundingClientRect() : { width: 0, height: 0 }, W = innerWidth, H = innerHeight, b = 0, l = 0, rr = 0;
      if (r.width && r.height) {
        if (r.width > W * 0.6) b = Math.max(0, H - r.top);
        else if (r.left < 5) l = r.width;
        else rr = Math.max(0, W - r.left);
      }
      el.style.setProperty('--tpb', b + 'px'); el.style.setProperty('--tpl', l + 'px'); el.style.setProperty('--tpr', rr + 'px');
    };
    if (tp && window.ResizeObserver) new ResizeObserver(tpSpace).observe(tp);
    if (tp) new MutationObserver(tpSpace).observe(tp, { attributes: true, attributeFilter: ['class', 'style'] });

    $('uprev').onclick = function () { A.prev(); };
    $('unext').onclick = function () { A.next(); };

    /* riquadro del libro: "Libro p. N" (con la pagina in miniatura, se c'è), oppure "Sul libro non c'è" */
    var renderLib = function (g) {
      var pag = String(g.pag || ''), m = /(\d+)/.exec(pag), h;
      if (!pag) h = '<span class="no">Sul libro non c’è</span>';
      else if (m && IMG['libro/p' + m[1]]) h = '<span class="lt">Libro</span><button data-k="libro/p' + m[1] + '" aria-label="p. ' + m[1] + ' · apri la pagina del libro"><img src="' + esc(IMG['libro/p' + m[1]].s) + '" alt=""><b>p. ' + m[1] + '</b></button>';
      else if (m) h = '<span class="lt">Libro</span><span class="pp">' + esc(pag.replace(/^pagg?\.\s*/i, 'p. ')) + '</span>';
      else h = '<span class="pp">' + esc(pag) + '</span>';
      $('lib').innerHTML = h;
    };
    $('lib').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b && A.zoom) A.zoom(b.dataset.k); });

    /* deviazioni (LESSON.deviazioni): sotto la barra un tasto giallo; sulla slide «da» apre le slide «dal»–«al»,
       che le frecce altrimenti saltano, e dentro la deviazione riporta alla lezione */
    var DEV = /[?&]percorso=/.test(location.search) ? [] : L.deviazioni || [];
    var devia = null, uscita = 0;
    /* numero da mostrare: 6.1, 6.2… dentro la deviazione, poi si riprende da 7 (come numSlide in dati/lezioni.js) */
    var TUTTE = L.deviazioni || [];
    var num = function (n) {
      var v = TUTTE.filter(function (x) { return n >= x.dal && n <= x.al; })[0];
      var base = function (k) { return k - TUTTE.reduce(function (t, x) { return t + (x.al < k ? x.al - x.dal + 1 : 0); }, 0); };
      return v ? base(v.da) + '.' + (n - v.dal + 1) : String(base(n));
    };
    A.numero = num;
    /* quota sulla barra di avanzamento: la deviazione resta ferma sulla slide da cui parte */
    A.quota = function (i) { var m = +num(S.length); return m > 1 ? (parseInt(num(i + 1), 10) - 1) / (m - 1) * 100 : 0; };
    if (!window.numSlide) window.numSlide = function (id, n) { return id === L.id ? num(+n) : String(n); };
    if (DEV.length) {
      devia = d.createElement('button'); devia.id = 'devia'; devia.type = 'button'; devia.hidden = true;
      devia.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 21V3M4 5h12l4 3.5-4 3.5H4z"/></svg>';
      ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (t) { devia.addEventListener(t, stop, {passive: true}); });
      devia.addEventListener('click', function (e) { e.stopPropagation(); devia.blur(); A.go(uscita); });
    }
    var segnaDevia = function (c) {
      if (!devia) return;
      var bivio = DEV.filter(function (v) { return c === v.da - 1; })[0], dentro = DEV.filter(function (v) { return c >= v.dal - 1 && c < v.al; })[0];
      devia.hidden = !bivio && !dentro;
      if (bivio) { uscita = bivio.dal - 1; devia.title = 'Apri la deviazione: ' + bivio.t + ', slide ' + num(bivio.dal) + (bivio.al > bivio.dal ? '–' + num(bivio.al) : ''); }
      if (dentro) { uscita = dentro.al; devia.title = 'Torna alla lezione: slide ' + num(dentro.al + 1); }
      devia.setAttribute('aria-label', devia.title);
      var barra = $('limViews');
      if (barra && !devia.parentNode) barra.appendChild(devia);
      else if (!barra) setTimeout(function () { segnaDevia(A.cur()); }, 200);
    };

    /* stato: contatore, avanzamento, barre, copertina scura */
    var last = -1;
    var sync = function () {
      var c = A.cur(), n = S.length;
      if (c === last) return; last = c;
      var sosta = TUTTE.filter(function (v) { return c >= v.dal - 1 && c < v.al; })[0];
      $('ucnt').textContent = num(c + 1) + ' / ' + num(sosta ? sosta.al : n);
      $('uprog').style.width = A.quota(c) + '%';
      $('uprev').disabled = c <= 0;
      $('unext').disabled = c >= n - 1;
      $('unextlab').textContent = c === n - 1 ? 'Fine' : c === 0 ? 'Inizia' : 'Avanti';
      d.body.classList.toggle('dk', !!S[c].cover);
      renderLib(L.groups[S[c].g] || {});
      segnaDevia(c);
    };
    var cnt = $('cnt');
    if (cnt) new MutationObserver(sync).observe(cnt, { childList: true, characterData: true, subtree: true });
    sync();

    /* indice nello stile della Preistoria */
    var thumb = function (s) {
      if (s.th) return s.th;
      var k = s.cover || null;
      if (!k && s.leaves) s.leaves.forEach(function (lf) { if (!k && lf.t === 'img') k = lf.cl.m[0].k; });
      if (k && IMG[k]) return IMG[k].s;
      var vp = null; if (s.leaves) s.leaves.forEach(function (lf) { if (!vp && (lf.t === 'video' || lf.t === 'app') && lf.poster) vp = lf.poster; });
      if (vp) return vp;
      if (s.widget === 'opere' && L.opere && IMG[L.opere[0]]) return IMG[L.opere[0]].s;
      return '';
    };
    var title = function (s) {
      if (s.cover && s.big) return s.big + (s.small ? ' ' + s.small : '');
      var g = L.groups[s.g] || {}; return (g.it || [''])[0];
    };
    /* più slide con lo stesso argomento: dalla seconda in poi l'indice mostra il titolo dell'immagine */
    var nome = function (s, visti) {
      var t = title(s), k = null; if (!L.deviazioni || s.cover) return t;
      if (!visti[s.g]) { visti[s.g] = 1; if (!DEV.some(function (v) { return v.t === t; })) return t; }
      (s.leaves || []).forEach(function (lf) { if (!k && lf.t === 'img') k = lf.cl.m[0].k; });
      return k && IMG[k] && IMG[k].t || t;
    };
    var apriDev = function (n, on) {
      var b = d.querySelector('#uidxin [data-dev="' + n + '"]'); if (!b) return;
      b.setAttribute('aria-expanded', String(on)); $('ixdev' + n).hidden = !on;
    };
    var built = false;
    var build = function () {
      var h = '';
      L.chapters.forEach(function (ch, ci) {
        var cards = '', visti = {}, blocchi = '';
        S.forEach(function (s, i) {
          if (s.ch !== ci) return;
          var dv = DEV.filter(function (v) { return i >= v.dal - 1 && i < v.al; })[0], inizio = dv && i === dv.dal - 1;
          if (inizio) { dv.prima = cards; cards = ''; }
          var im = thumb(s);
          var tm = /^img\/[^\/?#'"]+\.\w+$/.test(im) ? 'img/th/' + im.slice(4).replace(/\.\w+$/, '.webp') : '';
          cards += '<button data-go="' + i + '">' + (im ? '<img class="im" src="' + esc(tm || im) + '"' + (tm ? ' data-o="' + esc(im) + '" onerror="this.onerror=null;this.src=this.dataset.o"' : '') + ' alt="" loading="lazy">' : '<i class="im"></i>') + '<em class="ixn">' + num(i + 1) + '</em><span>' + esc(nome(s, visti)) + '</span></button>';
          if (dv && i === dv.al - 1) {
            var n = DEV.indexOf(dv);
            blocchi += '<div class="ig dev" id="ixdev' + n + '" hidden>' + cards + '</div>';
            cards = dv.prima + '<button type="button" class="ixdev" data-dev="' + n + '" aria-expanded="false" aria-controls="ixdev' + n + '"><span>' + esc(dv.t) + '<small>slide ' + num(dv.dal) + '–' + num(dv.al) + '</small></span></button>';
          }
        });
        if (cards) h += '<h3>' + esc((ch.t && (ch.t.it || ch.t)) || '') + '</h3><div class="ig">' + cards + '</div>' + blocchi;
      });
      $('uidxin').innerHTML = h; built = true;
    };
    var marks = function () {
      var t = el.dataset.theme || '';
      [].forEach.call(d.querySelectorAll('#themes [data-t]'), function (b) { b.setAttribute('aria-pressed', b.dataset.t === t); });
    };
    var openIdx = function () {
      if (!built) build();
      var c = A.cur();
      [].forEach.call(d.querySelectorAll('#uidxin [data-go]'), function (b) { b.classList.toggle('on', +b.dataset.go === c); });
      DEV.forEach(function (v, n) { apriDev(n, c >= v.dal - 1 && c < v.al); });
      marks(); $('uidx').hidden = false; $('idxb').textContent = 'Chiudi';
      var on = d.querySelector('#uidxin .on'); if (on) on.scrollIntoView({ block: 'center' });
    };
    var closeIdx = function () { $('uidx').hidden = true; $('idxb').textContent = 'Indice'; };
    $('idxb').onclick = function () { if ($('uidx').hidden) openIdx(); else closeIdx(); };
    $('uidx').addEventListener('click', function (e) {
      var b = e.target.closest('[data-go]'); if (b) { closeIdx(); A.go(+b.dataset.go); return; }
      var v0 = e.target.closest('[data-dev]'); if (v0) { apriDev(v0.dataset.dev, v0.getAttribute('aria-expanded') !== 'true'); return; }
      var t = e.target.closest('#themes [data-t]');
      if (t) {
        var v = t.dataset.t; if (v) el.dataset.theme = v; else delete el.dataset.theme;
        try { localStorage.setItem('prei-theme', v); } catch (x) {}
        marks();
      }
    });
    /* con l'indice aperto le frecce non sfogliano la lezione dietro; Esc lo chiude */
    window.addEventListener('keydown', function (e) {
      if ($('uidx').hidden) return;
      if (e.key === 'Escape') closeIdx();
      e.stopPropagation();
    }, true);

    /* il titolo di copertina va misurato con il carattere grassetto già caricato */
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { window.dispatchEvent(new Event('resize')); });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', start); else start();
})();

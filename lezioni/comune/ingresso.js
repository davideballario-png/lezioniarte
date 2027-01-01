/* PIN all'ingresso del sito. Ogni pagina lo carica per primo nell'<head>.
   Si chiede una volta per dispositivo (localStorage «arte-ingresso»); se il PIN cambia, si richiede.
   È una porta, non una cassaforte: il sito è statico e il repository è pubblico, chi è esperto può aggirarlo.
   Non mettere nel sito dati riservati. Il PIN non va scritto in nessun file: qui c'è solo la sua impronta.
   Per cambiarlo: node verifiche/ingresso.mjs --pin 000000 (con le sei cifre nuove). */
(function () {
  var SALE = '016116b4fa65a59a82e2f659ef0034f4', IMPRONTA = '5df54e0c3e93b5c5d260ee6c9804d17c5a6fd7ac8b67adce1d25080445c13342', GIRI = 300000, K = 'arte-ingresso', CHI = IMPRONTA.slice(0, 16);
  try { if (window.top !== window) return; } catch (e) { return; }
  function leggi(d) { try { return window[d].getItem(K); } catch (e) { return ''; } }
  function scrivi(d) { try { window[d].setItem(K, CHI); return window[d].getItem(K) === CHI; } catch (e) { return false; } }
  if (leggi('localStorage') === CHI || leggi('sessionStorage') === CHI) return;
  if (!(window.crypto && crypto.subtle)) { if (location.protocol === 'http:') location.replace('https:' + location.href.slice(5)); return; }

  var R = document.documentElement, tema = '';
  try { tema = localStorage.getItem('lez-theme') || ''; } catch (e) {}
  var buio = tema === 'dark' || (tema !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  var stile = document.createElement('style');
  stile.textContent =
    'html.pin-chiuso{overflow:hidden!important}html.pin-chiuso>body{display:none!important}' +
    '#ingresso{--b:#ebe3d5;--i:#221a14;--m:#6c5d4f;--o:#b23f1c;--l:#a8967f;position:fixed;top:0;right:0;bottom:0;left:0;z-index:2147483647;box-sizing:border-box;padding:16px;overflow:auto;display:flex;background:var(--b);color:var(--i);font:18px/1.4 Archivo,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}' +
    '#ingresso.buio{--b:#17120f;--i:#f0e7d9;--m:#b2a391;--o:#ea7a4b;--l:#6b5a4c}' +
    '#ingresso .pin-d{margin:auto;display:flex;flex-direction:column;align-items:center;gap:clamp(16px,3.4vh,40px);text-align:center}' +
    '#ingresso svg{display:block;width:clamp(40px,6vh,72px);height:auto;margin:0 auto 10px;fill:#d9582b}' +
    '#ingresso h1{margin:0;font:400 clamp(20px,3.4vh,40px)/1.1 ArcWide,Archivo,sans-serif;font-stretch:125%;letter-spacing:-.02em;text-transform:uppercase;color:var(--i)}' +
    '#ingresso p{margin:8px 0 0;min-height:1.4em;font:italic 400 clamp(20px,2.9vh,32px)/1.3 "Instrument Serif",Georgia,serif;color:var(--m)}#ingresso p.no{color:var(--o)}' +
    '#ingresso .pin-c{display:flex;justify-content:center;gap:14px;margin-top:clamp(12px,2.4vh,26px)}#ingresso .pin-c i{width:16px;height:16px;border-radius:50%;box-sizing:border-box;border:2px solid var(--i)}#ingresso .pin-c i.si{background:var(--o);border-color:var(--o)}' +
    '#ingresso .pin-t{display:grid;grid-template-columns:repeat(3,clamp(58px,10.5vh,116px));grid-auto-rows:clamp(54px,9.4vh,104px);gap:clamp(6px,1.1vh,12px)}' +
    '#ingresso button{margin:0;padding:0;border:1px solid var(--l);border-radius:0;background:none;color:var(--i);font:500 clamp(24px,3.8vh,44px)/1 Archivo,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '#ingresso button:active{background:var(--o);border-color:var(--o);color:var(--b)}#ingresso button:focus-visible{outline:3px solid var(--o);outline-offset:2px}' +
    '#ingresso button.canc{grid-column:3}#ingresso button.canc svg{width:1.1em;margin:0 auto;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}#ingresso button.zero{grid-column:2}' +
    '@media(max-height:520px) and (orientation:landscape){#ingresso .pin-d{flex-direction:row;gap:48px}}';
  document.head.appendChild(stile);
  if (!document.querySelector('link[href^="/fonts/caratteri.css"]')) {
    var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = '/fonts/caratteri.css?v=c89b7a6c'; document.head.appendChild(f);
  }
  R.classList.add('pin-chiuso');

  var P = document.createElement('div');
  P.id = 'ingresso'; if (buio) P.className = 'buio';
  P.setAttribute('role', 'dialog'); P.setAttribute('aria-modal', 'true'); P.setAttribute('aria-label', 'Ingresso con PIN');
  var t = ''; for (var n = 1; n <= 9; n++) t += '<button type="button" data-n="' + n + '">' + n + '</button>';
  P.innerHTML = '<div class="pin-d"><div><svg viewBox="0 0 26 26" aria-hidden="true"><path d="M7 24c-1-4-2-7-1-10s0-6 2-8c1-1 3 0 3 2v5c1-4 1-8 3-9s3 1 3 3v6c1-3 2-5 4-5s2 2 1 4l-2 7c-1 3-3 5-6 5z"/></svg>' +
    '<h1>Lezioni di arte</h1><p role="status">Scrivi il PIN di sei cifre</p><div class="pin-c" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>' +
    '<div class="pin-t">' + t + '<button type="button" class="zero" data-n="0">0</button><button type="button" class="canc" aria-label="Cancella l’ultima cifra"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h12v14H9l-6-7zM12 9l6 6M18 9l-6 6"/></svg></button></div></div>';
  R.appendChild(P);
  var msg = P.querySelector('p'), punti = P.querySelectorAll('.pin-c i'), cifre = '', prova = false;
  function mostra() { for (var k = 0; k < 6; k++) punti[k].className = k < cifre.length ? 'si' : ''; }
  function avviso(x, no) { msg.textContent = x; msg.className = no ? 'no' : ''; }
  function apri() {
    /* la pagina riparte da capo, così le misure delle slide sono giuste */
    if (scrivi('localStorage') || scrivi('sessionStorage')) { location.reload(); return; }
    R.classList.remove('pin-chiuso'); P.remove(); window.removeEventListener('keydown', tasto, true); window.dispatchEvent(new Event('resize'));
  }
  function controlla() {
    prova = true;
    var e = new TextEncoder();
    crypto.subtle.importKey('raw', e.encode(cifre), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(SALE), iterations: GIRI}, k, 256); })
      .then(function (b) {
        var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        if (h === IMPRONTA) { avviso('Benvenuti'); apri(); return; }
        cifre = ''; prova = false; mostra(); avviso('PIN sbagliato, riprova', true);
      }, function () { cifre = ''; prova = false; mostra(); avviso('Qualcosa non va, riprova', true); });
  }
  function metti(c) { if (prova || cifre.length > 5) return; if (!cifre) avviso('Scrivi il PIN di sei cifre'); cifre += c; mostra(); if (cifre.length === 6) controlla(); }
  function togli() { if (prova) return; cifre = cifre.slice(0, -1); mostra(); }
  function tasto(ev) {
    ev.stopImmediatePropagation();
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (/^[0-9]$/.test(ev.key)) { ev.preventDefault(); metti(ev.key); }
    else if (ev.key === 'Backspace') { ev.preventDefault(); togli(); }
  }
  window.addEventListener('keydown', tasto, true);
  P.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.n) metti(b.dataset.n); else togli();
  });
})();

/* Richiami: quando la slide cita un'opera già vista, sotto la barra dei comandi compare un tasto tondo blu che apre la slide
   di quell'opera, anche in un'altra lezione. Da lì lo stesso tasto, con la freccia girata, torna alla slide di partenza.
   Elenco in /dati/richiami.js. Caricato da ripresa.js in tutte le lezioni; stile in lim.css (.richiamo). */
(() => {
  const m = location.pathname.match(/\/lezioni\/([a-z-]+)\/(?:index\.html)?$/);
  if (!m || window.Richiami || /[?&]percorso=/.test(location.search)) return;
  window.Richiami = true;
  const id = m[1], CHIAVE = 'la-richiamo';
  const DIESIS = ['sumeri', 'etruschi', 'cinquecento'];   // lezioni che usano #12 invece di #slide-12
  const slide = () => Number(location.hash.replace(/^#(?:slide-)?/, '')) || 1;
  const leggi = () => { try { return JSON.parse(sessionStorage.getItem(CHIAVE)); } catch (e) { return null; } };
  const scrivi = v => { try { v ? sessionStorage.setItem(CHIAVE, JSON.stringify(v)) : sessionStorage.removeItem(CHIAVE); } catch (e) {} };
  const VAI = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6L4 11l5 5M4 11h10a6 6 0 0 1 6 6v2"/></svg>';
  const TORNA = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 6l5 5-5 5M20 11H10a6 6 0 0 0-6 6v2"/></svg>';
  function apri(lez, n) {
    const hash = (DIESIS.includes(lez) ? '#' : '#slide-') + n;
    window.RICHIAMO_IN_CORSO = true; setTimeout(() => { window.RICHIAMO_IN_CORSO = false; }, 400);
    if (lez === id) location.hash = hash;
    else location.assign('/lezioni/' + lez + '/' + location.search + hash);
  }
  const tasti = [];
  function tasto(i) {
    if (tasti[i]) return tasti[i];
    const b = document.createElement('button'); b.type = 'button'; b.className = 'richiamo'; b.hidden = true;
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => b.addEventListener(t, e => e.stopPropagation(), {passive: true}));
    b.addEventListener('click', e => { e.stopPropagation(); b.blur(); b.fai(); });
    return tasti[i] = b;
  }
  function aggiorna() {
    const barra = document.getElementById('limViews');
    if (!barra) { setTimeout(aggiorna, 200); return; }
    const n = slide(), v = leggi(), voci = [];
    if (v && v.verso === id && v.vn === n) voci.push([TORNA, 'Torna alla slide di prima: ' + v.t, () => { scrivi(null); apri(v.da, v.n); }, 'torna']);
    for (const r of (window.RICHIAMI || {})[id] || []) if (n >= r[0] && n <= r[1] && !(voci.length && v.da === r[3]))
      voci.push([VAI, 'Rivedi: ' + r[5], () => { scrivi({da: id, n, t: r[2], verso: r[3], vn: r[4]}); apri(r[3], r[4]); }, 'vai']);
    for (let i = 0; i < Math.max(voci.length, tasti.length); i++) {
      const b = tasto(i), c = voci[i];
      b.hidden = !c;
      if (c) { b.innerHTML = c[0]; b.title = c[1]; b.setAttribute('aria-label', c[1]); b.fai = c[2]; b.dataset.verso = c[3]; }
      if (b.parentNode !== barra) barra.append(b);
    }
  }
  const avvia = () => {
    aggiorna(); addEventListener('hashchange', aggiorna); addEventListener('pageshow', aggiorna);
    if (window.navigation) window.navigation.addEventListener('currententrychange', aggiorna); else setInterval(aggiorna, 1000);
  };
  const s = document.createElement('script'); s.src = '/dati/richiami.js?v=4a1d63df'; s.onload = avvia; document.head.append(s);
})();

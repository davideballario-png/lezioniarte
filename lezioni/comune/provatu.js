/* «Prova tu»: nelle slide collegate a un laboratorio (catalogo /laboratori/laboratori.js, campi lezione e slide)
   compare, sopra la barra dei comandi a destra, un cerchio arancione con la matita che apre il laboratorio,
   con il ritorno a questa slide.
   Caricato da ripresa.js in tutte le lezioni. La Preistoria ha già il suo tasto (laboratorio dentro la lezione):
   lì questo tasto non compare, ma il suo (#labb) prende lo stesso posto e lo stesso aspetto. Stile in lim.css. */
(() => {
  const m = location.pathname.match(/\/lezioni\/([a-z-]+)\/(?:index\.html)?$/);
  if (!m || window.ProvaTu) return;
  const id = m[1];
  const slide = () => Number(location.hash.replace(/^#(?:slide-)?/, '')) || 1;
  const conQuery = () => {
    const q = new URLSearchParams(location.search), p = new URLSearchParams();
    for (const k of ['sezione', 'classe', 'modo']) if (q.get(k)) p.set(k, q.get(k));
    return p;
  };
  const labs = () => (window.LABORATORI || []).filter(l => l && l.lezione === id);
  /* indirizzo della pagina Laboratori: un laboratorio → scheda o app; più laboratori → elenco della lezione */
  function indirizzo(lista, n) {
    const p = conQuery(); p.set('da', id); p.set('slide', n);
    if (lista.length !== 1) { p.set('lezione', id); return '/laboratori/?' + p; }
    const l = lista[0];
    return '/laboratori/?' + p + '#' + (/^https?:\/\//.test(l.app || '') ? 'app/' : '') + encodeURIComponent(l.id);
  }
  window.ProvaTu = {labs, indirizzo, slide};
  /* Dentro #limViews ma fuori dal suo flusso: gli altri comandi restano dove sono. */
  const MATITA = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20l1.2-4.6L16.3 4.3a2.1 2.1 0 0 1 3 3L8.3 18.5zM14.2 6.4l3 3"/></svg>';
  function colloca(tasto) {
    const barra = document.getElementById('limViews');
    if (!barra || !tasto || tasto.parentNode === barra) return;
    tasto.classList.add('prova-tu');
    tasto.innerHTML = MATITA;
    if (!tasto.title) tasto.title = 'Prova tu: apri il laboratorio';
    barra.append(tasto);
  }
  let btn = null;
  function aggiorna() {
    const n = slide();
    const qui = labs().filter(l => l.slide === n && l.app !== 'lezione');
    const proprio = document.getElementById('labb');
    colloca(proprio);
    const vedi = qui.length && !(proprio && !proprio.hidden);
    if (!vedi) { if (btn) btn.style.display = 'none'; return; }
    if (!btn) {
      btn = document.createElement('a');
      btn.id = 'provatu';
      for (const t of ['click', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup']) btn.addEventListener(t, e => e.stopPropagation());
      colloca(btn);
    }
    btn.href = indirizzo(qui, n);
    btn.title = qui.map(l => l.titolo).join(' · ');
    btn.setAttribute('aria-label', 'Prova tu: ' + btn.title);
    btn.style.display = '';
  }
  const avvia = () => {
    aggiorna(); addEventListener('hashchange', aggiorna);
    // replaceState non genera hashchange: Navigation API dove c'è, altrimenti un controllo leggero
    if (window.navigation) window.navigation.addEventListener('currententrychange', aggiorna); else setInterval(aggiorna, 1000);
  };
  if (window.LABORATORI) avvia();
  else {
    const s = document.createElement('script');
    s.src = '/laboratori/laboratori.js?v=a6029b82';
    s.onload = avvia;
    document.head.append(s);
  }
})();

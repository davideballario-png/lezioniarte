/* «Prova tu»: nelle slide collegate a un laboratorio (catalogo /laboratori/laboratori.js, campi lezione e slide)
   compare in basso a sinistra un tasto che apre il laboratorio, con il ritorno a questa slide.
   Caricato da ripresa.js in tutte le lezioni. La Preistoria ha già il suo tasto (laboratorio dentro la lezione):
   lì questo tasto non compare. */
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
  let btn = null;
  function aggiorna() {
    const n = slide();
    const qui = labs().filter(l => l.slide === n && l.app !== 'lezione');
    const proprio = document.getElementById('labb');
    const vedi = qui.length && !(proprio && !proprio.hidden);
    if (!vedi) { if (btn) btn.style.display = 'none'; return; }
    if (!btn) {
      btn = document.createElement('a');
      btn.id = 'provatu';
      btn.textContent = 'Prova tu';
      btn.style.cssText = 'position:fixed;left:calc(max(1.5vw,10px) + 48px);bottom:8px;z-index:60;height:38px;min-width:44px;box-sizing:border-box;' +
        'display:inline-flex;align-items:center;padding:0 16px;border-radius:19px;border:1px solid #b23f1c;background:#b23f1c;color:#fff;' +
        'font:700 15px/1 Jost,system-ui,sans-serif;text-decoration:none;box-shadow:0 1px 6px rgba(0,0,0,.3)';
      for (const t of ['click', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup']) btn.addEventListener(t, e => e.stopPropagation());
      document.body.append(btn);
    }
    btn.href = indirizzo(qui, n);
    btn.title = qui.map(l => l.titolo).join(' · ');
    btn.setAttribute('aria-label', 'Prova tu: ' + btn.title);
    btn.style.display = 'inline-flex';
  }
  const avvia = () => {
    aggiorna(); addEventListener('hashchange', aggiorna);
    // replaceState non genera hashchange: Navigation API dove c'è, altrimenti un controllo leggero
    if (window.navigation) window.navigation.addEventListener('currententrychange', aggiorna); else setInterval(aggiorna, 1000);
  };
  if (window.LABORATORI) avvia();
  else {
    const s = document.createElement('script');
    s.src = '/laboratori/laboratori.js';
    s.onload = avvia;
    document.head.append(s);
  }
})();

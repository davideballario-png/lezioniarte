/* Doppio schermo, lato LIM: la presentazione risponde alla finestra «Regia» (/regia/) aperta sullo stesso computer.
   Lo carica museo.js solo quando la regia chiama sul canale «arte-regia» (BroadcastChannel: i messaggi non escono dal browser).
   Riceve: ciao, prev, next, vai {n}, testo, dettaglio {im, x, y, z}, chiudi. Risponde con lo stato: lezione, slide, percorso, testo visibile. */
(() => {
  'use strict';
  const d = document, M = window.Museo && window.Museo.M; if (!M || window.Regia || !window.BroadcastChannel) return;
  window.Regia = {};
  const lez = (location.pathname.match(/\/lezioni\/([a-z-]+)\//) || [])[1], canale = new BroadcastChannel('arte-regia');
  const testo = () => d.querySelector('#limViews [data-command=text]');
  let dett = null;
  const stato = () => { const q = new URLSearchParams(location.search); canale.postMessage({t: 'stato', lez, n: M.cur() + 1, percorso: q.get('percorso') || '', passo: +q.get('passo') || 0, testo: testo()?.getAttribute('aria-pressed') === 'true', dettaglio: !!dett}); };
  function chiudi() { if (!dett) return; const x = dett; dett = null; x.style.opacity = 0; setTimeout(() => x.remove(), 300); stato(); }
  function dettaglio(m) {
    if (!/^\/(lezioni|img)\/[\w./-]+$/.test(m.im || '') || m.im.includes('..')) return;
    if (!dett) {
      dett = d.createElement('div'); dett.id = 'regiaDettaglio'; dett.style.cssText = 'position:fixed;inset:0;z-index:70;background:var(--bg,#efe8dc);overflow:hidden;opacity:0;transition:opacity .3s';
      dett.innerHTML = '<img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:transform .7s ease;transform-origin:0 0">';
      dett.addEventListener('click', e => { e.stopPropagation(); chiudi(); }); d.body.append(dett); requestAnimationFrame(() => { if (dett) dett.style.opacity = 1; });
    }
    const im = dett.firstElementChild, metti = () => {   // il punto scelto va al centro dello schermo
      const W = innerWidth, H = innerHeight, k = Math.min(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k, z = Math.min(8, Math.max(1, +m.z || 1));
      const px = (W - w) / 2 + m.x * w, py = (H - h) / 2 + m.y * h; im.style.transform = z === 1 ? 'none' : `translate(${W / 2 - px * z}px,${H / 2 - py * z}px) scale(${z})`;
    };
    if (im.getAttribute('src') !== m.im) { im.style.transition = 'none'; im.src = m.im; im.onload = () => { metti(); requestAnimationFrame(() => { im.style.transition = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'none' : 'transform .7s ease'; }); }; } else metti();
    stato();
  }
  canale.onmessage = e => {
    const m = e.data || {};
    if (m.t === 'prev' || m.t === 'next') { chiudi(); d.querySelector(`#limViews [data-command=${m.t}]`)?.click(); }
    else if (m.t === 'vai' && Number.isInteger(m.n)) { chiudi(); M.go(m.n - 1); }
    else if (m.t === 'testo') testo()?.click();
    else if (m.t === 'dettaglio') dettaglio(m);
    else if (m.t === 'chiudi') chiudi();
    if (m.t !== 'stato') setTimeout(stato, m.t === 'ciao' ? 0 : 60);
  };
  new MutationObserver(() => { chiudi(); stato(); }).observe(M.contatore, {childList: true, characterData: true, subtree: true});
  addEventListener('keydown', e => { if (e.key === 'Escape' && dett) { e.stopImmediatePropagation(); chiudi(); } }, true);
  stato();
})();

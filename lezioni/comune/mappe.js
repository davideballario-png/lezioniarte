/* Mappe disegnate con viewBox (Sumeri, Etruschi, Cinquecento): tasti + e −, trascinamento, rotella, due dita e nomi che non si sovrappongono.
   MuoviMappa(riquadro, svg, {leggi: () => vista, metti: vista => …, casa: vista iniziale, tasti: elemento dove aggiungere + e −}) */
/* Nasconde i nomi che finirebbero uno sull'altro: restano quelli principali, gli altri tornano ingrandendo. */
window.SfoltisciNomi = svg => { const presi = []; svg.querySelectorAll('.pl').forEach(g => { g.classList.remove('zitto'); });
    [...svg.querySelectorAll('.pl')].sort((a, b) => a.classList.contains('h') - b.classList.contains('h')).forEach(g => { const t = g.querySelector('text'); if (!t) return; const r = t.getBoundingClientRect(); if (!r.width) return;
      if (presi.some(p => r.left < p.right - 1 && r.right > p.left + 1 && r.top + 3 < p.bottom && r.bottom - 3 > p.top)) g.classList.add('zitto'); else presi.push(r); });
    // i nomi delle regioni si attenuano sotto quelli delle città
    svg.querySelectorAll('.labs text').forEach(t => { const r = t.getBoundingClientRect(); t.classList.toggle('sotto', presi.some(p => r.left < p.right && r.right > p.left && r.top < p.bottom && r.bottom > p.top)); }); };
window.MuoviMappa = function (m, svg, o) {
  'use strict';
  o.tasti.insertAdjacentHTML('beforeend', '<button type="button" class="sq" data-z=".625" aria-label="Avvicina">+</button><button type="button" class="sq" data-z="1.6" aria-label="Allontana">−</button>');
  const scala = () => { const r = svg.getBoundingClientRect(), v = o.leggi(); return Math.min(r.width / v[2], r.height / v[3]) || 1; };
  let tm = 0, giro = 0;
  const dopo = () => { clearTimeout(tm); tm = setTimeout(() => SfoltisciNomi(svg), 90); };
  const metti = v => { const w = Math.max(o.casa[2] / 40, Math.min(o.casa[2] * 1.7, v[2])), q = w / v[2]; o.metti([v[0] + v[2] * (1 - q) / 2, v[1] + v[3] * (1 - q) / 2, w, v[3] * q]); dopo(); };
  const verso = (f, cx, cy) => { const r = svg.getBoundingClientRect(), v = o.leggi(), k = scala(), x = v[0] + v[2] / 2 + (cx - r.left - r.width / 2) / k, y = v[1] + v[3] / 2 + (cy - r.top - r.height / 2) / k; return [x - (x - v[0]) * f, y - (y - v[1]) * f, v[2] * f, v[3] * f]; };
  o.tasti.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; e.stopPropagation(); const r = svg.getBoundingClientRect(), da = o.leggi(), a = verso(+b.dataset.z, r.left + r.width / 2, r.top + r.height / 2), t0 = performance.now(), fermo = matchMedia('(prefers-reduced-motion:reduce)').matches;
    cancelAnimationFrame(giro); (function passo(t) { const u = fermo ? 1 : Math.min(1, Math.max(0, (t - t0) / 300)), s = u * (2 - u); metti(da.map((n, i) => n + (a[i] - n) * s)); if (u < 1) giro = requestAnimationFrame(passo); })(t0); });
  const dita = new Map(); let lontane = 0, mosso = false;
  svg.addEventListener('pointerdown', e => { dita.set(e.pointerId, [e.clientX, e.clientY]); if (dita.size === 1) mosso = false; lontane = 0; });
  svg.addEventListener('pointermove', e => { const p = dita.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (!mosso && Math.hypot(dx, dy) < 5) return;
    if (!mosso) { mosso = true; try { svg.setPointerCapture(e.pointerId); } catch (x) {} } dita.set(e.pointerId, [e.clientX, e.clientY]);
    if (dita.size === 2) { const [a, b] = [...dita.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (lontane) metti(verso(lontane / d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); lontane = d; return; }
    const k = scala(), v = o.leggi(); metti([v[0] - dx / k, v[1] - dy / k, v[2], v[3]]); });
  const via = e => { dita.delete(e.pointerId); lontane = 0; };
  svg.addEventListener('pointerup', via); svg.addEventListener('pointercancel', via);
  svg.addEventListener('click', e => { if (mosso) { e.stopPropagation(); mosso = false; } }, true);
  m.addEventListener('wheel', e => { if (!e.target.closest('svg')) return; e.preventDefault(); e.stopPropagation(); metti(verso(e.deltaY > 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY)); }, {passive: false});
  m.setAttribute('data-noswipe', ''); const nomi = () => SfoltisciNomi(svg); requestAnimationFrame(nomi); setTimeout(nomi, 900); if (document.fonts) document.fonts.ready.then(dopo);
  return {nomi: dopo};
};

/* Oggetti in 3D dentro la slide (Preistoria, Egitto, Sumeri): +, −, «Rimetti a posto» come negli altri modelli; con il modello scelto (tocco o Tab) le frecce lo girano.
   fila: dove stanno i tasti; visore: () => visore con vista(dx, dy, zoom) e reset(); tela: riquadro del disegno */
window.ComandiModello = function (fila, visore, tela, prima) {
  if (fila.querySelector('.rst')) return;
  const t = document.createElement('template');
  t.innerHTML = '<button type="button" class="btn sq piu" aria-label="Avvicina">+</button><button type="button" class="btn sq meno" aria-label="Allontana">−</button><button type="button" class="btn rst">Rimetti a posto</button>';
  fila.insertBefore(t.content, prima || null);
  const fa = (x, y, k) => { const v = visore(); if (v) v.vista(x, y, k); };
  fila.querySelector('.piu').onclick = () => fa(0, 0, 1.25); fila.querySelector('.meno').onclick = () => fa(0, 0, .8); fila.querySelector('.rst').onclick = () => { const v = visore(); if (v) v.reset(); };
  tela.tabIndex = 0; tela.style.outlineOffset = '-3px';
  tela.addEventListener('keydown', e => { const f = {ArrowLeft: [-.14, 0, 1], ArrowRight: [.14, 0, 1], ArrowUp: [0, -.09, 1], ArrowDown: [0, .09, 1], '+': [0, 0, 1.15], '=': [0, 0, 1.15], '-': [0, 0, .87]}[e.key];
    if (f) fa(...f); else if (e.key === '0') fila.querySelector('.rst').click(); else return; e.preventDefault(); e.stopPropagation(); });
};

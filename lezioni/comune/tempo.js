/* LINEA DEL TEMPO: un solo componente per tutte le lezioni.
   LineaTempo(riquadro, {
     da, a,                         primo e ultimo anno (negativi = avanti Cristo)
     viste: [[nome, da, a], …]      tasti in alto; il primo è la vista di partenza (se mancano: «Tutto»)
     eventi: [{a, n, d, f, e, z, p, v, vai}]   anno, nome, frase, immagine, anno scritto a mano, fine, p:1 = resta anche da lontano, v = riga di una vita, vai = funzione che apre la slide
     barre: [{n, a, b, r, c, vai}]  periodi, popoli, movimenti: r = riga (se manca si calcola), c = tinta 0-7
     vite: [{n, a, b, c, vai}]      una riga per artista
     fasce: [[da, a, nome]]         periodi a righe dietro (guerre)
     anno: y => testo, nota: frase iniziale (può contenere <b>) })
   Le scritte stanno nella pagina (non nel disegno), così le traduce lingue.js. Stile in mappe.css. */
window.LineaTempo = function (f, D) {
  'use strict';
  const TINTE = ['#a03c1d', '#8f6420', '#3f6f61', '#3f6385', '#6f6257', '#6f5580', '#66662b', '#7f3f4a'];
  const E = D.eventi.map(e => /\/n_L_/.test(e.f || '') ? {...e, f: ''} : e).sort((x, y) => x.a - y.a) /* niente segnaposto del libro */, B = D.barre || [], V = D.vite || [], F = D.fasce || [];
  const viste = D.viste || [['Tutto', D.da, D.a]], largo = D.a - D.da, minimo = D.minimo || Math.max(8, largo / 60);
  const cristo = D.da < 0 && D.a > 100;
  const anno = D.anno || (y => y < 0 ? -y + ' a.C.' : y + (cristo ? ' d.C.' : ''));
  const scritto = e => e.e || anno(e.a) + (e.z ? '–' + anno(e.z) : '');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  let da = viste[0][1], a = viste[0][2], sc = E.length ? 0 : -1, giro = 0;
  if (D.scelto != null) sc = E.findIndex(e => e.a === D.scelto);
  ['background', 'border', 'box-shadow'].forEach(k => f.style.setProperty(k, k === 'border' ? '0' : 'none', 'important'));
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend'].forEach(t => f.addEventListener(t, e => { if (e.target.closest('button,.lt-g')) e.stopPropagation(); }, {passive: true}));
  f.innerHTML = `<div class="lt-t" data-noswipe><div class="mc-b">${viste.map((v, i) => `<button type="button" data-v="${i}">${esc(v[0])}</button>`).join('')}<button type="button" class="sq" data-z="1" aria-label="Avvicina">+</button><button type="button" class="sq" data-z="-1" aria-label="Allontana">−</button></div>
    <div class="lt-c"></div><svg class="lt-f" aria-hidden="true"></svg><div class="lt-g"></div><p class="lt-d" aria-live="polite"></p></div>`;
  const T = f.firstChild, $ = s => T.querySelector(s), C = $('.lt-c'), G = $('.lt-g'), L = $('.lt-f'), P = $('.lt-d');
  /* righe dei periodi */
  const righe = [];
  B.map((b, i) => [b, i]).sort((x, y) => x[0].a - y[0].a).forEach(([b]) => { if (b.r == null) { let r = righe.findIndex(q => q <= b.a); if (r < 0) r = righe.length; b.r = r; } righe[b.r] = Math.max(righe[b.r] == null ? -1e12 : righe[b.r], b.b); });
  const nb = righe.length;
  /* date da mostrare con il nome: prima le principali, poi quelle che riempiono i vuoti */
  function scelte(X, k) {
    const vis = E.map((e, i) => i).filter(i => E[i].a >= da - 1e-6 && E[i].a <= a + 1e-6);
    if (vis.length <= k) return vis;
    const s = new Set(); if (vis.includes(sc)) s.add(sc);
    vis.filter(i => E[i].p).forEach(i => s.size < k && s.add(i));
    while (s.size < k) { let m = -1, d = -1; vis.forEach(i => { if (s.has(i)) return; const q = Math.min(1e9, ...[...s].map(j => Math.abs(X(E[i].a) - X(E[j].a)) + Math.abs(i - j) * 3)); if (q > d) { d = q; m = i; } }); s.add(m); }
    return vis.filter(i => s.has(i));
  }
  function disegna() {
    const w = T.clientWidth, H = T.clientHeight; if (!w || !H) return;
    const stretto = w < 600, basso = H < 330; T.classList.toggle('stretto', stretto); T.classList.toggle('basso', basso);
    T.classList.toggle('foto', !basso && E.some(e => e.f));
    const X = y => 10 + (y - da) / (a - da) * (w - 20), dentro = (x, y) => y > da && x < a;
    const mostra = stretto ? E.map((e, i) => i).filter(i => E[i].a >= da && E[i].a <= a) : scelte(X, Math.max(3, Math.floor(w / (basso ? 92 : w > 1000 ? 100 : 92))));
    const scorso = C.scrollLeft;
    C.innerHTML = mostra.map(i => { const e = E[i]; return `<button type="button" data-i="${i}" aria-pressed="${i === sc}">${e.f ? `<img src="${esc(e.f)}" alt="" decoding="async">` : ''}<b>${esc(e.e && e.e.length > 13 ? anno(e.a) : scritto(e))}</b><span>${esc(e.n)}</span></button>`; }).join('');
    C.scrollLeft = scorso;
    C.style.setProperty('--n', Math.max(1, mostra.length));
    T.querySelectorAll('.mc-b [data-v]').forEach(b => { const v = viste[+b.dataset.v]; b.setAttribute('aria-pressed', Math.abs(v[1] - da) + Math.abs(v[2] - a) < (a - da) * .01); });
    const vv = V.map((q, i) => i).filter(i => dentro(V[i].a, V[i].b)), nv = vv.length;
    T.classList.toggle('fitta', V.length > 8);
    G.style.maxHeight = 34 + nb * (V.length ? 32 : 76) + nv * 34 + 'px';
    const h = G.clientHeight, asse = 24, su = 8, libero = h - asse - su, tot = nb * 1.3 + nv || 1;
    const hv = nv ? Math.max(9, Math.min(30, libero / tot)) : 0, hb = nb ? Math.max(12, Math.min(V.length ? 28 : 72, (libero - hv * nv) / nb)) : 0;
    const y0 = su, alt = hb * nb + hv * nv;
    /* anni */
    const passi = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6], p = passi.find(q => (w - 20) / ((a - da) / q) >= (D.anno ? 120 : 64)) || 1e6;
    let s = F.filter(q => dentro(q[0], q[1])).map(q => `<div class="lt-w" style="left:${X(Math.max(q[0], da))}px;width:${Math.max(2, X(Math.min(q[1], a)) - X(Math.max(q[0], da)))}px"><span>${esc(q[2])}</span></div>`).join('');
    for (let y = Math.ceil(da / p) * p; y <= a; y += p) { const x = X(y); s += `<i class="lt-y" style="left:${x}px;height:${Math.max(alt + su, h - asse)}px"></i><span class="lt-n${x < 36 ? ' ini' : x > w - 36 ? ' fin' : ''}" style="left:${x}px">${esc(y === 0 && !D.anno ? '0' : D.anno || cristo || da < 0 && y === Math.ceil(da / p) * p ? anno(y) : Math.abs(y))}</span>`; }
    const barra = (q, i, t, y, hh, tinta) => {
      if (!dentro(q.a, q.b)) return '';
      /* il nome sta dentro la barra, anche su più righe; se non ci sta va di fianco, ma solo se lì c'è posto */
      const x = X(Math.max(q.a, da)), z = X(Math.min(q.b, a)), l = Math.max(3, z - x), nome = String(q.n), parole = nome.split(/\s+/), lung = Math.max(...parole.map(m => m.length));
      const base = Math.max(11, Math.min(t === 'v' ? 15 : 19, hh * .62)); let fs = base, dentroBarra = l >= nome.length * fs * .52 + 10;
      if (!dentroBarra && t === 'p') { const q2 = Math.min(base, (l - 6) / (lung * .56)); if (q2 >= 12 && Math.ceil(nome.length * q2 * .56 / (l - 4)) * q2 * 1.1 < hh - 4) { fs = q2; dentroBarra = true; } }
      let lato = '';
      if (!dentroBarra) { const lt = nome.length * base * .52 + 10, altri = (t === 'p' ? B.filter(o => o !== q && o.r === q.r && dentro(o.a, o.b)) : []).map(o => [X(o.a), X(o.b)]);
        const libera = (m, n) => m >= 0 && n <= w && !altri.some(o => o[1] > m && o[0] < n); lato = libera(z, z + lt) ? ' fuori' : libera(x - lt, x) ? ' fuori prima' : ' muta'; }
      return `<button type="button" class="lt-${t}${lato}" aria-label="${esc(nome)}" data-${t}="${i}" style="left:${x}px;width:${l}px;top:${y}px;height:${hh - (hh > 16 ? 4 : 2)}px;--t:${TINTE[tinta % 8]};font-size:${fs}px"><span>${esc(nome)}</span></button>`; };
    B.forEach((q, i) => { s += barra(q, i, 'p', y0 + q.r * hb, hb, q.c == null ? i : q.c); });
    vv.forEach((i, j) => { s += barra(V[i], i, 'v', y0 + nb * hb + j * hv, hv, V[i].c || 0); });
    const py = e => e.v == null || !vv.includes(e.v) ? y0 : y0 + nb * hb + vv.indexOf(e.v) * hv + (hv - 2) / 2;
    E.forEach((e, i) => { if (e.a < da || e.a > a) return; s += `<b class="lt-o${i === sc ? ' on' : ''}" data-i="${i}" style="left:${X(e.a)}px;top:${py(e)}px"></b>`; });
    G.innerHTML = s;
    /* fili tra i nomi e l'asse */
    const q = L.getBoundingClientRect(), k = q.width / w || 1, hl = L.clientHeight; L.setAttribute('viewBox', `0 0 ${w} ${hl}`);
    L.innerHTML = stretto ? '' : mostra.map((i, j) => { const r = C.children[j].getBoundingClientRect(), m = (r.left + r.width / 2 - q.left) / k, x = X(E[i].a); return `<path class="${i === sc ? 'on' : ''}" d="M${m.toFixed(1)} 0V4L${x.toFixed(1)} ${hl - 6}V${hl}"/>`; }).join('');
  }
  function scrivi(o) {
    P.innerHTML = o ? `${o.s ? '' : `<b>${esc(o.q)}</b> <strong>${esc(o.n)}</strong>`}${o.d ? ` <span>${esc(o.d)}</span>` : ''}${o.vai ? ' <button type="button" class="lt-vai">Vai alla slide →</button>' : ''}` : `<span>${D.nota || ''}</span>`;
    const b = P.querySelector('.lt-vai'); if (b) b.onclick = e => { e.stopPropagation(); o.vai(); };
  }
  const scegli = i => { sc = i; const e = E[i]; scrivi(e && {q: scritto(e), n: e.n, d: e.d, s: e.soloFrase, vai: e.vai}); disegna(); };
  function va(x, y, subito) {
    let l = Math.max(minimo, Math.min(largo, y - x)); x = Math.max(D.da, Math.min(D.a - l, (x + y - l) / 2)); y = x + l;
    cancelAnimationFrame(giro);
    if (subito || matchMedia('(prefers-reduced-motion:reduce)').matches) { da = x; a = y; disegna(); return; }
    const s0 = da, s1 = a, t0 = performance.now();
    (function passo(t) { const u = Math.min(1, Math.max(0, (t - t0) / 380)), e = u * (2 - u); da = s0 + (x - s0) * e; a = s1 + (y - s1) * e; if (u >= 1) { da = x; a = y; } disegna(); if (u < 1) giro = requestAnimationFrame(passo); })(t0);
  }
  function zoom(q, c) { const l = (a - da) * q, e = E[sc]; if (c == null) c = e && e.a >= da && e.a <= a ? e.a : (da + a) / 2; const r = (c - da) / (a - da); va(c - l * r, c + l * (1 - r)); }
  T.addEventListener('click', e => {
    const b = e.target.closest('.mc-b button,[data-i],[data-p],.lt-v'); if (!b || mosso) return;
    if (b.classList.contains('lt-v')) { const q = V[+b.dataset.v]; sc = -1; scrivi({q: q.a + '–' + q.b, n: q.n, d: q.d, vai: q.vai}); disegna(); }
    else if (b.dataset.v != null) { const v = viste[+b.dataset.v]; va(v[1], v[2]); }
    else if (b.dataset.z) zoom(b.dataset.z === '1' ? 1 / 1.7 : 1.7);
    else if (b.dataset.i != null) scegli(+b.dataset.i);
    else { const q = B[+b.dataset.p]; sc = -1; scrivi({q: q.e || anno(q.a) + '–' + (q.z || anno(q.b)), n: q.n, d: q.d, vai: q.vai}); disegna(); }
  });
  /* trascinare e rotella */
  let preso = null, mosso = false;
  G.addEventListener('pointerdown', e => { preso = [e.clientX, da, a, e.pointerId]; mosso = false; });
  G.addEventListener('pointermove', e => { if (!preso) return; const dx = e.clientX - preso[0]; if (!mosso && Math.abs(dx) < 7 || a - da >= largo - 1e-6) return; if (!mosso) { mosso = true; try { G.setPointerCapture(preso[3]); } catch (x) {} }
    const k = dx / (T.clientWidth - 20) * (preso[2] - preso[1]); va(preso[1] - k, preso[2] - k, true); });
  const lascia = () => { preso = null; setTimeout(() => { mosso = false; }, 0); };
  G.addEventListener('pointerup', lascia); G.addEventListener('pointercancel', lascia);
  T.addEventListener('wheel', e => { if (!e.target.closest('.lt-g')) return; e.preventDefault(); const r = G.getBoundingClientRect(), c = da + (e.clientX - r.left - 10) / (r.width - 20) * (a - da), l = (a - da) * (e.deltaY < 0 ? 1 / 1.2 : 1.2), q = (c - da) / (a - da); va(c - l * q, c + l * (1 - q), true); }, {passive: false});
  if (sc >= 0 && !D.nota) scegli(sc); else { sc = -1; scrivi(null); }
  if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(disegna)).observe(T);
  if (document.fonts) document.fonts.ready.then(disegna);
  document.addEventListener('lingue', () => setTimeout(disegna, 60));
  requestAnimationFrame(disegna);
  return {enter: disegna, leave() {}, resize: disegna, va, scegli};
};


/* Mappa del mondo interattiva, riutilizzabile.
   WorldMap(host, { points, views, start, pick, img, onGo })
   points: [{ n, lon, lat, img, t, lvl: 'w'|'e', o: [dx, dy], go }]
   views:  [{ id, label, b: [lonMin, latMin, lonMax, latMax] }]
   pianta: { o, k, s: { verde, acqua, v4, v3, v2, v1 } } strade di una città, visibili solo da vicino
   points con min/max: si vedono solo tra quegli ingrandimenti */
/* I contorni (comune/geo.js, 1,3 MB) si scaricano alla prima mappa, non all'apertura della lezione. Dopo qualche secondo di calma
   il browser li mette da parte, così la mappa si apre subito. Nella pagina sono <script type="text/plain" data-dopo="geo">. */
const geoTag = () => document.querySelector('script[data-dopo="geo"]');
function conGeo(host, fai) {
  if (conGeo.pronta) return fai();
  if (!host.firstChild) host.innerHTML = '<div class="wm-attesa" style="position:absolute;inset:0;display:grid;place-items:center;color:var(--mut);font:500 16px var(--fut)">Carico la mappa…</div>';
  (conGeo.p ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = geoTag().getAttribute('src'); s.onload = ok; s.onerror = no; document.head.append(s); }))
    .then(() => { conGeo.pronta = true; if (host.isConnected) { host.querySelector('.wm-attesa')?.remove(); fai(); } },
      () => { conGeo.p = null; const d = host.querySelector('.wm-attesa'); if (d) d.textContent = 'La mappa non si è caricata. Controlla la connessione.'; });
}
addEventListener('load', () => setTimeout(() => { if (conGeo.p || navigator.connection?.saveData || !geoTag()) return;
  const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = geoTag().getAttribute('src'); document.head.append(l); }, 5000));
function WorldMap(host, opt = {}) {
  const G = GEO, DEG = Math.PI / 180;
  const raw = (l, p) => { const p2 = p * p, p4 = p2 * p2;
    return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
      p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))]; };
  const proj = (lon, lat) => { const [x, y] = raw(lon * DEG, lat * DEG); return [G.t[0] + G.k * x, G.t[1] - G.k * y]; };
  const inv = (X, Y) => { const x = (X - G.t[0]) / G.k, y = (G.t[1] - Y) / G.k; let p = y;
    for (let i = 0; i < 25; i++) { const p2 = p * p, p4 = p2 * p2;
      const f = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4))) - y;
      const d = 1.007226 + p2 * (3 * 0.015085 + p4 * (-7 * 0.044475 + 9 * 0.028874 * p2 - 11 * 0.005916 * p4));
      const s = f / d; p -= s; if (Math.abs(s) < 1e-9) break; }
    const p2 = p * p, p4 = p2 * p2; const l = x / (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    return [l / DEG, p / DEG]; };
  const src = n => (typeof I === 'function' ? I(n) : (opt.img || 'img/') + n);
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pts = opt.points || [], views = opt.views || [{ id: 'w', label: 'Mondo', b: [-180, -58, 180, 80] }];
  host.classList.add('wm');
  host.innerHTML = `<svg class="wm-svg" viewBox="0 0 ${G.W} ${G.H}" preserveAspectRatio="xMidYMid meet">
      <path class="wm-sea" d="${G.sphere}"/><path class="wm-grat" d="${G.grat}"/><path class="wm-land" d="${G.land}"/><path class="wm-bord" d="${G.borders}"/>${opt.pianta ? `<g class="wm-cit" transform="translate(${opt.pianta.o.join(' ')}) scale(${1 / opt.pianta.k})">${Object.entries(opt.pianta.s).map(([k, d]) => `<path class="wm-${k}" d="${d}"/>`).join('')}</g>` : ''}</svg>
    <svg class="wm-lines"></svg><div class="wm-ov"></div>
    <div class="wm-ctl">${views.map(v => `<button data-v="${v.id}">${v.label}</button>`).join('')}<span class="wm-z"><button data-z="1.6" aria-label="Avvicina">+</button><button data-z=".625" aria-label="Allontana">−</button></span></div>
    <div class="wm-card" hidden></div><div class="wm-pick" hidden></div>${opt.pianta ? '<small class="wm-osm" translate="no">© OpenStreetMap</small>' : ''}`;
  const svg = host.querySelector('.wm-svg'), ov = host.querySelector('.wm-ov'), lines = host.querySelector('.wm-lines'), card = host.querySelector('.wm-card');
  let vb = [0, 0, G.W, G.H], anim = 0, cur = null;
  /* riquadro di una vista in coordinate della carta */
  function box(b) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) { const [x, y] = proj(b[0] + (b[2] - b[0]) * i / 8, b[1] + (b[3] - b[1]) * j / 8);
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    return [x0, y0, x1 - x0, y1 - y0]; }
  function fitBox(bx) { const w = host.clientWidth || 1, h = host.clientHeight || 1, a = w / h; let [x, y, bw, bh] = bx;
    if (bw / bh > a) { const nh = bw / a; y -= (nh - bh) / 2; bh = nh; } else { const nw = bh * a; x -= (nw - bw) / 2; bw = nw; }
    return [x, y, bw, bh]; }
  const scale = () => G.W / vb[2];
  /* indicatori: punti, nomi, figure */
  ov.innerHTML = pts.map((p, i) => `<button class="wm-pt${p.cls ? ' ' + p.cls : ''}" data-i="${i}" aria-label="${esc(p.n)}"><i></i><span>${esc(p.n)}</span></button>` +
    (p.img ? `<button class="wm-fig" data-i="${i}" aria-label="${esc(p.n)}"><img src="${src(p.img)}" alt="" loading="lazy"></button>` : '')).join('') +
    (pts.some(p => p.lvl === 'e') ? `<button class="wm-clu" data-v="e"><b>${pts.filter(p => p.lvl === 'e').length}</b>luoghi in Europa</button>` : '');
  const P = pts.map(p => proj(p.lon, p.lat)), PE = pts.filter(p => p.lvl === 'e');
  const ce = PE.length ? proj(PE.reduce((t, p) => t + p.lon, 0) / PE.length, PE.reduce((t, p) => t + p.lat, 0) / PE.length) : null;
  function place() {
    { const hw = host.clientWidth, hh = host.clientHeight; if (hw && hh) { const nh = vb[2] * hh / hw; vb[1] += (vb[3] - nh) / 2; vb[3] = nh; } }
    svg.setAttribute('viewBox', vb.join(' '));
    const w = host.clientWidth, h = host.clientHeight, s = w / vb[2], zoomed = scale() > 2.4;
    const sc = (x, y) => [(x - vb[0]) * s, (y - vb[1]) * s];
    lines.setAttribute('viewBox', `0 0 ${w} ${h}`);
    if (opt.pianta) host.classList.toggle('citta', scale() > 700);
    let ln = '';
    const fs = Math.max(50, Math.min(92, Math.min(w, h) * .2)), ok = Math.max(.42, Math.min(1, w / 1000));
    pts.forEach((p, i) => {
      const show = (p.lvl !== 'e' || zoomed) && !(scale() < p.min) && !(scale() > p.max), [x, y] = sc(...P[i]);
      const el = ov.querySelector(`.wm-pt[data-i="${i}"]`); el.style.transform = `translate(${x}px,${y}px)`; el.classList.toggle('on', show && x > -40 && x < w + 40 && y > -40 && y < h + 40);
      el.classList.toggle('up', p.lp === 'u'); el.classList.toggle('lf', p.lp === 'u' ? false : p.lf !== undefined ? !!p.lf : (p.o || [0, -1])[0] > 0 && !p.img ? false : (p.o || [0, -1])[0] > 0);
      const fg = ov.querySelector(`.wm-fig[data-i="${i}"]`); if (!fg) return;
      const o = (p.o || [0, -70]).map(v => v * ok), fx = x + o[0], fy = y + o[1], vis = show && fx > -fs && fx < w + fs && fy > -fs && fy < h + fs;
      fg.style.width = fg.style.height = fs + 'px'; fg.style.transform = `translate(${fx - fs / 2}px,${fy - fs / 2}px)`; fg.classList.toggle('on', vis);
      if (vis) { const d = Math.hypot(o[0], o[1]) || 1, ex = fx - o[0] / d * fs * .55, ey = fy - o[1] / d * fs * .55; ln += `<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}"/>`; }
    });
    lines.innerHTML = ln;
    nomi(w, h);
    const cl = ov.querySelector('.wm-clu');
    if (cl && ce) { const [x, y] = sc(...ce); cl.style.transform = `translate(${x}px,${y}px)`; cl.classList.toggle('on', !zoomed); }
    host.querySelectorAll('[data-v]').forEach(b => b.closest('.wm-ctl') && b.setAttribute('aria-pressed', b.dataset.v === cur));
  }
  /* I nomi non si coprono: quelli senza posizione scelta a mano provano a destra, a sinistra, sopra e sotto il punto.
     Se non c'è posto il nome sparisce e torna avvicinando la mappa. */
  function nomi(w) {
    const st = w <= 600 || innerWidth <= 600, a = st ? 9 : 11, hh = st ? 14 : 17, pr = [], chi = [];
    pts.forEach((p, i) => {
      const el = ov.querySelector(`.wm-pt[data-i="${i}"]`); el.classList.remove('dn', 'nl'); if (!el.classList.contains('on')) return;
      const [x, y] = [(P[i][0] - vb[0]) * w / vb[2], (P[i][1] - vb[1]) * w / vb[2]], sp = el.lastElementChild, k = sp.textContent + st;
      if (el.lk !== k || !el.lw) { el.lw = sp.offsetWidth; el.lk = k; }
      const l = el.lw, q = { el, x, y, r: [x + a - 2, y - hh / 2, x + a + l, y + hh / 2], s: [x - a - l, y - hh / 2, x - a + 2, y + hh / 2], u: [x - l / 2, y - 9 - hh, x + l / 2, y - 9], g: [x - l / 2, y + 9, x + l / 2, y + 9 + hh] };
      if (!p.cls) pr.push([x - 6, y - 6, x + 6, y + 6, el]);
      if (p.lp || p.lf !== undefined || p.o || p.cls) pr.push(el.classList.contains('up') ? q.u : el.classList.contains('lf') ? q.s : q.r); else chi.push(q);
    });
    const libero = (b, el) => b[0] > 0 && b[2] < w && !pr.some(c => c[4] !== el && Math.min(b[2], c[2]) - Math.max(b[0], c[0]) > 1 && Math.min(b[3], c[3]) - Math.max(b[1], c[1]) > 1);
    chi.forEach(q => { const v = ['r', 's', 'u', 'g'].find(k => libero(q[k], q.el));
      if (!v) { q.el.classList.add('nl'); return; }
      pr.push(q[v]); q.el.classList.toggle('lf', v === 's'); q.el.classList.toggle('up', v === 'u'); q.el.classList.toggle('dn', v === 'g'); });
  }
  function goTo(t, dur = 1400) {
    cancelAnimationFrame(anim); const a = vb.slice(), t0 = performance.now();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) dur = 0;
    const st = n => { const k = dur ? Math.min(1, (n - t0) / dur) : 1, e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
      /* zoom in scala logaritmica: più naturale */
      const zw = Math.exp(Math.log(a[2]) + (Math.log(t[2]) - Math.log(a[2])) * e), f = (a[2] - zw) / ((a[2] - t[2]) || 1);
      const ff = Math.abs(a[2] - t[2]) < 1e-6 ? e : f;
      vb = [a[0] + (t[0] - a[0]) * ff, a[1] + (t[1] - a[1]) * ff, zw, a[3] * zw / a[2]]; if (k === 1) vb = t.slice(); place(); if (k < 1) anim = requestAnimationFrame(st); };
    anim = requestAnimationFrame(st);
  }
  function view(id, dur) { const v = views.find(v => v.id === id); if (!v) return; cur = id; card.hidden = true; goTo(fitBox(box(v.b)), dur); }
  function zoomAt(f, cx, cy) { const w = host.clientWidth, s = vb[2] / w; const px = vb[0] + cx * s, py = vb[1] + cy * (vb[3] / host.clientHeight);
    let nw = Math.min(G.W * 1.05, Math.max(opt.pianta ? .12 : G.W / 40, vb[2] / f)); const r = nw / vb[2];
    vb = [px - (px - vb[0]) * r, py - (py - vb[1]) * r, nw, vb[3] * r]; cur = null; place(); }
  function open(i) {
    const p = pts[i];
    card.innerHTML = `${p.img ? `<img src="${src(p.img)}" alt="">` : ''}<div><b>${esc(p.n)}</b><p>${esc(p.t)}</p>${p.go && opt.onGo ? `<button data-go="${esc(p.go)}">Vai alla slide →</button>` : ''}</div><button class="wm-x" aria-label="Chiudi">×</button>`;
    card.hidden = false;
    ov.querySelectorAll('.sel').forEach(e => e.classList.remove('sel')); ov.querySelectorAll(`[data-i="${i}"]`).forEach(e => e.classList.add('sel'));
  }
  /* interazione */
  host.addEventListener('click', e => {
    const v = e.target.closest('[data-v]'); if (v) { view(v.dataset.v); return; }
    const z = e.target.closest('[data-z]'); if (z) { zoomAt(+z.dataset.z, host.clientWidth / 2, host.clientHeight / 2); return; }
    const pt = e.target.closest('[data-i]'); if (pt) { open(+pt.dataset.i); return; }
    if (e.target.closest('.wm-x')) { card.hidden = true; ov.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); return; }
    const g = e.target.closest('[data-go]'); if (g) { opt.onGo && opt.onGo(g.dataset.go); return; }
    if (opt.pick && !moved && (e.target === host || e.target.closest('.wm-svg,.wm-ov,.wm-lines'))) {
      const r = host.getBoundingClientRect(), X = vb[0] + (e.clientX - r.left) / r.width * vb[2], Y = vb[1] + (e.clientY - r.top) / r.height * vb[3];
      const [lon, lat] = inv(X, Y), pk = host.querySelector('.wm-pick');
      if (Math.abs(lat) > 90 || Math.abs(lon) > 180 || !isFinite(lon)) return;
      pk.textContent = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'O'}  ·  lat: ${lat.toFixed(3)}, lon: ${lon.toFixed(3)}`; pk.hidden = false;
    }
  });
  host.addEventListener('wheel', e => { e.preventDefault(); const r = host.getBoundingClientRect(); cancelAnimationFrame(anim); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const ptr = new Map(); let moved = false, pd = 0;
  host.addEventListener('pointerdown', e => { if (e.target.closest('button,.wm-card')) return; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved = false; host.setPointerCapture(e.pointerId); cancelAnimationFrame(anim); e.stopPropagation(); });
  host.addEventListener('pointermove', e => {
    if (!ptr.has(e.pointerId)) return; const [ox, oy] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = host.getBoundingClientRect();
      if (pd) zoomAt(d / pd, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); pd = d; moved = true; return; }
    const dx = e.clientX - ox, dy = e.clientY - oy; if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
    const s = vb[2] / host.clientWidth; vb = [vb[0] - dx * s, vb[1] - dy * s, vb[2], vb[3]]; cur = null; place();
  });
  const up = e => { ptr.delete(e.pointerId); if (ptr.size < 2) pd = 0; e.stopPropagation(); };
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.addEventListener('click', e => { if (moved) { moved = false; e.stopPropagation(); } }, true);
  const ro = new ResizeObserver(() => { if (cur) view(cur, 0); else place(); }); ro.observe(host);
  view(opt.start || views[0].id, 0);
  return { view, place, open };
}
const WM_CSS = `
.wm{position:absolute;inset:0;overflow:hidden;touch-action:none;user-select:none;border-radius:inherit;
 --sea:light-dark(#c9d6d2,#1c2829);--land:light-dark(#f3ebdd,#3a2f26);--bord:light-dark(#c8b79f,#5a4a3c);--grat:light-dark(rgba(60,80,80,.12),rgba(200,220,220,.08))}
.wm-svg,.wm-lines{position:absolute;inset:0;width:100%;height:100%}
.wm-lines{pointer-events:none}.wm-lines line{stroke:var(--och,#b23f1c);stroke-width:1.5}
.wm-sea{fill:var(--sea)}.wm-land{fill:var(--land);stroke:color-mix(in srgb,var(--land) 70%,#000);stroke-width:.6;vector-effect:non-scaling-stroke}
.wm-bord{fill:none;stroke:var(--bord);stroke-width:.7;vector-effect:non-scaling-stroke}.wm-grat{fill:none;stroke:var(--grat);stroke-width:.8;vector-effect:non-scaling-stroke}
.wm-cit{display:none}.citta .wm-cit{display:inline}.wm-cit path{fill:none;stroke:light-dark(#cbb693,#6a5746);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.wm-cit .wm-verde{fill:light-dark(#dde0c4,#343a2a);stroke:none}.wm-cit .wm-acqua{fill:var(--sea);stroke:none}
.wm-cit .wm-v4{stroke-width:.6;opacity:.75}.wm-cit .wm-v3{stroke-width:.9}.wm-cit .wm-v2{stroke-width:1.5}.wm-cit .wm-v1{stroke-width:2.4}
.wm-osm{position:absolute;right:6px;bottom:4px;font:500 10px/1 var(--fut,sans-serif);color:var(--mut,#6c5d4f);opacity:0;pointer-events:none}.citta>.wm-osm{opacity:1}
.wm-ov{position:absolute;inset:0;pointer-events:none}
.wm-pt,.wm-fig,.wm-clu{position:absolute;left:0;top:0;pointer-events:auto;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s;border:0;background:none;padding:0;cursor:pointer;color:inherit;font:inherit}
.wm-pt.on,.wm-fig.on,.wm-clu.on{opacity:1;visibility:inherit}
.wm-pt i{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:var(--och,#b23f1c);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}
.wm-pt span{position:absolute;left:11px;top:-9px;white-space:nowrap;font:700 13px/1 var(--fut,sans-serif);color:var(--ink,#221a14);text-shadow:0 0 3px var(--land),0 0 3px var(--land),0 0 6px var(--land)}
.wm-pt.lf span{left:auto;right:11px}.wm-pt.up span{left:0;top:-26px;transform:translateX(-50%)}.wm-pt.dn span{left:0;top:12px;transform:translateX(-50%)}.wm-pt.nl:not(.sel) span{visibility:hidden}@media(max-width:600px){.wm-pt span{font-size:10.5px;left:9px;top:-7px}.wm-pt.up span{left:0;top:-21px}.wm-pt.lf span{right:9px}.wm-pt i{width:11px;height:11px;left:-5.5px;top:-5.5px}}
.wm-pt.sel i{transform:scale(1.35);background:#fff;border-color:var(--och,#b23f1c)}
.wm-fig{border-radius:10px;overflow:hidden;border:3px solid #fff;box-shadow:0 3px 12px rgba(0,0,0,.35);background:#ddd}
.wm-fig img{width:100%;height:100%;object-fit:cover;display:block}
.wm-fig.sel{border-color:var(--och,#b23f1c)}
.wm-clu{transform-origin:0 0;margin:-34px 0 0 -34px;width:68px;height:68px;border-radius:50%;background:var(--och,#b23f1c);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:500 10px/1.1 var(--fut,sans-serif);box-shadow:0 0 0 8px rgba(178,63,28,.25)}
.wm-clu b{font:700 22px/1 var(--fut,sans-serif)}
.wm-ctl{position:absolute;left:10px;top:10px;display:flex;gap:5px;flex-wrap:wrap;max-width:calc(100% - 20px)}
.wm-ctl button{min-height:34px;padding:0 12px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:color-mix(in srgb,var(--land) 88%,transparent);color:var(--ink,#221a14);font:500 13px var(--fut,sans-serif);cursor:pointer}
.wm-ctl button[aria-pressed=true]{background:var(--och,#b23f1c);color:#fff;border-color:transparent}
.wm-z{display:flex;gap:3px}.wm-z button{width:34px;padding:0;font-size:18px}
.wm-card{position:absolute;right:10px;bottom:10px;width:min(360px,calc(100% - 20px));max-height:calc(100% - 64px);overflow:auto;display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;padding:10px;border-radius:12px;background:var(--card,#f5efe5);color:var(--ink,#221a14);box-shadow:0 8px 30px rgba(0,0,0,.3);animation:wmf .25s both}
.wm-card:not(:has(img)){grid-template-columns:minmax(0,1fr)}
@keyframes wmf{from{opacity:0;transform:translateY(8px)}}
.wm-card[hidden]{display:none}
.wm-card img{width:110px;height:110px;object-fit:cover;border-radius:8px}
.wm-card b{font:700 17px/1.15 var(--fut,sans-serif);display:block;margin:2px 24px 4px 0}
.wm-card p{margin:0;font-size:14px;line-height:1.4}
.wm-card [data-go]{margin-top:6px;border:0;background:none;color:var(--och,#b23f1c);font:500 14px var(--fut,sans-serif);padding:0;cursor:pointer}
.wm-x{position:absolute;right:6px;top:4px;border:0;background:none;font:400 22px/1 sans-serif;color:var(--mut,#6c5d4f);cursor:pointer;width:30px;height:30px}
.wm-pick{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);background:var(--ink,#221a14);color:var(--bg,#fff);font:500 13px var(--fut,sans-serif);padding:6px 12px;border-radius:999px;white-space:nowrap}
.wm-pick[hidden]{display:none}
@media(prefers-reduced-motion:reduce){.wm-pt,.wm-fig,.wm-clu{transition:none}}
`;
{ const s = document.createElement('style'); s.textContent = WM_CSS; document.head.append(s); }


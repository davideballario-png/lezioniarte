/* Mappa dell’Egitto: stesso componente di Arte paleocristiana (W.luoghi), con il Nilo e la sua valle. Luoghi in window.PL (data.js), contorni in geo-luoghi.js */
/* ---------- mappa dei luoghi della lezione (stessa grafica della Mappa della Preistoria; i contorni sono in geo.js e si scaricano alla prima mappa) ---------- */
{
const cssL = document.createElement('style');
cssL.textContent = `
.lw{position:absolute;inset:0;display:flex;gap:10px;
--sea:light-dark(#c9d3d0,#1c2829);--land:light-dark(#e6dccb,#3a2f26);--coast:light-dark(#b9aa94,#291f1a);--bord:light-dark(#c7b69d,#5a4a3c);
--grat:light-dark(rgba(60,80,80,.08),rgba(200,220,220,.08));--halo:light-dark(#e6dccb,#2a211b);--c-mon:light-dark(#b23f1c,#ea7a4b);--c-cit:light-dark(#2d6a8a,#8ec5e0);--c-alt:light-dark(#8a7a68,#9b8b78)}
.lmap{position:relative;flex:1;min-width:0;border-radius:12px;overflow:hidden;background:var(--sea);touch-action:none;user-select:none;cursor:grab}
.lmap.drag{cursor:grabbing}
.lmap svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.lmap .lland{fill:var(--land);stroke:var(--coast);stroke-width:.6;vector-effect:non-scaling-stroke}
.lmap .lbord{fill:none;stroke:var(--bord);stroke-width:.7;vector-effect:non-scaling-stroke}
.lmap .lgrat{fill:none;stroke:var(--grat);stroke-width:.8;vector-effect:non-scaling-stroke}
.lpt{cursor:pointer}.lpt circle.d{stroke:var(--halo);stroke-width:2}.lpt circle.hit{fill:transparent}
.lpt text{font:600 14px var(--fut);fill:var(--ink);paint-order:stroke;stroke:var(--halo);stroke-width:3.5px;stroke-linejoin:round}
.lpt.alt text{font-weight:500;fill:var(--mut);font-size:12.5px}
.lpt.foc text{font-size:16px;fill:var(--c-mon)}.lpt.anc text{font-size:12.5px;font-weight:500;fill:var(--ink)}.lpt.anc[data-id=gerus] text{font-size:15px;font-weight:700}.lpt.foc.cit text{fill:var(--c-cit)}
.lpt.on circle.d{fill:#fff!important;stroke-width:3}
.ltools{position:absolute;top:10px;left:10px;display:flex;flex-wrap:wrap;gap:6px;z-index:2;max-width:calc(100% - 20px)}
.ltools button{font:500 14px/1 var(--fut);color:var(--ink);min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--card) 88%,transparent);backdrop-filter:blur(4px);cursor:pointer}
.ltools button.sq{width:36px;padding:0;font-size:19px}
.ltools button[aria-pressed=true]{background:var(--och);border-color:var(--och);color:var(--paper)}
.lload{position:absolute;inset:0;display:grid;place-items:center;font:500 14px var(--fut);color:var(--mut)}
.lpop{position:absolute;right:10px;bottom:10px;width:min(360px,calc(100% - 20px));max-height:calc(100% - 64px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px 12px;z-index:3;box-shadow:0 10px 30px rgba(0,0,0,.3);cursor:auto;text-align:left}
.lpop[hidden]{display:none}
.lpop .x{position:absolute;top:6px;right:6px;width:34px;height:34px;border:0;background:none;font-size:22px;color:var(--mut);cursor:pointer}
.lpop .ls+.ls{margin-top:10px;border-top:2px solid var(--line);padding-top:10px}
.lpop h4{font:600 19px/1.15 var(--fut);margin:0 30px 2px 0;color:var(--ink)}
.lpop .wh{color:var(--mut);font-size:14px;margin:0 0 6px}
.lpop img{width:100%;max-height:150px;object-fit:cover;border-radius:6px;display:block;margin:6px 0}
.lpop p{margin:0;font-size:15px;line-height:1.4;color:var(--ink)}
.lpop .go{margin-top:8px;font:500 14px var(--fut);color:var(--och);background:none;border:0;padding:4px 0;text-decoration:underline;cursor:pointer}
.lreg{stroke:rgba(60,40,20,.45);stroke-width:1;vector-effect:non-scaling-stroke;fill-opacity:.62}
.lwat{fill:var(--sea);stroke:var(--coast);stroke-width:.6;vector-effect:non-scaling-stroke}.lriv{fill:none;stroke:light-dark(#7fa3b5,#4d7d8f);stroke-width:2;vector-effect:non-scaling-stroke}
.lval{fill:none;stroke:light-dark(#9fb774,#5d7340);stroke-width:9;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.lriv{stroke-width:3!important}.lcan{fill:none;stroke:var(--coast);stroke-width:1.5;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
.lrl{font:700 13px var(--fut);letter-spacing:.12em;fill:light-dark(#4a3a2c,#e8dccb);paint-order:stroke;stroke:var(--halo);stroke-width:3px;pointer-events:none}
.lwl{font:italic 500 12.5px var(--fut);fill:light-dark(#3f6f86,#8ec5e0);pointer-events:none}
.lrt path.r{fill:none;stroke-width:3;stroke-linecap:round;opacity:.9}.lrt path.r.dim{opacity:.18}
.lrt .dx{cursor:pointer}.lrt .dx text{font:600 13px var(--fut);paint-order:stroke;stroke:var(--halo);stroke-width:3.5px}
.lrt .dx.dim{opacity:.25}
.lleg{position:absolute;left:10px;bottom:10px;z-index:2;background:color-mix(in srgb,var(--card) 90%,transparent);border:1px solid var(--line);border-radius:10px;padding:6px 10px;font:500 12.5px/1.5 var(--fut);color:var(--ink);pointer-events:none}
.lls{flex:0 0 min(250px,30%);margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:4px;overflow:auto;counter-reset:l}
@media(max-height:900px){.lls.lng button{min-height:34px;padding:4px 10px}}.lls button{width:100%;display:flex;align-items:center;gap:8px;text-align:left;font:500 15px/1.2 var(--fut);color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:7px 10px;min-height:38px;cursor:pointer}
.lls button i{flex:none;width:22px;height:22px;border-radius:11px;background:var(--c-mon);color:#fff;font:700 12px/22px var(--fut);text-align:center;font-style:normal}
.lls button.on{border-color:var(--och);color:var(--och)}
@media(max-width:640px){.lls{display:none}.lpop{left:8px;right:8px;width:auto;max-height:60%}}
`;
document.head.append(cssL);
const VW = {
  egitto: ['Egitto', [27, 21.6, 36, 31.9]], giza: ['Giza e Saqqara', [30.98, 29.77, 31.42, 30.13]], tebe: ['Tebe', [32.52, 25.66, 32.76, 25.79]],
  nubia: ['Egitto e Nubia', [25, 15.5, 38, 32]], mediterraneo: ['Mediterraneo', [22.5, 21.5, 43.5, 39.5]]
};
const MW = 1000;
const proj = (lon, lat) => [(lon + 180) / 360 * MW, MW / (2 * Math.PI) * (Math.PI - Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)))];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let gratD = '';
for (let lon = -180; lon <= 180; lon += 10) { const [x] = proj(lon, 0); gratD += `M${x.toFixed(2)} 0V1000`; }
for (let lat = -70; lat <= 80; lat += 10) { const [, y] = proj(0, lat); gratD += `M0 ${y.toFixed(2)}H1000`; }
const loadGeo = () => { if (loadGeo.on) return; loadGeo.on = 1; const s = document.createElement('script'); s.src = 'geo-luoghi.js'; s.onerror = () => dispatchEvent(new Event('geo-fail')); document.head.append(s); };
const PLX = (window.PL || []).map(p => { const [x, y] = proj(p.lon, p.lat); return { ...p, x, y }; });
const byId = id => PLX.find(p => p.id === id);

W.luoghi = (f, m) => {
  const foc = (m.on || []).map(byId).filter(Boolean);
  const listed = m.list ? foc : [];
  const AP = m.apost ? (window.APOS || []).map(a => ({ ...a, route: a.route.map(q => proj(q[1], q[0])), dxy: a.death ? proj(a.death[1], a.death[0]) : null })) : [];
  let apSel = null;
  const views = (m.v || ['qui']).map(k => k === 'qui' ? ['Qui', null] : VW[k]);
  f.innerHTML = `<div class="lw">${listed.length ? `<ol class="lls${listed.length > 12 ? ' lng' : ''}">${listed.map((p, j) => `<li><button data-id="${p.id}"><i>${j + 1}</i>${esc(p.n)}</button></li>`).join('')}</ol>` : ''}${AP.length ? `<ol class="lls">${AP.map(a => `<li><button data-ap="${a.id}"><i style="background:${a.col}">✝</i>${esc(a.n)}</button></li>`).join('')}</ol>` : ''}
    <div class="lmap"><svg aria-label="Mappa"><g class="lgeo"><path class="lgrat" d="${gratD}"/><path class="lland"/><path class="lland lfine" style="display:none"/><path class="lval"/><path class="lwat"/><path class="lriv"/><path class="lcan"/><path class="lbord"/></g><g class="lrt"></g><g class="lpts"></g></svg>${m.apost ? `<div class="lleg">→ viaggi &nbsp; ✝ dove morì (secondo la tradizione)</div>` : ''}
    <div class="lload">Carico la mappa…</div>
    <div class="ltools">${views.map((v, j) => `<button data-v="${j}" aria-pressed="${j === 0}">${esc(v[0])}</button>`).join('')}<button class="sq" data-z="1.8" aria-label="Avvicina">+</button><button class="sq" data-z="0.5556" aria-label="Allontana">−</button></div>
    <div class="lpop" hidden><button class="x" aria-label="Chiudi">×</button><div class="lpc"></div></div></div></div>`;
  const map = f.querySelector('.lmap'), geo = f.querySelector('.lgeo'), ptsG = f.querySelector('.lpts'), pop = f.querySelector('.lpop');
  let v = null, raf = null, vi = 0, moved = false, sel = null, group = [], ready = false;
  const box = () => [map.clientWidth, map.clientHeight];
  const quiBox = () => {
    const lons = foc.map(p => p.lon), lats = foc.map(p => p.lat), sp = m.span || .12;
    let a = Math.min(...lons), b = Math.max(...lons), c = Math.min(...lats), d = Math.max(...lats);
    const pw = Math.max(sp * 1.4, (b - a) * 1.5), ph = Math.max(sp, (d - c) * 1.5), cx = (a + b) / 2, cy = (c + d) / 2;
    return [cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2];
  };
  const fit = j => { const b = views[j][1] || quiBox(), [x0, y0] = proj(b[0], b[3]), [x1, y1] = proj(b[2], b[1]), [w, h] = box();
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, k: Math.min(w / (x1 - x0), h / (y1 - y0)) }; };
  const toS = (x, y) => { const [w, h] = box(); return [(x - v.cx) * v.k + w / 2, (y - v.cy) * v.k + h / 2]; };
  const clampK = k => Math.max(1.2, Math.min(60000, k));
  const setBtn = j => f.querySelectorAll('.ltools [data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === j));
  const kind = p => foc.includes(p) ? 'foc' : p.only ? 'anc' : 'alt';
  const nm = p => (m.nm && m.nm[p.id]) || p.n;
  function draw() {
    if (!ready || !v) return;
    const [w, h] = box(); if (!w || !h) return;
    geo.setAttribute('transform', `translate(${w / 2 - v.cx * v.k} ${h / 2 - v.cy * v.k}) scale(${v.k})`);
    /* da vicino (dentro Europa e Mediterraneo) le coste precise */
    const [lx0, ly0] = proj(-12, 62), [lx1, ly1] = proj(46, 22), vx0 = v.cx - w / 2 / v.k, vx1 = v.cx + w / 2 / v.k, vy0 = v.cy - h / 2 / v.k, vy1 = v.cy + h / 2 / v.k;
    const fine = !!(window.GEO_LUOGHI && GEO_LUOGHI.fine) && vx1 - vx0 < 60 && vx0 > lx0 && vx1 < lx1 && vy0 > ly0 && vy1 < ly1;
    f.querySelector('.lfine').style.display = fine ? '' : 'none'; f.querySelectorAll('.lland:not(.lfine)').forEach(p => p.style.display = fine ? 'none' : '');
    let vis = PLX.filter(p => foc.includes(p) || (m.apost ? false : m.layer ? p.only === m.layer : !p.only)).map(p => { const [sx, sy] = toS(p.x, p.y); return { p, sx, sy }; }).filter(o => o.sx > -30 && o.sx < w + 30 && o.sy > -30 && o.sy < h + 30);
    /* un punto secondario troppo vicino a uno di quelli di questa slide non si disegna */
    const fv = vis.filter(o => foc.includes(o.p) || group.includes(o.p));
    vis = vis.filter(o => fv.includes(o) || !fv.some(q => Math.hypot(q.sx - o.sx, q.sy - o.sy) < 16));
    const dots = vis.map(o => ({ x0: o.sx - 7, y0: o.sy - 7, x1: o.sx + 7, y1: o.sy + 7, o })), boxes = [];
    const ov = (b, o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0;
    const hit = (b, self, soft) => boxes.some(o => ov(b, o)) || (!soft && dots.some(d => d.o !== self && ov(b, d)));
    const tb = f.querySelector('.ltools').getBoundingClientRect(), mr = map.getBoundingClientRect();
    boxes.push({ x0: 0, y0: 0, x1: tb.right - mr.left + 4, y1: tb.bottom - mr.top + 4 });
    const lg = f.querySelector('.lleg'); if (lg) { const r = lg.getBoundingClientRect(); boxes.push({ x0: r.left - mr.left, y0: r.top - mr.top, x1: r.right - mr.left, y1: r.bottom - mr.top }); }
    if (sel || apSel) { const pr = pop.getBoundingClientRect(); boxes.push({ x0: pr.left - mr.left, y0: pr.top - mr.top, x1: pr.right - mr.left, y1: pr.bottom - mr.top }); }
    /* viaggi degli apostoli */
    let rt = '';
    if (AP.length) {
      const seg = a => { const S = a.route.map(q => toS(q[0], q[1])); let d = `M${S[0][0].toFixed(1)} ${S[0][1].toFixed(1)}`;
        for (let i = 1; i < S.length; i++) { const [x0, y0] = S[i - 1], [x1, y1] = S[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), bend = (a.bend || .12) * L;
          d += `Q${(mx - (y1 - y0) / L * bend).toFixed(1)} ${(my + (x1 - x0) / L * bend).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`; } return d; };
      rt += AP.map(a => `<marker id="ah-${a.id}-${f.dataset.s}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${a.col}"/></marker>`).join('');
      rt += AP.filter(a => a.route.length > 1).map(a => `<path class="r${apSel && apSel !== a ? ' dim' : ''}" d="${seg(a)}" stroke="${a.col}" marker-end="url(#ah-${a.id}-${f.dataset.s})"/>`).join('');
      const placed = [];
      for (const a of [...AP].sort((x, y) => (y === apSel) - (x === apSel))) { if (!a.dxy) continue; const [sx, sy] = toS(a.dxy[0], a.dxy[1]);
        const n = placed.filter(q => Math.hypot(q[0] - sx, q[1] - sy) < 14).length; placed.push([sx, sy]); const ly = sy + n * 16;
        const tw = a.n.length * 7.3; let lab = { x: sx + 11, an: 'start' }; const b = { x0: sx + 9, y0: ly - 8, x1: sx + 11 + tw, y1: ly + 8 };
        if (hit(b) || b.x1 > w - 4) { lab = { x: sx - 11, an: 'end' }; Object.assign(b, { x0: sx - 11 - tw, x1: sx - 9 }); }
        const show = !hit(b) || a === apSel; if (show) boxes.push(b);
        rt += `<g class="dx${apSel && apSel !== a ? ' dim' : ''}" data-ap="${a.id}"><circle cx="${sx}" cy="${sy}" r="12" fill="transparent"/><text x="${sx}" y="${sy + 1}" text-anchor="middle" dominant-baseline="central" style="font-size:17px;fill:${a.col}">✝</text>${show ? `<text x="${lab.x}" y="${ly}" text-anchor="${lab.an}" dominant-baseline="central" style="fill:${a.col}">${esc(a.n)}</text>` : ''}</g>`; }
    }
    f.querySelector('.lrt').innerHTML = rt;
    const rank = o => (group.includes(o.p) ? 0 : foc.includes(o.p) ? 1 : o.p.id === 'gerus' ? 1 : o.p.only ? 2 : o.p.t === 'cit' ? 2 : 3);
    const order = [...vis].sort((a, b) => rank(a) - rank(b));
    for (const o of order) {
      o.lab = null; const fs = kind(o.p) === 'foc' ? 16 : 12.5, tw = nm(o.p).length * fs * .56, th = fs + 2;
      for (const [dx, dy, an] of [[13, 0, 'start'], [-13, 0, 'end'], [0, -18, 'middle'], [0, 20, 'middle']]) {
        const x0 = an === 'start' ? o.sx + dx : an === 'end' ? o.sx + dx - tw : o.sx - tw / 2, yc = o.sy + dy, b = { x0: x0 - 2, y0: yc - th / 2, x1: x0 + tw + 2, y1: yc + th / 2 };
        if (b.x0 < 4 || b.x1 > w - 4 || b.y0 < 4 || b.y1 > h - 4) continue;
        if (!hit(b, o, rank(o) <= 1)) { boxes.push(b); o.lab = { x: o.sx + dx, y: yc, an }; break; }
      }
    }
    /* nomi delle regioni e delle acque */
    let regLab = '';
    if (m.layer && window.REG) for (const r of REG) { if (r.layer !== m.layer || !r.lab) continue;
      const [x, y] = proj(r.lab[1], r.lab[0]), [sx, sy] = toS(x, y), txt = r.t === 'water' || r.t === 'river' ? r.n : r.n.toUpperCase(), fs = r.t === 'water' || r.t === 'river' ? 12.5 : 13, tw = txt.length * fs * (r.t ? .55 : .72);
      const b = { x0: sx - tw / 2, y0: sy - 9, x1: sx + tw / 2, y1: sy + 9 }; if (b.x0 < 2 || b.x1 > w - 2 || b.y0 < 2 || b.y1 > h - 2 || hit(b)) continue; boxes.push(b);
      regLab += `<text class="${r.t ? 'lwl' : 'lrl'}" x="${sx}" y="${sy}" text-anchor="middle" dominant-baseline="central">${esc(txt)}</text>`; }
    const num = p => listed.indexOf(p);
    ptsG.innerHTML = regLab + order.slice().reverse().map(o => {
      const k = kind(o.p), on = group.includes(o.p), r = k === 'foc' ? 9 : k === 'anc' ? (o.p.id === 'gerus' ? 7 : 4.5) : 5.5, col = k === 'anc' ? 'light-dark(#3b2e24,#efe3d0)' : k === 'foc' ? (o.p.t === 'cit' ? 'var(--c-cit)' : 'var(--c-mon)') : o.p.t === 'cit' ? 'var(--c-cit)' : 'var(--c-alt)', n = num(o.p);
      return `<g class="lpt ${k}${o.p.t === 'cit' ? ' cit' : ''}${on ? ' on' : ''}" data-id="${o.p.id}" role="button" tabindex="0" aria-label="${esc(o.p.n)}">
        <circle class="hit" cx="${o.sx}" cy="${o.sy}" r="17"/><circle class="d" cx="${o.sx}" cy="${o.sy}" r="${n >= 0 ? 10 : r}" style="fill:${col};opacity:${k === 'foc' ? 1 : .85}"/>
        ${n >= 0 ? `<text x="${o.sx}" y="${o.sy + .5}" text-anchor="middle" dominant-baseline="central" style="fill:#fff;stroke:none;font-size:11px">${n + 1}</text>` : ''}
        ${o.lab ? `<text x="${o.lab.x}" y="${o.lab.y}" text-anchor="${o.lab.an}" dominant-baseline="central">${esc(nm(o.p))}</text>` : ''}</g>`;
    }).join('');
  }
  function animateTo(t) {
    cancelAnimationFrame(raf);
    if (!v || matchMedia('(prefers-reduced-motion: reduce)').matches) { v = t; draw(); return; }
    const s = { ...v }, t0 = performance.now(), D = 650, l0 = Math.log(s.k), l1 = Math.log(t.k);
    const step = now => { let q = Math.min(1, (now - t0) / D); q = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2;
      v = { cx: s.cx + (t.cx - s.cx) * q, cy: s.cy + (t.cy - s.cy) * q, k: Math.exp(l0 + (l1 - l0) * q) }; draw(); if (q < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  }
  const zoomBy = (q, sx, sy) => { const [w, h] = box(); sx ??= w / 2; sy ??= h / 2; const mx = (sx - w / 2) / v.k + v.cx, my = (sy - h / 2) / v.k + v.cy, k = clampK(v.k * q);
    v = { k, cx: mx - (sx - w / 2) / k, cy: my - (sy - h / 2) / k }; moved = true; setBtn(-1); draw(); };
  function openPop(p) {
    sel = p; const [x0, y0] = toS(p.x, p.y);
    group = PLX.filter(o => { const [x, y] = toS(o.x, o.y); return Math.hypot(x - x0, y - y0) < 10; });
    if (!group.includes(p)) group.unshift(p); group.sort((a, b) => (b === p) - (a === p));
    const here = +f.dataset.s;
    f.querySelector('.lpc').innerHTML = group.map(o => {
      const si = o.pg ? S.findIndex(s => s.pg === o.pg) : -1;
      return `<div class="ls"><h4>${esc(o.n)}</h4><p class="wh">${esc(o.c)}</p>${o.img ? `<img src="${(window.IMGDATA && IMGDATA[o.img]) || o.img}" alt="">` : ''}<p>${esc(o.d)}</p>${si >= 0 && si !== here ? `<button class="go" data-go="${si}">Vai alla slide ${window.NUMERI_SLIDE ? NUMERI_SLIDE.numero(si + 1) : si + 1} →</button>` : ''}</div>`;
    }).join('');
    pop.hidden = false; pop.scrollTop = 0;
    f.querySelectorAll('.lls button').forEach(b => b.classList.toggle('on', b.dataset.id === p.id));
    draw();
  }
  function openAp(a) {
    apSel = a; sel = null; group = [];
    f.querySelector('.lpc').innerHTML = `<div class="ls"><h4 style="color:${a.col}">${esc(a.n)}</h4><p class="wh">${esc(a.where)}</p><p>${esc(a.d)}</p></div>`;
    pop.hidden = false; pop.scrollTop = 0; f.querySelectorAll('.lls button').forEach(b => b.classList.toggle('on', b.dataset.ap === a.id));
    const xs = [...a.route, ...(a.dxy ? [a.dxy] : [])], x0 = Math.min(...xs.map(q => q[0])), x1 = Math.max(...xs.map(q => q[0])), y0 = Math.min(...xs.map(q => q[1])), y1 = Math.max(...xs.map(q => q[1])), [w, h] = box();
    moved = true; setBtn(-1); animateTo({ cx: (x0 + x1) / 2 + (w > 600 ? 0 : 0), cy: (y0 + y1) / 2, k: clampK(Math.min(v.k * 3, (w - 120) / Math.max(x1 - x0, 2), (h - 120) / Math.max(y1 - y0, 2))) });
  }
  f.querySelector('.lrt').addEventListener('click', e => { const g = e.target.closest('[data-ap]'); if (g) openAp(AP.find(a => a.id === g.dataset.ap)); });
  f.querySelectorAll('.lls [data-ap]').forEach(b => b.addEventListener('click', () => openAp(AP.find(a => a.id === b.dataset.ap))));
  const closePop = () => { apSel = null; sel = null; group = []; pop.hidden = true; f.querySelectorAll('.lls button.on').forEach(b => b.classList.remove('on')); draw(); };
  /* niente cambi di slide da dentro la mappa */
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => f.querySelector('.lw').addEventListener(t, e => e.stopPropagation()));
  f.querySelector('.ltools').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.v != null) { vi = +b.dataset.v; moved = false; setBtn(vi); animateTo(fit(vi)); }
    else { moved = true; setBtn(-1); animateTo({ ...v, k: clampK(v.k * +b.dataset.z) }); } });
  pop.querySelector('.x').addEventListener('click', closePop);
  pop.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && window.goSlide) goSlide(+b.dataset.go); });
  ptsG.addEventListener('click', e => { const g = e.target.closest('.lpt'); if (g) openPop(byId(g.dataset.id)); });
  ptsG.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.lpt'); if (g) { e.preventDefault(); e.stopPropagation(); openPop(byId(g.dataset.id)); } } });
  f.querySelectorAll('.lls [data-id]').forEach(b => b.addEventListener('click', () => { const p = byId(b.dataset.id), [w, h] = box();
    moved = true; setBtn(-1); cancelAnimationFrame(raf); v = { cx: p.x, cy: p.y, k: Math.max(v.k, fit(0).k) }; openPop(p); }));
  const ptrs = new Map(); let pinch0 = null;
  map.addEventListener('pointerdown', e => { if (e.target.closest('.ltools,.lpop,.lpt')) return; map.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); map.classList.add('drag');
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = { d: Math.hypot(a.x - b.x, a.y - b.y), k: v.k }; } });
  map.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p || !v) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 1) { cancelAnimationFrame(raf); v.cx -= dx / v.k; v.cy -= dy / v.k; if (Math.abs(dx) + Math.abs(dy) > 2) { moved = true; setBtn(-1); } draw(); }
    else if (ptrs.size === 2 && pinch0) { const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = map.getBoundingClientRect(); zoomBy(clampK(pinch0.k * d / pinch0.d) / v.k, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); } });
  const up = e => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = null; if (!ptrs.size) map.classList.remove('drag'); };
  map.addEventListener('pointerup', up); map.addEventListener('pointercancel', up);
  map.addEventListener('wheel', e => { if (e.target.closest('.lpop') || !v) return; e.preventDefault(); e.stopPropagation(); cancelAnimationFrame(raf); const r = map.getBoundingClientRect(); zoomBy(Math.exp(-e.deltaY * .0018), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const start = () => { if (ready || !window.GEO_LUOGHI) return; ready = true;
    f.querySelector('.lland').setAttribute('d', GEO_LUOGHI.land); f.querySelector('.lwat').setAttribute('d', GEO_LUOGHI.laghi); ['.lval', '.lriv'].forEach(q => f.querySelector(q).setAttribute('d', GEO_LUOGHI.nilo)); f.querySelector('.lcan').setAttribute('d', GEO_LUOGHI.suez); f.querySelector('.lbord').setAttribute('d', GEO_LUOGHI.borders);
    const l = f.querySelector('.lload'); l && l.remove();
    v = fit(vi); draw(); };
  addEventListener('geo-ready', start);
  addEventListener('geo-fail', () => { const l = f.querySelector('.lload'); if (l) l.textContent = 'Non riesco a caricare la mappa.'; });
  return { enter: () => { if (!window.GEO_LUOGHI) loadGeo(); else start(); draw(); },
    resize: () => { if (!ready) return; if (!moved) v = fit(vi); draw(); },
    leave: () => { if (sel) closePop(); } };
};
}

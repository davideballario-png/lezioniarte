/* Widget interattivi. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }. */
const W = {};
/* File pesanti scaricati solo quando servono: nella pagina sono <script type="text/plain" data-dopo="gruppo">
   (il browser non li esegue, ma restano lì con la loro versione ?v=). caricaDopo('geo') li carica in ordine, una volta. */
window.caricaDopo = gruppo => (caricaDopo[gruppo] ||= [...document.querySelectorAll(`script[type="text/plain"][data-dopo="${gruppo}"]`)].reduce((p, t) => p.then(() => new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = t.getAttribute('src'); s.onload = ok; s.onerror = no; document.head.append(s);
})), Promise.resolve()).catch(e => { delete caricaDopo[gruppo]; throw e; }));
window.TDICT ||= {};   // riempito da tdict.js quando serve
if (typeof TR === 'undefined') window.TR = {};   // tr.js (vecchie traduzioni per slide) non si carica più: app.js le riallineava soltanto, senza leggerle
/* le mappe aspettano i contorni geografici (geo.js + geo-hi.js, 1,3 MB) */
const conGeo = build => (f, m) => {
  if (window.GEO && GEO.hi) return build(f, m);
  f.innerHTML = '<div class="geo-attesa" style="position:absolute;inset:0;display:grid;place-items:center;color:var(--mut);font:500 15px var(--fut)">Carico la mappa…</div>';
  let api = null, dentro = false;
  caricaDopo('geo').then(() => { if (!f.querySelector('.geo-attesa')) return; const extra = [...f.children].filter(c => !c.classList.contains('geo-attesa')); api = build(f, m); f.append(...extra); if (dentro) api?.enter?.(); api?.resize?.(); },
    () => { const d = f.querySelector('.geo-attesa'); if (d) d.textContent = 'Mappa non disponibile senza connessione.'; });
  return { enter: () => { dentro = true; api?.enter?.(); }, leave: () => { dentro = false; api?.leave?.(); }, resize: () => api?.resize?.(), dispose: () => api?.dispose?.() };
};
{
const css = document.createElement('style');
css.textContent = `
.lt{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;padding:14px}
.ltbar{position:relative;flex:1;min-height:200px;border-radius:10px;background:var(--bg);overflow:hidden;touch-action:none;cursor:grab}
.ltbar:active{cursor:grabbing}
.ltax{position:absolute;left:0;right:0;height:2px;background:var(--ink)}
.ltp{position:absolute;height:26px;border-radius:4px;color:#fff;font:500 12.5px/26px var(--fut);padding:0 6px;white-space:nowrap;overflow:hidden}
.ltt{position:absolute;font:500 12px var(--fut);color:var(--mut);transform:translateX(-50%);white-space:nowrap}
.ltt::before{content:"";position:absolute;left:50%;top:-7px;height:5px;border-left:1px solid var(--mut)}
.lte{position:absolute;transform:translate(-50%,-50%);border:0;background:none;padding:0}
.lte i{display:block;width:14px;height:14px;border-radius:50%;background:var(--ink);border:2px solid var(--bg)}
.lte.im i{width:34px;height:34px;background:center/cover var(--ink);border-width:2px}
.big .lte.im i{width:52px;height:68px;border-radius:8px;background-size:contain;background-repeat:no-repeat;background-color:transparent;border:0}
.lte.on i{outline:3px solid var(--och);outline-offset:2px}
.ltl{position:absolute;font:500 12.5px/1.2 var(--fut);white-space:nowrap;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:3px 7px;transform:translateX(-50%);cursor:pointer;color:var(--ink)}
.ltl.on{border-color:var(--och);color:var(--och)}
.ltln{position:absolute;border-left:1px dashed var(--mut);opacity:.5;pointer-events:none}
.ltinfo{min-height:2.8em;font-size:15px;line-height:1.4;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}
@media(max-width:600px){.ltinfo{font-size:13px}.ltinfo .yr{font-size:20px}}
.ltinfo b{font-family:var(--fut)}
.ltinfo .yr{font:700 clamp(22px,2.6vw,34px)/1 var(--fut);color:var(--och);white-space:nowrap}
.ltinfo button{border:0;background:none;color:var(--och);font:500 15px var(--fut);padding:0 0 0 6px;text-decoration:underline}
.wsvg{flex:1;min-height:0;width:100%}
.ach .lab{font:500 13px var(--fut);fill:var(--mut)}
.ach .ttl{font:700 15px var(--fut);fill:var(--ink)}
.cst text{font-family:var(--fut)}
.cst .ins{fill:color-mix(in srgb,var(--och) 22%,var(--bg));stroke:var(--line);stroke-width:1}
.cst .road{stroke:var(--ink);stroke-linecap:round}
.cst .main{stroke:var(--och)}
.cst .wall{fill:none;stroke:var(--ink);stroke-width:6}
.cst g{transition:opacity .6s}
.cst .hid{opacity:0}
.pan text{font-family:var(--fut)}
.gl{position:absolute;inset:0;overflow:auto;padding:12px;display:grid;gap:10px;align-content:start}
.card{perspective:800px;border:0;background:none;padding:0;aspect-ratio:3/4;text-align:left}
.card>div{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}
.card.fl>div{transform:rotateY(180deg)}
.card .fr,.card .bk{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--bg)}
.card .fr img{width:100%;height:76%;object-fit:cover;display:block}
.card .fr b,.card .bk b{display:block;font:700 15px/1.15 var(--fut);padding:7px 10px}
.card .bk{transform:rotateY(180deg);background:var(--och);color:#fff;padding:4px 2px}
.card .bk p{margin:0;padding:0 10px;font-size:13.5px;line-height:1.35}
.lte.k-o::after,.lte.k-c::after{content:"";position:absolute;left:50%;bottom:-9px;width:22px;height:5px;border-radius:3px;transform:translateX(-50%);background:var(--och)}
.lte.k-c::after{background:var(--mut)}
.s8{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px}
.s8g{flex:1;min-height:0;display:grid;grid-template-columns:30px 1fr 1fr .62fr 1fr 1fr;grid-template-rows:auto 1fr 1fr;column-gap:10px;row-gap:6px;position:relative}
.s8h{grid-row:1;font:400 clamp(11.18px,0.99vw,14.62px)/1.1 var(--arc,ArcWide,Archivo,sans-serif);text-transform:uppercase;letter-spacing:.03em;color:var(--ink);text-align:center;padding-bottom:6px;border-bottom:2px solid var(--och)}
.s8h small{display:block;font:500 .78em var(--fut);letter-spacing:.02em;text-transform:none;color:var(--mut);margin-top:2px}
.s8band{grid-column:2/7;border-radius:12px;transition:opacity .4s}
.s8band.r0{grid-row:2;background:color-mix(in srgb,var(--och) 13%,transparent)}
.s8band.r1{grid-row:3;background:color-mix(in srgb,var(--ink) 9%,transparent)}
.s8lab{grid-column:1;writing-mode:vertical-rl;transform:rotate(180deg);font:400 10.75px var(--arc,ArcWide,Archivo,sans-serif);letter-spacing:.03em;text-transform:uppercase;text-align:center;color:var(--och);align-self:center}
.s8lab.r1{grid-row:3;color:var(--mut)}.s8lab.r0{grid-row:2}
.s8lab small{font-weight:500;letter-spacing:.04em;text-transform:none;opacity:.85}
.s8mid{grid-column:4;grid-row:1/4;border-radius:12px;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ink) 16%,transparent) 0 6px,color-mix(in srgb,var(--ink) 7%,transparent) 6px 14px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--ink);text-align:center;padding:8px 4px;transform-origin:center;position:relative;z-index:1}
.s8mid b{writing-mode:vertical-rl;transform:rotate(180deg);font:700 clamp(18px,2.2vw,34px) var(--fut);letter-spacing:.3em}
.s8mid span{font:500 clamp(11px,1vw,14px)/1.25 var(--fut);color:var(--mut);background:var(--bg);border-radius:6px;padding:3px 6px}
.s8s{position:relative;z-index:1;border:0;background:none;padding:6px 2px 2px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:0;min-width:0;cursor:pointer;transition:opacity .4s,transform .4s;color:var(--ink)}
.s8s img{flex:1;min-height:0;width:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 3px 5px rgba(0,0,0,.25));transition:transform .3s}
.s8s:hover img{transform:translateY(-3px)}
.s8s span{flex:none;font:500 clamp(11px,.95vw,13.5px)/1.2 var(--fut);margin-top:4px;white-space:nowrap}
.s8s span b{color:var(--och)}
.s8s.on{outline:2.5px solid var(--och);outline-offset:-2px;border-radius:10px}
.s8.f0 .r1,.s8.f1 .r0{opacity:.22}
.s8i{flex:none;margin:0;min-height:3.9em;font-size:clamp(13px,1.05vw,15.5px);line-height:1.4;display:flex;gap:6px 14px;flex-wrap:wrap;align-items:center}
.s8i b{font-family:var(--fut);color:var(--och)}
.s8i button.lnk{border:0;background:none;color:var(--och);font:500 inherit var(--fut);text-decoration:underline;padding:0}
.s8.go .s8s{animation:s8in .7s both;animation-delay:calc(var(--o) * 170ms + 150ms)}
.s8.go .s8mid{animation:s8mid .8s both;animation-delay:.5s}
@keyframes s8in{from{opacity:0;transform:translateY(24px)}}
@keyframes s8mid{from{opacity:0;transform:scaleY(.2)}}
@media(max-width:600px){.s8g{grid-template-columns:18px 1fr 1fr .5fr 1fr 1fr;column-gap:4px}.s8lab{font-size:9.5px}.s8lab small{display:none}.s8h{font-size:10px;letter-spacing:.02em}.s8h small{display:none}.s8s span{font-size:9.5px;white-space:normal;text-align:center}.s8mid b{font-size:14px;letter-spacing:.15em}.s8mid span{font-size:9px}}
.ach2{position:absolute;inset:0;display:flex;flex-direction:column;gap:6px;padding:4px 6px}
.ach2 .wsvg{flex:1;min-height:0}
.ach2 text{font:500 17px var(--fut);fill:var(--ink)}
.ach2 text.ttl{font:700 20px var(--fut);letter-spacing:.04em}
.ach2 text.och{fill:var(--och);font-weight:700}
.ach2 text.ital{font-style:italic;fill:var(--mut);font-size:16px;letter-spacing:.06em}
.ach2 .stp{font:700 15px var(--fut);color:var(--och);margin-left:4px}
.ach2 .wnote{font-size:clamp(14px,1.2vw,17px);color:var(--ink);min-height:2.9em}
.ach2 .wnote b{color:var(--och);font-family:var(--fut)}
.ach2 .pier,.ach2 .cc,.ach2 .cen,.ach2 .fl,.ach2 .fla,.ach2 .aw,.ach2 .tg{opacity:0;transition:opacity .5s,transform .7s cubic-bezier(.3,1.4,.5,1)}
.ach2 .pier.on,.ach2 .cen.on,.ach2 .fla.on,.ach2 .aw.on,.ach2 .tg.on{opacity:1}
.ach2 .fl.on{opacity:1;animation:achfl 1s linear infinite}
@keyframes achfl{to{stroke-dashoffset:-44}}
.ach2 .cc{transform:translate(var(--dx),var(--dy))}
.ach2 .cc.on{opacity:1;transform:none}
.ach2 .cen.drop{opacity:0;transform:translateY(80px);transition:opacity 1s,transform 1.1s ease-in}
.ach2 [data-part]{cursor:pointer}
.ach2 .bl,.ach2 .br,.ach2 .wts{transition:transform .6s cubic-bezier(.4,1.6,.5,1);transform-box:view-box}
.ach2 .bl{transform-origin:166px 300px}.ach2 .br{transform-origin:334px 300px}
.ach2.broke .bl,.ach2.broke .br,.ach2.broke .wts{transition:transform .5s cubic-bezier(.5,0,1,.6)}
.ach2 .crk{opacity:0;transition:opacity .2s}.ach2.broke .crk{opacity:1}
.ach2 .bfl,.ach2 .bfv,.ach2 .tens{opacity:0;transition:opacity .4s,transform .6s cubic-bezier(.4,1.6,.5,1)}.ach2 .bfl.on,.ach2 .bfv.on,.ach2 .tens.on{opacity:1}
.ach2 .on .bf{animation:achfl 1s linear infinite}
.ach2 .fl,.ach2 .bf{transition:stroke-width .4s}
.ach2 text.red{fill:#c0281b;font-size:15px;font-weight:700}
.ach2 .tri .tg{opacity:1}
.athumb{margin-left:auto;display:flex;gap:8px;align-items:center}
.athumb small{order:-1;font:500 11px/1.2 var(--fut);color:var(--mut);text-align:right}
.athumb button{border:1px solid var(--line);background:var(--card);border-radius:8px;padding:4px;cursor:zoom-in;display:flex;flex-direction:column;align-items:center;gap:2px;box-shadow:0 3px 10px rgba(0,0,0,.12)}
.athumb img{height:clamp(44px,7.5vh,80px);width:auto;display:block;border-radius:4px;background:#fff}
@media(max-width:600px){.athumb img{height:32px}.athumb small{display:none}.ach2 .wnote{font-size:13px}.ach2 .wbtns .btn{min-height:34px;padding:0 10px;font-size:13px}}
`;
document.head.append(css);
const NS = 'http://www.w3.org/2000/svg';
const svgo = (vb, cls = '') => `<svg class="wsvg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">`;
const yr = y => y < 0 ? (-y) + ' a.C.' : y + ' d.C.';

/* ---------- mappa ---------- */
W.worldmap = conGeo(f => {
  f.innerHTML = '<div style="position:absolute;inset:0"></div>';
  const host = f.firstChild; let map = null, tm = 0;
  const mk = () => { if (!map) map = WorldMap(host, { points: MAP.points, views: MAP.views, start: 'w', clusterLabel: MAP.clusterLabel, zoomK: MAP.zoomK, onGo: t => { const i = S.findIndex(s => s.h === t); if (i >= 0) goSlide(i); } }); };
  return { enter: () => { mk(); map.view('w', 0); clearTimeout(tm); tm = setTimeout(() => map.view('i', 2600), 1800); }, leave: () => clearTimeout(tm), resize: () => map && map.place() };
});

/* ---------- linea del tempo con lente ---------- */
W.lt = (f, m) => {
  const D = TLD[m.t];
  f.innerHTML = `<div class="lt${D.big ? ' big' : ''}"><div class="wbtns">${D.presets.map((p, i) => `<button class="btn" data-p="${i}">${p[0]}</button>`).join('')}
    <label style="display:flex;align-items:center;gap:8px;flex:1;min-width:160px;font:500 13px var(--fut);color:var(--mut)">Lente <input type="range" min="0" max="1000" value="0" aria-label="Ingrandisci la linea del tempo"></label></div>
    <div class="ltbar"></div><div class="ltinfo"></div></div>`;
  const bar = f.querySelector('.ltbar'), info = f.querySelector('.ltinfo'), rng = f.querySelector('input');
  const FULL = D.max - D.min, MIN = 120;
  let a = D.min, b = D.max, sel = -1, anim = 0;
  const lspan = s => Math.log(s), L0 = lspan(FULL), L1 = lspan(MIN);
  function clamp() { const s = b - a; if (a < D.min) { a = D.min; b = a + s; } if (b > D.max) { b = D.max; a = b - s; } }
  function render() {
    const Wd = bar.clientWidth, Ht = bar.clientHeight; if (!Wd) return;
    const pad = 24, X = y => pad + (y - a) / (b - a) * (Wd - 2 * pad), ay = Ht - 58;
    let h = `<div class="ltax" style="top:${ay}px"></div>`;
    D.periods.forEach(([p0, p1, l, c], k) => { if (p1 < a || p0 > b) return; const l1 = X(Math.max(p0, a)), w = X(Math.min(p1, b)) - l1;
      h += `<div class="ltp" style="left:${l1}px;width:${Math.max(w, 2)}px;top:${ay + 8 + (k % 2) * 0}px;background:${c};opacity:.92" title="${l}">${w > 60 ? l : ''}</div>`; });
    const span = b - a, steps = [1, 2, 5, 10, 25, 50, 100, 200, 250, 500, 1000], n = Math.max(3, Math.floor(Wd / 90));
    const st = steps.find(s => span / s <= n) || 1000;
    for (let y = Math.ceil(a / st) * st; y <= b; y += st) h += `<span class="ltt" style="left:${X(y)}px;top:${ay + 44}px">${y === 0 ? '0' : yr(y)}</span>`;
    const tiers = [], th = D.big ? 26 : 28, maxT = Math.max(1, Math.floor((ay - (D.big ? 120 : 40)) / th));
    const ms = document.createElement('span'); ms.className = 'ltl'; ms.style.visibility = 'hidden'; bar.append(ms);
    const ev = D.ev.map((e, i) => ({ e, i, x: X(e[0]) })).filter(o => o.e[0] >= a - span * .02 && o.e[0] <= b + span * .02);
    ev.forEach(o => { ms.textContent = o.e[1]; const w = ms.offsetWidth; const Lf = Math.min(Math.max(o.x - w / 2, 2), Wd - w - 2); let t = -1;
      for (let k = 0; k < maxT; k++) if (!(tiers[k] > Lf - 6)) { t = k; break; }
      o.L = Lf; o.w = w; if (t >= 0) { tiers[t] = Lf + w; o.t = t; } });
    ms.remove();
    const iy = D.big ? ay - 40 : ay;
    ev.forEach(o => {
      const im = !!o.e[3], top = o.t >= 0 ? (D.big ? ay - 100 : ay - 40) - o.t * th : null;
      h += `<button class="lte${im ? ' im' : ''}${o.e[4] ? ' k-' + o.e[4] : ''}${o.i === sel ? ' on' : ''}" data-e="${o.i}" style="left:${o.x}px;top:${im ? iy : ay}px" aria-label="${o.e[1]}"><i${im ? ` style="background-image:url(${I(o.e[3])})"` : ''}></i></button>`;
      if (top != null) h += `<span class="ltl${o.i === sel ? ' on' : ''}" data-e="${o.i}" style="left:${o.L + o.w / 2}px;top:${top}px">${o.e[1]}</span><span class="ltln" style="left:${o.x}px;top:${top + 22}px;height:${Math.max(0, (im ? iy - (D.big ? 36 : 18) : ay - 8) - top - 22)}px"></span>`;
    });
    bar.innerHTML = h;
    if (sel < 0) info.innerHTML = `<span class="yr">${yr(Math.round(a))} – ${yr(Math.round(b))}</span><span>Trascina la linea per spostarti, usa la lente o i pulsanti per avvicinarti. Tocca un punto per saperne di più.</span>`;
    rng.value = Math.round((L0 - lspan(b - a)) / (L0 - L1) * 1000);
    f.querySelectorAll('[data-p]').forEach((bt, i) => bt.setAttribute('aria-pressed', Math.abs(D.presets[i][1] - a) < 2 && Math.abs(D.presets[i][2] - b) < 2));
  }
  function show(i) { sel = i; const e = D.ev[i], si = e[2] ? S.findIndex(s => s.h === e[2]) : -1;
    info.innerHTML = `<span class="yr">${yr(e[0])}</span><span><b>${e[1]}</b>${si >= 0 ? `<button data-go="${si}">Vai alla slide →</button>` : ''}</span>`; render(); }
  function tween(na, nb, dur = 1400) { cancelAnimationFrame(anim); const a0 = a, b0 = b, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; a = a0 + (na - a0) * e; b = b0 + (nb - b0) * e; render(); if (k < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step); }
  bar.addEventListener('click', e => { if (moved) return; const t = e.target.closest('[data-e]'); if (t) show(+t.dataset.e); else { sel = -1; render(); } });
  info.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) goSlide(+g.dataset.go); });
  rng.oninput = () => { cancelAnimationFrame(anim); const c = (a + b) / 2, s = Math.exp(L0 - rng.value / 1000 * (L0 - L1)); a = c - s / 2; b = c + s / 2; clamp(); render(); };
  f.querySelectorAll('[data-p]').forEach(bt => bt.onclick = () => { const p = D.presets[+bt.dataset.p]; sel = -1; tween(p[1], p[2]); });
  let px = null, moved = false;
  bar.addEventListener('pointerdown', e => { px = e.clientX; moved = false; e.stopPropagation(); });
  bar.addEventListener('pointermove', e => { if (px == null) return; const dx = e.clientX - px; if (Math.abs(dx) > 3) moved = true; if (!moved) return;
    px = e.clientX; const s = (b - a) / (bar.clientWidth - 48); a -= dx * s; b -= dx * s; clamp(); cancelAnimationFrame(anim); render(); });
  const up = e => { px = null; e.stopPropagation(); setTimeout(() => moved = false, 0); };
  bar.addEventListener('pointerup', up); bar.addEventListener('pointercancel', () => px = null);
  return { resize: render, enter: () => { a = D.min; b = D.max; sel = -1; render(); } };
};

/* ---------- otto statue: l'ordine e la crisi ---------- */
W.statue8 = f => {
  const T = [
    { f: 's002_4.webp', n: 'Doriforo', a: 'Policleto', d: '450-440 a.C.', p: 'Classico', r: 0, c: 0, go: 'Classico ed ellenistico', t: 'Il modello di tutto: il peso su una gamba, l’altra rilassata, proporzioni misurate. Nasce nella Grecia del V secolo a.C., nel suo momento di massimo equilibrio.' },
    { f: 's002_2.webp', n: 'Augusto di Prima Porta', a: '', d: 'inizio I sec. d.C.', p: 'Augusteo', r: 0, c: 1, go: 'Augusteo e costantiniano', t: 'Dopo le guerre civili Augusto riporta la pace: si fa ritrarre nella stessa posa del Doriforo, giovane e perfetto.' },
    { f: 's002_3.webp', n: 'David', a: 'Michelangelo', d: '1501-1504', p: 'Rinascimento', r: 0, c: 2, go: 'Rinascimento e Manierismo', t: 'A Firenze gli artisti riscoprono gli antichi: il David riprende la ponderazione del Doriforo.' },
    { f: 's002_1.webp', n: 'Perseo trionfante', a: 'Canova', d: '1797-1801', p: 'Neoclassicismo', r: 0, c: 3, go: 'Neoclassico e romantico', t: 'Dopo il Barocco si torna alla calma e alla misura delle statue greche: Canova si ispira all’Apollo del Belvedere.' },
    { f: 's003_3.webp', n: 'Laocoonte', a: 'scultori di Rodi', d: 'I sec. a.C. circa', p: 'Ellenismo', r: 1, c: 0, go: 'Classico ed ellenistico', t: 'Il mondo greco è diviso in regni in guerra: i corpi si torcono, i muscoli si gonfiano, le bocche gridano.' },
    { f: 's006_2.webp', n: 'Testa di Costantino', a: '', d: '313-324 d.C.', p: 'Età costantiniana', r: 1, c: 1, go: 'Augusteo e costantiniano', t: 'L’impero è in crisi: il corpo misurato non conta più. La testa è enorme, gli occhi spalancati: un potere quasi sacro.' },
    { f: 's003_2.webp', n: 'Mercurio', a: 'Giambologna', d: '1580 circa', p: 'Manierismo', r: 1, c: 2, go: 'Rinascimento e Manierismo', t: 'Dopo il sacco di Roma e le guerre di religione, i corpi si allungano e ruotano su sé stessi: la figura serpentinata.' },
    { f: 's011_2.webp', n: 'Fanciulla inginocchiata', a: '', d: 'XIX secolo', p: 'Romanticismo', r: 1, c: 3, go: 'Neoclassico e romantico', t: 'Il Romanticismo preferisce il sentimento alla regola: una ragazza raccolta in preghiera, che vuole commuovere più che essere perfetta.' }];
  const col = c => c < 2 ? c + 2 : c + 3, HD = [['Grecia', 'V-I sec. a.C.'], ['Roma', 'I-IV sec. d.C.'], ['Cinquecento', '1500-1600'], ['Settecento e Ottocento', '1790-1850']];
  const DEF = '<span>Tocca una statua. <b>In alto</b> l’ordine e l’armonia, nella posa del Doriforo; <b>in basso</b> le epoche di crisi.</span>';
  f.innerHTML = `<div class="s8"><div class="wbtns"><button class="btn" data-r="0">L’ordine</button><button class="btn" data-r="1">La crisi</button><button class="btn" data-r="-1">Tutte</button></div><div class="s8g">
    ${HD.map((h, c) => `<div class="s8h" style="grid-column:${col(c)}">${h[0]}<small>${h[1]}</small></div>`).join('')}
    <div class="s8band r0"></div><div class="s8band r1"></div>
    <div class="s8lab r0">Ordine <small>· epoche di pace</small></div><div class="s8lab r1">Crisi <small>· epoche difficili</small></div>
    <div class="s8mid"><b>MEDIOEVO</b><span>476-1400<br>circa mille anni</span></div>
    ${T.map((s, k) => `<button class="s8s r${s.r}" data-k="${k}" style="grid-row:${s.r + 2};grid-column:${col(s.c)};--o:${s.c * 2 + s.r + (s.c > 1 ? 1.5 : 0)}" aria-label="${s.n}"><img src="${I(s.f)}" alt="" decoding="async"><span><b>${s.p}</b> · ${s.d}</span></button>`).join('')}
    </div><p class="s8i">${DEF}</p></div>`;
  const root = f.firstChild, info = f.querySelector('.s8i');
  const pick = k => { f.querySelectorAll('.s8s').forEach(b => b.classList.toggle('on', +b.dataset.k === k)); if (k < 0) { info.innerHTML = DEF; return; }
    const s = T[k], si = S.findIndex(x => x.h === s.go);
    info.innerHTML = `<span><b>${s.n}</b>${s.a ? ', ' + s.a : ''}, ${s.d} · ${s.t}</span><button class="lnk" data-z="${k}">Ingrandisci</button>${si >= 0 ? `<button class="lnk" data-go="${si}">Vai al confronto →</button>` : ''}`; };
  f.querySelector('.s8g').addEventListener('click', e => { const b = e.target.closest('.s8s'); if (!b) { pick(-1); return; } e.stopPropagation(); pick(+b.dataset.k); });
  info.addEventListener('click', e => { const g = e.target.closest('[data-go]'), z = e.target.closest('[data-z]');
    if (z) { e.stopPropagation(); const s = T[+z.dataset.z]; window.zoomM && zoomM({ f: s.f, c: [s.n, s.a, s.d].filter(Boolean).join(', ') + '.', i: s.t }); }
    if (g) { e.stopPropagation(); goSlide(+g.dataset.go); } });
  const flt = r => { root.classList.remove('f0', 'f1'); if (r >= 0) root.classList.add('f' + r); f.querySelectorAll('[data-r]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === r && r >= 0));
    info.innerHTML = r === 0 ? '<span><b>L’ordine.</b> Doriforo, Augusto, David, Perseo: in tutte e quattro il peso poggia su una gamba, il corpo è calmo e proporzionato. Sono nate in epoche di pace e di ordine.</span>'
      : r === 1 ? '<span><b>La crisi.</b> Laocoonte, Costantino, Mercurio, la fanciulla: corpi che si torcono, si allungano o si raccolgono, proporzioni che cambiano. Sono nate in epoche di guerre e di incertezza.</span>' : DEF;
    f.querySelectorAll('.s8s').forEach(b => b.classList.remove('on')); };
  f.querySelector('.wbtns').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { e.stopPropagation(); flt(+b.dataset.r); } });
  return { enter: () => { flt(-1); root.classList.remove('go'); void root.offsetWidth; root.classList.add('go'); } };
};

/* ---------- arco e architrave ---------- */
W.arch = (f, m) => {
  const parti = m.mode === 'parti'; m._u = m._u || Math.random().toString(36).slice(2, 7);
  const ST = '#d9c6a2', SK = '#7d6a4c', ST2 = '#cbb68f';
  const P = (cx, cy, r, t) => [cx + r * Math.cos(t), cy - r * Math.sin(t)];
  const f2 = n => n.toFixed(1);
  /* geometria dell'arco */
  const A = parti ? { cx: 500, cy: 300, r1: 165, r2: 232, gy: 500, n: 9 } : { cx: 735, cy: 318, r1: 112, r2: 160, gy: 470, n: 9 };
  const pw = A.r2 - A.r1;
  const vous = Array.from({ length: A.n }, (_, i) => { const t0 = Math.PI - i * Math.PI / A.n, t1 = Math.PI - (i + 1) * Math.PI / A.n;
    const a = P(A.cx, A.cy, A.r1, t0), b = P(A.cx, A.cy, A.r2, t0), c = P(A.cx, A.cy, A.r2, t1), d = P(A.cx, A.cy, A.r1, t1), mid = P(A.cx, A.cy, (A.r1 + A.r2) / 2, (t0 + t1) / 2);
    const key = i === (A.n - 1) / 2;
    return `<path class="cc${key ? ' key' : ''}" data-i="${i}" data-part="${key ? 'chiave' : 'concio'}" d="M${f2(a[0])} ${f2(a[1])}L${f2(b[0])} ${f2(b[1])}A${A.r2} ${A.r2} 0 0 1 ${f2(c[0])} ${f2(c[1])}L${f2(d[0])} ${f2(d[1])}A${A.r1} ${A.r1} 0 0 0 ${f2(a[0])} ${f2(a[1])}Z" fill="${key ? 'var(--och)' : i % 2 ? ST2 : ST}" stroke="${SK}" stroke-width="2" style="--dx:${f2((mid[0] - A.cx) * .35)}px;--dy:${f2(-90 + (mid[1] - A.cy) * .2)}px"/>`; }).join('');
  const pier = (x) => `<rect class="pier" data-part="piedritto" x="${x}" y="${A.cy}" width="${pw}" height="${A.gy - A.cy}" fill="${ST}" stroke="${SK}" stroke-width="2"/>` +
    Array.from({ length: Math.floor((A.gy - A.cy) / 42) }, (_, k) => `<line x1="${x}" x2="${x + pw}" y1="${A.cy + 42 * (k + 1)}" y2="${A.cy + 42 * (k + 1)}" stroke="${SK}" stroke-width="1.5" opacity=".6" pointer-events="none"/>`).join('');
  const cen = (() => { const r = A.r1 - 3; let s = `<path d="M${A.cx - r} ${A.cy}A${r} ${r} 0 0 1 ${A.cx + r} ${A.cy}Z" fill="rgba(154,107,58,.16)" stroke="#9a6b3a" stroke-width="5"/>`;
    [-.75, -.4, 0, .4, .75].forEach(q => { const x = A.cx + q * r, y = A.cy - Math.sqrt(r * r - (q * r) ** 2); s += `<line x1="${f2(x)}" y1="${f2(y)}" x2="${f2(x)}" y2="${A.gy}" stroke="#9a6b3a" stroke-width="4"/>`; });
    s += `<line x1="${A.cx - r}" x2="${A.cx + r}" y1="${A.cy}" y2="${A.cy}" stroke="#9a6b3a" stroke-width="5"/>`;
    [[-.75, -.4], [.4, .75], [-.4, 0], [0, .4]].forEach(([a, b], k) => s += `<line x1="${f2(A.cx + a * r)}" y1="${A.cy + (k % 2 ? 40 : 90)}" x2="${f2(A.cx + b * r)}" y2="${A.cy + (k % 2 ? 90 : 40)}" stroke="#9a6b3a" stroke-width="3"/>`);
    return `<g class="cen" data-part="centina">${s}</g>`; })();
  const mr = (A.r1 + A.r2) / 2;
  const flow = `<path class="fl" d="M${A.cx} ${A.cy - A.r2 - (parti ? 46 : 74)}V${A.cy - A.r2 + 8}M${A.cx - 6} ${A.cy - mr}A${mr} ${mr} 0 0 0 ${A.cx - mr} ${A.cy}V${A.gy - 8}M${A.cx + 6} ${A.cy - mr}A${mr} ${mr} 0 0 1 ${A.cx + mr} ${A.cy}V${A.gy - 8}" fill="none" stroke="var(--och)" stroke-width="6" stroke-linecap="round" stroke-dasharray="12 10"/>
    <g class="fla">${[-1, 1].map(s => `<path d="M${A.cx + s * mr - 11} ${A.gy - 24}L${A.cx + s * mr} ${A.gy - 6}L${A.cx + s * mr + 11} ${A.gy - 24}" fill="none" stroke="var(--och)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</g>`;
  const load = !parti ? '<g class="awt"></g>' : `<g class="aw">${[-1.5, -.5, .5, 1.5].map(d => `<path d="M${A.cx + d * 34} ${A.cy - A.r2 - 92}v44m-9 -12l9 12l9 -12" stroke="var(--ink)" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  /* etichette con filo */
  const tag = (id, x, y, tx, ty, t, anc = 'start') => `<g class="tg" data-tg="${id}"><line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="var(--ink)"/><text x="${tx + (anc === 'start' ? 6 : anc === 'end' ? -6 : 0)}" y="${ty + 5}" text-anchor="${anc}">${t}</text></g>`;
  const arcLab = (id, r, a0, a1, t) => { const p0 = P(A.cx, A.cy, r, a0 * Math.PI / 180), p1 = P(A.cx, A.cy, r, a1 * Math.PI / 180);
    return `<g class="tg" data-tg="${id}"><path id="al${m._u}${id}" d="M${f2(p0[0])} ${f2(p0[1])}A${r} ${r} 0 0 1 ${f2(p1[0])} ${f2(p1[1])}" fill="none"/><text class="ital"><textPath href="#al${m._u}${id}" startOffset="50%" text-anchor="middle">${t}</textPath></text></g>`; };
  const kt = P(A.cx, A.cy, A.r2, Math.PI / 2), cc = P(A.cx, A.cy, mr, Math.PI * .72), ii = P(A.cx, A.cy, A.r1, Math.PI * .3), ee = P(A.cx, A.cy, A.r2, Math.PI * .22);
  const tags = parti ? tag('chiave', kt[0], kt[1] + 10, kt[0] + 120, kt[1] - 40, 'Chiave di volta') + tag('concio', cc[0], cc[1], cc[0] - 150, cc[1] - 40, 'Concio', 'end')
      + arcLab('intradosso', A.r1 - 26, 152, 112, 'intradosso') + arcLab('estradosso', A.r2 + 12, 68, 28, 'estradosso')
      + tag('imposta', A.cx + A.r2, A.cy, A.cx + A.r2 + 70, A.cy - 18, 'Piano d’imposta') + tag('piedritto', A.cx - A.r1 - pw / 2, A.cy + 110, A.cx - A.r2 - 70, A.cy + 110, 'Piedritto', 'end')
    : tag('chiave', kt[0], kt[1] + 10, kt[0] + 95, kt[1] - 34, 'Chiave di volta') + tag('concio', cc[0], cc[1], cc[0] - 95, cc[1] - 46, 'Concio', 'end') + tag('piedritto', A.cx + A.r1 + pw / 2, A.cy + 90, A.cx + A.r2 + 40, A.cy + 90, 'Piedritto');
  const dims = `<g class="tg dim" data-tg="luce"><line x1="${A.cx - A.r1}" x2="${A.cx + A.r1}" y1="${A.gy - 20}" y2="${A.gy - 20}" stroke="var(--och)" stroke-width="2.5" marker-start="url(#am${m._u})" marker-end="url(#am${m._u})"/><text x="${A.cx}" y="${A.gy - 30}" text-anchor="middle" class="och">Luce</text></g>
    <g class="tg dim" data-tg="freccia"><line x1="${A.cx}" x2="${A.cx}" y1="${A.cy - 4}" y2="${A.cy - A.r1 + 6}" stroke="var(--och)" stroke-width="2.5" marker-start="url(#am${m._u})" marker-end="url(#am${m._u})"/><text x="${A.cx + 10}" y="${A.cy - A.r1 * .42}" class="och">Freccia</text></g>`;
  /* architrave (solo nel confronto) */
  const tri = parti ? '' : `<g class="tri">
    <rect data-part="pilastro" x="120" y="300" width="46" height="170" fill="${ST}" stroke="${SK}" stroke-width="2"/><rect data-part="pilastro" x="334" y="300" width="46" height="170" fill="${ST}" stroke="${SK}" stroke-width="2"/>
    <g class="bl"><path data-part="architrave" d="M100 262H250V300H100Z" fill="${ST}" stroke="${SK}" stroke-width="2"/></g><g class="br"><path data-part="architrave" d="M250 262H400V300H250Z" fill="${ST}" stroke="${SK}" stroke-width="2"/></g>
    <path class="crk" d="M250 300l-8 -10l10 -8l-7 -9l7 -11" fill="none" stroke="#c0281b" stroke-width="4" stroke-linecap="round"/>
    <g class="wts"></g>
    <g class="bfv"><path class="bf" d="M250 180V276" fill="none" stroke="var(--och)" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 10"/></g><g class="bfl"><path class="bf" d="M250 281Q205 297 143 289V462M250 281Q295 297 357 289V462" fill="none" stroke="var(--och)" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 10"/>
     ${[143, 357].map(x => `<path d="M${x - 11} 446L${x} 464L${x + 11} 446" fill="none" stroke="var(--och)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</g>
    <g class="tens"><path d="M238 318h-34m8 -8l-8 8l8 8M262 318h34m-8 -8l8 8l-8 8" fill="none" stroke="#c0281b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><text x="250" y="346" text-anchor="middle" class="red">la pietra è tirata</text></g>
    ${tag('architrave', 140, 281, 120, 214, 'Architrave', 'end')}${tag('pilastro', 357, 400, 420, 400, 'Pilastro')}
    <text x="250" y="525" text-anchor="middle" class="ttl">Sistema trilitico</text></g>
    <line x1="490" x2="490" y1="70" y2="520" stroke="var(--line)" stroke-width="2" stroke-dasharray="5 6"/>
    <text x="${A.cx}" y="525" text-anchor="middle" class="ttl">Arco</text>`;
  const vb = parti ? '0 -40 1000 600' : '0 40 1000 500';
  const steps = ['Prima si costruiscono i <b>piedritti</b>, i due sostegni verticali.', 'Sopra si monta la <b>centina</b>: un’impalcatura di legno a forma di semicerchio.',
    'I <b>conci</b>, blocchi a forma di cuneo, si appoggiano sulla centina dai lati verso il centro.', 'Per ultima si mette la <b>chiave di volta</b>: ora l’arco è chiuso e i conci si bloccano a vicenda.',
    'Si toglie la centina: <b>l’arco sta in piedi da solo!</b>', 'Il peso scorre lungo i conci e scende nei piedritti. La distanza tra i piedritti è la <b>luce</b>, l’altezza dell’arco è la <b>freccia</b>. Tocca le parti per i nomi.'];
  const TH = m.thumbs || [];
  f.innerHTML = `<div class="ach2${parti ? ' parti' : ''}"><div class="wbtns">${parti
      ? '<button class="btn f nx">Passo successivo ▶</button><button class="btn pv" aria-label="Passo precedente">◀</button><button class="btn pl">Guarda tutto</button><button class="btn rs">Ricomincia</button>'
      : '<button class="btn f ld">Carica l’architrave</button><button class="btn f bd">Costruisci l’arco</button><button class="btn f la" disabled>Carica l’arco</button><button class="btn rs">Ricomincia</button>'}<span class="stp"></span>${TH.length ? `<div class="athumb">${TH.map((t, k) => `<button data-t="${k}" aria-label="${t.c}"><img src="${I(t.f)}" alt=""></button>`).join('')}<small>Dal libro:<br>tocca per ingrandire</small></div>` : ''}</div>
    <svg class="wsvg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><defs><marker id="am${m._u}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--och)"/></marker></defs>
    <rect x="0" y="${A.gy}" width="1000" height="80" fill="color-mix(in srgb,var(--ink) 10%,transparent)"/><line x1="0" x2="1000" y1="${A.gy}" y2="${A.gy}" stroke="var(--ink)" stroke-width="2" opacity=".5"/>
    ${tri}<g class="arc">${pier(A.cx - A.r2)}${pier(A.cx + A.r1)}${cen}${vous}${flow}${load}${tags}${dims}</g></svg>
    <p class="wnote msg"></p></div>`;
  const q = s => f.querySelector(s), root = f.firstChild, msg = q('.msg'); let tms = [], step = -1;
  const later = (fn, t) => tms.push(setTimeout(fn, t));
  const clr = () => { tms.forEach(clearTimeout); tms = []; };
  const cs = [...f.querySelectorAll('.cc')], ord = []; for (let i = 0; i < (A.n - 1) / 2; i++) ord.push(i, A.n - 1 - i); ord.push((A.n - 1) / 2);
  const show = (el, on) => el && el.classList.toggle('on', on);
  const tg = (ids, on) => ids.forEach(id => f.querySelectorAll(`[data-tg="${id}"]`).forEach(e => show(e, on)));
  const ALLT = ['chiave', 'concio', 'intradosso', 'estradosso', 'imposta', 'piedritto', 'luce', 'freccia', 'centina'];
  function arcState(s, anim) {
    /* s: 0 piedritti, 1 centina, 2 conci, 3 chiave, 4 senza centina, 5 forze */
    f.querySelectorAll('.pier').forEach(p => show(p, s >= 0));
    show(q('.cen'), s >= 1 && s < 4); q('.cen').classList.toggle('drop', s >= 4);
    cs.forEach((c, k) => { const o = ord.indexOf(k), need = o < ord.length - 1 ? s >= 2 : s >= 3; if (need && anim && !c.classList.contains('on')) {
        const d = (s === 2 ? o : 0) * 260; later(() => show(c, true), d); } else show(c, need); });
    [q('.fl'), q('.fla'), q('.aw')].forEach(e => show(e, s >= 5));
    tg(ALLT, false); if (s >= 5) tg(parti ? ALLT.filter(t => t !== 'centina') : ['chiave', 'concio', 'piedritto', 'luce', 'freccia'], true);
  }
  if (parti) {
    const go = (s, anim = true) => { clr(); step = Math.max(-1, Math.min(5, s)); arcState(step, anim);
      msg.innerHTML = step < 0 ? 'Come si costruisce un arco? Premi <b>Passo successivo</b>.' : `<b>${step + 1}.</b> ${steps[step]}`;
      q('.stp').textContent = step < 0 ? '' : `${step + 1} / 6`; q('.nx').disabled = step >= 5; q('.pv').disabled = step < 0; };
    q('.nx').onclick = e => { e.stopPropagation(); go(step + 1); };
    q('.pv').onclick = e => { e.stopPropagation(); go(step - 1, false); };
    q('.pl').onclick = e => { e.stopPropagation(); go(-1, false); let k = 0; const run = () => { go(k++); if (k <= 5) tms.push(setTimeout(run, k === 3 ? 3200 : 2100)); }; tms.push(setTimeout(run, 300)); };
    q('.rs').onclick = e => { e.stopPropagation(); go(-1, false); };
    root._go = go;
  } else {
    const R0 = 'Carica l’architrave con i mattoni, poi costruisci l’arco e caricalo con gli stessi mattoni.';
    const brick = (x, y) => `<g class="brk"><rect x="${x}" y="${y}" width="36" height="36" rx="3" fill="#5f5a50" stroke="#2f2c27" stroke-width="2"/><path d="M${x + 4} ${y + 12}h28M${x + 4} ${y + 24}h28" stroke="#4a463e" stroke-width="2"/></g>`;
    const fw = n => 3 + n * 1.4;
    q('.ld').onclick = e => { e.stopPropagation();
      const g = q('.wts'); let n = g.children.length; if (n >= 4) return;
      g.insertAdjacentHTML('beforeend', brick(212 + (n % 2) * 40, 224 - Math.floor(n / 2) * 38));
      n++; const sag = [1.5, 4, 8][n - 1], bf = q('.bfl');
      bf.classList.add('on'); q('.bfv').classList.add('on'); f.querySelectorAll('.bf').forEach(x => x.style.strokeWidth = fw(n));
      if (n < 4) { q('.bl').style.transform = `rotate(${sag}deg)`; q('.br').style.transform = `rotate(${-sag}deg)`; g.style.transform = bf.style.transform = q('.bfv').style.transform = `translateY(${sag * 2.2}px)`;
        q('.tens').classList.toggle('on', n >= 2);
        msg.innerHTML = n === 1 ? 'Le <b>linee di forza</b> scendono dal mattone al centro dell’architrave, poi devono piegare di lato per arrivare ai pilastri.'
          : `Peso ${n} di 4: l’architrave si piega al centro. Sotto, la pietra viene <b>tirata</b>, e la pietra resiste male alla trazione…`; }
      else { root.classList.add('broke'); q('.bl').style.transform = 'rotate(16deg)'; q('.br').style.transform = 'rotate(-16deg)'; g.style.transform = q('.bfv').style.transform = 'translateY(30px)'; bf.classList.remove('on'); q('.tens').classList.add('on');
        msg.innerHTML = '<b>Crac!</b> Le linee di forza piegate nel mezzo dell’architrave lo tirano finché si spezza: la pietra resiste male quando viene piegata.'; } };
    q('.la').onclick = e => { e.stopPropagation();
      const g = q('.awt'); let n = g.children.length; if (n >= 4) return;
      g.insertAdjacentHTML('beforeend', brick(A.cx - 38 + (n % 2) * 40, A.cy - A.r2 - 38 - Math.floor(n / 2) * 38));
      g.lastChild.animate([{ transform: 'translateY(-40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 350, easing: 'ease-in' });
      n++; [q('.fl'), q('.fla')].forEach(x => show(x, true)); q('.fl').style.strokeWidth = fw(n);
      msg.innerHTML = n < 4 ? `Peso ${n} di 4: le stesse <b>linee di forza</b> scendono nella chiave di volta, poi <b>scorrono lungo la curva</b> fino ai piedritti. Ogni concio viene schiacciato, e la pietra resiste benissimo alla compressione.`
        : '<b>L’arco regge!</b> Con lo stesso carico che ha spezzato l’architrave, l’arco non si muove: il peso scende lungo la curva senza piegare la pietra.';
      if (n >= 4) q('.la').disabled = true; };
    q('.bd').onclick = e => { e.stopPropagation(); clr(); q('.awt').innerHTML = ''; q('.la').disabled = true; arcState(0, false); arcState(1, false); msg.textContent = 'I conci si appoggiano sulla centina di legno, dai lati verso il centro…';
      later(() => arcState(2, true), 200);
      later(() => { arcState(3, true); msg.innerHTML = '<b>La chiave di volta</b> chiude l’arco: adesso i conci si bloccano a vicenda.'; }, 200 + 8 * 260 + 400);
      later(() => { arcState(4); msg.textContent = 'Si toglie la centina: l’arco sta in piedi da solo!'; }, 200 + 8 * 260 + 1900);
      later(() => { tg(['chiave', 'concio', 'piedritto', 'luce', 'freccia'], true); q('.la').disabled = false; msg.innerHTML = 'Ora <b>carica l’arco</b> con gli stessi mattoni scuri.'; }, 200 + 8 * 260 + 3300); };
    const reset = () => { clr(); root.classList.remove('broke'); q('.wts').innerHTML = ''; q('.awt').innerHTML = ''; q('.la').disabled = true; ['.bfl', '.bfv', '.tens'].forEach(s => { q(s).classList.remove('on'); q(s).style.transform = ''; }); [q('.fl'), q('.fla')].forEach(x => show(x, false)); ['.bl', '.br', '.wts'].forEach(s => q(s).style.transform = ''); arcState(0, false); msg.textContent = R0; tg(['architrave', 'pilastro'], true); };
    q('.rs').onclick = e => { e.stopPropagation(); reset(); };
    root._go = reset;
  }
  /* tocca una parte per il nome */
  const NAMES = { chiave: 'Chiave di volta: il concio centrale, l’ultimo a essere messo, che blocca tutti gli altri.', concio: 'Concio: ogni blocco di pietra a forma di cuneo che forma l’arco.', piedritto: 'Piedritto: il sostegno verticale su cui poggia l’arco.',
    centina: 'Centina: l’impalcatura di legno che regge i conci finché l’arco non è chiuso.', architrave: 'Architrave: la trave di pietra appoggiata sui pilastri.', pilastro: 'Pilastro: il sostegno verticale del sistema trilitico.' };
  q('svg').addEventListener('click', e => { const p = e.target.closest('[data-part]'); if (!p || !NAMES[p.dataset.part]) return; e.stopPropagation();
    const [n, t] = NAMES[p.dataset.part].split(': '); msg.innerHTML = `<b>${n}</b>: ${t}`; });
  f.querySelectorAll('.athumb [data-t]').forEach(b => b.onclick = e => { e.stopPropagation(); window.zoomM && zoomM(TH[+b.dataset.t]); });
  return { enter: () => root._go(parti ? 0 : -1, false), leave: clr };
};

/* ---------- castrum: nasce Augusta Taurinorum ---------- */
W.castrum = f => {
  const x0 = 120, y0 = 50, w = 360, h = 330, cols = 9, rows = 8, g = 6;
  const cw = (w - g * (cols + 1)) / cols, rh = (h - g * (rows + 1)) / rows;
  let ins = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if ((c === 4 && (r === 3 || r === 4)) ) continue;
    ins += `<rect class="ins" x="${(x0 + g + c * (cw + g)).toFixed(1)}" y="${(y0 + g + r * (rh + g)).toFixed(1)}" width="${cw.toFixed(1)}" height="${rh.toFixed(1)}" rx="2"/>`;
  }
  const fx = x0 + g + 4 * (cw + g), fy = y0 + g + 3 * (rh + g);
  const cardoX = x0 + g + 4 * (cw + g) + cw / 2, decY = y0 + g + 4 * (rh + g) - g / 2;
  const gate = (x, y, n, anc, dx, dy) => `<g class="gt"><rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="4" fill="var(--och)" stroke="#fff" stroke-width="2"/><text x="${x + dx}" y="${y + dy}" text-anchor="${anc}" style="font:700 13px var(--fut);fill:var(--ink)">${n}</text></g>`;
  f.innerHTML = `<div class="wb">${svgo('0 0 600 430', 'cst')}
    <g class="s1"><rect class="wall" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="6"/>${[[x0, y0], [x0 + w, y0], [x0, y0 + h], [x0 + w, y0 + h]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" style="fill:var(--ink)"/>`).join('')}</g>
    <g class="s3">${ins}</g>
    <g class="s2"><line class="road main" x1="${cardoX}" y1="${y0}" x2="${cardoX}" y2="${y0 + h}" stroke-width="7"/><line class="road main" x1="${x0}" y1="${decY}" x2="${x0 + w}" y2="${decY}" stroke-width="7"/>
     <text x="${cardoX + 8}" y="${y0 + 40}" style="font:700 13px var(--fut);fill:var(--och)" transform="rotate(90 ${cardoX + 8} ${y0 + 40})">CARDO</text><text x="${x0 + 18}" y="${decY + 20}" style="font:700 13px var(--fut);fill:var(--och)">DECUMANO</text></g>
    <g class="s4"><rect x="${fx}" y="${fy}" width="${cw}" height="${rh * 2 + g}" rx="3" fill="var(--och)" opacity=".85"/><text x="${fx + cw / 2}" y="${fy + rh + 6}" text-anchor="middle" style="font:700 12px var(--fut);fill:#fff">FORO</text>
     <path d="M${x0 + w - 70} ${y0 + 8}a42 42 0 0 1 60 0z" fill="var(--ink)" opacity=".75"/><text x="${x0 + w - 40}" y="${y0 + 46}" text-anchor="middle" style="font:500 11px var(--fut);fill:var(--ink)">teatro</text></g>
    <g class="s5">${gate(cardoX, y0, 'Porta Palatina (nord)', 'middle', 0, -18)}${gate(cardoX, y0 + h, 'Porta Marmorea (sud)', 'middle', 0, 30)}${gate(x0 + w, decY, 'Porta Decumana', 'start', 16, 5)}${gate(x0, decY, 'Porta Segusina', 'end', -16, 5)}
     <text x="${x0 + w + 16}" y="${decY + 22}" style="font:500 11px var(--fut);fill:var(--mut)">(Palazzo Madama)</text></g>
    <g class="s6"><text x="${x0 + w / 2 - 70}" y="${decY - 9}" text-anchor="middle" style="font:500 italic 12px var(--fut);fill:var(--ink)">oggi via Garibaldi</text>
     <text x="${cardoX - 10}" y="${y0 + 90}" text-anchor="end" style="font:500 italic 12px var(--fut);fill:var(--ink)">oggi via Porta Palatina</text>
     <text x="${x0 + w - 50}" y="${y0 + 78}" text-anchor="middle" style="font:500 italic 12px var(--fut);fill:var(--ink)">Duomo</text>
     <text x="${x0 + w + 16}" y="${decY + 38}" style="font:500 italic 12px var(--fut);fill:var(--ink)">piazza Castello</text></g>
    <text x="300" y="422" text-anchor="middle" style="font:500 11px var(--fut);fill:var(--mut)">Schema semplificato · circa 700 m per lato · nord in alto</text></svg>
    <div class="wbtns"><button class="btn f pl">Guarda come nasce</button>${['Mura', 'Cardo e decumano', 'Insulae', 'Foro', 'Porte', 'Torino oggi'].map((l, i) => `<button class="btn st" data-s="${i + 1}">${l}</button>`).join('')}</div>
    <p class="wnote msg"></p></div>`;
  const MSG = ['Prima si tracciano le mura: un rettangolo con torri agli angoli.', 'Poi le due strade principali: il cardo, da nord a sud, e il decumano, da est a ovest.', 'Strade parallele dividono lo spazio in isolati, le insulae: circa 72.', 'Al centro, vicino all’incrocio, c’è il foro, la piazza principale. Vicino alla porta nord, il teatro.', 'Quattro porte alla fine delle due strade principali. Due esistono ancora: la Porta Palatina e la Porta Decumana, dentro Palazzo Madama.', 'Il decumano è ancora una strada: via Garibaldi. Anche il cardo esiste ancora: via Porta Palatina e via San Tommaso.'];
  const q = s => f.querySelector(s); let tms = [];
  const set = n => { [1, 2, 3, 4, 5, 6].forEach(k => q('.s' + k).classList.toggle('hid', k > n));
    f.querySelectorAll('.st').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === n)); q('.msg').textContent = MSG[n - 1] || ''; };
  const play = () => { tms.forEach(clearTimeout); tms = []; set(0); [1, 2, 3, 4, 5, 6].forEach((n, k) => tms.push(setTimeout(() => set(n), 500 + k * 2600))); };
  q('.pl').onclick = play;
  f.querySelectorAll('.st').forEach(b => b.onclick = () => { tms.forEach(clearTimeout); set(+b.dataset.s); });
  set(6);
  return { enter: play, leave: () => tms.forEach(clearTimeout) };
};

/* ---------- Pantheon: la sfera e il confronto con Santa Sofia ---------- */
W.pantheon = f => {
  /* scala: 1 m = 6 unità; pavimento a y=330; centro x=230 */
  const k = 6, Y = 330, X = 230, D = 43.44, r = D / 2 * k;
  const pr = `M${X - r - 36} ${Y}V${Y - r}A${r + 36} ${r + 36} 0 0 1 ${X + r + 36} ${Y - r}V${Y}Z`;
  const pin = `M${X - r} ${Y}V${Y - r}A${r} ${r} 0 0 1 ${X - 4.5 * k} ${Y - 2 * r + 2}M${X + 4.5 * k} ${Y - 2 * r + 2}A${r} ${r} 0 0 1 ${X + r} ${Y - r}V${Y}`;
  const hr = 15.6 * k, hy = 55.6 * k;
  const hs = `M${X - 38 * k} ${Y}V${Y - 40 * k}H${X - hr * 1.05}A${hr} ${hr} 0 0 1 ${X + hr * 1.05} ${Y - 40 * k}H${X + 38 * k}V${Y}`;
  const hsDome = `M${X - hr} ${Y - hy + hr}A${hr} ${hr * .62} 0 0 1 ${X + hr} ${Y - hy + hr}`;
  const person = (x) => `<g transform="translate(${x} ${Y})"><circle cx="0" cy="${-1.55 * k}" r="${.16 * k}" style="fill:var(--ink)"/><line x1="0" y1="${-1.4 * k}" x2="0" y2="${-.8 * k}" style="stroke:var(--ink)" stroke-width="2"/><line x1="0" y1="${-.8 * k}" x2="-3" y2="0" style="stroke:var(--ink)" stroke-width="2"/><line x1="0" y1="${-.8 * k}" x2="3" y2="0" style="stroke:var(--ink)" stroke-width="2"/></g>`;
  f.innerHTML = `<div class="wb">${svgo('0 -40 460 400', 'pan')}
    <path d="${pr}" fill="color-mix(in srgb,var(--mut) 25%,transparent)" style="stroke:var(--mut)" stroke-width="1"/>
    <path d="${pin}" fill="none" style="stroke:var(--ink)" stroke-width="3"/>
    <line x1="${X - r - 40}" x2="${X + r + 40}" y1="${Y}" y2="${Y}" style="stroke:var(--ink)" stroke-width="3"/>
    <g class="sun" opacity="0"><path d="M${X - 4.5 * k} ${Y - 2 * r}L${X - 40} ${Y}H${X + 10}L${X + 4.5 * k} ${Y - 2 * r}Z" fill="#ffd34d" opacity=".25"/></g>
    <circle class="sph" cx="${X}" cy="${Y - r}" r="${r}" fill="none" stroke="#c0281b" stroke-width="3" stroke-dasharray="8 6" opacity="0"/>
    <g class="dims" opacity="0"><line x1="${X - r}" x2="${X + r}" y1="${Y - r}" y2="${Y - r}" stroke="#c0281b" stroke-width="1.5"/><text x="${X}" y="${Y - r - 8}" text-anchor="middle" style="font:700 16px var(--fut);fill:#c0281b">43,44 m</text>
     <line x1="${X + r + 52}" x2="${X + r + 52}" y1="${Y}" y2="${Y - 2 * r}" stroke="#c0281b" stroke-width="1.5"/><text x="${X + r + 58}" y="${Y - r}" style="font:700 14px var(--fut);fill:#c0281b">43,44 m</text>
     <text x="${X}" y="${Y - 2 * r - 10}" text-anchor="middle" style="font:500 12px var(--fut);fill:var(--ink)">oculo: circa 9 m</text></g>
    <g class="hsg" opacity="0"><path d="${hs}" fill="none" stroke="#3d6fb6" stroke-width="2.5" stroke-dasharray="6 4"/><path d="${hsDome}" fill="none" stroke="#3d6fb6" stroke-width="3"/>
     <line x1="${X + 38 * k + 10}" x2="${X + 38 * k + 10}" y1="${Y}" y2="${Y - hy}" stroke="#3d6fb6" stroke-width="1.5"/><text x="${X + 38 * k + 14}" y="${Y - hy + 14}" style="font:700 13px var(--fut);fill:#3d6fb6">55 m</text>
     <text x="${X}" y="${Y - hy - 8}" text-anchor="middle" style="font:700 13px var(--fut);fill:#3d6fb6">Santa Sofia: cupola di circa 31 m</text></g>
    ${person(X - 60)}<text x="${X - 60}" y="${Y + 16}" text-anchor="middle" style="font:500 11px var(--fut);fill:var(--mut)">una persona</text></svg>
    <div class="wbtns"><button class="btn f sp">La sfera</button><button class="btn lu">La luce</button><button class="btn hb">Confronta con Santa Sofia</button></div>
    <p class="wnote msg">Sezione del Pantheon in scala. Tocca i pulsanti.</p></div>`;
  const q = s => f.querySelector(s), msg = q('.msg');
  const sphere = () => { const c = q('.sph'); c.setAttribute('opacity', 1); c.animate([{ transform: `translateY(-${r * 2}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1500, easing: 'cubic-bezier(.3,1.3,.5,1)' });
    setTimeout(() => q('.dims').setAttribute('opacity', 1), 1300); msg.textContent = 'Una sfera di 43,44 metri di diametro tocca il pavimento e la cima della cupola: l’altezza è uguale alla larghezza.'; };
  q('.sp').onclick = sphere;
  q('.lu').onclick = () => { const s = q('.sun'); s.setAttribute('opacity', 1); s.animate([{ transform: 'skewX(-12deg)' }, { transform: 'skewX(12deg)' }], { duration: 4000, direction: 'alternate', iterations: 2, easing: 'ease-in-out' });
    msg.textContent = 'L’unica luce entra dall’oculo: durante il giorno il cerchio di sole si sposta lentamente sulle pareti, come una meridiana.'; };
  q('.hb').onclick = () => { const g = q('.hsg'), on = g.getAttribute('opacity') !== '1'; g.setAttribute('opacity', on ? 1 : 0); q('.hb').setAttribute('aria-pressed', on);
    msg.textContent = on ? 'In blu la sagoma di Santa Sofia alla stessa scala: la cupola è più stretta (circa 31 m), ma molto più alta, perché poggia su archi e mezze cupole.' : 'Sezione del Pantheon in scala.'; };
  return { enter: () => { q('.dims').setAttribute('opacity', 0); setTimeout(sphere, 400); } };
};

/* ---------- glossario dei simboli a carte ---------- */
W.symbols = f => {
  f.innerHTML = `<div class="gl">${SYM.map(g => `<button class="card" aria-label="${g[1]}"><div><div class="fr"><img src="${I(g[0])}" alt="" loading="lazy"><b>${g[1]}</b></div><div class="bk"><b>${g[1]}</b><p>${g[2]}</p></div></div></button>`).join('')}</div>`;
  f.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) c.classList.toggle('fl'); });
  const gl = f.querySelector('.gl'), n = SYM.length;
  const resize = () => { const Wd = gl.clientWidth - 24, Ht = gl.clientHeight - 24; if (!Wd) return;
    let cols = 2; for (let c = 2; c <= 12; c++) { const w = (Wd - 10 * (c - 1)) / c; cols = c; if (Math.ceil(n / c) * (w * 4 / 3) + 10 * (Math.ceil(n / c) - 1) <= Ht) break; }
    gl.style.gridTemplateColumns = `repeat(${cols},minmax(0,1fr))`; };
  return { resize, enter: resize };
};
}

;
/* Dall'arco alla volta a crociera, in 3D: estrusione dell'arco, incrocio di due volte a botte, vista da sotto. */
W.volte = (f, m) => {
  const TH = m.thumbs || [];
  f.innerHTML = `<div class="ach2 vlt"><div class="wbtns"><button class="btn f nx">Passo successivo ▶</button><button class="btn pv" aria-label="Passo precedente">◀</button>
    <button class="btn sot" aria-pressed="false">Guarda da sotto</button><button class="btn pl">Guarda tutto</button><span class="stp"></span>
    ${TH.length ? `<div class="athumb">${TH.map((t, k) => `<button data-t="${k}" aria-label="${t.c}"><img src="${I(t.f)}" alt=""></button>`).join('')}<small>Dal libro:<br>tocca per ingrandire</small></div>` : ''}</div>
    <div class="v3"></div><p class="wnote msg"></p></div>`;
  const q = s => f.querySelector(s), host = q('.v3'), msg = q('.msg');
  f.querySelectorAll('.athumb [data-t]').forEach(b => b.onclick = e => { e.stopPropagation(); window.zoomM && zoomM(TH[+b.dataset.t]); });
  const STEPS = ['<b>L’arco.</b> I conci formano un semicerchio e scaricano il peso sui due piedritti.',
    '<b>Estrusione.</b> Mettiamo tanti archi uno dietro l’altro: nasce la <b>volta a botte</b>, lunga come una galleria. Pesa su due muri continui.',
    'Ora arriva una <b>seconda volta a botte</b>, di traverso: le due gallerie si incrociano e si compenetrano.',
    'Togliamo le parti che si sovrappongono: resta la <b>volta a crociera</b>. Quattro spicchi, le vele, si incontrano lungo due <b>spigoli</b> diagonali. Il peso scende lungo gli spigoli fino ai quattro angoli: i muri non servono più, bastano quattro pilastri.'];
  const SOT = ' Da sotto si vedono le due diagonali che si incrociano al centro: ecco perché si chiama volta a <b>crociera</b>.';
  if (!window.THREE) { msg.innerHTML = 'Il 3D non è disponibile su questo dispositivo: apri l’immagine del libro.'; return {}; }
  const T = THREE, R = 1, TK = .2, H = .75, N = 11, RINGS = 10, L = 2 * R;
  let renderer;
  try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { msg.innerHTML = 'Il 3D non è disponibile su questo dispositivo: apri l’immagine del libro.'; return {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  host.append(renderer.domElement);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .02, 60);
  scene.add(new T.HemisphereLight(0xfff6ea, 0xb9a58b, 2.1));
  const sun = new T.DirectionalLight(0xfff8ef, 2.4); sun.position.set(-3, 6, 4); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0008; sun.shadow.normalBias = .02; Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); scene.add(sun);
  const ground = new T.Mesh(new T.CircleGeometry(6, 64), new T.MeshStandardMaterial({ color: 0xd9cfbd, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const mat = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .85, side: T.DoubleSide }, o));
  const STONE = [0xefe2c6, 0xe2d1ad], STB = [0xf1b79a, 0xe6a383];
  /* un anello di conci (un arco) di profondità d, sfalsato di mezzo concio se off */
  const sector = (a0, a1) => { const s = new T.Shape(), g = .006;
    s.moveTo(Math.cos(a0 + g) * R, Math.sin(a0 + g) * R); s.lineTo(Math.cos(a0 + g) * (R + TK), Math.sin(a0 + g) * (R + TK));
    s.absarc(0, 0, R + TK, a0 + g, a1 - g, false); s.lineTo(Math.cos(a1 - g) * R, Math.sin(a1 - g) * R); s.absarc(0, 0, R, a1 - g, a0 + g, true); return s; };
  function ring(d, off, cols, clip) {
    const g = new T.Group(), st = Math.PI / N, cuts = [0];
    for (let i = 1; i < N; i++) cuts.push(i * st + (off ? st / 2 : 0)); cuts.push(Math.PI);
    if (off) cuts.splice(1, 0, st / 2);
    const cs = [...new Set(cuts)].sort((a, b) => a - b);
    for (let i = 0; i < cs.length - 1; i++) {
      const geo = new T.ExtrudeGeometry(sector(cs[i], cs[i + 1]), { depth: d - .012, bevelEnabled: false, curveSegments: 6 });
      geo.translate(0, 0, .006);
      const ms = new T.Mesh(geo, mat(cols[i % 2], { clippingPlanes: clip || null, transparent: true }));
      ms.castShadow = ms.receiveShadow = true; g.add(ms);
    }
    return g;
  }
  const setOp = (g, o) => g.traverse(x => { if (x.material) { x.material.opacity = o; x.material.depthWrite = o > .98; x.visible = o > .01; } });
  /* piani di taglio: la volta A (lungo z) resta dove |z| ≥ |x|, la B (lungo x) dove |x| ≥ |z| */
  const P = (x, z) => new T.Plane(new T.Vector3(x, 0, z).normalize(), 0);
  const clipA = [[P(-1, 1), P(1, 1)], [P(-1, -1), P(1, -1)]], clipB = [[P(1, 1), P(1, -1)], [P(-1, 1), P(-1, -1)]];
  const noClip = [];
  /* volta A: anelli lungo z, posati su y = H */
  const A = new T.Group(); A.position.y = H; scene.add(A);
  const ringsA = [], ORD = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9];
  for (let k = 0; k < RINGS; k++) { const z0 = -R + k * L / RINGS, half = z0 + L / RINGS / 2 > 0 ? 0 : 1;
    const r = ring(L / RINGS, k % 2, STONE, k === 0 ? null : noClip); r.position.z = z0; r.userData = { z0, half }; A.add(r); ringsA.push(r); }
  /* il primo anello è l'arco iniziale: lo mettiamo al centro */
  const B = new T.Group(); B.position.y = H; B.rotation.y = Math.PI / 2; scene.add(B);
  const ringsB = [];
  for (let k = 0; k < RINGS; k++) { const z0 = -R + k * L / RINGS; const r = ring(L / RINGS, k % 2, STB, noClip); r.position.z = z0; r.userData = { z0 }; B.add(r); ringsB.push(r); }
  /* piedritti dell'arco, muri della botte, pilastri della crociera */
  const box = (w, h, d, x, y, z, c = 0xd2bd96) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c, { transparent: true, side: T.FrontSide })); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; scene.add(b); return b; };
  const piers = [-1, 1].map(s => box(TK, H, L / RINGS, s * (R + TK / 2), H / 2, 0));
  const walls = [-1, 1].map(s => box(TK, H, L, s * (R + TK / 2), H / 2, 0));
  const cols4 = [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => box(TK * 1.6, H, TK * 1.6, a * (R + TK * .3), H / 2, b * (R + TK * .3)));
  const wallsB = [-1, 1].map(s => box(L, H, TK, 0, H / 2, s * (R + TK / 2), 0xdcae8d));
  /* spigoli e frecce del peso */
  const groin = new T.Group(); scene.add(groin);
  const gm = new T.MeshStandardMaterial({ color: 0xb23f1c, emissive: 0x5a1505, roughness: .6, transparent: true });
  [1, -1].forEach(s => { const pts = []; for (let i = 0; i <= 40; i++) { const t = -R + 2 * R * i / 40; pts.push(new T.Vector3(t, H + Math.sqrt(Math.max(0, R * R - t * t)) - .012, s * t)); }
    groin.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 80, .022, 8), gm)); });
  const arrows = new T.Group(); scene.add(arrows);
  const am = new T.MeshStandardMaterial({ color: 0xb23f1c, emissive: 0x7a2008, transparent: true });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { for (let j = 0; j < 3; j++) { const c = new T.Mesh(new T.ConeGeometry(.05, .14, 12), am); c.userData = { a, b, j }; arrows.add(c); } });
  /* vista */
  let yaw = .75, pitch = .42, dist = 5.6, below = 0, belowT = 0, stp = -1, t0 = 0, anim = 0, running = false, tms = [];
  const target = new T.Vector3(0, H * .9, 0);
  function placeCam() {
    const k = belowT, ease = k * k * (3 - 2 * k);
    const p1 = new T.Vector3(target.x + dist * Math.cos(pitch) * Math.sin(yaw), target.y + dist * Math.sin(pitch), target.z + dist * Math.cos(pitch) * Math.cos(yaw));
    const p2 = new T.Vector3(Math.sin(yaw) * .05, .12, Math.cos(yaw) * .05);
    cam.position.copy(p1).lerp(p2, ease);
    const lookB = new T.Vector3(0, H + R, 0), lk = target.clone().lerp(lookB, ease);
    cam.up.set(0, 1, 0).lerp(new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)), ease).normalize();
    cam.fov = 36 + ease * 52; cam.updateProjectionMatrix(); cam.lookAt(lk);
  }
  /* stato degli elementi per ogni passo, con transizioni */
  const S = { rings: 1, slideB: 6, cut: 0, op: { piers: 1, walls: 0, cols: 0, wallsB: 0, B: 0, groin: 0, arrows: 0 } };
  const cur = JSON.parse(JSON.stringify(S));
  function want(s) {
    const w = JSON.parse(JSON.stringify(S));
    if (s >= 1) { w.rings = RINGS; w.op.piers = 0; w.op.walls = 1; }
    if (s >= 2) { w.slideB = 0; w.op.B = .55; w.op.wallsB = .55; }
    if (s >= 3) { w.cut = 1; w.op.B = 1; w.op.walls = 0; w.op.wallsB = 0; w.op.cols = 1; w.op.groin = 1; w.op.arrows = 1; }
    if (s < 1) w.rings = 1;
    return w;
  }
  let W8 = want(0), ringT = 1;
  function apply(dt) {
    const k = Math.min(1, dt * 3.2);
    for (const key in cur.op) cur.op[key] += (W8.op[key] - cur.op[key]) * k;
    cur.slideB += (W8.slideB - cur.slideB) * Math.min(1, dt * 2.2);
    ringT += Math.sign(W8.rings - ringT) * Math.min(Math.abs(W8.rings - ringT), dt * 6);
    cur.cut = W8.cut;
    ringsA.forEach((r, k) => { const rk = ORD.indexOf(k), sh = Math.max(0, Math.min(1, ringT - rk)), z0 = r.userData.z0, sg = z0 + L / RINGS / 2 < 0 ? -1 : 1;
      /* l'arco iniziale sta al centro; gli altri anelli escono uno dopo l'altro, come se l'arco venisse spinto in profondità */
      r.position.z = z0 - (1 - sh) * sg * L / RINGS; setOp(r, rk < ringT ? Math.min(1, sh * 1.4) : 0);
      const half = r.userData.z0 + L / RINGS / 2 > 0 ? 0 : 1;
      r.traverse(x => { if (x.material) x.material.clippingPlanes = cur.cut ? clipA[half] : noClip; }); });
    ringsB.forEach(r => { const half = r.userData.z0 + L / RINGS / 2 > 0 ? 0 : 1; setOp(r, cur.op.B); r.traverse(x => { if (x.material) x.material.clippingPlanes = cur.cut ? clipB[half] : noClip; }); });
    B.position.x = cur.slideB;
    piers.forEach(p => { setOp(p, cur.op.piers); p.position.z = -L / RINGS / 2; });
    walls.forEach(p => { setOp(p, cur.op.walls); p.scale.z = Math.max(.1, Math.min(1, ringT / RINGS)); p.position.z = -L / RINGS / 2 + (ringT % 2 ? 0 : L / RINGS / 2); }); cols4.forEach(p => setOp(p, cur.op.cols)); wallsB.forEach(p => { setOp(p, cur.op.wallsB); p.position.x = cur.slideB; });
    gm.opacity = cur.op.groin; groin.visible = cur.op.groin > .02; am.opacity = cur.op.arrows; arrows.visible = cur.op.arrows > .02;
    belowT += ((below ? 1 : 0) - belowT) * Math.min(1, dt * 2.4);
  }
  function tickArrows(t) {
    const pos = (a, b, u) => { if (u < .7) { const s = u / .7 * .97, x = a * s * R; return new T.Vector3(x, H + Math.sqrt(Math.max(0, R * R - x * x)) + .06, b * s * R); }
      const s = (u - .7) / .3; return new T.Vector3(a * (R + TK * .3), H - s * H * .85, b * (R + TK * .3)); };
    arrows.children.forEach(c => { const { a, b, j } = c.userData, u = ((t / 2600 + j / 3) % 1), p = pos(a, b, u), p2 = pos(a, b, Math.min(.999, u + .01));
      c.position.copy(p); const v = p2.sub(p); if (v.lengthSq() > 1e-8) c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); });
  }
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h;
    dist = 5.4 * Math.max(1, 1.35 / cam.aspect); placeCam(); }
  let last = 0;
  function frame(t) { if (!running) return; const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    if (!drag && !below && stp >= 0) yaw += dt * .12;
    apply(dt); tickArrows(t); placeCam(); renderer.render(scene, cam); anim = requestAnimationFrame(frame); }
  /* trascinare per girare */
  let drag = null;
  host.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; host.setPointerCapture(e.pointerId); e.stopPropagation(); });
  host.addEventListener('pointermove', e => { if (!drag) return; yaw -= (e.clientX - drag[0]) * .008; if (!below) pitch = Math.max(.05, Math.min(1.3, pitch + (e.clientY - drag[1]) * .006)); drag = [e.clientX, e.clientY]; });
  const up = e => { drag = null; e.stopPropagation(); };
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up); host.addEventListener('click', e => e.stopPropagation());
  host.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(3, Math.min(10, dist * (e.deltaY > 0 ? 1.08 : .93))); }, { passive: false });
  const clr = () => { tms.forEach(clearTimeout); tms = []; };
  function go(s) { stp = Math.max(0, Math.min(3, s)); W8 = want(stp);
    msg.innerHTML = STEPS[stp] + (below && stp === 3 ? SOT : '') + (stp >= 2 ? ' <span class="leg"><i style="background:#dcc9a5"></i>prima volta <i style="background:#e7b393"></i>seconda volta</span>' : '');
    q('.stp').textContent = `${stp + 1} / 4`; q('.nx').disabled = stp >= 3; q('.pv').disabled = stp <= 0; }
  q('.nx').onclick = e => { e.stopPropagation(); clr(); go(stp + 1); };
  q('.pv').onclick = e => { e.stopPropagation(); clr(); go(stp - 1); };
  q('.sot').onclick = e => { e.stopPropagation(); below = !below; q('.sot').setAttribute('aria-pressed', below); if (below && stp < 3) go(3); else go(stp); };
  q('.pl').onclick = e => { e.stopPropagation(); clr(); below = 0; q('.sot').setAttribute('aria-pressed', false); ringT = 1; go(0);
    [[1, 1800], [2, 5200], [3, 8600]].forEach(([s, t]) => tms.push(setTimeout(() => go(s), t)));
    tms.push(setTimeout(() => { below = 1; q('.sot').setAttribute('aria-pressed', true); go(3); }, 12500)); };
  const ro = new ResizeObserver(size); ro.observe(host);
  return {
    enter: () => { clr(); below = 0; belowT = 0; q('.sot').setAttribute('aria-pressed', false); ringT = 1; Object.assign(cur, JSON.parse(JSON.stringify(S))); go(0); size(); if (!running) { running = true; last = 0; anim = requestAnimationFrame(frame); } },
    leave: () => { clr(); running = false; cancelAnimationFrame(anim); },
    resize: size
  };
};

;
/* Carte storiche disegnate: aree colorate (ritagliate sulla costa), fiumi, città, frecce, etichette,
   più "viste" e una linea del tempo che cambia la colorazione. Dati in maps.js (HM). */
{
let G = null; const DEG = Math.PI / 180;   // G = GEO, letto alla prima carta (geo.js si carica dopo)
const raw = (l, p) => { const p2 = p * p, p4 = p2 * p2;
  return [l * (.8707 - .131979 * p2 + p4 * (-.013791 + p4 * (.003971 * p2 - .001529 * p4))), p * (1.007226 + p2 * (.015085 + p4 * (-.044475 + .028874 * p2 - .005916 * p4)))]; };
const proj = (lon, lat) => { G ||= GEO; const [x, y] = raw(lon * DEG, lat * DEG); return [G.t[0] + G.k * x, G.t[1] - G.k * y]; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pathOf = (pts, close) => pts.map((p, i) => { const [x, y] = proj(p[0], p[1]); return (i ? 'L' : 'M') + x.toFixed(2) + ',' + y.toFixed(2); }).join('') + (close ? 'Z' : '');
/* linea morbida (Catmull-Rom) per fiumi e frecce */
const smooth = pts => { const P = pts.map(p => proj(p[0], p[1])); if (P.length < 3) return 'M' + P.map(p => p.join(',')).join('L');
  let d = `M${P[0][0].toFixed(2)},${P[0][1].toFixed(2)}`;
  for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`; }
  return d; };
const inT = (t, y) => !t || y == null || (y >= t[0] && y < t[1]);
const yr = y => y < 0 ? (-y) + ' a.C.' : y + ' d.C.';

/* terre una sola volta nel documento: le carte la riusano */
const terre = () => { if (document.getElementById('hm-land')) return; G ||= GEO;
const defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
defs.innerHTML = `<defs><path id="hm-land" fill-rule="evenodd" clip-rule="evenodd" d="${G.hi || G.land}"/><clipPath id="hm-clip"><use href="#hm-land"/></clipPath></defs>`;
document.body.prepend(defs); };

const css = document.createElement('style');
css.textContent = `
.hm{position:absolute;inset:0;overflow:hidden;background:var(--hsea);touch-action:none;cursor:grab}
.hm:active{cursor:grabbing}
:root{--hpt:light-dark(#222,#f3ebdf);--hsea:light-dark(#c9dde3,#1b2b33);--hland:light-dark(#f3ecdc,#3a3129);--hcoast:light-dark(#9bb6c0,#56707b);--hriv:light-dark(#6fa3c0,#5b8fab);--htxt:light-dark(#221a14,#f3ebdf);--hhalo:light-dark(rgba(243,236,220,.9),rgba(23,18,15,.85))}
.hm>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.hm .land{fill:var(--hland);stroke:var(--hcoast)}
.hm .ar{transition:opacity .6s}
.hm .ar path{stroke:rgba(0,0,0,.28);stroke-width:.8;vector-effect:non-scaling-stroke;stroke-dasharray:3 2;cursor:pointer}
.hm .ar .mg path{stroke:inherit;stroke-width:5;stroke-dasharray:none;stroke-linejoin:round}
.hm .ar.sel path{stroke:#000;stroke-width:2;stroke-dasharray:none}
.hm-flag{position:absolute;z-index:2;left:10px;bottom:10px;margin:0;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:5px;font:500 11.5px var(--fut);color:var(--mut);text-align:center;cursor:zoom-in}
.hm-flag img{display:block;height:clamp(34px,6vh,64px);width:auto;border-radius:3px;margin:0 auto 3px}
.hm.tl .hm-flag{bottom:76px}
.hm .rv{fill:none;stroke:var(--hriv);vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}
.hm .lk{fill:var(--hsea);stroke:var(--hriv);vector-effect:non-scaling-stroke;stroke-width:1}
.hm text{font-family:var(--fut);fill:var(--htxt);paint-order:stroke;stroke:var(--hhalo);stroke-linejoin:round;pointer-events:none}
.hm text.sea{fill:light-dark(#3f6f86,#8db7cc);stroke:none;font-style:italic;letter-spacing:.18em}
.hm text.ppl{fill:light-dark(#6c5d4f,#c7b8a5);letter-spacing:.2em;stroke:none}
.hm text.reg{font-weight:700;letter-spacing:.06em}
.hm text.big{font-weight:700}
.hm .pt{cursor:pointer}
.hm .ln{fill:none;stroke-linecap:round;stroke-linejoin:round;transition:opacity .6s}
.hm-ui{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;gap:6px;pointer-events:none;z-index:2}
.hm-ui button{pointer-events:auto;min-height:34px;padding:0 12px;border-radius:999px;border:1.5px solid var(--och);background:var(--card);color:var(--och);font:500 13px var(--fut)}
.hm-ui button[aria-pressed=true]{background:var(--och);color:#fff}
.hm-leg{position:absolute;z-index:2;right:10px;top:10px;background:color-mix(in srgb,var(--card) 92%,transparent);border:1px solid var(--line);border-radius:10px;padding:8px 10px;font:500 12.5px/1.35 var(--fut);max-width:min(270px,48%);pointer-events:none}
.hm-leg div{display:flex;gap:7px;align-items:center;margin:2px 0}
.hm-leg i{flex:none;width:16px;height:12px;border-radius:3px;border:1px solid rgba(0,0,0,.2)}
.hm-leg i.k-dot{width:11px;height:11px;border-radius:50%;margin:0 2px}
.hm-leg i.k-ring{width:13px;height:13px;border-radius:50%;background:var(--hland)!important;border:3.5px solid var(--hpt);margin:0 2px}
.hm-leg i.k-line{height:4px;border:0;border-radius:2px}
.hm-leg b{font-weight:700}
.hm-tl[hidden],.hm-leg[hidden]{display:none!important}
.hm-tl{position:absolute;z-index:2;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--card) 94%,transparent);border:1px solid var(--line);border-radius:12px;padding:6px 12px}
.hm-tl button{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:var(--och);color:#fff;font:700 15px var(--fut)}
.hm-tl .yr{flex:none;font:700 clamp(18px,2vw,26px)/1 var(--fut);color:var(--och);min-width:5.6em}
.hm-tl .tr{flex:1;display:flex;flex-direction:column;gap:2px}
.hm-tl .ev{font-size:13.5px;line-height:1.3;min-height:1.3em;color:var(--ink)}
.hm-tl input{height:22px}
.hm-note{position:absolute;z-index:2;left:10px;bottom:10px;max-width:min(420px,70%);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:14px;line-height:1.35;box-shadow:0 6px 20px rgba(0,0,0,.18)}
.hm-note[hidden]{display:none}
.hm-note b{font-family:var(--fut);color:var(--och)}
.hm.tl .hm-note{bottom:76px}
@media(max-width:600px){.hm-leg{top:auto;bottom:10px;right:10px;max-width:60%;font-size:11px}.hm.tl .hm-leg{bottom:74px}.hm-tl .yr{min-width:4.8em}.hm-note{bottom:10px;max-width:calc(100% - 20px)}}
`;
document.head.append(css);

window.HMap = function (host, cfg) {
  terre();
  if (typeof cfg === 'string') cfg = HM[cfg];
  host.innerHTML = `<div class="hm${cfg.tl || cfg.views.some(v => v.tl) ? ' tl' : ''}"><svg><rect class="sea" x="-500" y="-500" width="3000" height="2040" fill="var(--hsea)"/>
    <use href="#hm-land" class="land"/><g class="ars" clip-path="url(#hm-clip)"></g><g class="rvs"></g><g class="ov"></g></svg>
    <div class="hm-ui"></div><div class="hm-leg"></div><div class="hm-tl" hidden><button aria-label="Avvia">▶</button><span class="yr"></span><div class="tr"><input type="range" aria-label="Linea del tempo"><span class="ev"></span></div></div><p class="hm-note" hidden></p></div>`;
  const root = host.firstChild, svg = root.querySelector('svg'), ars = svg.querySelector('.ars'), rvs = svg.querySelector('.rvs'), ov = svg.querySelector('.ov');
  const landEl = svg.querySelector('.land'), ui = root.querySelector('.hm-ui'), leg = root.querySelector('.hm-leg'), tlb = root.querySelector('.hm-tl'), note = root.querySelector('.hm-note');
  const rng = tlb.querySelector('input'), yrl = tlb.querySelector('.yr'), evl = tlb.querySelector('.ev'), play = tlb.querySelector('button');
  let V = null, vb = null, year = null, anim = 0, pa = 0, sel = -1; const uid = ++HMap.n;
  const views = cfg.views;
  ui.innerHTML = views.length > 1 ? views.map((v, i) => `<button data-v="${i}">${esc(v.label)}</button>`).join('') : '';
  const bbox = b => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (let i = 0; i <= 8; i++) for (const [lo, la] of [[b[0] + (b[2] - b[0]) * i / 8, b[1]], [b[0] + (b[2] - b[0]) * i / 8, b[3]], [b[0], b[1] + (b[3] - b[1]) * i / 8], [b[2], b[1] + (b[3] - b[1]) * i / 8]]) {
    const [x, y] = proj(lo, la); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return [x0, y0, x1 - x0, y1 - y0]; };
  const kk = () => { const w = svg.clientWidth || 1, h = svg.clientHeight || 1; return Math.min(w / vb[2], h / vb[3]); };
  function build(v) {
    sel = -1; note.hidden = true;
    ars.innerHTML = (v.areas || []).map((a, i) => {
      /* più pezzi della stessa area: un solo gruppo trasparente, con un bordo dello stesso colore che chiude le fessure */
      const body = `<g opacity="${a.o || .78}"${a.merge ? ` class="mg" stroke="${a.c}"` : ''}>` + (a.polys || [a.poly]).map(p => `<path d="${pathOf(p, true)}" fill="${a.c}"/>`).join('') + '</g>';
      return `<g class="ar" data-a="${i}"${a.sweep ? ` clip-path="url(#hmsw${uid}-${i})"` : ''}>${a.sweep ? `<clipPath id="hmsw${uid}-${i}"><rect x="-500" y="-500" height="3000" width="0"/></clipPath>` : ''}${body}</g>`; }).join('');
    rvs.innerHTML = (v.lakes || []).map(l => `<path class="lk" d="${pathOf(l, true)}"/>`).join('') + (v.rivers || []).map(r => `<path class="rv" d="${smooth(r.pts)}" stroke-width="${r.w || 1.6}"/>`).join('');
    leg.innerHTML = v.legend ? (v.legTitle ? `<b>${esc(v.legTitle)}</b>` : '') + v.legend.map(l => `<div><i class="k-${l.k || 'a'}" style="background:${l.c}"></i>${esc(l.t)}</div>`).join('') : '';
    leg.hidden = !v.legend;
    tlb.hidden = !v.tl; root.classList.toggle('tl', !!v.tl);
    if (v.tl) { rng.min = v.tl.min; rng.max = v.tl.max; rng.step = v.tl.step || 1; year = v.tl.start != null ? v.tl.start : v.tl.max; rng.value = year; } else year = null;
    ui.querySelectorAll('button').forEach((b, i) => b.dataset.v != null && b.setAttribute('aria-pressed', views[i] === v));
  }
  function apply() {
    if (!V) return;
    svg.querySelectorAll('.ar').forEach(p => { const a = V.areas[+p.dataset.a]; p.style.opacity = inT(a.t, year) ? 1 : 0; p.classList.toggle('sel', +p.dataset.a === sel); });
    (V.areas || []).forEach((a, i) => { if (!a.sweep) return; const r = svg.querySelector(`#hmsw${uid}-${i} rect`); if (!r) return;
      const S = a.sweep; let lon = S[S.length - 1][1];
      if (year != null) { if (year <= S[0][0]) lon = S[0][1]; else for (let j = 1; j < S.length; j++) if (year < S[j][0]) { const q = (year - S[j - 1][0]) / (S[j][0] - S[j - 1][0]); lon = S[j - 1][1] + (S[j][1] - S[j - 1][1]) * q; break; } }
      r.setAttribute('width', proj(lon, 36)[0] + 500); });
    if (V.tl) { yrl.textContent = yr(Math.round(year)); const ev = (V.tl.ev || []).filter(e => e[0] <= year).pop(); evl.textContent = ev ? ev[1] : ''; }
    draw();
  }
  /* testi, città e frecce: ridisegnati alla scala dello schermo */
  function draw() {
    if (!V || !vb) return; const k = kk(), u = 1 / k; let h = ''; landEl.setAttribute('stroke-width', 1.3 * u);
    for (const l of V.lines || []) { if (!inT(l.t, year)) continue;
      const d = smooth(l.pts), P = l.pts.map(p => proj(p[0], p[1])), a = P[P.length - 1], b = P[P.length - 2] || a;
      h += `<path class="ln" d="${d}" stroke="${l.c || '#2f7d3a'}" stroke-width="${(l.w || 2.6) * u}"${l.dash ? ` stroke-dasharray="${6 * u} ${4 * u}"` : ''}/>`;
      if (l.arrow !== false) { const ang = Math.atan2(a[1] - b[1], a[0] - b[0]), s = (l.w || 2.6) * 3.4 * u;
        h += `<path d="M${a[0] + Math.cos(ang) * s * .4},${a[1] + Math.sin(ang) * s * .4}L${a[0] - Math.cos(ang - .5) * s},${a[1] - Math.sin(ang - .5) * s}L${a[0] - Math.cos(ang + .5) * s},${a[1] - Math.sin(ang + .5) * s}Z" fill="${l.c || '#2f7d3a'}"/>`; }
      if (l.lab) { const m = l.lp ? proj(l.lp[0], l.lp[1]) : P[Math.floor(P.length / 2)]; h += `<text x="${m[0]}" y="${m[1] - 6 * u}" font-size="${11.5 * u}" stroke-width="${3 * u}" text-anchor="middle" style="fill:${l.c || '#2f7d3a'}">${esc(l.lab)}</text>`; }
    }
    for (const t of V.labels || []) { if (!inT(t.t, year)) continue; const [x, y] = proj(t.p[0], t.p[1]), fs = (t.s || 13) * u;
      h += `<text class="${t.k || ''}" x="${x}" y="${y}" font-size="${fs}" stroke-width="${3 * u}" text-anchor="middle"${t.r ? ` transform="rotate(${t.r} ${x} ${y})"` : ''}>${esc(t.n).split('\n').map((ln, i) => `<tspan x="${x}" dy="${i ? 1.1 * fs : 0}">${ln}</tspan>`).join('')}</text>`; }
    (V.points || []).forEach((p, i) => { if (!inT(p.t, year)) return; const [x, y] = proj(p.p[0], p.p[1]), r = (p.k === 'big' ? 6 : p.k === 'ring' ? 5 : 3.6) * u, fs = (p.s || 12) * u;
      const an = p.a || 'r', dx = an === 'l' ? -r - 4 * u : an === 'r' ? r + 4 * u : 0, dy = an === 't' ? -r - 5 * u : an === 'b' ? r + fs : fs * .35;
      h += `<g class="pt" data-p="${i}">` + (p.k === 'ring' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--hland)" stroke="${p.c || 'var(--hpt)'}" stroke-width="${2.4 * u}"/><circle cx="${x}" cy="${y}" r="${r * .38}" fill="${p.c || 'var(--hpt)'}"/>`
        : p.k === 'pin' ? `<path d="M${x},${y}c${-6 * u},${-8 * u} ${-8 * u},${-11 * u} ${-8 * u},${-15 * u}a${8 * u},${8 * u} 0 1 1 ${16 * u},0c0,${4 * u} ${-2 * u},${7 * u} ${-8 * u},${15 * u}z" fill="${p.c || '#c0281b'}" stroke="#fff" stroke-width="${1.5 * u}"/>`
        : p.k === 'tri' ? `<path d="M${x},${y - r * 1.3}L${x + r * 1.2},${y + r * .8}L${x - r * 1.2},${y + r * .8}Z" fill="${p.c || '#6b4a2f'}"/>`
        : `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.c || 'var(--hpt)'}" stroke="var(--hhalo)" stroke-width="${1.2 * u}"/>`)
        + `<circle cx="${x}" cy="${y}" r="${14 * u}" fill="transparent"/>`
        + (p.n ? `<text x="${x + dx}" y="${y + dy}" font-size="${fs}" stroke-width="${3 * u}" text-anchor="${an === 'l' ? 'end' : an === 'r' ? 'start' : 'middle'}"${p.b ? ' font-weight="700"' : ''}>${esc(p.n)}</text>` : '') + '</g>'; });
    ov.innerHTML = h;
  }
  function setVB(b) { vb = b; svg.setAttribute('viewBox', b.map(v => v.toFixed(3)).join(' ')); draw(); }
  function tween(to, dur = 1100) { cancelAnimationFrame(anim); if (!vb || dur === 0) { setVB(to); return; }
    const fr = vb.slice(), t0 = performance.now();
    const st = n => { const q = Math.min(1, (n - t0) / dur), e = q < .5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2; setVB(fr.map((v, i) => v + (to[i] - v) * e)); if (q < 1) anim = requestAnimationFrame(st); };
    anim = requestAnimationFrame(st); }
  function view(i, dur) { const v = views[i]; if (V !== v) { V = v; build(v); } stop(); tween(bbox(v.b), dur); apply(); }
  function stop() { cancelAnimationFrame(pa); pa = 0; play.textContent = '▶'; }
  play.onclick = e => { e.stopPropagation(); if (pa) { stop(); return; }
    if (!V.tl) return; if (+year >= +V.tl.max) year = +V.tl.min; play.textContent = '❚❚'; let last = performance.now(); const sp = (V.tl.max - V.tl.min) / (V.tl.dur || 12000);
    const st = n => { year = Math.min(+V.tl.max, year + (n - last) * sp); last = n; rng.value = year; apply(); if (year < V.tl.max) pa = requestAnimationFrame(st); else stop(); };
    pa = requestAnimationFrame(st); };
  rng.oninput = () => { stop(); year = +rng.value; apply(); };
  ui.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { e.stopPropagation(); view(+b.dataset.v); } });
  ui.insertAdjacentHTML('beforeend', '<button type="button" data-z=".625" aria-label="Avvicina">+</button><button type="button" data-z="1.6" aria-label="Allontana">−</button>');
  ui.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; e.stopPropagation(); const q = +b.dataset.z; tween([vb[0] + vb[2] * (1 - q) / 2, vb[1] + vb[3] * (1 - q) / 2, vb[2] * q, vb[3] * q], 320); });
  /* tocchi: aree e città mostrano una nota */
  let moved = false;
  svg.addEventListener('click', e => { if (moved) return; e.stopPropagation();
    const pg = e.target.closest('.pt');
    if (pg) { const p = V.points[+pg.dataset.p]; if (p.i || p.n) { note.innerHTML = `<b>${esc(p.n || '')}</b>${p.i ? ' · ' + esc(p.i) : ''}`; note.hidden = false; } return; }
    const ar = e.target.closest('.ar');
    if (ar) { sel = +ar.dataset.a; const a = V.areas[sel]; note.innerHTML = `<b>${esc(a.n)}</b>${a.i ? ' · ' + esc(a.i) : ''}`; note.hidden = false; apply(); return; }
    sel = -1; note.hidden = true; apply(); });
  /* trascina e zoom con la rotella o con due dita */
  const ptr = new Map(); let pd = 0;
  root.addEventListener('pointerdown', e => { if (e.target.closest('button,input,.hm-note')) return; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved = false; cancelAnimationFrame(anim); e.stopPropagation(); });
  root.addEventListener('pointermove', e => { if (!ptr.has(e.pointerId)) return; const [px, py] = ptr.get(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]);
    const k = kk();
    if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) zoomAt(pd / d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pd = d; moved = true; return; }
    const dx = e.clientX - px, dy = e.clientY - py; if (Math.abs(dx) + Math.abs(dy) > 2) moved = true; if (!moved) return;
    setVB([vb[0] - dx / k, vb[1] - dy / k, vb[2], vb[3]]); });
  const up = e => { ptr.delete(e.pointerId); if (ptr.size < 2) pd = 0; if (moved) { e.stopPropagation(); setTimeout(() => moved = false, 0); } };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
  root.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true);
  function zoomAt(f, cx, cy) { const r = svg.getBoundingClientRect(), k = kk(), w = r.width / k, h = r.height / k;
    const ox = vb[0] + vb[2] / 2 - w / 2, oy = vb[1] + vb[3] / 2 - h / 2, mx = ox + (cx - r.left) / k, my = oy + (cy - r.top) / k;
    setVB([mx - (mx - vb[0]) * f, my - (my - vb[1]) * f, vb[2] * f, vb[3] * f]); }
  root.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY); }, { passive: false });
  const ro = new ResizeObserver(() => draw()); ro.observe(root);
  return { enter: () => { const i = Math.max(0, views.indexOf(V)); V = null; view(i, 0); if (views[i].tl && views[i].tl.auto) setTimeout(() => play.click(), 900); },
    leave: stop, resize: draw };
};
HMap.n = 0;
}

;
/* Dati delle carte storiche (lon, lat). Le aree sono ritagliate sulla costa, quindi i contorni sul mare sono approssimativi di proposito. */
const HM = {};
{
const RIV = {
  po: [[7.1, 44.7], [7.7, 45.07], [8.5, 45.1], [9.2, 45.1], [9.9, 45.05], [10.6, 45.0], [11.3, 44.95], [12.0, 44.95], [12.45, 44.95]],
  arno: [[11.7, 43.87], [11.85, 43.7], [11.75, 43.55], [11.55, 43.65], [11.25, 43.77], [10.9, 43.72], [10.6, 43.68], [10.28, 43.68]],
  tevere: [[12.1, 43.78], [12.24, 43.45], [12.4, 43.1], [12.48, 42.8], [12.42, 42.5], [12.6, 42.25], [12.48, 41.9], [12.24, 41.74]],
  tigri: [[39.4, 38.5], [40.2, 37.9], [41.5, 37.3], [42.6, 36.9], [43.15, 36.35], [43.3, 35.5], [43.9, 34.6], [44.4, 33.3], [45.0, 32.6], [46.2, 31.6], [47.0, 31.0], [47.6, 30.4], [48.3, 30.0]],
  eufrate: [[38.6, 39.7], [38.6, 38.4], [38.0, 37.0], [38.3, 36.3], [39.0, 36.0], [40.1, 35.4], [41.0, 34.4], [42.4, 34.1], [43.6, 33.3], [44.3, 32.5], [45.1, 31.9], [45.7, 31.3], [46.4, 31.0], [47.2, 30.6], [47.6, 30.4]],
  nilo: [[32.9, 24.1], [32.65, 25.7], [31.6, 27.2], [30.8, 28.9], [31.25, 30.05], [31.0, 30.6], [30.4, 31.45]],
  nilo2: [[31.25, 30.05], [31.4, 30.7], [31.8, 31.5]],
  reno: [[8.6, 46.6], [9.6, 47.5], [8.6, 47.6], [7.6, 47.6], [7.6, 48.6], [8.3, 49.0], [8.5, 49.5], [8.3, 50.0], [7.6, 50.4], [7.0, 50.9], [6.6, 51.7], [5.9, 51.9], [4.3, 51.9]],
  danubio: [[8.2, 47.9], [10.0, 48.4], [11.4, 48.8], [12.1, 48.95], [13.4, 48.6], [15.0, 48.35], [16.4, 48.2], [17.9, 47.75], [18.9, 47.8], [18.9, 46.0], [19.0, 45.3], [20.4, 44.8], [22.5, 44.6], [23.0, 43.8], [25.0, 43.7], [27.0, 44.1], [28.0, 44.2], [28.2, 45.4], [29.6, 45.2]],
  giordano: [[35.62, 33.25], [35.6, 33.0], [35.6, 32.92]],
  giordano2: [[35.57, 32.7], [35.57, 32.5], [35.55, 32.3], [35.53, 32.1], [35.55, 31.9], [35.54, 31.79]]
};
const rv = (k, w) => ({ pts: RIV[k], w });

/* ---------- Etruria ---------- */
const etrCore = [[10.25, 43.75], [10.7, 43.72], [11.25, 43.77], [11.3, 43.87], [11.75, 43.95], [11.95, 43.75], [12.1, 43.5], [12.25, 43.2], [12.55, 43.1], [12.45, 42.75], [12.38, 42.45], [12.55, 42.2], [12.48, 41.9], [12.2, 41.73], [11.9, 41.6], [10.6, 42.2], [9.95, 43.0], [10.0, 43.75]];
const etrNord = [[9.6, 45.3], [10.2, 45.4], [10.8, 45.3], [11.6, 45.2], [12.4, 45.15], [12.7, 45.0], [12.6, 44.4], [12.75, 44.05], [12.4, 43.95], [11.75, 43.95], [11.3, 43.95], [11.0, 44.1], [10.3, 44.4], [9.9, 44.75], [9.6, 45.0]];
const etrSud = [[13.8, 41.25], [14.4, 41.3], [14.6, 41.0], [14.9, 40.75], [15.05, 40.55], [14.8, 40.4], [14.3, 40.5], [13.9, 40.85], [13.7, 41.15]];
const latini = [[12.2, 41.75], [12.5, 41.95], [12.85, 41.95], [13.2, 41.6], [13.0, 41.35], [12.6, 41.45], [12.35, 41.6]];
const veio = [[11.9, 41.95], [12.2, 42.25], [12.5, 42.2], [12.55, 41.95], [12.2, 41.75]];
const gkSud = [[13.9, 40.95], [14.1, 40.5], [14.8, 40.1], [15.4, 39.6], [15.6, 38.6], [15.4, 37.85], [16.2, 37.7], [17.4, 38.7], [17.4, 39.2], [17.0, 39.7], [17.3, 40.3], [18.1, 40.0], [18.7, 39.7], [18.9, 40.3], [18.3, 40.55], [17.6, 40.6], [17.2, 40.62], [16.85, 40.3], [16.55, 39.9], [16.95, 39.25], [16.55, 38.7], [16.2, 38.25], [16.0, 38.55], [16.05, 39.0], [15.85, 39.5], [15.55, 40.1], [15.2, 40.45], [14.8, 40.75], [14.35, 41.0], [14.0, 41.1]];
const gkSic = [[12.3, 38.25], [12.2, 37.5], [13.0, 37.0], [14.3, 36.55], [15.2, 36.55], [15.5, 37.2], [15.75, 38.3], [15.3, 38.35], [15.0, 38.0], [15.0, 37.5], [14.8, 37.25], [14.2, 37.35], [13.5, 37.6], [12.9, 37.8], [12.75, 38.1]];
const gkSar = [[8.3, 41.0], [8.0, 40.0], [8.2, 38.8], [9.1, 38.7], [9.8, 39.1], [9.75, 39.4], [9.3, 39.3], [8.9, 39.3], [8.7, 39.6], [8.75, 40.3], [8.6, 40.9]];
const LEGA = [['Volterra', 10.86, 43.40, 'l'], ['Arezzo', 11.88, 43.46, 'r'], ['Cortona', 11.99, 43.27, 'r'], ['Perugia', 12.39, 43.11, 'r'], ['Chiusi', 11.95, 43.02, 'l'], ['Volsinii (Orvieto)', 12.11, 42.72, 'r'], ['Vetulonia', 10.97, 42.86, 'l'], ['Populonia', 10.49, 42.99, 'l'], ['Roselle', 11.16, 42.83, 'r'], ['Vulci', 11.63, 42.42, 'l'], ['Tarquinia', 11.76, 42.25, 'l'], ['Cerveteri (Cere)', 12.10, 42.0, 'l'], ['Veio', 12.40, 42.02, 'r']]
  .map(([n, lo, la, a]) => ({ n, p: [lo, la], k: 'ring', a, i: 'Città della Lega etrusca (dodecapoli)' }));
const etrSeas = [{ n: 'Mar Tirreno', p: [11.2, 40.4], k: 'sea', s: 16 }, { n: 'Mar Adriatico', p: [14.7, 43.4], k: 'sea', s: 16, r: 38 }, { n: 'Mar Ligure', p: [8.8, 43.7], k: 'sea', s: 14 }, { n: 'Mar Ionio', p: [17.8, 38.4], k: 'sea', s: 14 }];
const etrPpl = [{ n: 'LIGURI', p: [9.0, 44.4], k: 'ppl', s: 11 }, { n: 'UMBRI', p: [12.95, 43.5], k: 'ppl', s: 11 }, { n: 'SABINI', p: [13.0, 42.35], k: 'ppl', s: 11 }, { n: 'SANNITI', p: [14.5, 41.6], k: 'ppl', s: 11 }, { n: 'VENETI', p: [11.9, 45.6], k: 'ppl', s: 11 }, { n: 'CELTI', p: [9.4, 45.8], k: 'ppl', s: 11 }];
const etrOther = [['Mantova', 10.79, 45.16, -650], ['Adria', 12.06, 45.05, -650], ['Spina', 12.18, 44.65, -600], ['Felsina (Bologna)', 11.34, 44.49, -650], ['Marzabotto', 11.21, 44.34, -550], ['Modena', 10.93, 44.65, -600], ['Parma', 10.33, 44.80, -600], ['Fiesole', 11.29, 43.81, -900], ['Capua', 14.21, 41.08, -700], ['Pompei', 14.49, 40.75, -600], ['Alalia', 9.52, 42.11, -565]]
  .map(([n, lo, la, t]) => ({ n, p: [lo, la], t: [t, -200], i: 'Città etrusca o sotto influenza etrusca' }));
const etruriaBase = (tl) => ({
  b: [7.6, 39.6, 16.4, 46.0],
  areas: [
    { n: 'Latini', i: 'il popolo del Lazio, di cui faceva parte Roma', c: '#e59ac0', poly: latini, t: tl ? [-1000, -340] : null },
    { n: 'Colonie greche e fenicie', i: 'città fondate sulle coste da Greci (Sud Italia, Sicilia orientale) e Fenici (Sicilia occidentale, Sardegna)', c: '#8f7fc0', polys: [gkSud, gkSic, gkSar], t: tl ? [-760, 3000] : null },
    { n: 'Espansione etrusca a nord', i: 'la Pianura Padana: Felsina, Spina, Adria, Mantova', c: '#d8cf9a', poly: etrNord, t: tl ? [-650, -390] : null },
    { n: 'Espansione etrusca a sud', i: 'la Campania: Capua, Pompei', c: '#d8cf9a', poly: etrSud, t: tl ? [-700, -423] : null },
    { n: 'Etruria', i: 'la terra degli Etruschi, tra Arno e Tevere', c: '#b8a93c', poly: etrCore, t: tl ? [-900, -280] : null },
    ...(tl ? [{ n: 'Roma', i: 'territorio romano', c: '#c0392b', poly: latini, t: [-340, 3000] },
      { n: 'Roma conquista Veio', i: 'nel 396 a.C. Roma conquista la vicina città etrusca di Veio', c: '#c0392b', poly: veio, t: [-396, 3000] },
      { n: 'L’Etruria diventa romana', i: 'verso il 280 a.C. quasi tutte le città etrusche sono alleate o suddite di Roma', c: '#c0392b', poly: etrCore, t: [-280, 3000] }] : [])
  ],
  rivers: [rv('po', 1.8), rv('arno', 1.5), rv('tevere', 1.6)],
  labels: [...etrSeas, ...etrPpl, { n: 'Po', p: [11.0, 45.05], s: 11, k: 'sea' }, { n: 'Arno', p: [10.9, 43.62], s: 10, k: 'sea' }, { n: 'Tevere', p: [12.72, 42.42], s: 10, k: 'sea' }, { n: 'ETRUSCHI', p: [11.3, 43.1], k: 'reg', s: 12 }],
  points: [...LEGA, ...etrOther.map(p => tl ? p : { ...p, t: null }), { n: 'Roma', p: [12.48, 41.9], k: 'big', a: 'b', b: 1, i: 'secondo la tradizione fondata nel 753 a.C.; per un secolo ebbe re etruschi' }, { n: 'Cuma', p: [14.05, 40.85], c: '#6a5aa8', a: 'l', i: 'colonia greca: qui nel 474 a.C. la flotta etrusca fu sconfitta' }],
  legend: [{ c: '#b8a93c', t: 'Etruria' }, { c: '#d8cf9a', t: 'Espansioni etrusche' }, { k: 'ring', c: 'var(--hpt)', t: 'Città della Lega etrusca' }, { k: 'dot', c: 'var(--hpt)', t: 'Altre città etrusche' }, { c: '#e59ac0', t: 'Latini' }, { c: '#8f7fc0', t: 'Colonie greche e fenicie' }, ...(tl ? [{ c: '#c0392b', t: 'Territorio romano' }] : [])]
});
/* gli anelli (zone costiere) diventano aree con buco */
const fixRings = v => v;

HM.etruria = { views: [fixRings({ label: 'Etruria', ...etruriaBase(true), tl: { min: -900, max: -270, start: -500, dur: 16000,
  ev: [[-900, '900 a.C.: nasce la civiltà etrusca (età villanoviana)'], [-760, '750 a.C. circa: i Greci fondano le prime colonie nel Sud'], [-700, 'VII secolo a.C.: gli Etruschi arrivano in Campania (Capua)'], [-650, 'VII-VI secolo a.C.: espansione nella Pianura Padana'], [-616, '616 a.C.: Tarquinio Prisco, re etrusco di Roma'], [-540, '540 a.C. circa: battaglia navale di Alalia'], [-509, '509 a.C.: cacciata dei re, nasce la Repubblica romana'], [-474, '474 a.C.: la flotta etrusca è sconfitta a Cuma'], [-423, '423 a.C. circa: i Sanniti conquistano Capua'], [-396, '396 a.C.: Roma conquista Veio'], [-390, '390 a.C. circa: i Celti (Galli) occupano la Pianura Padana'], [-340, 'IV secolo a.C.: Roma domina il Lazio'], [-280, '280 a.C. circa: l’Etruria è ormai romana']] } })] };

/* ---------- Grecia (città dalla carta originale) ---------- */
const GRK = [['Corcira (Corfù)', 19.92, 39.62, 'l'], ['Dodona', 20.79, 39.55], ['Larissa', 22.42, 39.64], ['Potidea', 23.33, 40.19], ['Torone', 23.90, 40.0], ['Skione', 23.44, 39.95, 'b'], ['Samotracia', 25.53, 40.48], ['Imbro', 25.85, 40.18, 'l'], ['Sestos', 26.4, 40.23, 't'], ['Lampsaco', 26.69, 40.35], ['Abydos', 26.40, 40.10, 'b'], ['Cizico', 27.89, 40.39], ['Mirina', 25.06, 39.88, 'b'], ['Asso', 26.34, 39.49], ['Mitilene', 26.55, 39.1], ['Focea', 26.75, 38.67], ['Chio', 26.13, 38.37, 'l'], ['Clazomene', 26.77, 38.36], ['Colofone', 27.15, 38.1], ['Efeso', 27.34, 37.94], ['Samo', 26.94, 37.69, 'l'], ['Mileto', 27.28, 37.53], ['Alicarnasso', 27.42, 37.04], ['Cnido', 27.37, 36.69, 'b'], ['Kameiros', 27.92, 36.33, 'l'], ['Lindos', 28.09, 36.09], ['Naupatto', 21.83, 38.39, 'l'], ['Delfi', 22.5, 38.48, 't'], ['Tebe', 23.32, 38.32, 't'], ['Calcide', 23.6, 38.46, 't'], ['Eretria', 23.79, 38.39], ['Megara', 23.35, 38.0, 'l'], ['Atene', 23.73, 37.98], ['Corinto', 22.88, 37.91, 'b'], ['Sicione', 22.71, 37.98, 'l'], ['Micene', 22.76, 37.73, 'l'], ['Argo', 22.73, 37.63, 'b'], ['Sparta', 22.43, 37.07], ['Pilo', 21.7, 36.91, 'l'], ['Citera', 22.99, 36.15], ['Andros', 24.83, 37.83], ['Delo', 25.27, 37.4], ['Paro', 25.15, 37.08, 'b']]
  .map(([n, lo, la, a]) => ({ n, p: [lo, la], a: a || 'r', c: 'var(--hpt)', s: 11.5 }));
const greciaV = { label: 'Grecia', b: [19.5, 35.9, 28.6, 41.0], areas: [], points: GRK, labels: [{ n: 'Mar Egeo', p: [25.0, 38.8], k: 'sea', s: 16 }, { n: 'Mar Ionio', p: [20.2, 37.4], k: 'sea', s: 15 }, { n: 'Asia Minore', p: [28.3, 38.9], k: 'ppl', s: 11 }] };

/* ---------- Mesopotamia ---------- */
const mesoV = { label: 'Mesopotamia', b: [28.5, 24.5, 56.5, 40.5],
  areas: [
    { n: 'Sumer', i: 'le prime città: Uruk, Ur, Eridu', c: '#d9a441', poly: [[45.5, 32.2], [46.6, 32.0], [47.6, 31.0], [48.2, 30.0], [47.0, 29.9], [46.0, 30.6], [45.2, 31.4], [45.0, 32.0]], t: [-3500, -2000] },
    { n: 'Accad', i: 'il primo impero, fondato da Sargon intorno al 2350 a.C.', c: '#c97b3a', poly: [[43.7, 33.8], [44.9, 33.9], [45.6, 32.9], [45.3, 32.1], [44.3, 32.3], [43.8, 33.0]], t: [-2350, -2150] },
    { n: 'Babilonia', i: 'regno di Hammurabi (XVIII secolo a.C.), poi impero neobabilonese', c: '#b8574a', poly: [[43.4, 34.3], [45.3, 34.0], [46.8, 32.6], [48.3, 30.2], [47.4, 29.6], [45.6, 30.6], [44.2, 31.8], [43.2, 33.2]], t: [-1900, -539] },
    { n: 'Mitanni', i: 'regno nell’alta Mesopotamia', c: '#8f9a5a', poly: [[38.0, 37.5], [41.8, 37.6], [42.5, 36.5], [41.5, 35.5], [39.5, 35.6], [38.2, 36.4]], t: [-1550, -1260] },
    { n: 'Assiria', i: 'impero con capitali Assur e Ninive', c: '#7a5aa8', poly: [[42.4, 37.2], [44.3, 37.3], [45.0, 36.0], [44.5, 35.0], [43.5, 34.6], [42.6, 35.4], [41.8, 36.3]], t: [-1350, -609] }
  ],
  rivers: [rv('tigri', 2), rv('eufrate', 2), rv('nilo', 2), rv('nilo2', 1.4)],
  points: [['Ninive', 43.15, 36.36], ['Assur', 43.26, 35.46, 'l'], ['Babilonia', 44.42, 32.54, 'l'], ['Uruk', 45.64, 31.32], ['Ur', 46.10, 30.96], ['Eridu', 46.10, 30.82, 'l']].map(([n, lo, la, a]) => ({ n, p: [lo, la], c: '#d62b1f', a: a || 'r', s: 13, b: 1 })),
  labels: [{ n: 'Mare\nMediterraneo', p: [31.0, 33.6], k: 'sea', s: 16 }, { n: 'Mar Caspio', p: [51.0, 38.6], k: 'sea', s: 13 }, { n: 'Golfo Persico', p: [50.8, 27.6], k: 'sea', s: 13 }, { n: 'Mar Rosso', p: [36.5, 25.2], k: 'sea', s: 12 }, { n: 'Fenici', p: [35.9, 34.4], k: 'ppl', s: 12 }, { n: 'Egizi', p: [30.0, 28.0], k: 'ppl', s: 12 }, { n: 'Persiani', p: [52.0, 32.2], k: 'ppl', s: 12 }, { n: 'Tigri', p: [44.6, 34.4], s: 11, k: 'sea' }, { n: 'Eufrate', p: [41.0, 33.9], s: 11, k: 'sea' }, { n: 'SUMER', p: [46.4, 30.4], k: 'reg', s: 12, t: [-3500, -2000] }, { n: 'BABILONIA', p: [44.6, 31.4], k: 'reg', s: 12, t: [-1900, -539] }, { n: 'ASSIRIA', p: [44.8, 36.6], k: 'reg', s: 12, t: [-1350, -609] }, { n: 'ACCAD', p: [43.6, 33.6], k: 'reg', s: 11, t: [-2350, -2150] }, { n: 'MITANNI', p: [39.8, 36.8], k: 'reg', s: 11, t: [-1550, -1260] }],
  legend: [{ c: '#d9a441', t: 'Sumeri' }, { c: '#c97b3a', t: 'Accadi' }, { c: '#b8574a', t: 'Babilonesi' }, { c: '#8f9a5a', t: 'Mitanni' }, { c: '#7a5aa8', t: 'Assiri' }],
  tl: { min: -3500, max: -500, start: -1800, step: 10, dur: 18000, ev: [[-3500, '3500 a.C. circa: nascono le prime città dei Sumeri'], [-3200, '3200 a.C. circa: a Uruk nasce la scrittura cuneiforme'], [-2350, '2350 a.C. circa: Sargon fonda l’impero di Accad'], [-1750, '1750 a.C. circa: il re Hammurabi e il suo codice di leggi'], [-1550, '1550 a.C. circa: il regno di Mitanni'], [-1350, '1350 a.C. circa: l’Assiria diventa una grande potenza'], [-700, '700 a.C. circa: Ninive capitale dell’impero assiro'], [-612, '612 a.C.: cade Ninive'], [-539, '539 a.C.: il persiano Ciro conquista Babilonia']] } };
HM.tre = { views: [fixRings({ label: 'Etruria', ...etruriaBase(false) }), greciaV, mesoV] };

/* ---------- Colonie greche ---------- */
const coloV = { label: 'Colonie greche', b: [-2, 29.5, 42, 47.8],
  areas: [
    { n: 'Zone di influenza greca', i: 'coste dove sorgevano colonie e scali greci', c: '#e8dc4a', o: .9, polys: [
      [[3.0, 42.6], [3.4, 41.7], [2.8, 41.6], [2.6, 42.3]], [[3.5, 43.0], [5.0, 43.15], [7.6, 43.7], [7.9, 44.0], [5.5, 43.6], [3.8, 43.6]], [[8.7, 42.0], [9.6, 42.0], [9.6, 42.6], [9.3, 42.7]],
      [[14.0, 41.1], [14.6, 40.4], [15.4, 40.0], [16.1, 38.7], [15.6, 37.9], [16.6, 37.9], [17.2, 39.0], [16.6, 39.7], [17.2, 40.5], [18.5, 40.2], [18.6, 40.6], [17.0, 40.9], [16.2, 40.2], [16.4, 39.4], [15.9, 39.3], [15.4, 40.5], [14.4, 41.2]],
      [[12.5, 37.6], [13.6, 37.0], [15.1, 36.6], [15.4, 37.3], [15.7, 38.3], [15.1, 38.0], [13.8, 37.5], [12.6, 37.9]],
      [[19.5, 30.5], [20.0, 32.4], [21.5, 33.0], [23.5, 32.8], [24.8, 31.8], [23.5, 31.8], [21.5, 32.3], [20.6, 31.7], [20.0, 30.5]],
      [[26.0, 41.5], [29.2, 41.5], [28.4, 42.9], [28.8, 44.4], [29.8, 45.4], [31.0, 46.7], [33.3, 46.2], [33.0, 45.0], [35.0, 44.6], [36.6, 45.4], [38.5, 47.0], [39.5, 47.4], [37.0, 47.6], [34.5, 46.8], [32.5, 47.0], [30.5, 47.0], [28.6, 45.0], [27.5, 43.5], [27.8, 42.3], [26.0, 42.0]],
      [[29.5, 41.3], [31.5, 41.5], [34.0, 42.2], [36.0, 41.8], [38.0, 41.2], [41.6, 41.6], [41.4, 40.9], [37.5, 40.8], [35.0, 41.3], [31.5, 41.0], [29.5, 40.8]],
      [[28.5, 36.8], [30.8, 36.6], [33.0, 36.1], [35.5, 36.6], [35.9, 36.0], [34.0, 35.9], [31.0, 36.3], [28.8, 36.4]], [[32.2, 35.3], [34.6, 35.7], [34.0, 34.6], [32.4, 34.6]],
      [[29.5, 31.4], [31.3, 31.6], [31.6, 30.8], [30.5, 30.6]]] },
    { n: 'Territori greci prima dell’VIII secolo a.C.', i: 'la Grecia, le isole dell’Egeo e la costa dell’Asia Minore', c: '#4f9a4a', o: .85, poly: [[19.5, 41.0], [23.0, 41.2], [26.5, 41.0], [27.5, 39.5], [28.3, 37.0], [27.0, 36.2], [26.6, 34.8], [23.2, 34.8], [21.0, 36.5], [19.3, 39.5]] }
  ],
  rivers: [{ pts: [[8.2, 47.9], [11.4, 48.8], [16.4, 48.2], [18.9, 46.0], [20.4, 44.8], [22.5, 44.6], [25.0, 43.7], [28.0, 44.2], [28.2, 45.4], [29.6, 45.2]], w: 1.4 }, rv('nilo', 1.6)],
  lines: [
    { pts: [[22.4, 38.2], [20.2, 38.6], [17.8, 38.6], [15.65, 38.2], [14.6, 39.8], [12.6, 40.9], [10.2, 42.6], [8.8, 43.6], [6.5, 43.1], [4.0, 42.9], [3.3, 42.3]] },
    { pts: [[22.6, 36.6], [21.8, 34.8], [21.3, 33.2]] },
    { pts: [[25.4, 38.2], [26.0, 40.0], [28.9, 41.1], [29.6, 42.0], [30.6, 44.2], [31.6, 46.2]] },
    { pts: [[29.4, 41.5], [32.5, 42.6], [35.2, 42.4], [39.3, 41.5]] },
    { pts: [[26.2, 36.8], [29.5, 35.9], [32.8, 35.0], [35.2, 34.2]] }],
  points: [['Emporion', 3.12, 42.13, 'l'], ['Marsiglia', 5.37, 43.3, 't'], ['Nizza', 7.27, 43.7], ['Alalia', 9.52, 42.11, 'r'], ['Cuma', 14.05, 40.85, 'l'], ['Napoli', 14.25, 40.85, 'r'], ['Paestum', 15.0, 40.42], ['Taranto', 17.24, 40.47, 't'], ['Sibari', 16.49, 39.72], ['Crotone', 17.13, 39.08], ['Reggio', 15.65, 38.11, 'r'], ['Messina', 15.55, 38.19, 't'], ['Siracusa', 15.29, 37.07, 'b'], ['Agrigento', 13.58, 37.31, 'l'], ['Corinto', 22.88, 37.91, 'l'], ['Sparta', 22.43, 37.07, 'l'], ['Atene', 23.73, 37.98], ['Mileto', 27.28, 37.53], ['Efeso', 27.34, 37.94], ['Smirne', 27.14, 38.42], ['Bisanzio', 28.98, 41.01, 't'], ['Calcedonia', 29.03, 40.98, 'r'], ['Odessos (Varna)', 27.92, 43.21, 'l'], ['Olbia', 31.9, 46.69, 't'], ['Tanais', 39.3, 47.27, 'l'], ['Sinope', 35.15, 42.03, 't'], ['Trapezunte', 39.72, 41.0, 'b'], ['Cirene', 21.86, 32.82, 't'], ['Barca', 20.9, 32.5, 'b'], ['Euhesperides', 20.07, 32.12, 'l'], ['Naucrati', 30.6, 30.9, 'b']]
    .map(([n, lo, la, a]) => ({ n, p: [lo, la], c: '#d0457a', a: a || 'r', s: 11.5, i: 'colonia greca' })),
  labels: [{ n: 'Mar Mediterraneo', p: [16.5, 34.6], k: 'sea', s: 16 }, { n: 'Mar Nero', p: [34.2, 43.4], k: 'sea', s: 15 }, { n: 'Mar Egeo', p: [25.3, 38.9], k: 'sea', s: 11 }, { n: 'etruschi e italici', p: [12.8, 43.4], k: 'ppl', s: 11 }, { n: 'illiri', p: [18.8, 43.3], k: 'ppl', s: 11 }, { n: 'cartaginesi', p: [8.0, 35.0], k: 'ppl', s: 12 }, { n: 'Fenicia', p: [36.6, 34.6], k: 'ppl', s: 11 }, { n: 'Egitto', p: [30.5, 28.0], k: 'ppl', s: 12 }, { n: 'Danubio', p: [24.5, 44.2], k: 'sea', s: 10 }],
  legend: [{ c: '#4f9a4a', t: 'Territori greci prima dell’VIII secolo a.C.' }, { c: '#e8dc4a', t: 'Zone di influenza greca' }, { k: 'dot', c: '#d0457a', t: 'Colonie greche' }, { k: 'line', c: '#2f7d3a', t: 'Rotte della colonizzazione' }] };

const celtiV = { label: 'Celti', b: [6.4, 43.2, 14.4, 46.8],
  areas: [
    { n: 'Popoli celtici (Galli)', i: 'si stabilirono nella Pianura Padana dal V-IV secolo a.C.', c: '#86c27c', o: .8, poly: [[6.8, 45.0], [6.9, 45.9], [7.6, 46.1], [8.6, 46.4], [9.6, 46.4], [10.0, 45.9], [10.6, 45.9], [10.9, 45.5], [11.1, 45.2], [11.6, 45.0], [12.3, 44.85], [12.35, 44.2], [12.6, 44.0], [13.3, 43.7], [13.6, 43.45], [12.9, 43.4], [12.3, 43.65], [11.5, 44.1], [10.5, 44.35], [9.5, 44.75], [8.6, 44.75], [8.0, 44.85], [7.4, 44.55]] },
    { n: 'Carni', i: 'popolo celtico delle Alpi orientali (oggi Carnia, in Friuli)', c: '#86c27c', o: .8, poly: [[12.4, 46.6], [13.7, 46.6], [13.9, 46.0], [13.6, 45.75], [12.9, 45.85], [12.4, 46.2]] }],
  rivers: [rv('po', 2), { pts: [[7.2, 45.8], [7.6, 45.6], [7.9, 45.2], [8.0, 45.15]], w: 1.2 }, { pts: [[9.5, 46.1], [9.4, 45.8], [9.5, 45.4], [9.7, 45.1]], w: 1.2 }],
  labels: [['Insubri', 9.1, 45.65], ['Salassi', 7.55, 45.65], ['Vertamocori', 8.45, 45.38], ['Taurini', 7.45, 45.0], ['Marici', 8.8, 45.05], ['Cenomani', 10.3, 45.4], ['Lingoni', 11.9, 44.62], ['Boi', 11.25, 44.42], ['Senoni', 12.9, 43.8], ['Carni', 13.15, 46.25]].map(([n, lo, la]) => ({ n, p: [lo, la], k: 'big', s: 14 }))
    .concat([{ n: 'VENETI', p: [12.0, 45.55], k: 'ppl', s: 11 }, { n: 'LIGURI', p: [8.4, 44.3], k: 'ppl', s: 11 }, { n: 'RETI', p: [11.0, 46.5], k: 'ppl', s: 11 }, { n: 'ETRUSCHI', p: [11.0, 43.6], k: 'ppl', s: 11 }, { n: 'Mar Adriatico', p: [13.6, 44.6], k: 'sea', s: 14, r: 40 }, { n: 'Mar Ligure', p: [8.6, 43.7], k: 'sea', s: 13 }, { n: 'Po', p: [10.2, 45.1], k: 'sea', s: 11 }]),
  points: [{ n: 'Torino', p: [7.69, 45.07], a: 'b', c: '#b23f1c', i: 'qui vivevano i Taurini; poi sorse la colonia romana Augusta Taurinorum' }],
  legend: [{ c: '#86c27c', t: 'Popoli celtici' }] };
HM.popoli = { views: [coloV, fixRings({ label: 'Etruschi', ...etruriaBase(false) }), celtiV] };

/* ---------- Impero romano: le tappe ---------- */
const R = {
  lazio: [[12.1, 41.9], [12.6, 42.1], [13.0, 41.9], [13.2, 41.5], [12.6, 41.4], [12.2, 41.6]],
  italia: [[10.2, 43.9], [11.3, 44.1], [12.4, 44.1], [12.7, 43.95], [13.8, 43.3], [15.0, 42.2], [16.0, 41.9], [18.6, 40.6], [18.6, 39.8], [17.0, 39.0], [16.6, 37.9], [15.68, 37.95], [15.65, 38.25], [15.75, 38.6], [15.6, 39.3], [14.8, 40.2], [13.7, 41.0], [12.5, 41.5], [11.5, 42.2], [10.4, 42.9], [10.1, 43.5]],
  sicilia: [[12.2, 38.3], [15.6, 38.4], [15.3, 36.5], [12.2, 37.4]],
  sardcors: [[8.0, 43.1], [9.8, 43.1], [9.9, 38.7], [8.1, 38.7]],
  hispEst: [[3.3, 42.4], [1.0, 41.5], [0.4, 40.5], [-0.4, 39.5], [-0.6, 38.3], [-1.6, 37.3], [-5.3, 36.0], [-6.3, 37.3], [-4.5, 38.0], [-2.5, 38.6], [-1.5, 39.8], [-0.9, 41.0], [0.7, 42.2], [2.0, 42.6]],
  cisalpina: [[6.8, 45.0], [7.0, 45.9], [8.5, 46.3], [10.5, 46.4], [12.3, 46.4], [13.7, 45.8], [13.0, 45.3], [12.4, 44.4], [12.4, 44.1], [11.3, 44.1], [10.2, 43.95], [8.0, 43.8], [7.5, 43.78]],
  africa: [[8.6, 37.0], [11.2, 37.3], [11.1, 36.0], [10.6, 35.2], [10.2, 34.8], [8.4, 35.2]],
  grecia: [[19.3, 42.0], [21.5, 42.2], [24.0, 41.6], [26.0, 41.0], [24.5, 40.3], [24.0, 36.3], [21.6, 36.4], [20.0, 38.5], [19.2, 40.2]],
  asia: [[26.2, 40.4], [29.0, 40.2], [30.5, 39.0], [30.8, 37.5], [29.5, 36.6], [27.2, 36.6], [26.2, 38.0]],
  narbonense: [[1.9, 43.4], [2.5, 44.0], [4.3, 44.3], [5.5, 45.3], [6.3, 46.2], [7.0, 45.9], [6.9, 44.9], [7.6, 43.8], [6.0, 43.0], [3.0, 42.3]],
  illirico: [[13.6, 45.7], [15.0, 45.5], [17.5, 44.3], [19.5, 42.5], [19.3, 42.0], [18.5, 42.4], [16.5, 43.4], [15.0, 44.6]],
  cirenaica: [[19.0, 30.6], [20.5, 32.8], [23.5, 32.8], [25.0, 31.6], [24.0, 30.0], [20.0, 30.0]],
  creta: [[23.4, 35.7], [26.4, 35.4], [26.4, 34.8], [23.4, 35.0]],
  gallia: [[-1.8, 43.4], [-1.5, 46.2], [-4.8, 48.3], [-1.6, 49.7], [1.6, 50.9], [4.2, 51.4], [6.0, 51.9], [7.0, 50.9], [8.2, 49.0], [7.6, 47.6], [6.3, 46.2], [5.5, 45.3], [4.3, 44.3], [2.5, 44.0], [1.9, 43.4], [0.0, 43.0]],
  siria: [[35.8, 36.8], [37.5, 36.9], [38.5, 35.5], [38.3, 33.5], [36.5, 33.0], [35.7, 33.3], [35.8, 34.8]],
  ponto: [[29.0, 40.2], [29.8, 41.2], [32.5, 42.0], [35.5, 42.1], [38.0, 41.0], [36.5, 40.2], [33.0, 40.5], [30.5, 40.0]],
  cilicia: [[32.0, 36.5], [33.5, 37.2], [35.5, 37.3], [36.3, 36.8], [36.0, 36.2], [34.2, 36.2], [32.5, 36.1]],
  cipro: [[32.2, 35.2], [33.0, 35.4], [34.6, 35.7], [34.1, 35.0], [33.0, 34.6], [32.3, 34.7]],
  tripolitania: [[11.1, 33.3], [12.5, 33.0], [15.2, 32.6], [19.0, 30.6], [19.0, 29.8], [15.0, 30.6], [11.5, 31.5], [10.2, 32.5]],
  numidia: [[6.0, 37.0], [8.6, 37.0], [8.4, 35.2], [6.5, 35.0], [5.5, 36.2]],
  egitto: [[25.0, 31.6], [29.5, 31.3], [32.3, 31.3], [34.2, 31.3], [34.9, 29.5], [33.6, 27.5], [34.5, 26.0], [35.5, 24.0], [32.5, 23.8], [30.5, 25.5], [28.5, 27.5], [25.5, 29.5]],
  hispania: [[-9.5, 43.9], [-1.8, 43.5], [3.4, 42.5], [0.6, 40.3], [-0.6, 38.3], [-2.0, 36.6], [-5.4, 35.9], [-6.4, 36.6], [-7.4, 37.1], [-9.0, 36.9], [-9.6, 38.7], [-8.9, 41.8]],
  alpi: [[6.9, 45.9], [7.6, 47.6], [8.6, 47.7], [10.5, 48.8], [12.0, 48.9], [13.5, 48.6], [15.5, 48.3], [16.9, 48.2], [18.0, 47.8], [18.9, 47.7], [18.9, 46.0], [19.5, 45.2], [20.3, 44.8], [19.0, 44.3], [16.0, 45.2], [14.0, 45.7], [13.6, 46.4], [12.3, 46.6], [10.5, 46.5], [8.5, 46.4]],
  mesia: [[20.3, 44.8], [22.5, 44.6], [24.5, 43.7], [26.5, 44.1], [28.6, 44.5], [28.4, 43.1], [26.5, 43.0], [23.0, 42.5], [21.0, 42.3], [19.5, 42.5], [19.3, 44.0]],
  galazia: [[30.5, 40.0], [33.0, 40.6], [36.5, 40.2], [35.5, 38.0], [32.5, 37.3], [30.8, 37.5], [30.6, 39.0]],
  giudea: [[34.2, 31.3], [35.0, 33.1], [35.9, 33.2], [35.6, 31.0], [35.0, 30.5], [34.4, 31.0]],
  britannia: [[-5.9, 50.0], [-3.0, 50.5], [1.5, 51.2], [1.8, 52.8], [0.0, 53.6], [-1.5, 55.0], [-3.0, 55.1], [-3.4, 54.4], [-3.2, 53.4], [-4.8, 52.9], [-5.4, 51.6]],
  mauretania: [[-6.0, 35.9], [-2.0, 35.2], [1.0, 36.6], [5.5, 36.9], [6.0, 37.0], [5.5, 35.6], [1.0, 35.0], [-2.0, 34.0], [-6.0, 33.8], [-7.0, 34.5]],
  tracia: [[22.5, 41.7], [24.0, 41.4], [26.0, 41.0], [28.0, 41.0], [29.1, 41.2], [28.0, 42.0], [28.4, 43.0], [26.5, 43.0], [24.0, 42.5], [23.0, 42.2]],
  cappadocia: [[35.5, 38.0], [36.5, 40.2], [38.0, 41.0], [40.0, 41.0], [40.5, 39.0], [38.5, 37.8], [36.3, 37.3]],
  licia: [[28.6, 37.0], [30.8, 37.5], [32.0, 36.5], [30.0, 36.2], [29.0, 36.4]],
  dacia: [[21.0, 44.8], [22.2, 46.6], [23.8, 47.6], [25.5, 47.4], [26.2, 46.0], [25.8, 45.0], [24.5, 44.5], [22.5, 44.6]],
  arabia: [[34.9, 29.5], [35.0, 30.5], [35.6, 31.0], [36.3, 32.6], [37.5, 32.5], [37.5, 30.8], [36.2, 28.0], [35.1, 28.0]],
  oriente: [[38.5, 37.8], [40.5, 39.0], [40.0, 41.0], [43.5, 41.2], [45.5, 40.0], [45.8, 38.6], [45.2, 36.0], [46.5, 33.5], [48.0, 30.0], [46.5, 30.5], [44.0, 32.5], [41.0, 34.4], [38.5, 35.5], [38.0, 36.8]]
};
const STAGES = [
  ['Prima del 264 a.C.', '#7d1f14', -500, ['lazio']], ['', '#7d1f14', -270, ['italia']],
  ['264-133 a.C.', '#a2321f', -241, ['sicilia']], ['', '#a2321f', -238, ['sardcors']], ['', '#a2321f', -201, ['hispEst']], ['', '#a2321f', -191, ['cisalpina']], ['', '#a2321f', -146, ['africa', 'grecia']], ['', '#a2321f', -133, ['asia']],
  ['133-44 a.C.', '#c6492c', -121, ['narbonense']], ['', '#c6492c', -74, ['cirenaica', 'creta']], ['', '#c6492c', -64, ['siria', 'ponto', 'cilicia']], ['', '#c6492c', -58, ['cipro']], ['', '#c6492c', -50, ['gallia', 'illirico']], ['', '#c6492c', -46, ['numidia', 'tripolitania']],
  ['44 a.C. - 14 d.C.', '#df7a4e', -30, ['egitto']], ['', '#df7a4e', -25, ['galazia']], ['', '#df7a4e', -19, ['hispania']], ['', '#df7a4e', -15, ['alpi']], ['', '#df7a4e', 6, ['mesia', 'giudea']],
  ['14-117 d.C.', '#efa877', 17, ['cappadocia']], ['', '#efa877', 40, ['mauretania']], ['', '#efa877', 43, ['britannia', 'licia']], ['', '#efa877', 46, ['tracia']], ['', '#efa877', 106, ['dacia', 'arabia']], ['', '#efa877', 115, ['oriente']]];
const ALLR = Object.keys(R).map(k => R[k]);
/* il confine dell'impero come un'unica linea: le coste vengono dalla carta */
const EMP_N = [[-5.0, 55.0], [-2.5, 55.1], [-1.5, 55.3], [2.0, 55.0], [4.5, 53.0], [6.0, 51.9], [7.0, 50.9], [7.6, 50.3], [8.6, 50.2], [9.0, 49.5], [9.6, 48.9], [10.6, 48.9], [12.0, 48.95], [13.4, 48.6], [15.0, 48.35], [16.4, 48.2], [17.9, 47.75], [18.9, 47.8], [19.0, 46.0], [19.0, 45.3], [20.4, 44.8]];
const EMP_DAC = [[21.0, 45.5], [22.2, 47.2], [23.8, 47.8], [25.5, 47.5], [26.2, 46.0], [26.0, 45.0]];
const EMP_E117 = [[27.0, 44.1], [28.0, 44.2], [28.2, 45.4], [29.6, 45.2], [31.5, 43.5], [38.0, 43.2], [41.5, 41.8], [44.5, 41.2], [46.5, 39.5], [45.5, 38.5], [45.5, 36.0], [46.5, 34.0], [47.5, 31.5], [48.6, 29.9], [46.5, 30.0], [44.5, 31.0], [42.0, 32.5], [39.0, 32.0], [38.0, 30.0]];
const EMP_E3 = [[22.5, 44.6], [25.0, 43.7], [27.0, 44.1], [28.0, 44.2], [28.2, 45.4], [29.6, 45.2], [31.5, 43.5], [38.0, 43.2], [41.5, 41.8], [41.0, 40.5], [43.0, 38.5], [42.5, 37.2], [41.5, 36.0], [40.5, 35.2], [38.8, 34.6], [38.3, 32.0], [38.0, 30.0]];
const EMP_S = [[37.5, 28.0], [36.0, 27.0], [34.0, 26.0], [33.5, 24.0], [33.0, 22.5], [31.5, 22.5], [30.0, 24.5], [27.0, 27.5], [25.0, 29.0], [23.0, 30.0], [20.0, 30.0], [19.0, 29.5], [15.0, 30.5], [13.0, 30.0], [11.0, 31.0], [10.0, 32.0], [9.0, 33.0], [8.0, 34.0], [6.0, 34.6], [4.0, 35.3], [1.0, 35.0], [-2.0, 34.3], [-4.5, 33.6], [-6.5, 33.8], [-7.5, 34.2], [-10.0, 35.0], [-10.5, 37.0], [-10.5, 44.5], [-6.0, 48.5], [-6.0, 50.0], [-5.6, 51.6], [-5.3, 52.3], [-4.8, 53.6], [-5.2, 54.5]];
const EMP117 = [...EMP_N, ...EMP_DAC, ...EMP_E117, ...EMP_S], EMP3 = [...EMP_N, ...EMP_DAC, ...EMP_E3, ...EMP_S];
const empireArea = (c, n, i, o, P) => ({ n: n || 'Impero romano nel 117 d.C.', i: i || 'alla sua massima estensione, con l’imperatore Traiano', c, o: o || .85, poly: P || EMP117 });
const PROV = [['Britannia', -1.5, 52.4], ['Belgica', 4.2, 50.0], ['Germania Superior', 7.9, 48.6], ['Lugdunensis', 0.8, 47.7], ['Aquitania', -0.2, 44.9], ['Narbonensis', 4.6, 43.8], ['Raetia', 10.6, 47.7], ['Noricum', 14.0, 47.4], ['Pannonia', 18.0, 46.6], ['Dacia', 24.0, 46.0], ['Moesia', 24.5, 43.9], ['Dalmatia', 17.2, 43.9], ['Italia', 12.9, 42.7], ['Corsica', 9.1, 42.2], ['Sardinia', 9.0, 40.0], ['Sicilia', 14.1, 37.5], ['Tarraconensis', -2.0, 41.8], ['Lusitania', -7.6, 39.6], ['Baetica', -5.0, 37.4], ['Mauretania', -2.5, 34.6], ['Africa', 9.5, 35.6], ['Macedonia', 22.2, 40.8], ['Epirus', 20.6, 39.4], ['Achaia', 22.3, 37.6], ['Thracia', 25.8, 42.0], ['Asia', 28.4, 38.3], ['Bithynia et Pontus', 32.6, 41.3], ['Galatia', 33.2, 39.3], ['Cappadocia', 37.4, 39.2], ['Lycia', 30.0, 36.8], ['Cilicia', 34.6, 36.9], ['Armenia', 42.5, 40.0], ['Syria', 37.2, 34.8], ['Cyprus', 33.2, 35.1], ['Iudaea', 35.1, 31.6], ['Arabia Petraea', 36.4, 30.1], ['Mesopotamia', 41.4, 35.8], ['Assyria', 44.6, 34.0], ['Aegyptus', 30.5, 27.0], ['Cyrenaica', 22.0, 31.3]];
const seasLat = [{ n: 'Mare Internum', p: [18.0, 34.4], k: 'sea', s: 16 }, { n: 'Pontus Euxinus', p: [34.4, 43.3], k: 'sea', s: 14 }, { n: 'Oceanus Atlanticus', p: [-8.0, 46.5], k: 'sea', s: 14 }, { n: 'Mare Germanicum', p: [4.0, 55.2], k: 'sea', s: 13 }];
let lastName = '';
HM.impero = { views: [{ label: 'L’impero cresce', b: [-11, 20.5, 50, 57],
  areas: STAGES.map(([n, c, y, ks]) => { if (n) lastName = n; return { n: 'Conquiste ' + lastName, i: 'territori entrati sotto il controllo di Roma dal ' + (y < 0 ? -y + ' a.C.' : y + ' d.C.'), c, o: 1, merge: 1, polys: ks.map(k => R[k]), t: [y, 3000] }; }).reverse(),
  rivers: [rv('reno', 1.4), rv('danubio', 1.6), rv('nilo', 1.6), rv('tigri', 1.4), rv('eufrate', 1.4)],
  labels: [...seasLat, ...PROV.map(([n, lo, la]) => ({ n, p: [lo, la], s: 11, t: [117, 3000], k: 'reg' }))],
  points: [{ n: 'Roma', p: [12.48, 41.9], k: 'big', a: 'r', b: 1, s: 14, i: 'la capitale' }],
  legend: STAGES.filter(s => s[0]).map(s => ({ c: s[1], t: s[0] })),
  tl: { min: -500, max: 117, start: 117, dur: 18000, ev: [[-500, '500 a.C.: Roma è una piccola repubblica nel Lazio'], [-270, '270 a.C.: Roma controlla l’Italia peninsulare'], [-241, '241 a.C.: la Sicilia, prima provincia'], [-238, '238 a.C.: Sardegna e Corsica'], [-201, '201 a.C.: vittoria su Annibale, la Spagna orientale'], [-191, '191 a.C.: la Gallia Cisalpina (Pianura Padana)'], [-146, '146 a.C.: distrutte Cartagine e Corinto: Africa e Grecia'], [-133, '133 a.C.: la provincia d’Asia'], [-121, '121 a.C.: la Gallia meridionale'], [-64, '64 a.C.: Pompeo in Siria'], [-50, '50 a.C.: Cesare ha conquistato la Gallia'], [-30, '30 a.C.: l’Egitto di Cleopatra'], [-19, '19 a.C.: tutta la Spagna'], [6, 'Augusto porta i confini al Reno e al Danubio'], [43, '43 d.C.: la Britannia'], [106, '106 d.C.: Traiano conquista la Dacia'], [117, '117 d.C.: massima estensione, con l’imperatore Traiano']] } }] };

/* ---------- Strade ---------- */
const ROADS = [['Via Appia', [[12.48, 41.9], [13.25, 41.29], [14.21, 41.08], [14.78, 41.13], [15.81, 40.96], [17.24, 40.47], [17.94, 40.63]]], ['Via Aurelia', [[12.48, 41.9], [11.8, 42.09], [11.1, 42.4], [10.4, 43.72], [9.9, 44.1], [8.93, 44.41], [8.0, 43.9], [7.27, 43.7], [5.9, 43.4], [4.63, 43.68]]],
  ['Via Flaminia', [[12.48, 41.9], [12.52, 42.52], [12.8, 43.2], [13.02, 43.84], [12.57, 44.06]]], ['Via Emilia', [[12.57, 44.06], [12.24, 44.14], [11.34, 44.49], [10.93, 44.65], [10.33, 44.8], [9.69, 45.05]]], ['Via Postumia', [[8.93, 44.41], [8.86, 44.9], [9.69, 45.05], [10.02, 45.13], [10.99, 45.44], [12.33, 45.67], [13.37, 45.77]]],
  ['Via Egnatia', [[19.45, 41.32], [20.8, 41.1], [22.94, 40.64], [24.4, 40.94], [26.5, 40.9], [28.98, 41.01]]], ['Via Domitia', [[4.63, 43.68], [3.88, 43.6], [3.0, 43.18], [2.85, 42.45]]], ['Via Augusta', [[2.85, 42.45], [2.17, 41.38], [1.25, 41.12], [-0.38, 39.47], [-0.98, 37.6], [-3.6, 37.4], [-4.78, 37.88], [-5.98, 37.39], [-6.29, 36.53]]],
  ['Strade di Agrippa', [[4.63, 43.68], [4.83, 45.76], [5.04, 47.32], [6.64, 49.75], [6.96, 50.94]]], ['', [[4.83, 45.76], [3.0, 47.8], [2.35, 48.85], [1.61, 50.73]]], ['', [[7.68, 45.07], [6.73, 44.93], [5.7, 44.7], [4.83, 45.76]]], ['', [[9.19, 45.46], [7.68, 45.07]]], ['', [[9.19, 45.46], [8.6, 46.0], [7.32, 45.74], [7.17, 45.87], [6.6, 46.5], [7.4, 47.5]]],
  ['Via Claudia Augusta', [[12.4, 45.55], [11.12, 46.07], [10.9, 47.4], [10.9, 48.37]]], ['', [[13.37, 45.77], [14.5, 46.05], [15.6, 46.6], [16.4, 48.2]]], ['', [[13.37, 45.77], [15.2, 44.9], [16.44, 43.51], [18.1, 42.65], [19.45, 41.32]]], ['', [[16.4, 48.2], [18.9, 47.5], [20.5, 44.8], [21.9, 43.3], [23.3, 42.7], [26.7, 42.1], [28.98, 41.01]]],
  ['', [[28.98, 41.01], [30.0, 40.75], [32.85, 39.93], [35.5, 38.7], [35.3, 37.0], [36.16, 36.2]]], ['', [[36.16, 36.2], [36.7, 35.0], [36.3, 33.5], [35.21, 31.78], [34.46, 31.5], [32.3, 31.0], [29.92, 31.2]]], ['', [[28.98, 41.01], [27.4, 38.4], [27.34, 37.94]]],
  ['', [[29.92, 31.2], [25.2, 31.6], [21.86, 32.82], [20.07, 32.12], [15.1, 32.3], [14.29, 32.64], [10.75, 34.74], [10.32, 36.85], [7.75, 36.9], [3.06, 36.75], [-0.64, 35.7], [-5.8, 35.77]]],
  ['', [[-0.12, 51.5], [-1.08, 53.96], [-2.0, 55.0]]], ['', [[-0.12, 51.5], [1.31, 51.13]]], ['', [[-0.12, 51.5], [-2.6, 51.45], [-3.53, 50.72]]], ['', [[-0.38, 39.47], [-3.7, 40.4], [-5.66, 40.96], [-6.97, 42.0], [-8.4, 43.36]]], ['', [[-3.7, 40.4], [-6.34, 38.92], [-9.14, 38.72]]]];
HM.strade = { views: [{ label: 'Le strade', b: [-10, 29.5, 42, 56],
  areas: [empireArea('#efb38e', null, null, .7)],
  lines: ROADS.map(([lab, pts]) => ({ pts, c: '#9e1f14', w: 2.4, arrow: false, lab: lab && ['Via Appia', 'Via Aurelia', 'Via Flaminia', 'Via Emilia', 'Via Egnatia', 'Via Augusta', 'Via Domitia'].includes(lab) ? lab : '' })),
  labels: seasLat,
  points: [{ n: 'Roma', p: [12.48, 41.9], k: 'big', a: 'b', b: 1, s: 14, i: 'al Foro c’era il “miliario d’oro”, da cui si contavano le distanze' }, ...[['Londinium (Londra)', -0.12, 51.5, 'l'], ['Lugdunum (Lione)', 4.83, 45.76], ['Mediolanum (Milano)', 9.19, 45.46, 't'], ['Augusta Taurinorum', 7.68, 45.07, 'l'], ['Aquileia', 13.37, 45.77, 't'], ['Brundisium', 17.94, 40.63], ['Byzantium', 28.98, 41.01, 't'], ['Antiochia', 36.16, 36.2], ['Alessandria', 29.92, 31.2, 'b'], ['Carthago', 10.32, 36.85, 't'], ['Gades (Cadice)', -6.29, 36.53, 'b'], ['Colonia', 6.96, 50.94]].map(([n, lo, la, a]) => ({ n, p: [lo, la], a: a || 'r', s: 11 }))],
  legend: [{ c: '#efb38e', t: 'Impero romano nel 117 d.C.' }, { k: 'line', c: '#9e1f14', t: 'Le principali strade (carta semplificata)' }] }] };

/* ---------- Monete fuori dall'impero ---------- */
const zone = (lo, la, rx, ry) => Array.from({ length: 14 }, (_, i) => [lo + rx * Math.cos(i / 14 * 2 * Math.PI), la + ry * Math.sin(i / 14 * 2 * Math.PI)]);
HM.monete = { views: [{ label: 'Ritrovamenti', b: [-12, 2, 88, 64],
  areas: [empireArea('#efb38e', null, null, .6),
    { n: 'Zone di ritrovamento fuori dall’impero', i: 'monete e oggetti romani arrivati con i commerci', c: '#e8792a', o: .55, polys: [zone(13, 56.5, 4, 2.2), zone(14, 52.5, 5, 1.6), zone(24, 50.5, 3.5, 1.8), zone(33, 47.5, 4, 1.8), zone(38, 16.5, 4, 3), zone(77.5, 11, 2.6, 4.2), zone(80.7, 7.7, 1, 1.4), zone(46, 13.5, 3, 1.5)] }],
  labels: [{ n: 'Scandinavia', p: [14, 59.5], s: 12 }, { n: 'Germania libera', p: [16, 54.4], s: 12 }, { n: 'Europa orientale', p: [32, 50.8], s: 12 }, { n: 'Nubia', p: [33.5, 19.8], s: 12 }, { n: 'Arabia', p: [46, 17.0], s: 12 }, { n: 'India meridionale', p: [72, 15.2], s: 12 }, { n: 'Sri Lanka', p: [84, 6.5], s: 12 }, { n: 'Oceano Indiano', p: [68, 5.5], k: 'sea', s: 14 }, { n: 'Mar Mediterraneo', p: [18, 34.5], k: 'sea', s: 13 }],
  legend: [{ c: '#efb38e', t: 'Impero romano' }, { c: '#e8792a', t: 'Zone con molti ritrovamenti romani fuori dall’impero (carta semplificata)' }] }] };

/* ---------- Alessandro Magno ---------- */
const ALEX = [[19.4, 41.8], [23.5, 42.4], [26.0, 41.8], [29.0, 41.3], [33.0, 42.2], [36.5, 41.6], [40.0, 40.5], [44.5, 40.2], [48.0, 39.0], [49.5, 37.5], [51.5, 37.2], [54.0, 37.3], [56.5, 38.3], [59.0, 38.2], [62.0, 37.8], [64.5, 39.5], [67.0, 41.2], [69.6, 40.6], [71.0, 39.5], [70.5, 37.2], [71.8, 36.0], [73.5, 34.5], [75.5, 31.8], [74.5, 30.5], [71.5, 27.5], [69.5, 25.5], [67.8, 24.0], [64.0, 24.8], [60.0, 25.0], [56.8, 26.5], [52.0, 27.0], [50.0, 29.0], [48.5, 29.8], [46.5, 30.0], [44.0, 30.8], [42.0, 32.0], [39.0, 33.5], [37.8, 32.5], [36.8, 31.5], [35.5, 29.6], [34.5, 29.0], [34.0, 26.0], [35.5, 24.0], [32.8, 22.5], [31.0, 22.5], [28.5, 24.0], [25.5, 29.2], [25.0, 31.8], [24.0, 33.5], [22.0, 36.0], [20.5, 37.5], [19.6, 39.5]];
const MAC = [[19.4, 41.8], [23.5, 42.4], [26.0, 41.4], [24.0, 40.2], [23.9, 36.4], [21.6, 36.4], [20.0, 38.5], [19.3, 40.2]];
const ROUTE = [[-334, [[22.52, 40.76], [24.5, 40.9], [26.4, 40.2], [27.2, 40.2]]], [-334, [[27.2, 40.2], [27.3, 38.6], [27.34, 37.94], [27.42, 37.04]]], [-333, [[27.42, 37.04], [30.0, 37.2], [31.99, 39.65], [32.85, 39.93], [34.5, 37.5], [36.2, 36.85]]], [-332, [[36.2, 36.85], [36.0, 35.0], [35.2, 33.27], [34.46, 31.5], [31.25, 29.85], [29.92, 31.2]]], [-331, [[29.92, 31.2], [27.5, 30.6], [25.52, 29.2]]], [-331, [[25.52, 29.2], [28.0, 29.6], [31.25, 29.85], [33.5, 31.0], [35.5, 33.3], [37.5, 35.8], [40.0, 36.8], [43.4, 36.4]]], [-331, [[43.4, 36.4], [44.0, 34.5], [44.42, 32.54]]], [-330, [[44.42, 32.54], [48.25, 32.19], [51.0, 31.0], [52.89, 29.93]]], [-330, [[52.89, 29.93], [51.5, 32.5], [48.52, 34.8], [52.0, 35.8], [54.0, 36.2]]], [-330, [[54.0, 36.2], [58.0, 36.3], [62.2, 34.35], [62.0, 32.2], [65.7, 31.6]]], [-329, [[65.7, 31.6], [68.0, 33.0], [69.2, 34.5], [68.0, 35.8], [66.9, 36.76]]], [-329, [[66.9, 36.76], [66.96, 39.65], [69.6, 40.28]]], [-327, [[69.6, 40.28], [68.0, 38.3], [66.9, 36.76], [69.2, 34.5], [71.8, 34.0], [73.4, 32.8], [75.0, 31.5]]], [-326, [[75.0, 31.5], [72.8, 31.0], [71.0, 28.8], [68.4, 25.4]]], [-325, [[68.4, 25.4], [65.5, 25.4], [63.0, 25.6], [60.7, 27.2], [57.5, 29.0]]], [-324, [[57.5, 29.0], [52.89, 29.93], [48.25, 32.19]]], [-323, [[48.25, 32.19], [44.42, 32.54]]]];
const ALEXP = [['Pella', 22.52, 40.76, -336, 'l'], ['Granico', 27.2, 40.2, -334, 't'], ['Gordio', 31.99, 39.65, -333, 'b'], ['Isso', 36.2, 36.85, -333, 'r'], ['Tiro', 35.2, 33.27, -332, 'l'], ['Gaza', 34.46, 31.5, -332, 'l'], ['Menfi', 31.25, 29.85, -332, 'b'], ['Alessandria', 29.92, 31.2, -331, 't'], ['Oasi di Ammone', 25.52, 29.2, -331, 'b'], ['Gaugamela', 43.4, 36.4, -331, 't'], ['Babilonia', 44.42, 32.54, -331, 'b'], ['Susa', 48.25, 32.19, -330, 't'], ['Persepoli', 52.89, 29.93, -330, 'b'], ['Ecbatana', 48.52, 34.8, -330, 't'], ['Alessandria in Aria', 62.2, 34.35, -330, 't'], ['Alessandria in Aracosia', 65.7, 31.6, -329, 'b'], ['Battra', 66.9, 36.76, -329, 'l'], ['Maracanda (Samarcanda)', 66.96, 39.65, -329, 'l'], ['Alessandria Eschate', 69.6, 40.28, -328, 't'], ['Idaspe', 73.4, 32.8, -326, 'r'], ['Ifasi', 75.0, 31.5, -326, 'r'], ['Pattala', 68.4, 25.4, -325, 'r'], ['Pura', 60.7, 27.2, -325, 't']]
  .map(([n, lo, la, y, a]) => ({ n, p: [lo, la], a, t: [y, 3000], c: '#5a1f12', s: 11 }));
HM.alessandro = { views: [
  { label: 'Le conquiste di Alessandro', b: [17, 21.5, 79, 44.5],
    areas: [{ n: 'Regno di Macedonia', i: 'il regno di Filippo II, padre di Alessandro', c: '#7d2a1c', o: .9, poly: MAC }, { n: 'Impero di Alessandro', i: 'conquistato in poco più di dieci anni (334-323 a.C.)', c: '#c25a48', o: .8, poly: ALEX, sweep: [[-336, 20], [-334, 29], [-333, 37.2], [-332, 37.2], [-331, 46], [-330, 58], [-329, 68.5], [-328, 71.2], [-327, 72], [-326, 77]] }],
    rivers: [rv('tigri', 1.4), rv('eufrate', 1.4), rv('nilo', 1.6), { pts: [[75.0, 35.0], [73.0, 33.5], [71.5, 32.0], [70.5, 29.0], [68.5, 26.5], [67.8, 24.3]], w: 1.6 }],
    lines: ROUTE.map(([y, pts]) => ({ pts, c: '#5a1f12', w: 2, t: [y, 3000] })),
    points: ALEXP,
    labels: [{ n: 'Mar Mediterraneo', p: [22, 33.5], k: 'sea', s: 14 }, { n: 'Mar Nero', p: [34.5, 43.3], k: 'sea', s: 13 }, { n: 'Mar Caspio', p: [51, 42], k: 'sea', s: 13 }, { n: 'Golfo Persico', p: [51.2, 27.3], k: 'sea', s: 12 }, { n: 'Oceano Indiano', p: [63, 22.5], k: 'sea', s: 13 }, { n: 'MACEDONIA', p: [22.3, 41.5], k: 'reg', s: 11 }, { n: 'EGITTO', p: [30.5, 26.0], k: 'reg', s: 12 }, { n: 'PERSIA', p: [56.5, 31.0], k: 'reg', s: 13 }, { n: 'BATTRIANA', p: [67.5, 37.8], k: 'reg', s: 11 }, { n: 'INDIA', p: [76.5, 28.0], k: 'ppl', s: 12 }, { n: 'ARABIA', p: [44.5, 26.0], k: 'ppl', s: 12 }, { n: 'Roma', p: [12.48, 41.9], s: 11 }],
    legend: [{ c: '#7d2a1c', t: 'Regno di Macedonia (336 a.C.)' }, { c: '#c25a48', t: 'Impero di Alessandro' }, { k: 'line', c: '#5a1f12', t: 'Il percorso delle conquiste' }],
    tl: { min: -336, max: -323, start: -336, step: .1, dur: 16000, auto: 1, ev: [[-336, '336 a.C.: Alessandro diventa re di Macedonia a 20 anni'], [-334, '334 a.C.: passa in Asia, vittoria sul fiume Granico'], [-333, '333 a.C.: sconfigge il re persiano Dario a Isso'], [-332, '332 a.C.: conquista Tiro e Gaza, entra in Egitto'], [-331, '331 a.C.: fonda Alessandria; vittoria di Gaugamela; Babilonia'], [-330, '330 a.C.: Persepoli; fine dell’impero persiano'], [-329, '329 a.C.: in Battriana e Sogdiana (Asia centrale)'], [-327, '327 a.C.: entra in India'], [-326, '326 a.C.: l’esercito si rifiuta di proseguire oltre il fiume Ifasi'], [-325, '325 a.C.: il terribile ritorno attraverso il deserto della Gedrosia'], [-323, '323 a.C.: Alessandro muore a Babilonia, a 32 anni']] } },
  { label: 'Confronto con Roma', b: [-11, 18, 80, 58],
    areas: [empireArea('#e2352b', 'Impero romano nel 117 d.C.', 'costruito in secoli di conquiste', .78), { n: 'Impero di Alessandro (323 a.C.)', i: 'conquistato in circa 13 anni', c: '#9a5ed0', o: .62, poly: ALEX }],
    labels: [{ n: 'Mar Mediterraneo', p: [18, 34.4], k: 'sea', s: 13 }, { n: 'Oceano Indiano', p: [64, 21], k: 'sea', s: 13 }],
    points: [{ n: 'Roma', p: [12.48, 41.9], k: 'big', a: 'b', b: 1 }, { n: 'Pella', p: [22.52, 40.76], k: 'big', a: 'b', b: 1, c: '#5a2a8a' }],
    legend: [{ c: '#e2352b', t: 'Impero romano (117 d.C.): secoli di conquiste' }, { c: '#9a5ed0', t: 'Impero di Alessandro: circa 13 anni' }] }] };

/* ---------- Volubilis e Alessandria ---------- */
const P = (arr, c) => arr.map(([n, lo, la, a]) => ({ n, p: [lo, la], a: a || 'r', s: 12, c }));
HM.vesuvio = { views: [
  { label: 'Golfo di Napoli', b: [13.85, 40.53, 15.05, 40.97],
    areas: [
      { n: 'Pioggia di pomici e lapilli', i: 'il vento spinse la nube verso sud-est: su Pompei e Stabia caddero per ore pomici e lapilli', c: '#c9a46a', o: .45,
        poly: [[14.40, 40.84], [14.47, 40.86], [14.60, 40.79], [14.74, 40.70], [14.86, 40.60], [14.80, 40.55], [14.64, 40.62], [14.50, 40.72], [14.41, 40.79]] },
      { n: 'Nubi ardenti', i: 'la mattina del 25 ottobre nubi di gas, cenere e vapori roventi scesero dal vulcano e travolsero tutto', c: '#b23f1c', o: .4,
        poly: [[14.33, 40.82], [14.37, 40.87], [14.44, 40.885], [14.51, 40.86], [14.53, 40.80], [14.51, 40.74], [14.46, 40.72], [14.38, 40.76]] }],
    points: [
      { n: 'Vesuvio', p: [14.426, 40.821], k: 'big', a: 'r', b: 1, s: 15, c: '#7a1d0a', i: 'il vulcano, che tutti credevano una montagna innocua' },
      { n: 'Pompei', p: [14.485, 40.749], k: 'pin', a: 'r', b: 1, s: 15, i: 'sepolta da sei metri di pomici, lapilli e cenere' },
      { n: 'Ercolano', p: [14.348, 40.806], k: 'pin', a: 'l', b: 1, s: 15, i: 'sepolta dalle nubi ardenti sotto più di 15 metri di materiale vulcanico' },
      { n: 'Stabia', p: [14.483, 40.700], k: 'pin', a: 'r', b: 1, s: 13, i: 'qui morì Plinio il Vecchio, arrivato con le navi per soccorrere gli abitanti' },
      { n: 'Oplontis', p: [14.452, 40.757], k: 'pin', a: 'l', s: 12, i: 'una grande villa romana, oggi a Torre Annunziata' },
      { n: 'Neapolis (Napoli)', p: [14.25, 40.85], a: 'l', s: 12, i: 'la città greca e romana, non fu sepolta' },
      { n: 'Miseno', p: [14.08, 40.78], a: 'b', s: 12, i: 'da qui Plinio il Giovane vide l’eruzione e la raccontò in due lettere' }],
    labels: [{ n: 'Golfo di Napoli', p: [14.2, 40.68], k: 'sea', s: 14 }, { n: 'CAMPANIA', p: [14.62, 40.95], k: 'reg', s: 13 }],
    legend: [{ c: '#c9a46a', t: 'Pioggia di pomici e lapilli (24 ottobre)' }, { c: '#b23f1c', t: 'Nubi ardenti (25 ottobre)' }] },
  { label: 'In Italia', b: [7.5, 37.5, 18.6, 46.3],
    points: [{ n: 'Vesuvio', p: [14.426, 40.821], k: 'big', a: 'r', b: 1, s: 14, c: '#7a1d0a', i: 'Pompei ed Ercolano sono ai piedi del vulcano, vicino a Napoli' },
      { n: 'Roma', p: [12.48, 41.9], a: 'l', s: 12 }, { n: 'Torino', p: [7.69, 45.07], a: 'r', s: 12 }],
    labels: [{ n: 'Mar Tirreno', p: [12.0, 40.0], k: 'sea', s: 14 }] }] };
HM.volubilis = { views: [{ label: 'Marocco', b: [-10.2, 31.0, 0.5, 38.3],
  areas: [{ n: 'Mauretania Tingitana', i: 'provincia romana dal 40 d.C.; capoluogo Tingis (Tangeri)', c: '#e2a07e', o: .55, poly: [[-6.3, 35.95], [-5.2, 35.95], [-3.0, 35.3], [-2.2, 35.15], [-2.9, 34.2], [-5.0, 33.4], [-6.9, 33.85], [-6.5, 34.6]] }],
  points: [{ n: 'Volubilis', p: [-5.556, 34.073], k: 'pin', a: 'r', b: 1, s: 15, i: 'sito archeologico patrimonio UNESCO dal 1997' }, ...P([['Siviglia', -5.98, 37.39], ['Cordova', -4.78, 37.88], ['Granada', -3.6, 37.18], ['Malaga', -4.42, 36.72], ['Marbella', -4.88, 36.51, 'l'], ['Almeria', -2.46, 36.84], ['Albufeira', -8.25, 37.09, 'l'], ['Faro', -7.93, 37.02], ['Gibilterra', -5.35, 36.14, 'r'], ['Tangeri', -5.8, 35.77, 'l'], ['Tetouan', -5.37, 35.57, 'b'], ['Oujda', -1.91, 34.68], ['Casablanca', -7.59, 33.57, 'l'], ['El Jadida', -8.5, 33.25, 'l'], ['Safi', -9.24, 32.3, 'l'], ['Essaouira', -9.77, 31.51, 'r'], ['Errachidia', -4.42, 31.93], ['Béchar', -2.22, 31.62], ['Meknès', -5.55, 33.89, 'l'], ['Fès', -5.0, 34.03, 'r']], 'var(--hpt)')],
  labels: [{ n: 'MAROCCO', p: [-5.6, 32.5], k: 'reg', s: 15 }, { n: 'SPAGNA', p: [-4.2, 38.0], k: 'ppl', s: 12 }, { n: 'ALGERIA', p: [-0.8, 33.0], k: 'ppl', s: 12 }, { n: 'Oceano Atlantico', p: [-9.0, 35.0], k: 'sea', s: 14 }, { n: 'Mare di Alborán', p: [-3.6, 36.0], k: 'sea', s: 12 }, { n: 'Stretto di Gibilterra', p: [-5.6, 36.25], k: 'sea', s: 10 }],
  legend: [{ c: '#e2a07e', t: 'Mauretania Tingitana, provincia romana' }] }] };
HM.alessandria = { views: [{ label: 'Egitto', b: [24.6, 26.8, 37.6, 35.6],
  areas: [{ n: 'Aegyptus', i: 'provincia romana dal 30 a.C.', c: '#e2a07e', o: .45, poly: R.egitto }],
  rivers: [rv('nilo', 2.4), rv('nilo2', 1.6), { pts: [[31.25, 30.05], [30.75, 30.65], [30.35, 31.45]], w: 1.2 }],
  points: [{ n: 'Alessandria d’Egitto', p: [29.91, 31.2], k: 'pin', a: 'r', b: 1, s: 15, i: 'fondata da Alessandro Magno nel 331 a.C.; qui c’è il Museo Nazionale' }, ...P([['Il Cairo', 31.24, 30.04], ['Città del 6 Ottobre', 30.93, 29.95, 'l'], ['Marsa Matruh', 27.24, 31.35, 'b'], ['Sollum', 25.15, 31.57, 'b'], ['Siwa', 25.52, 29.2], ['Pafo', 32.42, 34.77, 'l'], ['Agia Napa', 34.0, 34.99], ['Damasco', 36.29, 33.51], ['Haifa', 34.99, 32.79, 'l'], ['Gerusalemme', 35.21, 31.77], ['Aqaba', 35.0, 29.53, 'r'], ['Sharm el-Sheikh', 34.33, 27.92, 'l'], ['Tabuk', 36.58, 28.38]], 'var(--hpt)')],
  labels: [{ n: 'EGITTO', p: [28.5, 28.6], k: 'reg', s: 15 }, { n: 'Cipro', p: [33.1, 35.1], s: 12, k: 'big' }, { n: 'LIBANO', p: [35.95, 34.0], k: 'ppl', s: 11 }, { n: 'ISRAELE', p: [34.8, 31.0], k: 'ppl', s: 11 }, { n: 'GIORDANIA', p: [36.6, 30.9], k: 'ppl', s: 11 }, { n: 'Cisgiordania', p: [35.6, 32.15], k: 'ppl', s: 9 }, { n: 'Mar Mediterraneo', p: [29.5, 33.3], k: 'sea', s: 16 }, { n: 'Mar Rosso', p: [34.8, 27.2], k: 'sea', s: 12, r: -55 }, { n: 'Nilo', p: [31.65, 28.3], k: 'sea', s: 11 }],
  legend: [{ c: '#e2a07e', t: 'Aegyptus, provincia romana' }] }] };

/* ---------- Palestina al tempo di Gesù ---------- */
HM.palestina = { views: [{ label: 'Palestina', b: [33.95, 30.6, 36.75, 33.8],
  areas: [
    { n: 'Galilea', i: 'la regione di Nazaret, dove Gesù crebbe', c: '#e8d27a', o: .9, poly: [[35.1, 33.1], [35.35, 33.12], [35.6, 33.05], [35.66, 32.75], [35.58, 32.6], [35.4, 32.55], [35.2, 32.6], [35.08, 32.75], [35.12, 32.95]] },
    { n: 'Samaria', c: '#74c1b4', o: .9, poly: [[34.75, 32.55], [35.2, 32.6], [35.4, 32.55], [35.57, 32.5], [35.55, 32.1], [35.4, 32.0], [35.0, 31.98], [34.72, 32.2]] },
    { n: 'Giudea', i: 'con Gerusalemme e Betlemme', c: '#e99a6c', o: .9, poly: [[34.72, 32.2], [35.0, 31.98], [35.4, 32.0], [35.55, 31.9], [35.48, 31.45], [35.4, 31.1], [35.1, 31.15], [34.8, 31.25], [34.3, 31.4], [34.5, 31.8]] },
    { n: 'Perea', c: '#6cc06a', o: .9, poly: [[35.58, 32.42], [35.75, 32.4], [35.85, 32.15], [35.8, 31.8], [35.75, 31.5], [35.62, 31.35], [35.56, 31.6], [35.56, 32.0]] },
    { n: 'Decapoli', i: 'una lega di dieci città di cultura greca', c: '#c49ac9', o: .9, poly: [[35.62, 32.95], [35.85, 33.05], [36.2, 33.0], [36.5, 32.75], [36.55, 32.4], [36.3, 32.1], [36.0, 31.95], [35.85, 32.15], [35.75, 32.4], [35.6, 32.55]] }],
  lakes: [[[35.52, 32.88], [35.6, 32.9], [35.65, 32.83], [35.65, 32.75], [35.6, 32.7], [35.53, 32.75], [35.51, 32.82]], [[35.42, 31.78], [35.58, 31.77], [35.6, 31.5], [35.56, 31.3], [35.48, 31.05], [35.4, 31.2], [35.42, 31.5]]],
  rivers: [rv('giordano', 2), rv('giordano2', 2.2)],
  points: [...P([['Sidone', 35.37, 33.56], ['Sarepta', 35.29, 33.46], ['Tiro', 35.2, 33.27], ['Damasco', 36.29, 33.51], ['Cesarea di Filippo', 35.69, 33.25], ['Tolemaide', 35.07, 32.92, 'l'], ['Corazin', 35.56, 32.91, 'l'], ['Cafarnao', 35.57, 32.88, 'l'], ['Betsaida', 35.63, 32.91], ['Magdala', 35.52, 32.83, 'l'], ['Tiberiade', 35.53, 32.79, 'l'], ['Gadara', 35.68, 32.65], ['Cana', 35.34, 32.75, 'l'], ['Nazaret', 35.3, 32.7, 'l'], ['Nain', 35.35, 32.63, 'b'], ['Cesarea', 34.89, 32.5, 'l'], ['Salim', 35.53, 32.4, 'l'], ['Samaria', 35.19, 32.28, 'l'], ['Sicar', 35.28, 32.21, 'b'], ['Apollonia', 34.81, 32.2, 'l'], ['Giaffa', 34.75, 32.05, 'l'], ['Antipatride', 34.93, 32.1], ['Arimatea', 35.0, 32.0, 'l'], ['Efraim', 35.3, 31.95], ['Gerico', 35.44, 31.87, 'l'], ['Emmaus', 34.99, 31.84, 'l'], ['Betlemme', 35.2, 31.7, 'l'], ['Betania', 35.26, 31.77, 'b'], ['Qumran', 35.46, 31.74, 'l'], ['Betania oltre il Giordano', 35.55, 31.84], ['Ebron', 35.1, 31.53, 'l'], ['Asdod', 34.65, 31.8, 'l'], ['Ascalona', 34.57, 31.67, 'l'], ['Gaza', 34.46, 31.5, 'l'], ['Gerasa', 35.89, 32.28]], 'var(--hpt)'),
    { n: 'Gerusalemme', p: [35.23, 31.78], k: 'big', a: 'r', b: 1, s: 13, i: 'la città del Tempio; qui Gesù fu crocifisso' },
    ...[['Monte Libano', 35.9, 33.9], ['Monte Ermon', 35.86, 33.42], ['Monte Carmelo', 35.03, 32.73], ['Monte Tabor', 35.39, 32.69], ['Monte Ebal', 35.27, 32.24], ['Monte Garizim', 35.27, 32.19]].map(([n, lo, la]) => ({ n, p: [lo, la], k: 'tri', s: 9.5, a: 'r' }))],
  labels: [{ n: 'GALILEA', p: [35.3, 32.98], k: 'reg', s: 13 }, { n: 'SAMARIA', p: [35.22, 32.38], k: 'reg', s: 13 }, { n: 'GIUDEA', p: [35.05, 31.35], k: 'reg', s: 13 }, { n: 'PEREA', p: [35.72, 31.7], k: 'reg', s: 12 }, { n: 'DECAPOLI', p: [36.2, 32.55], k: 'reg', s: 13 }, { n: 'IDUMEA', p: [34.95, 30.95], k: 'ppl', s: 12 }, { n: 'NABATEA', p: [36.1, 31.0], k: 'ppl', s: 12 }, { n: 'SIRO-FENICIA', p: [35.6, 33.62], k: 'ppl', s: 11 }, { n: 'EGITTO', p: [34.1, 30.7], k: 'ppl', s: 11 }, { n: 'Mar Mediterraneo', p: [34.3, 32.3], k: 'sea', s: 14, r: -62 }, { n: 'Lago di Tiberiade', p: [35.95, 32.84], k: 'sea', s: 10 }, { n: 'Giordano', p: [35.45, 32.2], k: 'sea', s: 10, r: 85 }, { n: 'Mar Morto', p: [35.72, 31.45], k: 'sea', s: 10 }],
  legend: [{ c: '#e8d27a', t: 'Galilea' }, { c: '#74c1b4', t: 'Samaria' }, { c: '#e99a6c', t: 'Giudea' }, { c: '#6cc06a', t: 'Perea' }, { c: '#c49ac9', t: 'Decapoli' }], legTitle: 'I secolo d.C.' }] };

/* ---------- Dialetti greci ---------- */
const D = { dor: '#e6be6e', nw: '#c39467', ach: '#a89c8c', eol: '#f2e05a', arc: '#cfe7bf', att: '#de6fb3', ion: '#bcb4e2' };
HM.dialetti = { views: [{ label: 'Dialetti greci', b: [19.3, 34.4, 34.8, 41.6],
  areas: [
    { n: 'Dorico', c: D.dor, polys: [[[22.1, 37.95], [22.9, 38.05], [23.2, 37.9], [23.5, 37.4], [23.1, 36.4], [22.4, 36.4], [21.7, 36.8], [21.5, 37.4], [21.9, 37.6]], [[23.25, 38.08], [23.5, 38.02], [23.35, 37.93]], [[23.4, 35.75], [26.4, 35.45], [26.4, 34.85], [23.5, 35.15]], [[27.7, 36.5], [28.3, 36.5], [28.25, 35.85], [27.7, 36.2]], [[26.9, 37.1], [27.95, 37.1], [28.1, 36.6], [27.2, 36.6]], [[24.3, 36.85], [24.6, 36.8], [25.55, 36.5], [25.5, 36.3], [24.3, 36.6]]] },
    { n: 'Greco nord-occidentale', c: D.nw, polys: [[[19.6, 40.7], [20.4, 40.95], [21.3, 40.6], [21.7, 39.9], [21.7, 39.0], [22.6, 38.95], [22.8, 38.55], [22.4, 38.3], [21.3, 38.3], [20.6, 38.7], [20.2, 39.3], [19.9, 39.8]], [[21.05, 38.1], [21.8, 38.0], [21.9, 37.6], [21.6, 37.4], [21.1, 37.6]]] },
    { n: 'Acheo', c: D.ach, poly: [[21.8, 38.25], [22.9, 38.05], [22.6, 37.9], [22.1, 37.9], [21.8, 38.0]] },
    { n: 'Arcado-cipriota', c: D.arc, polys: [[[21.95, 37.9], [22.5, 37.9], [22.65, 37.35], [22.2, 37.15], [21.85, 37.45]], [[32.2, 35.2], [33.0, 35.4], [34.6, 35.7], [34.1, 35.0], [33.0, 34.6], [32.3, 34.7]]] },
    { n: 'Eolico', c: D.eol, polys: [[[21.7, 39.0], [21.8, 39.9], [22.4, 40.15], [23.1, 39.6], [22.9, 39.0], [22.6, 38.95]], [[22.8, 38.55], [23.65, 38.5], [23.5, 38.2], [22.9, 38.2]], [[25.8, 39.45], [26.85, 39.55], [27.45, 39.2], [27.2, 38.55], [26.8, 38.6], [26.1, 38.95]]] },
    { n: 'Attico', c: D.att, polys: [[[23.3, 38.3], [24.1, 38.25], [24.1, 37.65], [23.5, 37.9], [23.2, 38.05]], [[25.0, 39.8], [25.45, 40.05], [25.45, 39.8], [25.05, 39.75]], [[24.4, 38.95], [24.7, 38.8], [24.45, 38.75]], [[25.6, 40.25], [26.0, 40.25], [26.0, 40.08], [25.6, 40.08]]] },
    { n: 'Ionico', c: D.ion, polys: [[[22.9, 38.95], [23.3, 39.05], [24.6, 38.15], [24.4, 37.95], [23.5, 38.4], [23.0, 38.8]], [[24.2, 37.95], [25.9, 37.9], [26.0, 36.95], [24.3, 36.95]], [[26.0, 39.0], [27.6, 38.7], [28.0, 37.2], [27.2, 37.2], [26.0, 37.5], [25.8, 38.6]], [[22.9, 40.6], [24.2, 40.7], [24.3, 39.9], [23.2, 39.8], [22.8, 40.2]], [[26.2, 40.9], [27.5, 41.0], [29.1, 41.2], [29.5, 40.5], [27.5, 40.3], [26.2, 40.3]]] }],
  points: P([['Larissa', 22.42, 39.64], ['Dodona', 20.79, 39.55], ['Ambracia', 20.98, 39.16], ['Delfi', 22.5, 38.48, 'l'], ['Tebe', 23.32, 38.32, 'b'], ['Calcide', 23.6, 38.46], ['Megara', 23.35, 38.0, 'l'], ['Atene', 23.73, 37.98], ['Corinto', 22.88, 37.91, 't'], ['Argo', 22.73, 37.63, 'b'], ['Epidauro', 23.16, 37.6], ['Olimpia', 21.63, 37.64, 'l'], ['Sparta', 22.43, 37.07], ['Pilo', 21.7, 36.91, 'l'], ['Pergamo', 27.18, 39.12], ['Smirne', 27.14, 38.42], ['Efeso', 27.34, 37.94], ['Mileto', 27.28, 37.53]], 'var(--hpt)'),
  labels: [...[['Epiro', 20.6, 39.75], ['Tessaglia', 22.3, 39.4], ['Beozia', 23.2, 38.42], ['Eubea', 23.7, 38.75], ['Attica', 23.85, 38.08], ['Acaia', 22.3, 38.12], ['Elide', 21.4, 37.8], ['Arcadia', 22.25, 37.55], ['Argolide', 22.95, 37.68], ['Messenia', 21.9, 37.15], ['Laconia', 22.65, 36.85], ['Calcidica', 23.6, 40.35], ['Eolide', 27.1, 39.0], ['Ionia', 27.5, 38.0], ['Cicladi', 25.0, 37.3], ['Creta', 24.9, 35.2], ['Rodi', 28.0, 36.2], ['Cipro', 33.3, 35.1], ['Lesbo', 26.2, 39.25], ['Chio', 26.0, 38.4], ['Samo', 26.75, 37.6], ['Lemno', 25.25, 39.95]].map(([n, lo, la]) => ({ n, p: [lo, la], s: 11 })),
    ...[['ILLIRICO', 20.3, 41.3], ['MACEDONE', 22.4, 40.95], ['TRACICO', 25.6, 41.35], ['LIDIO', 28.7, 38.7], ['CARIO', 28.6, 37.3]].map(([n, lo, la]) => ({ n, p: [lo, la], k: 'ppl', s: 11 })),
    { n: 'Mar Egeo', p: [25.4, 38.8], k: 'sea', s: 15 }, { n: 'Mar Ionio', p: [20.0, 37.4], k: 'sea', s: 15 }, { n: 'Mare di Creta', p: [25.0, 36.1], k: 'sea', s: 13 }, { n: 'Propontide', p: [28.0, 40.75], k: 'sea', s: 11 }],
  legend: [{ c: D.dor, t: 'Dorico' }, { c: D.nw, t: 'Greco nord-occidentale' }, { c: D.ach, t: 'Acheo' }, { c: D.eol, t: 'Eolico' }, { c: D.arc, t: 'Arcado-cipriota' }, { c: D.att, t: 'Attico' }, { c: D.ion, t: 'Ionico' }], legTitle: 'Dialetti greci dell’età classica' }] };

/* ---------- Invasioni del III secolo ---------- */
const INV = [[256, 'Franchi', [[6.5, 51.8], [4.5, 50.0], [3.5, 48.0], [2.5, 45.5], [2.0, 43.0], [1.25, 41.3]]], [286, 'pirati franchi e sassoni', [[5.0, 54.0], [1.5, 51.6], [-1.5, 50.2], [-4.6, 48.6], [-3.0, 47.0]]],
  [259, 'Alamanni', [[9.5, 48.6], [10.2, 47.4], [9.7, 46.1], [9.3, 45.6]], [8.3, 47.0]], [268, 'Alamanni', [[11.0, 47.9], [11.1, 46.3], [10.8, 45.3]], [11.4, 48.3]], [271, 'Iutungi', [[12.3, 48.3], [12.3, 46.6], [12.1, 45.3], [12.8, 44.0], [13.0, 43.85]]],
  [250, 'Goti', [[30.5, 47.2], [28.6, 45.8], [27.5, 44.3], [26.8, 43.6]]], [255, 'Goti e Borani (per mare)', [[34.0, 45.0], [37.0, 44.3], [40.0, 43.3]]], [256, 'Goti (per mare)', [[40.0, 43.3], [41.0, 42.0], [39.8, 41.1]]], [267, 'Eruli e Goti (per mare)', [[33.0, 45.5], [30.5, 43.0], [29.0, 41.2], [26.5, 40.2], [24.8, 38.8], [23.75, 38.0]]], [268, 'Goti', [[25.5, 41.8], [23.5, 42.6], [21.95, 43.35]]], [269, 'Goti (per mare)', [[26.5, 40.1], [27.2, 37.8], [28.0, 36.5], [25.0, 35.5]]],
  [253, 'Persiani sasanidi', [[44.4, 33.1], [42.0, 34.5], [39.0, 35.5], [36.6, 36.15]], [41.0, 33.8]], [260, 'Persiani sasanidi', [[43.0, 35.5], [41.0, 36.6], [38.9, 37.15]], [42.6, 37.6]]];
const BATT = [[251, 'Abrittus: muore l’imperatore Decio', 26.82, 43.52], [259, 'Mediolanum (Milano)', 9.19, 45.46], [260, 'Edessa: l’imperatore Valeriano prigioniero dei Persiani', 38.79, 37.16], [268, 'Naissus (Niš)', 21.9, 43.32], [271, 'Fano', 13.02, 43.84], [267, 'Atene saccheggiata', 23.73, 37.98]];
HM.invasioni = { views: [{ label: 'III secolo', b: [-10, 27.5, 48, 57],
  areas: [empireArea('#efc04a', 'Mondo romano', 'l’impero nel III secolo', .9, EMP3),
    { n: 'Agri Decumates', i: 'territori tra Reno e Danubio abbandonati verso il 260', c: '#7fcf6a', o: .95, poly: [[7.6, 47.6], [8.4, 49.6], [9.7, 49.8], [10.7, 48.9], [10.4, 47.6], [9.0, 47.7]], t: [260, 3000] },
    { n: 'Dacia', i: 'abbandonata dall’imperatore Aureliano nel 271-273', c: '#7fcf6a', o: .95, poly: R.dacia, t: [271, 3000] }],
  rivers: [rv('reno', 1.5), rv('danubio', 1.8), rv('tigri', 1.3), rv('eufrate', 1.3)],
  lines: INV.map(([y, n, pts, lp]) => ({ pts, lp, c: '#1f7d32', w: 2.6, t: [y, 3000], lab: n + ' ' + y })),
  points: BATT.map(([y, n, lo, la]) => ({ n: String(y), i: n, p: [lo, la], c: '#d62b1f', a: 'r', s: 11, t: [y, 3000], b: 1 })),
  labels: [{ n: 'GERMANIA', p: [11.5, 52.0], k: 'ppl', s: 13 }, { n: 'SARMATIA', p: [34.0, 49.5], k: 'ppl', s: 13 }, { n: 'Mare Internum', p: [18.0, 34.4], k: 'sea', s: 15 }, { n: 'Pontus Euxinus', p: [34.0, 43.2], k: 'sea', s: 13 }, { n: 'Sasanidi', p: [45.5, 31.5], k: 'ppl', s: 12 }, { n: 'Roma', p: [12.48, 41.75], s: 11 }],
  legend: [{ c: '#efc04a', t: 'Mondo romano' }, { c: '#7fcf6a', t: 'Territori perduti' }, { k: 'line', c: '#1f7d32', t: 'Principali invasioni (anno)' }, { k: 'dot', c: '#d62b1f', t: 'Battaglie e saccheggi (anno)' }],
  tl: { min: 245, max: 290, start: 245, dur: 16000, auto: 1, ev: [[245, 'Metà del III secolo: l’impero è in crisi, gli imperatori cambiano in fretta'], [250, '250-251: i Goti attraversano il Danubio; ad Abrittus muore l’imperatore Decio'], [253, '253: i Persiani sasanidi conquistano Antiochia'], [255, '255-256: i Goti attaccano dal mare le coste del Mar Nero'], [256, '256: i Franchi entrano in Gallia e arrivano in Spagna'], [259, '259-260: gli Alamanni arrivano fino a Milano'], [260, '260: l’imperatore Valeriano è fatto prigioniero a Edessa; si perdono gli Agri Decumates'], [267, '267: gli Eruli saccheggiano Atene'], [268, '268: vittoria romana a Naissus'], [271, '271: Aureliano sconfigge gli Iutungi a Fano, inizia le mura di Roma e lascia la Dacia'], [286, '286: pirati franchi e sassoni sulle coste della Gallia e della Britannia']] } }] };
}
W.hmap = conGeo((f, m) => { f.innerHTML = '<div style="position:absolute;inset:0"></div>'; const api = HMap(f.firstChild, m.id);
  if (m.flag) { const d = document.createElement('figure'); d.className = 'hm-flag'; d.innerHTML = `<img src="${I(m.flag.f)}" alt="">${m.flag.c.replace(/\.$/, '')}`;
    d.onclick = e => { e.stopPropagation(); window.zoomM && zoomM(m.flag); }; d.onpointerdown = e => e.stopPropagation(); f.firstChild.firstChild.append(d); }
  return api; });

/* Animazioni e attività di Arte greca. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   I testi stanno in data.js (TEMPO, PERIODI, POPOLI, PUNTI, CARTE, FIGURE, CANTIERE, PARTI, CERA, AUREO, STORIA, PERIODO, MEANDRO). */
{
const st = document.createElement('style');
st.textContent = `
.eg{position:absolute;inset:0;display:flex;gap:clamp(10px,2.4%,30px);color:var(--ink);font-family:var(--fut)}
.eg.v{flex-direction:column}
.eg svg{display:block;flex:1;min-width:0;min-height:0;width:100%;height:100%}
.eg .lato{flex:0 0 min(34%,400px);display:flex;flex-direction:column;justify-content:center;gap:clamp(6px,1.2vh,12px);min-height:0}
.eg .riga{flex:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.eg button{min-height:44px;padding:6px 14px;border:1px solid var(--line);border-radius:6px;background:none;color:var(--ink);font:500 clamp(15px,1.2vw,20px)/1.15 var(--fut);text-align:start;cursor:pointer;touch-action:manipulation}
.eg button[aria-pressed=true],.eg button.pieno{background:var(--och);border-color:var(--och);color:#fff}
.eg button:focus-visible{outline:3px solid var(--och);outline-offset:2px}.eg button[disabled]{opacity:.35;cursor:default}
.eg .dice{margin:0;font-size:clamp(17px,1.5vw,25px);line-height:1.32}.eg .dice b{display:block;font-weight:600;font-size:1.25em;line-height:1.15;margin-bottom:.25em;color:var(--och)}
.eg .riga+.dice,.eg.v>.dice{text-align:center;max-width:56em;margin-inline:auto;min-height:2.7em}
.eg svg text{font-family:var(--fut);fill:var(--ink)}
.eg .t{transition:transform 1.1s cubic-bezier(.5,0,.2,1),opacity .8s,fill .8s,height 1s}
.tmp{position:absolute;inset:0;display:flex;flex-direction:column;gap:clamp(4px,1%,10px);color:var(--ink);font-family:var(--fut)}
.tmp-c{flex:none;display:grid;grid-template-columns:repeat(11,1fr);gap:clamp(4px,.7vw,12px)}
.tmp-c button{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:0 0 4px;border:0;border-bottom:3px solid transparent;background:none;color:var(--ink);font:500 clamp(13px,1.05vw,20px)/1.12 var(--fut);text-align:center;cursor:pointer;touch-action:manipulation}
.tmp-c img{width:100%;height:clamp(64px,17vh,190px);object-fit:contain;border-radius:3px}.tmp-c b{font:700 clamp(17px,1.65vw,32px)/1.1 var(--fut);color:var(--och)}.tmp-c span{text-wrap:balance;hyphens:auto}
.tmp-c button[aria-pressed=true]{border-color:var(--och)}.tmp-c button:focus-visible{outline:3px solid var(--och);outline-offset:2px}
.tmp-a{flex:1;min-height:0;display:block;width:100%;overflow:visible}.tmp-a .gr{stroke:var(--line);stroke-width:1}.tmp-a .re{fill:var(--och)}.tmp-a .eg-b{fill:#b9813b}.tmp-a .al{fill:#7d6f60}
.tmp-a .fi{fill:none;stroke:var(--mut);stroke-width:1.2;opacity:.6}.tmp-a .fi.on{stroke:var(--och);stroke-width:2.5;opacity:1}.tmp-a circle{fill:var(--ink)}.tmp-a circle.on{fill:var(--och);stroke:var(--bg);stroke-width:2}
.tmp-a text{font:500 clamp(12px,1.05vw,19px) var(--fut);fill:var(--mut)}.tmp-a text.su{fill:#fff;font-weight:600}
.tmp-d{flex:none;margin:0;text-align:center;font-size:clamp(16px,1.5vw,27px);line-height:1.3;min-height:1.3em}.tmp-d strong{display:none;font-weight:600;margin-inline-end:.4em}.tmp.medio .tmp-c span{display:none}.tmp.medio .tmp-c img{height:clamp(44px,8vh,90px)}.tmp.medio .tmp-c b{font-size:clamp(14px,1.15vw,22px)}.tmp.medio .tmp-d strong{display:inline}.tmp-d b{color:var(--och);white-space:nowrap;margin-inline-end:.4em}
.pun{position:relative;flex:1;min-width:0;min-height:0}.pun>div{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}.pun img{display:block;width:100%;height:100%;border-radius:4px}
.pun button.n,.eg button.n{position:absolute;width:44px;height:44px;min-height:0;margin:-22px;padding:0;border:0;background:none;display:grid;place-items:center}
.pun button.n i{width:32px;height:32px;border-radius:50%;background:var(--och);border:2px solid #fff;color:#fff;font:700 17px/28px var(--fut);text-align:center;box-shadow:0 1px 6px rgba(0,0,0,.4);transition:transform .25s}
.pun button.n[aria-pressed=true] i{transform:scale(1.25);background:#fff;color:#8c2f12;border-color:var(--och)}
.pun .griglia{position:absolute;pointer-events:none;opacity:0;transition:opacity .5s;color:#fff}.pun .griglia.su{opacity:1}
.eg i{font-style:normal}.eg .lato button{display:flex;gap:9px;align-items:center}.eg .lato button i{font-weight:700;min-width:1.1em}
.car{flex:1;min-height:0;display:grid;gap:12px}
.eg .car button{position:relative;padding:0;border:0;overflow:hidden;min-width:0;min-height:0;background:#221a14;border-radius:4px;color:#fff}
.car img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s}
.car span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.82));font-weight:600;font-size:clamp(16px,1.5vw,26px);line-height:1.1}
.car em{position:absolute;inset:0;padding:12px 14px;display:flex;align-items:center;font-style:normal;font-size:clamp(14px,1.18vw,21px);line-height:1.28;opacity:0;transition:opacity .35s;color:#fff;background:rgba(34,26,20,.88)}
.eg .car button[aria-pressed=true] em{opacity:1}.eg .car button[aria-pressed=true]{background:#221a14}.eg .car button[aria-pressed=true] span{opacity:0}
.qua{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.qua img{max-width:100%;max-height:100%;border-radius:4px}
.pz{cursor:pointer;transition:fill .3s}.eg [hidden]{display:none!important}.eg .riga2{display:flex;flex-wrap:wrap;gap:8px}
@media(max-width:640px){.car{grid-template-columns:repeat(3,1fr)!important}.car button[aria-pressed="true"]{grid-column:1/-1}.car span{font-size:12px;padding:6px;overflow-wrap:anywhere}.eg{flex-direction:column}.eg .lato{flex:0 0 auto;max-height:52%;overflow:auto;justify-content:flex-start}.eg .lato .riga2{display:flex;flex-wrap:wrap;gap:6px}
.tmp-c{grid-template-columns:repeat(4,1fr)}.tmp-c button{font-size:12px}.tmp-c img{height:52px}.tmp-c b{font-size:16px}.tmp-d{font-size:15px;min-height:3.9em}.tmp-a text{font-size:11px}}
@media(prefers-reduced-motion:reduce){.eg .t,.car img,.car em,.pun button.n i{transition:none}}`;
document.head.append(st);
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ferma = el => ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => el.addEventListener(t, e => { if (e.target.closest('button,.tocca')) e.stopPropagation(); }));
const nudo = f => { f.style.cssText += ';background:none;border:0;box-shadow:none'; ferma(f); };
const niente = {enter() {}, leave() {}, resize() {}};
const premi = (f, q, k) => f.querySelectorAll(q).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === String(k)));
/* pulsanti in fila + frase: il disegno cambia quando si sceglie un passo */
const passi = (f, D, disegno, cambia, cls = 'v') => {
  nudo(f);
  f.innerHTML = `<div class="eg ${cls}">${disegno}<div class="riga">${D.map((d, i) => `<button data-k="${i}">${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite"></p></div>`;
  const vai = i => { premi(f, '.riga button', i); f.querySelector('.dice').textContent = D[i].d; cambia(i); };
  f.addEventListener('click', e => { const b = e.target.closest('.riga button'); if (b) vai(+b.dataset.k); });
  vai(0); return vai;
};

/* ---------- linea del tempo ---------- */
W.tempo = f => {
  /* una sola linea: le date con la loro immagine, i quattro periodi, i popoli negli stessi secoli */
  const D = TEMPO, n = D.length; let sc = 0; nudo(f);
  f.innerHTML = `<div class="tmp"><div class="tmp-c">${D.map((d, i) => `<button data-i="${i}"><img src="${d.f}" alt=""><b>${-d.a}</b><span>${d.n}</span></button>`).join('')}</div><svg class="tmp-a" role="img" aria-label="Linea del tempo"></svg><p class="tmp-d" aria-live="polite"></p></div>`;
  const a = f.querySelector('.tmp-a'), p = f.querySelector('.tmp-d'), carte = [...f.querySelectorAll('.tmp-c button')];
  const asse = () => {
    const w = f.clientWidth; if (!w) return;
    f.firstChild.classList.toggle('medio', w >= 600 && w < 860);
    const h = Math.max(110, a.clientHeight);
    const stretto = w < 600, X = y => 8 + (2600 - y) / 2600 * (w - 16), cima = stretto ? 6 : h * .27, alt = (h - cima - 24) / 4, box = a.getBoundingClientRect(), k = box.width / w || 1;
    a.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const barra = (r, c, y) => { const lw = X(r.b) - X(r.a), fs = Math.min(19, Math.max(12, innerWidth * .0105), (lw - 6) / r.n.length / .53); return `<rect class="${c}" x="${X(r.a)}" y="${y}" width="${lw}" height="${alt - 5}" rx="3"/>${fs < 9 ? '' : `<text class="su" style="font-size:${fs}px" x="${(X(r.a) + X(r.b)) / 2}" y="${y + (alt - 5) / 2 + 5}" text-anchor="middle">${r.n}</text>`}`; };
    let anni = ''; for (let y = stretto ? 2000 : 2500; y >= 0; y -= stretto ? 1000 : 500) anni += `<path class="gr" d="M${X(y)} ${cima}V${h - 18}"/><text x="${X(y)}" y="${h - 3}" text-anchor="${y ? 'middle' : 'end'}">${y}${y ? '' : ' a.C.'}</text>`;
    a.innerHTML = anni + PERIODI.map(r => barra(r, 're', cima)).join('') + POPOLI.map((r, i) => barra(r, r.c || 'al', cima + alt * r.r)).join('') +
      D.map((d, i) => { const x = X(-d.a), r = carte[i].getBoundingClientRect(), da = (r.left + r.width / 2 - box.left) / k;
        return (stretto ? '' : `<path class="fi${i === sc ? ' on' : ''}" d="M${da} 0V6L${x} ${cima - 10}V${cima}"/>`) + `<circle class="${i === sc ? 'on' : ''}" cx="${x}" cy="${cima}" r="${i === sc ? 7 : 4}"/>`; }).join('');
  };
  const vai = i => { sc = i; const d = D[i]; p.innerHTML = `<b>${-d.a} a.C.</b> <strong>${d.n}</strong> <span>${d.d}</span>`; carte.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); asse(); };
  f.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) vai(+b.dataset.i); });
  vai(0);
  return {enter: asse, leave() {}, resize: asse};
};

/* ---------- punti da toccare su una foto ---------- */
W.punti = (f, m) => {
  const D = PUNTI[m.k]; let sc = -1; nudo(f);
  const gr = D.g ? `<svg class="griglia" viewBox="0 0 ${D.g.col} 18" preserveAspectRatio="none" style="left:${D.g.x}%;top:${D.g.y}%;width:${D.g.w}%;height:${D.g.h}%;flex:none"><path d="${Array.from({length: 19}, (_, i) => `M0 ${i}H${D.g.col}`).join('')}${Array.from({length: D.g.col + 1}, (_, i) => `M${i} 0V18`).join('')}" stroke="#fff" stroke-width="1.6" vector-effect="non-scaling-stroke" fill="none"/><path d="${Array.from({length: 19}, (_, i) => `M0 ${i}H${D.g.col}`).join('')}${Array.from({length: D.g.col + 1}, (_, i) => `M${i} 0V18`).join('')}" stroke="#b23f1c" stroke-width=".8" vector-effect="non-scaling-stroke" fill="none"/></svg>` : '';
  f.innerHTML = `<div class="eg"><div class="pun"><div><img src="${D.f}" alt="${D.alt}">${gr}${D.p.map((p, i) => `<button class="n" data-k="${i}" style="left:${p.x}%;top:${p.y}%" aria-label="${p.n}"><i>${i + 1}</i></button>`).join('')}</div></div>
   <div class="lato"><div class="riga2">${D.p.map((p, i) => `<button data-k="${i}"><i>${i + 1}</i><span>${p.n}</span></button>`).join('')}${D.g ? '<button class="gri" aria-pressed="false"><i>#</i><span>La griglia</span></button>' : ''}</div><p class="dice" aria-live="polite">Tocca un punto della figura.</p></div></div>`;
  const vai = i => { sc = i; premi(f, '[data-k]', i); f.querySelector('.dice').textContent = D.p[i].d; };
  f.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (b) { vai(+b.dataset.k); return; }
    const g = e.target.closest('.gri'); if (g) { const su = g.getAttribute('aria-pressed') !== 'true'; g.setAttribute('aria-pressed', su); f.querySelector('.griglia').classList.toggle('su', su); if (su) { premi(f, '[data-k]', -1); f.querySelector('.dice').textContent = D.g.d; } } });
  const misura = () => { const b = f.querySelector('.pun'), d = b.firstElementChild, w = Math.min(b.clientWidth, b.clientHeight * D.r); d.style.width = w + 'px'; d.style.height = w / D.r + 'px'; };
  return {enter: misura, leave() {}, resize: misura};
};

/* ---------- carte da girare ---------- */
W.carte = (f, m) => {
  const D = CARTE[m.k], n = D.length; nudo(f);
  f.innerHTML = `<div class="eg v"><div class="car" style="grid-template-columns:repeat(${n > 8 ? 5 : n > 6 ? 4 : 3},1fr);grid-auto-rows:1fr">${D.map((d, i) => `<button data-k="${i}" aria-pressed="false"><img src="${d.f}" alt="" style="object-position:${d.o || '50% 50%'}"><span>${d.n}</span><em>${d.d}</em></button>`).join('')}</div></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  return niente;
};

/* ---------- figure nere e figure rosse: lo stesso disegno con le due tecniche ---------- */
W.figure = f => {
  const mea = Array.from({length: 9}, (_, i) => `M${236 + i * 26} 96h20v-16h-13v9h6`).join('');
  const svg = `<svg viewBox="0 0 700 400" role="img" aria-label="Un’anfora con una civetta">
   <path d="M286 22h128l-8 22H294z" fill="#221a14"/><path d="M306 44h88v34q70 14 88 96q14 90-66 158l14 34H270l14-34q-80-68-66-158q18-82 88-96z" fill="#cf7a3d"/>
   <path class="t fondo" d="M306 44h88v34q70 14 88 96q14 90-66 158l14 34H270l14-34q-80-68-66-158q18-82 88-96z" fill="#221a14"/>
   <path d="M306 58Q214 60 232 150M394 58Q486 60 468 150" fill="none" stroke="#221a14" stroke-width="15" stroke-linecap="round"/>
   <path class="t riga1" d="M236 116h228M226 296h248" stroke-width="4" fill="none"/>
   <g class="t civ"><path d="M350 138C392 138 398 168 390 190C414 218 404 268 366 284L372 292H328L334 284C296 268 286 218 310 190C302 168 308 138 350 138Z"/><path d="M394 214C424 238 420 268 404 288C396 268 392 246 386 236Z"/></g>
   <g class="t seg" fill="none" stroke-width="3.4" stroke-linecap="round"><circle cx="332" cy="168" r="12"/><circle cx="368" cy="168" r="12"/><path d="M350 176v12M318 214q32 20 64 0M314 232q36 22 72 0M316 250q34 20 68 0M340 284v8M360 284v8"/><circle cx="332" cy="168" r="3"/><circle cx="368" cy="168" r="3"/></g>
   <g class="t ramo" stroke-width="5" stroke-linecap="round" fill="none"><path d="M268 286Q246 232 270 178M268 262q-18-6-20-20M262 232q16-8 16-24M264 206q-16-6-16-20"/></g></svg>`;
  const C = '#cf7a3d', N = '#221a14';
  passi(f, FIGURE, svg, i => {
    const fig = [C, N, C][i], seg = [C, C, N][i], q = s => f.querySelector(s);
    q('.fondo').style.opacity = i === 2 ? 1 : 0; q('.civ').style.fill = fig; q('.civ').style.opacity = i ? 1 : 0; q('.seg').style.stroke = seg; q('.seg').style.opacity = i ? 1 : 0;
    q('.ramo').style.stroke = [C, N, C][i]; q('.ramo').style.opacity = i ? 1 : 0; q('.riga1').style.stroke = i === 2 ? C : N; q('.riga1').style.opacity = i ? 1 : 0;
  });
  return niente;
};

/* ---------- come si costruiva un tempio ---------- */
W.cantiere = f => {
  const col = [0, 1, 2, 3, 4, 5], X = i => 612 + i * 58;
  const tamb = (i, j) => `<rect x="${X(i) - 13 + j}" y="${290 - j * 34 - 34}" width="${26 - 2 * j}" height="33" rx="2"/>`;
  const svg = `<svg viewBox="0 0 1000 400" role="img" aria-label="Dalla cava al tempio finito">
   <path d="M0 330H1000V400H0Z" fill="#b99b6b"/><path d="M0 330V120L60 90L120 130L190 150L230 210L250 330Z" fill="#cfc3ae"/><path d="M0 200H214M0 262H240M70 100V330M150 140V330" stroke="#a3947a" stroke-width="3"/>
   <g class="cava t"><rect x="150" y="262" width="64" height="68" fill="#efe7d8" stroke="#8c7a5e" stroke-width="3"/><path d="M182 262v-22M176 236h12M160 270l-10 8M214 296l12 6" stroke="#6b4a2a" stroke-width="5"/></g>
   <g class="ruote t"><g transform="translate(300 0)"><path d="M150 292h90" stroke="#6b4a2a" stroke-width="6"/><rect x="26" y="262" width="112" height="46" fill="#efe7d8" stroke="#8c7a5e" stroke-width="3"/><g fill="none" stroke="#6b4a2a" stroke-width="7"><circle cx="26" cy="285" r="42"/><circle cx="140" cy="285" r="42"/><path d="M26 243v84M-16 285h84M140 243v84M98 285h84" stroke-width="4"/></g>
    <g fill="#8a6b42"><path d="M238 262q2-14 18-14h62q10-14 24-12l16 10q6 8 0 14l-14 4q-6 14-14 18v48h-9v-38h-52v38h-10v-40q-20-6-21-28z"/><path d="M340 238q2-14 14-16M350 238q8-6 14-4" stroke="#efe7d8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M238 262q-10 16-6 34" stroke="#8a6b42" stroke-width="4" fill="none"/><circle cx="349" cy="246" r="2.200" fill="#221a14"/></g></g></g>
   <path d="M574 330h370v-12H574zM584 318h350v-12H584zM594 306h330v-16H594z" fill="#efe7d8" stroke="#b8a98e" stroke-width="1.5"/>
   <g class="t meta" fill="#efe7d8" stroke="#b8a98e" stroke-width="1.5">${col.map(i => tamb(i, 0) + (i < 4 ? tamb(i, 1) : '')).join('')}</g>
   <g class="t gru"><path d="M738 306L790 70M842 306L790 70M760 206h60M790 70L700 306" stroke="#6b4a2a" stroke-width="7" fill="none"/><circle cx="790" cy="76" r="10" fill="#efb93a"/><circle cx="764" cy="190" r="13" fill="none" stroke="#6b4a2a" stroke-width="5"/><g class="t carico"><path d="M790 86v104" stroke="#221a14" stroke-width="2.5"/><path d="M778 190h24l-3 32h-18z" fill="#efe7d8" stroke="#8c7a5e" stroke-width="2"/></g></g>
   <g class="t finito"><g fill="#efe7d8" stroke="#b8a98e" stroke-width="1.5">${col.map(i => `<path d="M${X(i) - 13} 290L${X(i) - 9} 128h18L${X(i) + 13} 290z"/><path d="M${X(i) - 4} 290V130M${X(i) + 4} 290V130" stroke="#c9bba0"/><path d="M${X(i) - 18} 118h36v8q-8 4-10 6h-16q-2-2-10-6z"/>`).join('')}<path d="M590 98h338v20H590z"/></g>
    <path d="M590 78h338v20H590z" fill="#2f63a8"/><g fill="#f6efe2">${Array.from({length: 11}, (_, i) => `<rect x="${600 + i * 30.5}" y="80" width="15" height="16"/>`).join('')}</g><path d="M578 78h362v-8H578z" fill="#efe7d8" stroke="#b8a98e"/><path d="M582 70L759 14L936 70z" fill="#b23f1c" stroke="#efe7d8" stroke-width="7"/></g></svg>`;
  passi(f, CANTIERE, svg, i => {
    const q = s => f.querySelector(s), o = (s, v) => q(s).style.opacity = v ? 1 : 0;
    o('.cava', i === 0); o('.ruote', i === 1); q('.ruote').style.transform = `translateX(${[-190, -70, 0, 0][i]}px)`; o('.meta', i === 2); o('.gru', i === 2); q('.carico').style.transform = `translateY(${i === 2 ? 0 : 50}px)`; o('.finito', i === 3);
  });
  return niente;
};

/* ---------- le parti del tempio: guarda e poi gioca ---------- */
W.parti = f => {
  const X = i => 170 + i * 72, A = {
    frontone: 'M112 118L350 30L588 118Z', cornice: 'M100 118H600V134H100Z', fregio: 'M118 134H582V170H118Z', architrave: 'M118 170H582V198H118Z',
    capitello: Array.from({length: 6}, (_, i) => `M${X(i) - 26} 198h52v8q-12 5-14 14h-24q-2-9-14-14z`).join(''), fusto: Array.from({length: 6}, (_, i) => `M${X(i) - 18} 344L${X(i) - 12} 220h24L${X(i) + 18} 344z`).join(''), gradini: 'M118 344H582V360H118ZM104 360H596V376H104ZM90 376H610V392H90Z'};
  const col = {frontone: '#e4d6bd', cornice: '#cdbb9b', fregio: '#d8c7a8', architrave: '#e4d6bd', capitello: '#cdbb9b', fusto: '#efe4cf', gradini: '#cdbb9b'};
  let gioco = false, chiesta = 0, giuste = 0, L = [];
  nudo(f);
  f.innerHTML = `<div class="eg prt"><svg viewBox="80 20 540 380" role="img" aria-label="La facciata di un tempio dorico">${PARTI.map(p => `<path class="pz tocca" data-k="${p.k}" d="${A[p.k]}" fill="${col[p.k]}" stroke="#7d6a50" stroke-width="1.6"/>`).join('')}
    <g pointer-events="none" stroke="#7d6a50" stroke-width="1.6">${Array.from({length: 11}, (_, i) => `<path d="M${124 + i * 43.600} 136v32M${131 + i * 43.600} 136v32M${138 + i * 43.600} 136v32"/>`).join('')}${Array.from({length: 6}, (_, i) => `<path d="M${X(i) - 5} 222L${X(i) - 7} 342M${X(i) + 5} 222L${X(i) + 7} 342" opacity=".5"/>`).join('')}<path d="M150 114L350 42L550 114Z" fill="none"/></g></svg>
   <div class="lato"><div class="riga2">${PARTI.map(p => `<button data-k="${p.k}">${p.n}</button>`).join('')}</div><p class="dice" aria-live="polite"></p><div class="riga2"><button class="pieno via">Gioca</button></div></div></div>`;
  const p = f.querySelector('.dice'), via = f.querySelector('.via'), nomi = f.querySelector('.riga2');
  const segna = (k, c) => f.querySelectorAll('.pz').forEach(z => z.style.fill = z.dataset.k === k ? c || '#e58a4f' : '');
  const vedi = k => { premi(f, '.riga2 [data-k]', k); segna(k); p.textContent = PARTI.find(x => x.k === k).d; };
  const chiedi = () => { segna(null); p.innerHTML = `<b>${PARTI[L[chiesta]].n}</b>${'Dove si trova? Tocca il disegno.'}`; };
  const parti = () => { gioco = true; giuste = 0; chiesta = 0; L = PARTI.map((_, i) => i).sort(() => Math.random() - .5); nomi.hidden = true; via.textContent = 'Torna ai nomi'; chiedi(); };
  f.addEventListener('click', e => {
    if (e.target.closest('.via')) { if (gioco) { gioco = false; nomi.hidden = false; via.textContent = 'Gioca'; vedi(PARTI[0].k); } else parti(); return; }
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
    if (!gioco) { vedi(k); return; }
    if (chiesta >= L.length || f.dataset.fermo) return;
    const giusta = PARTI[L[chiesta]];
    if (k === giusta.k) { segna(k, '#7fae5b'); giuste++; f.dataset.fermo = 1; setTimeout(() => { delete f.dataset.fermo; if (!gioco) return; chiesta++; if (chiesta < L.length) chiedi(); else { segna(null); p.textContent = 'Le hai trovate tutte!'; } }, 900); }
    else { segna(k, '#c9563a'); }
  });
  vedi(PARTI[0].k); return niente;
};

/* ---------- la fusione a cera persa: una testa vista in sezione ---------- */
W.cera = f => {
  const T = 'M300 350V286C262 270 244 232 250 180C254 116 300 82 356 82C414 82 452 122 452 176C452 190 466 206 470 218C472 226 458 230 454 234C458 246 452 252 446 254C450 264 444 272 438 276C436 296 416 302 392 298L388 350Z';
  const svg = `<svg viewBox="0 0 700 400" role="img" aria-label="Sezione di una testa di bronzo durante la fusione">
   <path class="t mant" d="${T}" fill="none" stroke="#b07a4c" stroke-width="116" stroke-linejoin="round"/><g class="t canali"><path d="M352 74V10M284 118L236 34" stroke-width="16" fill="none"/></g>
   <path class="t strato" d="${T}" fill="none" stroke-width="40" stroke-linejoin="round"/><path class="t anima" d="${T}" fill="#8a5b38"/><path class="t vuoto" d="${T}" fill="var(--bg)"/>
   <g class="t chiodi" stroke="#3b3b3b" stroke-width="5"><path d="M228 200h46M438 130l28-26M330 60v50M410 312l34 14"/></g>
   <g class="t fuoco"><path d="M250 398c-20-22 4-34 0-54c20 12 26 34 14 54zM330 398c-20-22 4-34 0-54c20 12 26 34 14 54zM420 398c-20-22 4-34 0-54c20 12 26 34 14 54z" fill="#ef8a2b"/><path d="M286 362v26M400 362v26" stroke="#e8c15a" stroke-width="9" stroke-linecap="round"/></g>
   <g class="t colata"><path d="M352 0v60" stroke="#ff9c33" stroke-width="12"/><path d="M372 6h96l-14 40h-60z" fill="#6b4a2a"/><path d="M372 10l-20-6" stroke="#ff9c33" stroke-width="8"/></g>
   <g class="t volto" fill="none" stroke-width="4" stroke-linecap="round"><path d="M408 178q14-8 26 0M412 188q10 6 18 0M424 252q12 2 20-2M330 190q-16 12-4 34q14 6 20-8M262 170q30-52 92-58q52 2 78 42M258 200q18 8 22 34"/></g></svg>`;
  passi(f, CERA, svg, i => {
    const q = s => f.querySelector(s), o = (s, v) => q(s).style.opacity = v ? 1 : 0;
    o('.mant', i >= 2 && i < 5); o('.canali', i >= 2 && i < 5); q('.canali').style.stroke = ['', '', '#e8c15a', 'var(--bg)', '#c98036', ''][i] || '#e8c15a'; o('.strato', i >= 1); q('.strato').style.stroke = ['#e8c15a', '#e8c15a', '#e8c15a', 'light-dark(#f7f1e6,#0f0b09)', '#c98036', '#a9702f'][i];
    o('.anima', i < 5); o('.vuoto', i === 5); o('.chiodi', i === 2 || i === 3 || i === 4); o('.fuoco', i === 3); o('.colata', i === 4); o('.volto', i === 5 || i === 1); q('.volto').style.stroke = i === 5 ? '#5d3a14' : 'transparent';
  });
  return niente;
};

/* ---------- il Partenone e il rettangolo aureo ---------- */
W.aureo = f => {
  const c = Array.from({length: 8}, (_, i) => 64 + i * 81.7), q = 382, svg = `<svg viewBox="-10 -14 720 430" role="img" aria-label="La facciata del Partenone dentro un rettangolo aureo"><g transform="translate(40 0)">
   <g fill="light-dark(#e2d3b6,#cbb994)" stroke="#8c7a5e" stroke-width="1.6"><path d="M-14 382h646v-10H-14zM-6 372h630v-10H-6zM0 362h618v-10H0z"/>${c.map(x => `<path d="M${x - 45} 352L${x - 41} 158h30L${x - 7} 352z"/><path d="M${x - 48} 146h44v7l-8 6h-28l-8-6z"/>`).join('')}<path d="M6 122h606v24H6zM6 96h606v26H6zM-6 88h630v8H-6z"/><path d="M-6 88L309 0L624 88z"/></g>
   <g stroke="#8c7a5e" stroke-width="2">${Array.from({length: 15}, (_, i) => `<path d="M${12 + i * 41.600} 97v24M${19 + i * 41.600} 97v24"/>`).join('')}</g>
   <g fill="none" stroke="#b23f1c" stroke-width="5"><path class="t r1" d="M0 0H618V382H0Z"/><path class="t r2" d="M382 0V382"/><path class="t r3" d="M382 146H618M472 0V146M472 90H382"/><path class="sp" pathLength="1" d="M0 382A382 382 0 0 1 382 0A236 236 0 0 1 618 236" /></g>
   <g class="t et" font-size="22" font-weight="600"><text x="309" y="408" text-anchor="middle">1,618</text><text x="-14" y="196" text-anchor="middle" transform="rotate(-90 -14 196)">1</text></g></g></svg>`;
  passi(f, AUREO, svg.replace('M0 382A382 382 0 0 1 382 0A236 236 0 0 1 618 236', 'M0 382A382 382 0 0 1 382 0A236 236 0 0 1 618 236A146 146 0 0 1 472 382').replace('M382 146H618M472 0V146M472 90H382', 'M382 236H618M472 236V382'), i => {
    const o = (s, v) => f.querySelector(s).style.opacity = v ? 1 : 0; o('.r1', i > 0); o('.et', i > 0); o('.r2', i > 1); o('.r3', i > 2);
    const s = f.querySelector('.sp'); s.style.strokeDasharray = 1; s.style.transition = quieto ? 'none' : 'stroke-dashoffset 1.6s'; s.style.strokeDashoffset = i > 2 ? 0 : 1; s.style.opacity = i > 2 ? 1 : 0;
  });
  return niente;
};

/* ---------- la storia del Partenone ---------- */
W.storia = f => {
  const C = Array.from({length: 17}, (_, i) => 108 + i * 48), st = i => `<g class="${i > 5 && i < 12 ? 't cen' : 'lat'}"><path d="M${C[i] - 13} 312L${C[i] - 10} 176h20L${C[i] + 13} 312z"/><path d="M${C[i] - 15} 166h30l-4 10h-22z"/></g>`;
  const svg = `<svg viewBox="0 0 1000 400" role="img" aria-label="Il Partenone nei secoli">
   <path d="M0 400V372Q240 340 500 340T1000 372V400Z" fill="#b99b6b"/><g fill="#efe4cf" stroke="#8c7a5e" stroke-width="1.6"><path d="M70 344h860v-12H70zM78 332h844v-10H78zM84 322h832v-10H84z"/>
   <path class="t cella" d="M170 312V190H830V312Z" fill="#cbb994"/>${C.map((_, i) => st(i)).join('')}<path class="t tr1" d="M88 140h300v26H88zM660 140h252v26H660z"/><path class="t tr2" d="M388 140h272v26H388z"/></g>
   <g class="t tetto"><path d="M74 140h852l-20-44H94z" fill="#c26a3e"/><path d="M94 96h812M88 110h824M82 125h836" stroke="#a4522c" stroke-width="2"/></g>
   <g class="t colori"><path d="M88 140h824v12H88z" fill="#2f63a8"/>${Array.from({length: 33}, (_, i) => `<path d="M${94 + i * 25} 141h10v10h-10z" fill="#f6efe2"/>`).join('')}</g>
   <g class="t croce" fill="#efb93a"><path d="M494 40h12v16h16v12h-16v28h-12V68h-16V56h16z"/><path d="M120 312V206q0-24 26-24t26 24v106z" fill="#cbb994" stroke="#8c7a5e"/></g>
   <g class="t mina"><path d="M856 140V44h34v96z" fill="#efe4cf" stroke="#8c7a5e" stroke-width="2"/><path d="M848 44h50L873 4z" fill="#5d7340"/><path d="M850 70h46v8h-46z" fill="#cbb994"/></g>
   <g class="t scoppio"><path d="M524 60l22 66 62-40-24 68 76-6-58 46 60 40-76-6 18 66-54-42-26 62-26-62-54 42 18-66-76 6 60-40-58-46 76 6-24-68 62 40z" fill="#ef8a2b"/><path d="M524 130l12 34 34-16-14 34 36 6-34 16 18 32-34-12-18 34-18-34-34 12 18-32-34-16 36-6-14-34 34 16z" fill="#ffe08a"/></g>
   <g class="t rovine" fill="#d8c7a8" stroke="#8c7a5e"><path d="M396 330h40v14h-40zM460 322l34-8 6 18-34 8zM540 332h52v12h-52zM620 318l26 6-6 18-28-6z"/></g></svg>`;
  passi(f, STORIA, svg, i => {
    const o = (s, v) => f.querySelectorAll(s).forEach(x => x.style.opacity = v ? 1 : 0);
    o('.colori', i === 0); o('.tetto', i < 3); o('.croce', i === 1); o('.mina', i === 2); o('.scoppio', i === 3); o('.cen', i < 4); o('.tr2', i < 4); o('.cella', i < 4); o('.rovine', i === 4);
  });
  return niente;
};

/* ---------- a quale periodo appartiene? ---------- */
W.periodo = f => {
  nudo(f); let i = 0, data = false; const R = [['a', 'Arcaico'], ['c', 'Classico'], ['e', 'Ellenistico']];
  f.innerHTML = `<div class="eg v"><div class="qua"><img alt=""></div><p class="dice" aria-live="polite"></p><div class="riga">${R.map(([k, n]) => `<button data-r="${k}">${n}</button>`).join('')}<button class="pieno poi" hidden>Prossima statua</button></div></div>`;
  const g = f.querySelector('img'), p = f.querySelector('.dice'), poi = f.querySelector('.poi'), B = f.querySelectorAll('[data-r]');
  const vedi = () => { data = false; g.src = PERIODO[i].f; p.textContent = 'Guarda la posa, i muscoli e il volto. Di che periodo è?'; poi.hidden = true; B.forEach(b => { b.hidden = false; b.removeAttribute('aria-pressed'); }); };
  f.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b === poi) { i = (i + 1) % PERIODO.length; vedi(); return; }
    if (data) return; data = true; B.forEach(x => { x.hidden = x.dataset.r !== PERIODO[i].r; x.setAttribute('aria-pressed', !x.hidden); }); poi.hidden = false; p.textContent = PERIODO[i].d; });
  vedi(); return niente;
};

/* ---------- il meandro: dal modulo al fregio ---------- */
W.meandro = f => {
  const u = 24, M = (x, y) => `M${x} ${y + 5 * u}V${y}H${x + 5 * u}V${y + 4 * u}H${x + 2 * u}V${y + 2 * u}H${x + 3 * u}`, uno = [0, 1, 2, 3, 4].map(i => { const x = 56 + i * 7 * u; return `<path class="mo t" pathLength="1" d="${M(x, 120)}M${x + 5 * u} ${120 + 4 * u}" />`; }).join('');
  let gr = ''; for (let i = 0; i <= 36; i++) gr += `M${56 + i * u - u} ${96}v${7 * u}`; for (let i = 0; i <= 7; i++) gr += `M32 ${96 + i * u}h${36 * u}`;
  const fregio = 'M32 240H56' + [0, 1, 2, 3, 4].map(i => { const x = 56 + i * 7 * u; return `V120H${x + 5 * u}V216H${x + 2 * u}V168H${x + 3 * u}V192H${x + 4 * u}V144H${x + u}V240H${x + 7 * u}`; }).join('');
  const svg = `<svg viewBox="20 60 880 240" role="img" aria-label="La costruzione di un meandro"><rect class="t sf" x="32" y="96" width="864" height="168" fill="#cf7a3d"/><path class="t gr" d="${gr}" stroke="var(--mut)" stroke-width="1" fill="none"/>
   <path class="uno" pathLength="1" d="M32 240H56V120H176V216H104V168H128V192H152V144H80V240H224" fill="none" stroke="#b23f1c" stroke-width="10"/><path class="tut" pathLength="1" d="${fregio}" fill="none" stroke-width="10"/></svg>`;
  passi(f, MEANDRO, svg, i => {
    const q = s => f.querySelector(s), tr = quieto ? 'none' : 'stroke-dashoffset 2.4s linear,opacity .5s,stroke .8s';
    q('.gr').style.opacity = i < 3 ? .8 : 0; q('.sf').style.opacity = i === 3 ? 1 : 0;
    for (const [s, su] of [['.uno', i === 1], ['.tut', i > 1]]) { const e = q(s); e.style.transition = tr; e.style.strokeDasharray = 1; e.style.strokeDashoffset = su ? 0 : 1; e.style.opacity = su ? 1 : 0; }
    q('.tut').style.stroke = i === 3 ? '#221a14' : '#b23f1c';
  });
  return niente;
};

/* ---------- modelli Blender (visore degli edifici) ---------- */
W.atreo3d = pagina3D('atreo-3d.html', 'Tesoro di Atreo · modello 3D');
W.epidauro3d = pagina3D('epidauro-3d.html', 'Teatro di Epidauro · modello 3D');
}

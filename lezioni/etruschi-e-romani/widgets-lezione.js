/* Attività aggiunte ai Romani con l'ordine del libro. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   I testi stanno in data.js (DATE, PAROLE, STANZE, COLONNA, PASSI3, TINTE). */
{
const st = document.createElement('style');
st.textContent = `
.ro{position:absolute;inset:0;display:flex;gap:clamp(10px,2.4%,30px);color:var(--ink);font-family:var(--fut)}.ro.v{flex-direction:column}
.ro svg{display:block;flex:1;min-width:0;min-height:0;width:100%;height:100%}.ro svg text{font-family:var(--fut);fill:var(--ink)}
.ro button{min-height:44px;padding:6px 14px;border:1px solid var(--line);border-radius:0;background:none;color:var(--ink);font:500 clamp(15px,1.2vw,20px)/1.15 var(--fut);text-align:start;cursor:pointer;touch-action:manipulation}
.ro button[aria-pressed=true]{background:var(--och);border-color:var(--och);color:#fff}.ro button:focus-visible,.ro .tocca:focus-visible{outline:3px solid var(--och);outline-offset:2px}
.ro .riga{flex:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.ro .dice{margin:0;font-size:clamp(16px,1.45vw,25px);line-height:1.32}.ro .dice b{color:var(--och);font-weight:600}
.ro.v>.dice{flex:none;text-align:center;max-width:56em;margin-inline:auto;min-height:2.7em}
.ro .tocca{cursor:pointer}
.lin{flex:1;min-height:0;display:grid;grid-template-rows:auto 1fr auto;gap:clamp(6px,1.2vh,14px)}
.lin .fila{display:grid;gap:clamp(4px,.7vw,12px)}.lin .fila button{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:4px 2px 6px;border:0;border-bottom:3px solid transparent;text-align:center;font-size:clamp(13px,1.1vw,20px)}
.lin .fila b{font:700 clamp(16px,1.5vw,28px)/1.1 var(--fut);color:var(--och)}.lin .fila span{text-wrap:balance}
.ro .lin .fila button[aria-pressed=true]{background:none;color:var(--ink);border-color:var(--och)}
.lin img{width:100%;height:clamp(70px,22vh,240px);object-fit:cover}.lin svg{height:100%;min-height:90px}
.lin .fi{fill:none;stroke:var(--mut);stroke-width:1.2;opacity:.6}.lin .fi.on{stroke:var(--och);stroke-width:2.5;opacity:1}.lin circle{fill:var(--ink)}.lin circle.on{fill:var(--och)}
.lin text.su{fill:#fff;font-weight:600}.lin text.an{fill:var(--mut);font-size:clamp(12px,1vw,18px)}
.crt{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:1fr;gap:12px}
.ro .crt button{position:relative;padding:0;border:0;overflow:hidden;min-width:0;min-height:0;background:#221a14;color:#fff}
.crt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.crt span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-weight:600;font-size:clamp(15px,1.45vw,26px);line-height:1.1}
.crt em{position:absolute;inset:0;padding:10px 14px;display:flex;align-items:center;font-style:normal;font-size:clamp(14px,1.2vw,21px);line-height:1.28;opacity:0;transition:opacity .35s;color:#fff;background:rgba(34,26,20,.9)}
.ro .crt button[aria-pressed=true]{background:#221a14}.ro .crt button[aria-pressed=true] em{opacity:1}.ro .crt button[aria-pressed=true] span{opacity:0}
.dom .muro{fill:light-dark(#fffdf8,#2b241e);stroke:var(--ink);stroke-width:5}.dom .st{fill:light-dark(#ead9bb,#51432f);stroke:var(--ink);stroke-width:2.5;transition:fill .25s}
.dom .st.acqua{fill:#6fa9bf}.dom .st.verde{fill:light-dark(#b9c99a,#55683f)}.dom .qui .st{fill:#e58a4f}.dom .pil{fill:var(--ink)}
.dom .nu circle,.spa .nu circle{fill:var(--och);stroke:#fff;stroke-width:2}.dom .nu text,.spa .nu text{fill:#fff!important;font-weight:700;font-size:19px}
.spa .pi{fill:light-dark(#ead9bb,#6a5a45);stroke:var(--ink);stroke-width:2}.spa .vu{fill:light-dark(#8b7558,#1d1814)}.spa .fr{fill:none;stroke:var(--mut);stroke-width:2}.spa .qui .nu circle{fill:#fff;stroke:var(--och);stroke-width:5}.spa .qui .nu text{fill:#8c2f12!important}
.spa .sc{stroke:#e9d6b2;stroke-width:3;fill:none}.spa .qui text.no{fill:var(--och);font-weight:700}
.p3{flex:1;min-height:0;display:flex;justify-content:center}.p3 img{max-width:100%;max-height:100%;object-fit:contain}
.tin{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:12px}
.ro .tin button{border:0;color:#fff;font-size:clamp(18px,2vw,34px);font-weight:600;display:flex;align-items:flex-end;padding:14px 18px;min-height:0}.ro .tin button[aria-pressed=true]{outline:5px solid var(--och);outline-offset:3px}
@media(max-width:640px){.lin .fila{grid-template-columns:repeat(4,1fr)!important}.lin svg+.fila{grid-template-columns:repeat(5,1fr)!important;gap:4px}.lin svg+.fila b{font-size:12px!important}.lin svg+.fila button{font-size:11px!important}.lin img{height:54px}.crt{grid-template-columns:repeat(2,1fr)}.ro .dice{font-size:15px}.crt em{font-size:13px;padding:6px 8px}.lin .fila b{font-size:14px}.lin .fila button{font-size:12px}}
@media(prefers-reduced-motion:reduce){.crt em,.dom .st{transition:none}}`;
document.head.append(st);
const nudo = f => { f.style.cssText += ';background:none;border:0;box-shadow:none';
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => f.addEventListener(t, e => { if (e.target.closest('button,.tocca')) e.stopPropagation(); })); };
const niente = { enter() {}, leave() {}, resize() {} };
/* i gruppi del disegno si usano anche da tastiera */
const tasti = f => f.addEventListener('keydown', e => { const g = e.target.closest('.tocca'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
const scrivi = (p, n, d) => { p.innerHTML = `<b>${n}</b> <span>${d}</span>`; };

/* ---------- le date di Roma: avvenimenti sopra, opere sotto ---------- */
/* modello Blender con il visore comune (pantheon-3d.js) */
W.pantheon3d = pagina3D('pantheon-3d.html', 'Pantheon · modello 3D');
W.tempo = f => {
  const D = DATE, S1 = D.map((d, i) => i).filter(i => !D[i].o), S2 = D.map((d, i) => i).filter(i => D[i].o); let sc = 0; nudo(f);
  const anno = d => d.e || (d.a < 0 ? -d.a + ' a.C.' : d.a + ' d.C.');
  f.innerHTML = `<div class="ro v"><div class="lin"><div class="fila" style="grid-template-columns:repeat(${S1.length},1fr)">${S1.map(i => `<button data-k="${i}"><b>${anno(D[i])}</b><span>${D[i].n}</span></button>`).join('')}</div>
   <svg role="img" aria-label="Linea del tempo"></svg><div class="fila" style="grid-template-columns:repeat(${S2.length},1fr)">${S2.map(i => `<button data-k="${i}"><img src="${I(D[i].f)}" alt=""><b>${anno(D[i])}</b><span>${D[i].n}</span></button>`).join('')}</div></div><p class="dice" aria-live="polite"></p></div>`;
  const a = f.querySelector('svg'), p = f.querySelector('.dice'), B = k => f.querySelector(`button[data-k="${k}"]`);
  const asse = () => {
    const box = a.getBoundingClientRect(), w = a.clientWidth, h = a.clientHeight; if (!w || !h) return;
    const q = box.width / w || 1, X = y => 8 + (y + 800) / 1300 * (w - 16), y0 = h * .5 - 15, st = w < 560, fs = Math.min(20, Math.max(12, w * .013));
    a.setAttribute('viewBox', `0 0 ${w} ${h}`);
    a.innerHTML = [[-753, -509, 'Età regia', '#8a6a3c'], [-509, -27, 'Repubblica', '#a8552c'], [-27, 476, 'Impero', '#7d2f1c']].map(([x, y, n, c]) =>
      `<rect x="${X(x)}" y="${y0}" width="${X(y) - X(x)}" height="30" fill="${c}"/><text class="su" font-size="${fs}" x="${(X(x) + X(y)) / 2}" y="${y0 + 21}" text-anchor="middle">${n}</text>`).join('') +
      D.map((d, i) => { const r = B(i).getBoundingClientRect(), da = (r.left + r.width / 2 - box.left) / q, x = X(d.a), y = d.o ? y0 + 30 : y0, on = i === sc ? ' on' : '';
        return (st ? '' : `<path class="fi${on}" d="M${da} ${d.o ? h : 0}L${x} ${d.o ? y + 10 : y - 10}V${y}"/>`) + `<circle class="${on}" cx="${x}" cy="${y}" r="${on ? 7 : 4}"/>`; }).join('');
  };
  const vai = k => { sc = k; f.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k)); const d = D[k]; p.innerHTML = `<b>${anno(d)}</b> <span>${d.d}</span>`; asse(); };
  f.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) vai(+b.dataset.k); });
  vai(0); return { enter: asse, leave() {}, resize: asse };
};

/* ---------- carte: immagine e nome, poi la definizione ---------- */
W.carte = f => {
  nudo(f); f.innerHTML = `<div class="ro v"><div class="crt">${PAROLE.map(d => `<button aria-pressed="false"><img src="${I(d.f)}" alt="" style="object-position:${d.o || '50% 50%'}"><span>${d.n}</span><em>${d.d}</em></button>`).join('')}</div></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('.crt button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  return niente;
};

/* ---------- pianta della domus ---------- */
W.domus = f => {
  nudo(f); tasti(f);
  const pil = [0, 1, 2, 3, 4, 5].flatMap(i => [[590 + i * 66, 98], [590 + i * 66, 422]]).concat([1, 2, 3, 4].flatMap(i => [[590, 98 + i * 65], [920, 98 + i * 65]])).map(([x, y]) => `<circle class="pil" cx="${x}" cy="${y}" r="6"/>`).join('');
  const ord = STANZE.map((_, i) => i).sort((a, b) => STANZE[b].r[0][2] * STANZE[b].r[0][3] - STANZE[a].r[0][2] * STANZE[a].r[0][3]);
  f.innerHTML = `<div class="ro v dom"><svg viewBox="0 0 1000 520" role="group" aria-label="Pianta di una domus"><rect class="muro" x="10" y="30" width="980" height="460"/>${ord.map(i => { const s = STANZE[i], [x, y, w, h] = s.r[0];
    const cx = i === 8 ? 755 : i === 2 ? 180 : x + w / 2, cy = i === 8 ? 72 : i === 2 ? 190 : y + h / 2;
    return `<g class="tocca" data-k="${i}" tabindex="0" role="button" aria-label="${s.n}">${s.r.map(r => `<rect class="st${i === 3 ? ' acqua' : i === 9 ? ' verde' : ''}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('')}${i === 8 ? pil : ''}<g class="nu"><circle cx="${cx}" cy="${cy}" r="19"/><text x="${cx}" y="${cy + 7}" text-anchor="middle">${i + 1}</text></g></g>`; }).join('')}</svg><p class="dice" aria-live="polite">Tocca una stanza della casa.</p></div>`;
  f.addEventListener('click', e => { const g = e.target.closest('.tocca'); if (!g) return; const k = +g.dataset.k; f.querySelectorAll('.tocca').forEach(x => x.classList.toggle('qui', x === g)); const s = STANZE[k];
    f.querySelector('.dice').innerHTML = `<b>${s.n}</b> <i lang="la">(${s.l})</i> <span>${s.d}</span>`; });
  return niente;
};

/* ---------- la Colonna Traiana aperta ---------- */
W.spaccato = f => {
  nudo(f); tasti(f); const X = 250, giri = Array.from({ length: 12 }, (_, i) => `<path class="fr" d="M${X - 36} ${150 + i * 25}q36 -4 72 -20"/>`).join('');
  const scala = Array.from({ length: 13 }, (_, i) => `<path class="sc" d="M${X + (i % 2 ? 15 : -15)} ${446 - i * 24}L${X + (i % 2 ? -15 : 15)} ${434 - i * 24}"/>`).join('');
  f.innerHTML = `<div class="ro v spa"><svg viewBox="0 0 640 560" role="group" aria-label="Spaccato della Colonna Traiana">
   <path class="pi" d="M${X - 80} 548V462H${X + 80}V548Z"/><path class="pi" d="M${X - 58} 462V446H${X + 58}V462Z"/><rect class="vu" x="${X - 34}" y="488" width="68" height="42"/>
   <path class="pi" d="M${X - 38} 446L${X - 34} 128H${X + 34}L${X + 38} 446Z"/>${giri}<rect class="vu" x="${X - 17}" y="112" width="34" height="334"/>${scala}
   <path class="pi" d="M${X - 34} 128L${X - 52} 108V96H${X + 52}V108L${X + 34} 128Z"/><rect class="pi" x="${X - 20}" y="74" width="40" height="22"/><path class="pi" d="M${X - 13} 74L${X - 9} 34H${X + 9}L${X + 13} 74Z"/><circle class="pi" cx="${X}" cy="24" r="9"/>
   ${COLONNA.map((c, i) => { const y = c.y * 5.6; return `<g class="tocca" data-k="${i}" tabindex="0" role="button" aria-label="${c.n}"><rect x="${X + 20}" y="${y - 26}" width="360" height="52" fill="transparent"/><path d="M${X + [30, 14, 36, 48, 12][i]} ${y}H${X + 122}" stroke="var(--och)" stroke-width="2.5"/><g class="nu"><circle cx="${X + 140}" cy="${y}" r="19"/><text x="${X + 140}" y="${y + 7}" text-anchor="middle">${i + 1}</text></g><text class="no" x="${X + 170}" y="${y + 8}" font-size="23">${c.n}</text></g>`; }).join('')}</svg><p class="dice" aria-live="polite">Tocca un numero, dal basso verso l’alto.</p></div>`;
  f.addEventListener('click', e => { const g = e.target.closest('.tocca'); if (!g) return; f.querySelectorAll('.tocca').forEach(x => x.classList.toggle('qui', x === g)); const c = COLONNA[+g.dataset.k]; scrivi(f.querySelector('.dice'), c.n, c.d); });
  return niente;
};

/* ---------- il Colosseo in tre passi: che cos'è, com'è fatto, che cosa vuole dire ---------- */
W.passi3 = f => {
  nudo(f); f.innerHTML = `<div class="ro v"><div class="p3"><img src="${I('n_colosseo.webp')}" alt="Il Colosseo"></div><div class="riga">${PASSI3.map((d, i) => `<button data-k="${i}" aria-pressed="false">${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite">Guarda l’edificio e prova a rispondere, poi tocca una domanda.</p></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); f.querySelector('.dice').textContent = PASSI3[+b.dataset.k].d; });
  return niente;
};

/* ---------- i colori dei Romani ---------- */
W.tinte = f => {
  nudo(f); f.innerHTML = `<div class="ro v"><div class="tin">${TINTE.map((d, i) => `<button data-k="${i}" aria-pressed="false" style="background:${d.c}">${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite">Tocca un colore.</p></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); const d = TINTE[+b.dataset.k]; scrivi(f.querySelector('.dice'), d.n, d.d); });
  return niente;
};

/* ---------- i luoghi della lezione ---------- */
{ const L = [["Roma", 12.48, 41.9, "Pantheon, Colosseo, Colonna Traiana, archi e statue", "l", "big"], ["Pompei", 14.49, 40.75, "Case dipinte e Villa dei Misteri", "r"], ["Palestrina", 12.89, 41.84, "Santuario della Fortuna Primigenia", "r"],
    ["Rimini", 12.57, 44.06, "Ponte di Augusto e Tiberio", "r"], ["Verona", 10.99, 45.44, "Arena", "t"], ["Nîmes e Pont du Gard", 4.45, 43.88, "Acquedotto e anfiteatro", "l"], ["Segovia", -4.12, 40.95, "Acquedotto", "t"],
    ["Mérida", -6.34, 38.92, "Teatro", "b"], ["Aspendos", 31.17, 36.94, "Teatro", "b"]];
  const P = v => L.filter(x => v || !["Palestrina"].includes(x[0])).map(([n, x, y, i, a, k]) => ({ n, p: [x, y], i, a, k: k || 'ring', s: 15, b: k ? 1 : 0 }));
  HM.luoghi = { views: [{ label: 'Tutto l’impero', b: [-10, 33, 36, 48], points: P(0) }, { label: 'Italia', b: [6.5, 39.6, 18.7, 46.6], points: P(1).filter(p => p.p[0] > 6 && p.p[0] < 19) }] }; }
}
/* modello Blender con il visore comune (colosseo-3d.js) */
W.colosseo3d = pagina3D('colosseo-3d.html', 'Colosseo · modello 3D');

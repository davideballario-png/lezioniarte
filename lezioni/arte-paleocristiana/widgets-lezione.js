/* Attività aggiunte con l'ordine del libro. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   I testi stanno in data.js (PAROLE, SIMBOLI, INDIZI, PASSI3). Stesso stile delle attività dei Romani. */
{
const st = document.createElement('style');
st.textContent = `
.ro{position:absolute;inset:0;display:flex;flex-direction:column;gap:clamp(10px,2.4%,30px);color:var(--ink);font-family:var(--fut)}
.ro button{min-height:44px;padding:6px 14px;border:1px solid var(--line);border-radius:0;background:none;color:var(--ink);font:500 clamp(15px,1.2vw,20px)/1.15 var(--fut);text-align:start;cursor:pointer;touch-action:manipulation}
.ro button[aria-pressed=true]{background:var(--och);border-color:var(--och);color:#fff}.ro button:focus-visible{outline:3px solid var(--och);outline-offset:2px}
.ro .riga{flex:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ro .dice{flex:none;margin:0 auto;max-width:56em;min-height:2.7em;text-align:center;font-size:clamp(16px,1.45vw,25px);line-height:1.32}
.crt{flex:1;min-height:0;display:grid;grid-template-columns:repeat(var(--col,5),1fr);grid-auto-rows:1fr;gap:12px}
/* cinque carte: due larghe sopra, tre sotto */
.crt.cinque{grid-template-columns:repeat(6,1fr)}.crt.cinque button{grid-column:span 2}.crt.cinque button:nth-child(-n+2){grid-column:span 3}
.ro .crt button{position:relative;padding:0;border:0;overflow:hidden;min-width:0;min-height:0;background:#221a14;color:#fff}
.crt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.crt span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.85));font-weight:600;font-size:clamp(15px,1.45vw,26px);line-height:1.1}
.crt em{position:absolute;inset:0;padding:10px 14px;display:flex;align-items:center;font-style:normal;font-size:clamp(14px,1.2vw,21px);line-height:1.28;opacity:0;transition:opacity .35s;color:#fff;background:rgba(34,26,20,.9)}
.ro .crt button[aria-pressed=true]{background:#221a14}.ro .crt button[aria-pressed=true] em{opacity:1}.ro .crt button[aria-pressed=true] span{opacity:0}
.p3{flex:1;min-height:0;display:flex;justify-content:center}.p3 img{max-width:100%;max-height:100%;object-fit:contain}
@media(max-width:640px){.crt,.crt.cinque{grid-template-columns:repeat(2,1fr)}.crt.cinque button,.crt.cinque button:nth-child(-n+2){grid-column:auto}.ro .dice{font-size:15px}.crt em{font-size:13px;padding:6px 8px}}
@media(prefers-reduced-motion:reduce){.crt em{transition:none}}`;
document.head.append(st);
const foto = f => (window.IMGDATA && IMGDATA[f]) || f;
const nudo = f => { f.style.cssText += ';background:none;border:0;box-shadow:none';
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => f.addEventListener(t, e => { if (e.target.closest('button')) e.stopPropagation(); })); };
const niente = { enter() {}, leave() {}, resize() {} };

/* ---------- carte: immagine e nome, poi la spiegazione (m.d = elenco in data.js) ---------- */
W.carte = (f, m) => {
  const D = window[m.d];
  nudo(f); f.innerHTML = `<div class="ro"><div class="crt ${D.length === 5 ? 'cinque' : ''}" style="--col:${D.length === 6 ? 3 : 5}">${D.map(d => `<button aria-pressed="false"><img src="${foto(d.f)}" alt="" style="object-position:${d.o || '50% 50%'}${d.z ? `;transform:scale(${d.z});transform-origin:${d.o}` : ''}"><span>${d.n}</span><em>${d.d}</em></button>`).join('')}</div></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('.crt button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  return niente;
};

/* ---------- la Cappella Palatina in tre passi: che cos'è, com'è fatta, che cosa vuole dire ---------- */
W.passi3 = f => {
  nudo(f); f.innerHTML = `<div class="ro"><div class="p3"><img src="${foto('img/s264_1.webp')}" alt="Cappella Palatina"></div><div class="riga">${PASSI3.map((d, i) => `<button data-k="${i}" aria-pressed="false">${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite">Guarda l’edificio e prova a rispondere, poi tocca un tasto.</p></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; f.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); f.querySelector('.dice').textContent = PASSI3[+b.dataset.k].d; });
  return niente;
};
}

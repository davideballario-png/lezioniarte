/* Attività aggiunte agli Etruschi con l'ordine del libro (unità 4, pp. 65-73): linea del tempo e Sarcofago in tre passi.
   Il motore in index.html le unisce a WIDGETS: ogni funzione riceve il riquadro e { img }, l'elenco delle immagini. */
{
const st = document.createElement('style');
st.textContent = `
.ro{position:absolute;inset:0;display:flex;flex-direction:column;gap:clamp(10px,2.4%,30px);color:var(--fg);font-family:Jost,sans-serif}
.ro button{min-height:44px;padding:6px 14px;border:1px solid var(--line);border-radius:0;background:none;color:var(--fg);font:500 clamp(15px,1.2vw,20px)/1.15 Jost,sans-serif;text-align:start;cursor:pointer;touch-action:manipulation}
.ro button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}.ro button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ro .riga{flex:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.ro .dice{flex:none;margin:0 auto;max-width:56em;min-height:2.7em;text-align:center;font-size:clamp(16px,1.45vw,25px);line-height:1.32}.ro .dice b{color:var(--cap-t);font-weight:600}
.lin{flex:1;min-height:0;display:grid;grid-template-rows:auto 1fr auto;gap:clamp(6px,1.2vh,14px)}
.lin .fila{display:grid;gap:clamp(4px,.7vw,12px)}.lin .fila button{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:4px 2px 6px;border:0;border-bottom:3px solid transparent;text-align:center;font-size:clamp(13px,1.1vw,20px)}
.lin .fila b{white-space:nowrap;font:700 clamp(13px,1.25vw,26px)/1.1 Jost,sans-serif;color:var(--cap-t)}.lin .fila span{text-wrap:balance}
.ro .lin .fila button[aria-pressed=true]{background:none;color:var(--fg);border-color:var(--accent)}
.lin img{width:100%;height:clamp(70px,22vh,240px);object-fit:contain}.lin svg{display:block;width:100%;height:100%;min-width:0;min-height:80px}.lin svg text{font-family:Jost,sans-serif;fill:#fff;font-weight:600}
.lin .fi{fill:none;stroke:var(--muted);stroke-width:1.2;opacity:.6}.lin .fi.on{stroke:var(--accent);stroke-width:2.5;opacity:1}.lin circle{fill:var(--fg)}.lin circle.on{fill:var(--accent)}
.p3{flex:1;min-height:0;display:flex;justify-content:center}.p3 img{max-width:100%;height:100%;object-fit:contain}
@media(max-width:640px){.lin .fila{grid-template-columns:repeat(4,1fr)!important}.lin svg+.fila{grid-template-columns:repeat(5,1fr)!important;gap:4px}.lin img{height:54px}.ro .dice{font-size:15px}.lin .fila b{font-size:13px}.lin .fila button{font-size:11px}}`;
document.head.append(st);

const DATE = [
  {a: -900, n: 'Nasce la civiltà etrusca', d: 'Tra i fiumi Arno e Tevere compaiono i primi villaggi etruschi.'},
  {a: -753, n: 'Fondazione di Roma', d: 'È la data della leggenda di Romolo e Remo.'},
  {a: -600, n: 'Archi in Etruria', d: 'Gli Etruschi cominciano a costruire archi nelle mura. In Mesopotamia l’arco esisteva già.'},
  {a: -509, n: 'Cacciato Tarquinio il Superbo', d: 'È l’ultimo dei tre re etruschi di Roma: nasce la Repubblica.'},
  {a: -474, n: 'Sconfitta a Cuma', d: 'I Greci battono la flotta etrusca: gli Etruschi perdono il controllo del mare.'},
  {a: -396, n: 'Caduta di Veio', d: 'I Romani conquistano la città dell’Apollo.'},
  {a: -295, n: 'Roma sottomette l’Etruria', d: 'Nella battaglia di Sentino Roma batte gli Etruschi e i loro alleati.'},
  {a: -89, n: 'Cittadini romani', d: 'Gli Etruschi diventano cittadini romani. A poco a poco la loro lingua scompare.'},
  {a: -580, o: 1, k: 'n_canopo', n: 'Canopo di Chiusi', d: 'Un’urna per le ceneri con la testa, le braccia e il trono.'},
  {a: -520, o: 1, k: 'e43', n: 'Sarcofago degli Sposi', d: 'Marito e moglie insieme al banchetto, in terracotta.'},
  {a: -510, o: 1, k: 'e48t', n: 'Apollo di Veio', d: 'Una statua di terracotta che stava sul tetto di un tempio.'},
  {a: -470, o: 1, k: 'e21', n: 'Tomba dei Leopardi', d: 'Una festa dipinta sulle pareti di una tomba di Tarquinia.'},
  {a: -390, o: 1, k: 'e44', n: 'Chimera di Arezzo', d: 'Un mostro di bronzo, pronto ad attaccare.'}
];
const PASSI3 = [
  {n: 'Il soggetto', d: 'Una coppia è sdraiata su un letto da banchetto. Dentro il sarcofago c’erano le ceneri.'},
  {n: 'Lo stile', d: 'Le forme sono semplificate. L’artista cura di più i busti e i volti: le gambe sono quasi piatte.'},
  {n: 'Il significato', d: 'Il passaggio nell’aldilà è un momento sereno, da festeggiare insieme con un banchetto.'}
];

window.ATTIVITA = {
  tempo(w, L) {
    const D = DATE, S1 = D.map((d, i) => i).filter(i => !D[i].o), S2 = D.map((d, i) => i).filter(i => D[i].o); let sc = 0;
    const anno = d => -d.a + ' a.C.', tasto = i => `<button type="button" data-k="${i}">${D[i].o ? `<img src="${L.img[D[i].k].s}" alt="">` : ''}<b>${anno(D[i])}</b><span>${D[i].n}</span></button>`;
    w.innerHTML = `<div class="ro"><div class="lin"><div class="fila" style="grid-template-columns:repeat(${S1.length},1fr)">${S1.map(tasto).join('')}</div>
     <svg role="img" aria-label="Linea del tempo"></svg><div class="fila" style="grid-template-columns:repeat(${S2.length},1fr)">${S2.map(tasto).join('')}</div></div><p class="dice" aria-live="polite"></p></div>`;
    const a = w.querySelector('svg'), p = w.querySelector('.dice'), B = k => w.querySelector(`button[data-k="${k}"]`);
    const asse = () => {
      const box = a.getBoundingClientRect(), W = a.clientWidth, h = a.clientHeight; if (!W || !h) return;
      const X = y => 8 + (y + 920) / 850 * (W - 16), y0 = h * .5 - 15, st = W < 560, fs = Math.min(20, Math.max(11, W * .013));
      const righe = q => { const k = q.lastIndexOf(' '); return st && k > 0 ? [q.slice(0, k), q.slice(k + 1)] : [q]; }; // sul telefono il nome va su due righe
      a.setAttribute('viewBox', `0 0 ${W} ${h}`);
      a.innerHTML = [[-920, -700, 'Le origini', '#8a6a3c'], [-700, -474, 'Il massimo splendore', '#a8552c'], [-474, -70, 'Roma conquista l’Etruria', '#7d2f1c']].map(([x, y, n, c]) =>
        `<rect x="${X(x)}" y="${y0}" width="${X(y) - X(x)}" height="30" fill="${c}"/>${righe(Lingue.t(n)).map((q, i, r) => `<text font-size="${st ? 10 : fs}" x="${(X(x) + X(y)) / 2}" y="${r.length > 1 ? y0 + 12.5 + i * 11.5 : y0 + 21}" text-anchor="middle">${q}</text>`).join('')}`).join('') +
        D.map((d, i) => { const r = B(i).getBoundingClientRect(), da = r.left + r.width / 2 - box.left, x = X(d.a), y = d.o ? y0 + 30 : y0, on = i === sc ? ' on' : '';
          return (st ? '' : `<path class="fi${on}" d="M${da} ${d.o ? h : 0}L${x} ${d.o ? y + 8 : y - 8}V${y}"/>`) + `<circle class="${on}" cx="${x}" cy="${y}" r="${on ? 7 : 4}"/>`; }).join('');
    };
    const vai = k => { sc = k; w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === k)); p.innerHTML = `<b>${anno(D[k])}</b> <span>${D[k].d}</span>`; asse(); };
    w.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) vai(+b.dataset.k); });
    vai(0); requestAnimationFrame(asse); if (document.fonts) document.fonts.ready.then(asse);
  },
  passi3(w, L) {
    w.innerHTML = `<div class="ro"><div class="p3"><img src="${L.img.e43.s}" alt="Sarcofago degli Sposi"></div><div class="riga">${PASSI3.map((d, i) => `<button type="button" data-k="${i}" aria-pressed="false">${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite">Guarda l’opera e prova a rispondere, poi tocca un tasto.</p></div>`;
    w.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; w.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); w.querySelector('.dice').textContent = PASSI3[+b.dataset.k].d; });
  }
};
}

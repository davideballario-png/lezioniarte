/* Animazioni e attività dell’Egitto. Ogni widget riceve il <figure> e restituisce { enter, leave, resize }.
   I testi stanno in data.js (TEMPO, REGNI, POPOLI, PIENA, CUORE, RILIEVO, PIRAMIDI, ALTEZZE, CHEOPE, KARNAK, PUNTI, DEI, SARCOFAGI, SPOSTA, QUALE, CARTE). */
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
.dei{flex:1;min-height:0;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:1fr 1fr;gap:10px}
.eg .dei button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding:6px 4px 8px;min-width:0;min-height:0;text-align:center;overflow:hidden;background:#f6efe2;color:#221a14;border-color:transparent}
.dei img{flex:1;min-height:0;max-width:100%;object-fit:contain}.dei b{font-weight:600;font-size:clamp(15px,1.3vw,22px)}
.eg .dei button[aria-pressed=true]{background:#efb93a;color:#221a14}.eg .dei button.no{opacity:.3}.dei.gioco b{visibility:hidden}.dei.gioco .si b{visibility:visible}
.car{flex:1;min-height:0;display:grid;gap:12px}
.eg .car button{position:relative;padding:0;border:0;overflow:hidden;min-width:0;min-height:0;background:#221a14;border-radius:4px;color:#fff}
.car img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s}
.car span{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.82));font-weight:600;font-size:clamp(16px,1.5vw,26px);line-height:1.1}
.car em{position:absolute;inset:0;padding:12px 14px;display:flex;align-items:center;font-style:normal;font-size:clamp(14px,1.18vw,21px);line-height:1.28;opacity:0;transition:opacity .35s;color:#fff;background:rgba(34,26,20,.88)}
.eg .car button[aria-pressed=true] em{opacity:1}.eg .car button[aria-pressed=true]{background:#221a14}.eg .car button[aria-pressed=true] span{opacity:0}
.nome-c{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.nome-c svg{max-height:100%}
.eg .tasti{flex:none;display:grid;grid-template-columns:repeat(13,1fr);gap:6px}.eg .tasti button{padding:0;text-align:center;font-weight:600}
.qua{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}.qua img{max-width:100%;max-height:100%;border-radius:4px}
.muri{fill:light-dark(#efe2c8,#3a2f26)}.z{fill:light-dark(#e2cfa8,#54442f)}.z:nth-of-type(8){fill:#6fa9bf}.z.qui{fill:#e58a4f}
@media(max-width:640px){.eg{flex-direction:column}.eg .lato{flex:0 0 auto;max-height:52%;overflow:auto;justify-content:flex-start}.eg .lato .riga2{display:flex;flex-wrap:wrap;gap:6px}
.dei{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(3,1fr)}.car{grid-template-columns:repeat(2,1fr)!important}.eg .tasti{grid-template-columns:repeat(7,1fr)}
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

/* ---------- linea del tempo dell’Egitto ---------- */
W.tempo = f => {
  /* una sola linea: le date con la loro immagine, i tre regni, i popoli negli stessi secoli */
  const D = TEMPO, n = D.length; let sc = 0; nudo(f);
  f.innerHTML = `<div class="tmp"><div class="tmp-c">${D.map((d, i) => `<button data-i="${i}"><img src="${d.f}" alt=""><b>${-d.a}</b><span>${d.n}</span></button>`).join('')}</div><svg class="tmp-a" role="img" aria-label="Linea del tempo"></svg><p class="tmp-d" aria-live="polite"></p></div>`;
  const a = f.querySelector('.tmp-a'), p = f.querySelector('.tmp-d'), carte = [...f.querySelectorAll('.tmp-c button')];
  const asse = () => {
    const w = f.clientWidth; if (!w) return;
    f.firstChild.classList.toggle('medio', w >= 600 && w < 860);
    const h = Math.max(110, a.clientHeight);
    const stretto = w < 600, X = y => 8 + (4000 - y) / 4000 * (w - 16), cima = stretto ? 6 : h * .27, alt = (h - cima - 24) / 5, box = a.getBoundingClientRect(), k = box.width / w || 1;
    a.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const barra = (r, c, y) => { const lw = X(r.b) - X(r.a), fs = Math.min(19, Math.max(12, innerWidth * .0105), (lw - 6) / r.n.length / .53); return `<rect class="${c}" x="${X(r.a)}" y="${y}" width="${lw}" height="${alt - 5}" rx="3"/>${fs < 9 ? '' : `<text class="su" style="font-size:${fs}px" x="${(X(r.a) + X(r.b)) / 2}" y="${y + (alt - 5) / 2 + 5}" text-anchor="middle">${r.n}</text>`}`; };
    let anni = ''; for (let y = 4000; y >= 0; y -= stretto ? 1000 : 500) anni += `<path class="gr" d="M${X(y)} ${cima}V${h - 18}"/><text x="${X(y)}" y="${h - 3}" text-anchor="${y === 4000 ? 'start' : y ? 'middle' : 'end'}">${y}${y ? '' : ' a.C.'}</text>`;
    a.innerHTML = anni + REGNI.map(r => barra(r, 're', cima)).join('') + POPOLI.map((r, i) => barra(r, r.n === 'Egizi' ? 'eg-b' : 'al', cima + alt * [2, 3, 4, 1][i])).join('') +
      D.map((d, i) => { const x = X(-d.a), r = carte[i].getBoundingClientRect(), da = (r.left + r.width / 2 - box.left) / k;
        return (stretto ? '' : `<path class="fi${i === sc ? ' on' : ''}" d="M${da} 0V6L${x} ${cima - 10}V${cima}"/>`) + `<circle class="${i === sc ? 'on' : ''}" cx="${x}" cy="${cima}" r="${i === sc ? 7 : 4}"/>`; }).join('');
  };
  const vai = i => { sc = i; const d = D[i]; p.innerHTML = `<b>${-d.a} a.C.</b> <strong>${d.n}</strong> <span>${d.d}</span>`; carte.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); asse(); };
  f.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) vai(+b.dataset.i); });
  vai(0);
  return {enter: asse, leave() {}, resize: asse};
};

/* ---------- il Tempio di Amon a Karnak: modello Blender (karnak-3d.html, stesso visore delle ziqqurat) ---------- */
W.karnak3d = f => {
  f.style.cssText += ';background:none;border:0;box-shadow:none';
  let fr = null;
  return {
    enter() {
      if (fr) return;
      fr = document.createElement('iframe'); fr.title = 'Il Tempio di Amon a Karnak'; fr.allow = 'fullscreen'; fr.allowFullscreen = true;
      fr.style.cssText = 'display:block;width:100%;height:100%;border:0;border-radius:4px'; fr.src = 'karnak-3d.html'; f.append(fr);
    },
    leave() { fr?.remove(); fr = null; }, resize() {}
  };
};

/* ---------- la piena del Nilo ---------- */
W.piena = f => {
  const case_ = [[60, 0], [104, -6], [150, 2]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 150h38v34h-38z" fill="#c99a63"/><path d="M0 150h38v-5h-38z" fill="#a87a48"/><path d="M14 164h9v20h-9z" fill="#5b3d22"/></g>`).join('');
  const palma = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 0C-2-30 2-52 0-78" stroke="#7b5836" stroke-width="7" fill="none"/>${[-70, -35, 0, 35, 70].map(a => `<path transform="translate(0 -78) rotate(${a})" d="M0 0C-9-16-9-36 0-52C9-36 9-16 0 0Z" fill="#5f8238"/>`).join('')}</g>`;
  let spighe = ''; for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) spighe += `<path d="M${330 + i * 22 + r * 9} ${214 + r * 16}v-20" />`;
  const svg = `<svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="La valle del Nilo">
   <rect width="1000" height="400" fill="#f3d9a4"/><circle cx="820" cy="66" r="32" fill="#f0a63c"/><path d="M0 150L150 96L260 140L420 84L600 146L760 110L1000 152V230H0Z" fill="#d9ab68"/>
   <path d="M620 158l70-66 70 66zM726 158l46-44 46 44z" fill="#c08d4e"/><path d="M0 184H280L330 200H1000V400H0Z" fill="#cf9f5f"/>${case_}${palma(250, 186, .8)}${palma(292, 194, .62)}
   <path class="t campo" d="M300 196H1000V300H380Z"/><g class="t spighe" stroke-width="5" stroke-linecap="round">${spighe}</g>
   <path d="M330 270H1000V400H440Z" fill="#8a6b42" class="t riva"/>
   <g class="t acqua"><path d="M280 300Q420 288 560 300T840 300T1120 300V560H280Z" fill="#3f86a3"/><path d="M280 312Q420 300 560 312T840 312T1120 312" stroke="#bfe0ea" stroke-width="3" fill="none"/></g>
   <g class="t barca"><path d="M640 330q60 30 130 0l14-20q-70 24-158 0z" fill="#6b4a2a"/><path d="M704 326v-84l46 62z" fill="#f7efdf"/></g></svg>`;
  const F = ['#6f9a63', '#4b3421', '#d8a93a'], q = s => f.querySelector(s);
  passi(f, PIENA, svg, i => {
    q('.campo').style.fill = F[i]; q('.acqua').style.transform = `translateY(${[-98, 34, 40][i]}px)`; q('.barca').style.transform = `translateY(${[-72, 40, 46][i]}px)`;
    const s = q('.spighe'); s.style.opacity = i ? 1 : 0; s.style.stroke = i === 1 ? '#7faf4a' : '#f4cf5a'; s.style.transformOrigin = '0 262px'; s.style.transform = i === 1 ? 'translateY(6px)' : 'none'; s.style.strokeDasharray = i === 1 ? '8 40' : 'none';
    s.style.strokeDashoffset = i === 1 ? '0' : '0'; });
  return niente;
};

/* ---------- la pesatura del cuore ---------- */
W.cuore = f => {
  const piatto = (x, dentro, c) => `<g class="t ${c}"><g transform="translate(${x} 96)"><path d="M0 0L-52 130M0 0L52 130" stroke="#7b5836" stroke-width="3"/><path d="M-66 130h132q-14 34-66 34t-66-34z" fill="#b9813b"/>${dentro}</g></g>`;
  const svg = `<svg viewBox="0 0 700 360" role="img" aria-label="La bilancia di Anubi"><path d="M340 60h20v262h70v16H270v-16h70z" fill="#8a5a2c"/><circle cx="350" cy="50" r="14" fill="#efb93a"/>
   <g class="t asta" style="transform-origin:350px 96px"><path d="M130 90h440v12H130z" fill="#8a5a2c"/></g>
   ${piatto(140, '<path d="M0 128C-46 96-36 58-10 66Q0 70 0 80Q0 70 10 66C36 58 46 96 0 128Z" fill="#b23f1c"/>', 'sx')}
   ${piatto(560, '<path d="M-6 130C-34 84-22 30 6 6C34 40 26 96 2 130Z" fill="#f7efdf" stroke="#7b5836" stroke-width="2"/><path d="M-2 130C-4 90 0 50 6 14" stroke="#7b5836" stroke-width="2.5" fill="none"/>', 'dx')}</svg>`;
  passi(f, CUORE, svg, i => { const a = [0, 0, 11][i], y = 210 * Math.sin(a * Math.PI / 180);
    f.querySelector('.asta').style.transform = `rotate(${-a}deg)`; f.querySelector('.sx').style.transform = `translateY(${y}px)`; f.querySelector('.dx').style.transform = `translateY(${-y}px)`; });
  return niente;
};

/* ---------- bassorilievo, altorilievo, tutto tondo: la figura vista di fianco ---------- */
W.rilievo = f => {
  const viso = 'M0 30H34C70 26 92 52 90 84C89 96 96 104 108 120C112 126 104 130 98 131C104 138 101 142 96 144C101 150 97 155 92 157C94 172 80 178 62 176L58 206C96 214 108 236 108 330H0Z';
  const svg = `<svg viewBox="0 0 700 350" role="img" aria-label="Quanto sporge la figura dal fondo"><g class="lastra t"><path d="M250 8h36v334h-36z" fill="#a08a6c"/><path d="M250 8l-14 10v334l14-10z" fill="#7d6a50"/></g>
   <g class="t figura" style="transform-origin:286px 0"><g transform="translate(286 0)"><path d="${viso}" fill="#d2b48a"/></g></g><g class="t dietro" style="transform-origin:286px 0"><g transform="translate(286 0) scale(-.75 1)"><path d="M0 30H34C70 26 92 60 90 100C90 150 80 170 62 176L58 206C96 214 100 236 100 330H0Z" fill="#c1a277"/></g></g>
   <g class="t raggi" stroke="#efb93a" stroke-width="4" stroke-linecap="round"><path d="M640 20L560 58M660 60L574 84M610 4L540 34"/></g></svg>`;
  passi(f, RILIEVO, svg, i => { f.querySelector('.figura').style.transform = `scaleX(${[.16, .82, 1][i]})`; f.querySelector('.dietro').style.transform = `scaleX(${i === 2 ? 1 : 0})`; f.querySelector('.lastra').style.opacity = i === 2 ? 0 : 1; f.querySelector('.lastra').style.transform = i === 2 ? 'translateX(-90px)' : 'none'; });
  return niente;
};

/* ---------- dalla mastaba alla piramide (stessa scala: 1 unità = 1 metro) ---------- */
W.piramide = f => {
  const T = 160, X = 200, G = [
    `<path d="M${X - 27} ${T}L${X - 24} ${T - 9}H${X + 24}L${X + 27} ${T}Z"/>`,
    Array.from({length: 6}, (_, i) => { const w = 60.5 - i * 8.6, y = T - i * 10.4; return `<path d="M${X - w} ${y}L${X - w + 2.5} ${y - 10.4}H${X + w - 2.5}L${X + w} ${y}Z"/>`; }).join(''),
    `<path d="M${X - 94} ${T}L${X - 61} ${T - 47}L${X} ${T - 105}L${X + 61} ${T - 47}L${X + 94} ${T}Z"/>`,
    `<path d="M${X - 115} ${T}L${X} ${T - 147}L${X + 115} ${T}Z"/>`];
  const svg = `<svg viewBox="40 0 320 172" role="img" aria-label="Le tombe dei faraoni alla stessa scala"><path d="M40 ${T}h320v12h-320z" fill="#cf9f5f"/>
   ${G.map((g, i) => `<g class="t gr" data-i="${i}" stroke-linejoin="round" style="transform-origin:${X}px ${T}px">${g}</g>`).join('')}<path d="M336 ${T}v-1.8" stroke="var(--ink)" stroke-width="1"/><circle cx="336" cy="${T - 2.2}" r=".55" fill="var(--ink)"/><text class="mis" x="336" y="${T - 8}" font-size="8" text-anchor="middle">1,80 m</text></svg>`;
  passi(f, PIRAMIDI, svg, i => f.querySelectorAll('.gr').forEach(g => { const k = +g.dataset.i; g.style.transform = k > i ? 'scaleY(0)' : 'none'; g.style.opacity = k > i ? 0 : k < i ? .9 : 1;
    g.style.fill = k === i ? '#d9a552' : 'none'; g.style.stroke = k === i ? '#8a5a2c' : 'var(--och)'; g.style.strokeWidth = k === i ? .6 : 1; g.style.strokeDasharray = k === i ? 'none' : '3 3'; if (k < i) g.parentNode.append(g); }));
  return niente;
};

/* ---------- quanto sono alte ---------- */
W.altezze = f => {
  const T = 180, py = (x, h, b) => `M${x - b / 2} ${T}L${x} ${T - h}L${x + b / 2} ${T}Z`;
  const G = [py(150, 70, 104), py(300, 143.5, 215), py(470, 147, 230), `M${622} ${T}v-54h7v-14h5l14-34 14 34h5v14h7v54zM646 ${T - 78}l2-12h2l1-62 1 62h2l2 12z`, `M716 ${T}v-15h20v15z`], X = [150, 300, 470, 648, 726], H = [70, 143.5, 147, 167.5, 15];
  const svg = `<svg viewBox="80 -12 680 204" role="img" aria-label="Altezze a confronto"><path d="M80 ${T}h680v12H80z" fill="#cf9f5f"/><g class="lin"></g>${ALTEZZE.map((a, i) => `<path class="t tocca" data-k="${i}" d="${G[i]}" style="cursor:pointer;transform-origin:0 ${T}px"/>`).join('')}</svg>`;
  const vai = passi(f, ALTEZZE, svg, i => { f.querySelectorAll('path.tocca').forEach((p, k) => p.style.fill = k === i ? 'var(--och)' : k < 3 ? '#c9a067' : '#8f8372');
    f.querySelector('.lin').innerHTML = `<path d="M80 ${T - H[i]}H760" stroke="var(--och)" stroke-width="1.2" stroke-dasharray="6 5"/>`; });
  f.querySelectorAll('path.tocca').forEach(p => p.addEventListener('click', () => vai(+p.dataset.k)));
  return niente;
};

/* ---------- dentro la piramide di Cheope: sezione da nord a sud, in metri ---------- */
W.cheope = f => {
  const P = [[101.7, 17], [8, -30], [0, 21], [21, 33], [-10, 43], [-10, 58]], via = 'M118 -17L101.7 -17L76.7 -4.5L41.8 -21.9L0 -42.7L-10 -44';
  nudo(f);
  f.innerHTML = `<div class="eg"><svg viewBox="-122 -156 250 196" role="img" aria-label="Sezione della piramide di Cheope"><path d="M-122 0h250v40h-250z" fill="#b98a4e"/><path d="M-115 0L0 -147L115 0Z" fill="#d9a552"/>
   <path d="${Array.from({length: 13}, (_, i) => `M${-115 * (1 - (i + 1) * 11 / 147)} ${-(i + 1) * 11}H${115 * (1 - (i + 1) * 11 / 147)}`).join('')}" stroke="#b9813b" stroke-width=".5"/>
   <g fill="none" stroke="#3a2819" stroke-width="2.4" stroke-linejoin="round"><path d="M101.7 -17L8 30"/><path d="M76.7 -4.5L41.8 -21.9H0"/><path d="M41.8 -21.9L0 -42.7H-8" /></g><path d="M41.8 -24L0 -45.5V-51.5L41.8 -30Z" fill="#3a2819"/>
   <g fill="#3a2819"><path d="M-1 26h16v6h-16z"/><path d="M-4 -26l4 -4 4 4v5h-8z"/><path d="M-15 -48h10v6h-10z"/></g><path d="${[52, 55, 58, 61].map(y => `M-15.500 ${-y}h11`).join('')}M-16 -64L-10 -69L-4 -64" stroke="#8c2f12" stroke-width="1.6" fill="none"/>
   <path class="torcia" d="${via}" pathLength="1" fill="none" stroke="#ffd75e" stroke-width="3" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1" opacity="0"/>
   ${P.map(([x, y], i) => `<g class="tocca" data-k="${i}" style="cursor:pointer"><circle cx="${x + (i === 5 ? -14 : i === 4 ? -20 : i === 3 ? 6 : i === 2 ? -14 : i === 0 ? 9 : 24)}" cy="${-y - (i === 5 ? 10 : i === 3 ? 13 : i === 0 ? 7 : 0)}" r="10" fill="transparent"/><circle class="c" cx="${x + (i === 5 ? -14 : i === 4 ? -20 : i === 3 ? 6 : i === 2 ? -14 : i === 0 ? 9 : 24)}" cy="${-y - (i === 5 ? 10 : i === 3 ? 13 : i === 0 ? 7 : 0)}" r="6"/><text x="${x + (i === 5 ? -14 : i === 4 ? -20 : i === 3 ? 6 : i === 2 ? -14 : i === 0 ? 9 : 24)}" y="${-y - (i === 5 ? 10 : i === 3 ? 13 : i === 0 ? 7 : 0) + 2.7}" text-anchor="middle" font-size="7.5" font-weight="700" style="fill:#fff">${i + 1}</text></g>`).join('')}</svg>
   <div class="lato"><button class="pieno entra">Entra nella piramide</button><div class="riga2">${CHEOPE.map((d, i) => `<button data-k="${i}"><i>${i + 1}</i><span>${d.n}</span></button>`).join('')}</div><p class="dice" aria-live="polite"></p></div></div>`;
  const vai = i => { premi(f, '.riga2 button', i); f.querySelectorAll('circle.c').forEach((c, k) => c.setAttribute('fill', k === i ? '#b23f1c' : '#221a14')); f.querySelector('.dice').textContent = CHEOPE[i].d; };
  let tm = [];
  const ferm = () => { tm.forEach(clearTimeout); tm = []; };
  f.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (b) { ferm(); vai(+b.dataset.k); return; }
    if (e.target.closest('.entra')) { ferm(); const t = f.querySelector('.torcia'); t.setAttribute('opacity', 1); if (!quieto) t.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], {duration: 9000, fill: 'forwards'}); else t.style.strokeDashoffset = 0; vai(0); [[3, 4600], [4, 8600]].forEach(([i, ms]) => tm.push(setTimeout(() => vai(i), ms))); } });
  vai(0);
  return {enter() {}, leave: ferm, resize() {}};
};

/* ---------- visita al Tempio di Amon: pianta, profilo e foto di ogni passo ---------- */
W.karnak = f => {
  const cer = (x0, x1, y0, y1, nx, ny, r) => { let s = ''; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) s += `<circle cx="${x0 + (x1 - x0) * i / (nx - 1)}" cy="${y0 + (y1 - y0) * j / (ny - 1)}" r="${r}"/>`; return s; };
  const Z = ['M20 128H150V172H20Z', 'M150 60H176V240H150Z', 'M176 76H336V224H176Z', 'M336 84H358V216H336Z', 'M358 84H470V216H358Z', 'M560 118H640V182H560Z', 'M430 250H560V320H430Z'], CX = [85, 163, 256, 347, 414, 600, 495];
  nudo(f);
  f.innerHTML = `<div class="eg v"><div class="eg" style="position:relative;flex:1;inset:auto;min-height:0"><svg viewBox="0 0 700 330" style="flex:1.5" role="img" aria-label="Pianta del Tempio di Amon">
   <path d="M176 76H336V84H470V100H680V200H470V216H336V224H176Z" class="muri" stroke="var(--ink)" stroke-width="3"/>
   ${Z.map((d, i) => `<path class="z tocca t" data-k="${i}" d="${d}" style="cursor:pointer"/>`).join('')}
   <g fill="var(--ink)" pointer-events="none">${cer(34, 138, 124, 176, 8, 2, 5)}${cer(196, 316, 138, 162, 6, 2, 5)}${cer(190, 322, 86, 214, 9, 2, 4)}${cer(370, 458, 96, 204, 8, 8, 3.6)}<path d="M150 60h26v72h-26zM150 168h26v72h-26zM336 84h22v50h-22zM336 166h22v50h-22zM478 100h12v40h-12zM478 160h12v40h-12zM506 104h10v38h-10zM506 158h10v38h-10zM532 108h9v36h-9zM532 156h9v36h-9z"/><path d="M584 134h36v32h-36z" fill="none" stroke="var(--ink)" stroke-width="3"/></g>
   <g pointer-events="none">${CX.map((x, i) => `<g class="nu"><circle cx="${x}" cy="${i === 6 ? 285 : 150}" r="14"/><text x="${x}" y="${(i === 6 ? 285 : 150) + 5.500}" text-anchor="middle" font-size="16" font-weight="700" style="fill:#fff">${i + 1}</text></g>`).join('')}</g>
   <path class="t io" d="M-9 34h18l-9 14z" fill="var(--och)"/></svg><div class="qua" style="flex:1"><img alt=""></div></div>
   <div class="riga">${KARNAK.map((d, i) => `<button data-k="${i}">${i + 1}. ${d.n}</button>`).join('')}</div><p class="dice" aria-live="polite"></p></div>`;
  const vai = i => { premi(f, '.riga button', i); f.querySelectorAll('.z').forEach((z, k) => z.classList.toggle('qui', k === i)); f.querySelectorAll('.nu circle').forEach((c, k) => c.setAttribute('fill', k === i ? '#b23f1c' : '#221a14'));
    f.querySelector('.io').style.transform = `translate(${CX[i]}px,${i === 6 ? 210 : i === 0 ? 70 : 10}px)`; const g = f.querySelector('.qua img'); g.src = KARNAK[i].f; f.querySelector('.dice').textContent = KARNAK[i].d; };
  f.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (b) vai(+b.dataset.k); });
  vai(0); return niente;
};

/* ---------- immagine con punti da toccare (e griglia del canone) ---------- */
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

/* ---------- dieci divinità: scopri i nomi oppure indovina ---------- */
W.dei = f => {
  nudo(f); let gioco = false, giro = 0, ord = [];
  f.innerHTML = `<div class="eg v"><div class="dei">${DEI.map((d, i) => `<button data-k="${i}" aria-pressed="false"><img src="${d.f}" alt="" draggable="false"><b>${d.n}</b></button>`).join('')}</div><p class="dice" aria-live="polite">Tocca una divinità.</p><div class="riga"><button class="modo">Mettiti alla prova</button></div></div>`;
  const g = f.querySelector('.dei'), p = f.querySelector('.dice'), modo = f.querySelector('.modo');
  const pulisci = () => g.querySelectorAll('button').forEach(b => { b.classList.remove('si', 'no'); b.setAttribute('aria-pressed', false); });
  const chiedi = () => { if (giro >= ord.length) { p.textContent = 'Le hai trovate tutte!'; modo.textContent = 'Ricomincia'; return; } p.textContent = DEI[ord[giro]].q; };
  modo.addEventListener('click', () => { if (gioco && giro < ord.length) { gioco = false; } else { gioco = true; giro = 0; ord = DEI.map((_, i) => i).sort(() => Math.random() - .5); }
    pulisci(); g.classList.toggle('gioco', gioco); modo.textContent = gioco ? 'Torna ai nomi' : 'Mettiti alla prova'; if (gioco) chiedi(); else p.textContent = 'Tocca una divinità.'; });
  g.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (!b) return; const k = +b.dataset.k;
    if (!gioco) { premi(g, '[data-k]', k); p.textContent = DEI[k].d; return; }
    if (b.classList.contains('si') || giro >= ord.length) return;
    if (k === ord[giro]) { b.classList.add('si'); b.setAttribute('aria-pressed', true); g.querySelectorAll('.no').forEach(x => x.classList.remove('no')); giro++; chiedi(); } else b.classList.add('no'); });
  return niente;
};

/* ---------- uno dentro l’altro: gli involucri della mummia di Tutankhamon ---------- */
W.sarcofagi = f => {
  const N = SARCOFAGI.length, C = ['#c9962e', '#d6a63c', '#c9962e', '#d6a63c', '#a8705a', '#b98a35', '#cf9d33', '#f0b92f', '#ffd75e']; let k = 0; nudo(f);
  const forma = i => { if (i < 5) { const w = 330 - i * 34, h = 390 - i * 32; return `<path d="M${250 - w / 2} ${210 - h / 2}h${w}v${h}h${-w}z"/><path d="M250 ${210 - h / 2}v${h}" stroke-width="${i < 4 ? 2 : 0}"/>`; }
    const s = 1 - (i - 5) * .17; return `<g transform="translate(250 210) scale(${s})"><path d="M0 -118C30 -118 40 -96 38 -72C64 -62 66 -20 58 20C50 62 40 90 36 116H-36C-40 90 -50 62 -58 20C-66 -20 -64 -62 -38 -72C-40 -96 -30 -118 0 -118Z"/><path d="M-16 -84h.1M16 -84h.1" stroke-width="7" stroke-linecap="round"/><path d="M-8 -66q8 6 16 0M-34 -20L30 14M34 -20L-30 14" fill="none"/></g>`; };
  f.innerHTML = `<div class="eg"><svg viewBox="70 5 360 410" role="img" aria-label="Gli involucri, uno dentro l’altro">${SARCOFAGI.map((_, i) => `<g class="t inv" stroke="#5b3d10" stroke-width="2.500" fill="${C[i]}" style="transform-origin:250px 210px">${forma(i)}</g>`).join('')}</svg>
   <div class="lato"><p class="dice" aria-live="polite"></p><div class="riga" style="justify-content:flex-start"><button class="chiudi">Richiudi</button><button class="pieno apri">Apri</button></div></div></div>`;
  const vedi = () => { f.querySelectorAll('.inv').forEach((g, i) => { g.style.opacity = i < k ? .13 : i === k ? 1 : 0; });
    f.querySelector('.dice').innerHTML = `<b></b><span></span>`; f.querySelector('.dice b').textContent = SARCOFAGI[k].n; f.querySelector('.dice span').textContent = SARCOFAGI[k].d; f.querySelector('.apri').disabled = k === N - 1; f.querySelector('.chiudi').disabled = !k; };
  f.addEventListener('click', e => { if (e.target.closest('.apri') && k < N - 1) k++; else if (e.target.closest('.chiudi') && k) k--; else return; vedi(); });
  vedi(); return niente;
};

/* ---------- il tuo nome in un cartiglio: i segni con un solo suono (forme da Noto Sans Egyptian Hieroglyphs, licenza OFL) ---------- */
const SEGNI = {"A":[89,100,"M58 100Q57 100 56 99Q54 99 52 99Q49 99 46 99Q43 99 42 99Q41 99 38 99Q36 99 33 99Q30 99 28 99Q26 99 24 99Q22 100 22 100Q22 100 21 99Q20 98 20 98Q19 98 19 99Q18 99 18 99Q17 99 16 99Q15 99 14 99Q13 99 12 99Q11 99 10 99Q9 99 9 99Q8 100 8 100Q5 100 5 97Q4 98 4 99L2 98Q3 96 5 95Q6 94 9 94L20 93Q22 90 24 83Q25 76 25 68Q25 68 25 66Q25 64 25 61Q24 59 24 56Q24 53 23 50Q23 48 23 48Q23 47 22 44Q20 42 19 38Q18 35 17 32Q16 28 16 26Q16 24 17 22Q18 20 18 18Q18 17 19 16Q19 15 19 14Q19 13 18 12Q18 10 16 10L4 10Q3 10 3 10Q2 11 2 11H0V9Q0 8 1 6Q2 5 4 4L24 0H32Q35 0 37 1Q39 2 40 5L41 13L49 20Q49 21 50 22Q51 23 52 24Q54 28 58 33Q61 38 64 43Q68 48 70 52L89 96L88 99H85L80 94L80 96Q80 97 78 98Q76 99 75 99Q71 99 68 97Q64 94 62 89L57 74Q56 76 55 79Q53 83 52 85L46 82L44 93L45 94H58Q60 94 62 95Q64 96 64 98L63 99Q62 98 62 98Q62 98 61 97Q61 98 60 99Q59 100 58 100ZM58 98Q59 98 59 97Q59 97 59 97Q59 96 59 96Q58 96 58 96H44L42 94L44 80L51 83L56 71L42 58Q40 55 37 51Q34 48 31 44Q29 40 27 36Q26 33 26 30Q26 28 27 27Q28 26 29 26Q30 26 30 26Q31 26 32 26Q32 26 33 26Q34 26 35 26Q36 26 37 26Q38 26 38 26Q39 26 40 26Q41 26 41 26Q42 26 43 26Q44 26 45 26Q47 26 48 26L47 28Q47 28 45 28Q44 28 43 28Q42 28 42 28Q41 28 40 28Q39 28 39 28Q38 28 37 28Q36 28 35 28Q34 28 33 28Q32 28 31 28Q31 28 30 28Q30 28 29 28Q28 28 28 30Q28 33 29 36Q31 39 33 43Q36 47 38 50Q41 53 44 56H44L85 97L87 97Q87 96 87 96L68 53Q66 49 63 43Q59 38 56 34Q53 29 50 26Q49 24 48 23Q47 22 47 21L40 14L38 6Q37 2 32 2H24Q24 2 22 2Q20 3 18 3Q18 4 19 5Q20 6 21 8L20 9Q20 8 19 8Q18 8 16 8L9 8Q5 8 4 8Q2 8 2 9V9Q2 9 3 9Q4 9 5 9H16Q19 8 20 10Q21 12 21 14Q21 15 21 16Q20 17 20 19V18Q19 20 19 22Q18 24 18 26Q18 28 19 31Q20 34 21 38Q22 41 23 43Q24 46 25 47L38 70Q39 72 41 75Q42 78 42 81L42 88Q42 93 40 94Q39 96 35 96L24 97Q23 97 23 97Q22 97 22 97Q22 98 22 98Q22 98 24 97Q26 97 28 97Q30 97 33 97Q36 97 38 97Q41 97 42 97Q43 97 46 97Q49 97 52 97Q54 97 56 98Q57 98 58 98ZM24 8Q24 8 23 7Q22 6 22 5Q22 4 23 4Q24 3 24 3Q25 3 26 4Q27 4 27 5Q27 6 26 7Q25 8 24 8ZM2 8Q3 7 5 7Q6 6 9 6L18 6Q17 5 16 4L5 6Q4 6 3 7Q2 7 2 7ZM24 6Q25 6 25 5Q25 4 24 4Q24 4 24 5Q24 6 24 6ZM22 95 24 95 29 76 36 80 37 73 26 53Q26 56 26 59Q27 63 27 66Q27 69 27 70Q27 74 26 79Q26 84 24 88Q23 92 22 95ZM75 97Q76 97 76 97Q78 96 78 96Q78 95 77 93Q77 92 76 91L59 74L64 88Q66 93 69 95Q71 97 75 97ZM26 95 35 94Q37 94 38 93Q40 91 40 88L40 81Q40 80 40 78Q39 77 39 76Q39 78 38 80Q38 81 37 83L30 79Q29 83 28 87Q27 90 26 95ZM8 98Q8 98 10 97Q10 97 12 97Q13 97 14 97Q15 97 16 97Q17 97 18 97L18 97Q18 96 19 95L8 96Q8 96 7 96Q7 97 7 97Q7 98 8 98Z"],"B":[80,129,"M0 129V120Q1 120 4 120Q7 119 10 119Q14 118 17 116Q21 114 25 113Q31 111 36 110Q41 109 43 108Q46 106 48 104Q50 102 51 98Q52 95 52 90Q52 87 52 83Q52 79 51 75L48 0H80Q80 5 80 11Q80 17 79 23Q79 28 79 33Q79 38 79 40Q79 42 78 46Q78 50 78 55Q78 59 77 64Q77 68 76 72Q76 76 76 78Q76 82 75 87Q75 92 75 97Q74 101 74 104Q74 107 74 108Q74 108 74 111Q75 113 75 116Q76 119 76 121Q76 123 75 125Q74 128 72 129H63Q62 129 60 129Q58 129 55 128Q53 128 51 127Q49 127 48 127Q46 127 43 128Q40 128 36 129Q32 129 30 129ZM2 127H30Q31 127 34 127Q36 127 39 126Q42 126 44 125Q47 125 48 125Q49 125 51 125Q53 126 56 126Q58 127 60 127Q62 127 64 127H71Q72 127 73 125Q74 123 74 121Q74 121 74 119Q73 117 73 115Q73 112 72 110Q72 108 72 108Q72 107 72 104Q72 101 72 96Q72 92 73 87Q73 82 74 77Q74 73 75 67Q75 62 76 56Q76 51 76 47Q77 42 77 40Q77 37 77 33Q77 29 77 23Q78 18 78 12Q78 7 78 2H50Q50 4 50 10Q50 15 51 23Q51 30 51 39Q52 48 52 57Q53 66 53 74L54 90Q54 96 53 99Q52 103 50 105Q48 108 44 110Q43 111 40 112Q37 112 33 113Q29 114 25 115Q22 116 18 118Q14 120 11 120Q4 122 2 122Z"],"D":[148,52,"M16 52Q13 52 11 52Q8 51 6 49Q3 48 2 44Q0 40 0 35Q0 29 2 25Q4 22 6 20Q9 18 11 17Q14 16 16 16H38Q34 15 31 12Q28 9 28 4Q28 2 28 1Q29 0 31 0Q33 0 34 1Q35 1 37 2Q39 3 41 4Q44 5 48 5Q49 5 53 5Q57 4 61 4Q66 3 71 2Q76 2 79 2Q87 2 93 4Q100 5 105 8Q110 10 114 12Q118 15 120 16L148 11V46L126 42Q124 43 122 45Q119 46 116 48Q112 50 107 51Q103 52 96 52ZM16 50H96Q102 50 107 49Q112 48 116 46Q119 44 122 42Q124 41 125 40L146 44V14L120 18Q118 16 114 14Q110 12 105 10Q100 7 93 6Q87 4 79 4Q76 4 71 4Q66 5 61 6Q57 6 53 7Q50 7 48 7Q44 7 41 6Q38 5 36 4Q35 3 33 2Q32 2 31 2Q30 2 30 4Q30 7 32 10Q34 12 37 13Q40 15 43 15Q45 15 47 14Q49 14 52 13Q54 12 58 12Q61 12 64 13Q67 14 70 15Q72 16 74 16H83V18H16Q14 18 12 19Q10 19 7 21Q5 23 3 26Q2 30 2 35Q2 40 3 43Q5 46 7 48Q9 49 11 50Q14 50 16 50ZM48 16H68Q65 15 63 15Q60 14 58 14Q55 14 52 15Q50 16 48 16Z"],"E":[24,100,"M17 100V87Q17 84 16 81Q15 78 11 77L0 74L9 0L19 4Q22 5 23 8Q24 11 24 13V100ZM19 98H22V13Q22 11 22 9Q21 7 18 6L11 3L2 73L12 76Q15 76 16 78Q18 80 18 82Q19 84 19 86Z"],"F":[140,39,"M41 39Q36 39 34 39Q31 38 29 37Q28 36 26 34L22 28Q21 28 20 26Q19 25 18 25Q17 25 17 25Q16 25 16 25Q15 26 13 26Q12 26 10 26Q6 26 3 24Q0 23 0 19Q0 17 2 15Q4 12 8 11L1 4Q0 3 0 1Q1 0 2 0Q3 0 4 1L14 10L23 1Q24 0 25 0Q27 0 27 1Q28 3 27 4L19 11Q22 12 25 14Q27 16 27 17L31 22Q32 23 34 25Q35 26 37 26Q40 26 43 25Q47 24 51 23Q53 22 58 21Q62 19 66 19Q70 19 75 21Q80 23 84 24Q86 25 91 27Q96 29 102 30Q108 32 116 32Q120 32 124 32Q127 32 131 31Q134 31 138 30Q139 30 140 31Q141 32 140 33Q140 34 139 35Q133 37 127 38Q121 39 115 39Q110 39 103 39Q97 38 90 38Q85 37 81 37Q76 36 73 36Q69 36 65 37Q61 37 57 38Q53 38 49 39Q45 39 41 39ZM10 11 12 10 3 2Q3 2 2 2Q2 2 2 2Q2 2 3 3ZM17 11 25 3Q26 2 26 2Q26 2 25 2Q25 2 24 2L16 10ZM41 38Q45 38 49 37Q53 37 57 36Q61 35 65 35Q69 34 73 34Q77 34 81 35Q86 35 91 36Q97 36 103 37Q110 38 115 38Q121 38 126 36Q132 35 137 33Q138 33 138 32Q138 32 137 32Q132 33 127 34Q122 34 116 34Q108 34 102 32Q96 31 91 29Q86 27 83 26Q79 25 75 23Q70 21 66 21Q62 21 58 22Q54 24 52 24Q47 26 44 27Q40 28 37 28Q34 28 32 26Q31 25 29 23L26 18Q25 18 24 16Q22 15 20 13Q17 12 14 12Q10 12 8 13Q5 15 3 16Q2 18 2 19Q2 22 4 23Q7 24 10 24Q12 24 13 24Q14 24 15 23Q16 23 16 23Q17 23 18 23Q19 23 21 25Q22 26 23 27L27 32Q29 34 32 36Q35 38 41 38ZM13 17Q11 17 11 16Q11 14 13 14Q15 14 15 16Q15 17 13 17Z"],"G":[50,44,"M25 44Q20 44 15 43Q11 42 8 40Q4 38 2 37Q0 36 0 35Q1 32 3 28Q4 25 6 21Q7 18 8 15Q9 12 9 11Q9 9 8 8Q7 8 6 7Q5 7 4 6Q3 5 3 4Q3 1 5 1Q6 0 9 0H41Q44 0 45 1Q47 1 47 4Q47 5 46 6Q45 7 44 7Q43 8 42 8Q41 9 41 11Q41 12 42 15Q43 18 44 21Q46 25 47 28Q49 32 50 35Q50 36 48 37Q46 38 42 40Q39 42 35 43Q30 44 25 44ZM7 6H43Q44 5 44 5Q45 4 45 4Q45 2 44 2Q43 2 42 2H8Q7 2 6 2Q5 2 5 4Q5 5 7 6ZM25 42Q31 42 35 40Q40 39 43 37Q46 36 48 35Q46 32 45 28Q43 24 42 21Q41 18 40 15Q39 12 39 11Q39 10 40 9Q40 8 40 8H10Q10 9 10 11Q10 12 10 15Q9 18 8 21Q6 24 5 28Q4 32 2 35Q4 36 7 37Q10 39 15 40Q19 42 25 42ZM25 34Q22 34 20 34Q18 33 17 32L25 13L33 32Q32 33 30 34Q28 34 25 34ZM25 32Q27 32 29 32Q30 32 31 31L25 18L20 31Q20 32 22 32Q23 32 25 32Z"],"H":[102,87,"M0 87V0H102V87H50V28H61V76H91V11H11V87ZM2 85H9V9H93V78H59V30H52V85H100V2H2Z"],"J":[97,101,"M95 101Q88 97 84 91Q79 84 79 74Q79 72 79 68Q80 65 80 61Q81 57 81 54Q81 44 78 39Q75 33 69 31Q63 29 52 29Q49 29 44 29Q39 30 34 30Q30 31 26 31Q22 32 21 32Q18 32 16 29Q14 26 14 22Q14 20 14 17Q15 15 16 13Q14 13 12 13Q11 14 9 14Q8 14 6 13Q4 13 2 12Q1 11 0 9Q0 6 2 4Q5 2 8 1Q10 0 13 0Q18 0 21 1Q24 3 24 7Q24 9 23 11Q23 13 23 15Q23 18 24 19Q25 21 26 21Q28 21 31 20Q35 19 39 19Q44 18 49 17Q54 17 58 17Q65 17 71 18Q77 19 82 22Q87 25 90 30Q92 35 92 44Q92 48 92 52Q91 56 90 60Q89 64 89 69Q89 78 91 86Q94 93 97 99ZM94 99 95 98Q90 91 89 84Q87 78 87 70Q87 65 88 60Q89 56 90 52Q90 48 90 44Q90 34 86 29Q82 23 75 21Q68 19 58 19Q54 19 50 19Q45 20 40 20Q35 21 31 22Q28 22 26 22Q21 22 21 15Q21 14 21 13Q21 11 22 9Q22 7 22 7Q22 4 20 3Q17 2 13 2Q11 2 8 3Q6 4 4 5Q2 7 2 8Q2 10 5 11Q7 12 9 12Q10 12 12 11Q14 11 17 10L18 11Q17 14 16 17Q16 19 16 22Q16 25 17 27Q19 30 21 30Q24 30 28 29Q33 28 39 28Q46 27 52 27Q61 27 66 28Q72 29 76 32Q79 35 81 41Q83 46 83 54Q83 57 82 61Q82 65 81 69Q81 72 81 75Q81 80 83 84Q85 89 88 93Q91 97 94 99ZM12 6Q11 6 11 5Q11 3 12 3Q14 3 14 5Q14 6 13 6Q13 6 12 6Z"],"K":[98,28,"M43 28Q37 28 30 27Q24 25 18 22Q12 18 7 13Q2 8 0 0H83Q85 0 87 0Q89 0 91 1Q92 2 93 3Q95 4 97 6Q98 9 98 12Q98 16 97 18Q96 19 95 20Q94 20 93 20Q92 20 91 20Q89 20 88 18Q87 16 87 13Q87 11 87 9Q88 7 88 6Q88 5 87 4Q87 2 86 2Q84 8 79 13Q75 18 69 22Q63 25 57 27Q50 28 43 28ZM43 26Q53 26 59 24Q66 22 71 18Q76 15 78 11Q81 8 83 5Q84 2 84 2H3Q3 2 4 5Q6 8 8 11Q11 15 16 18Q21 22 27 24Q34 26 43 26ZM93 18Q94 18 95 17Q96 16 96 12Q96 10 95 8Q94 6 92 4Q90 3 89 2Q89 3 89 4Q90 5 90 6Q90 8 89 9Q89 11 89 13Q89 16 90 17Q90 18 91 18Q92 18 93 18Z"],"L":[126,51,"M113 51Q111 51 109 51Q106 50 106 50L85 50Q84 50 83 50Q82 50 81 51L77 49Q77 49 76 50Q75 50 74 51H71L67 49V44Q65 45 62 46Q60 47 59 47H53L52 49L49 51L16 50L14 49H12Q11 49 10 50L5 51L2 50L0 45L4 42Q5 41 6 41Q8 41 9 41Q10 41 13 42Q16 43 17 43Q21 43 25 43Q29 42 33 42Q36 41 37 40Q37 40 38 39Q38 38 39 37L36 34V28L36 26L29 31L26 31L24 29L23 28H22L17 23Q16 22 16 21Q16 20 17 19L28 4Q28 3 29 2Q30 0 32 0Q33 0 33 0Q34 1 34 1Q35 1 36 0Q37 0 38 0Q40 0 41 1Q42 2 42 3Q46 4 49 6Q52 8 54 11Q54 11 55 13Q57 14 59 16Q61 18 64 19Q66 21 70 21Q73 21 77 19Q81 18 85 16L91 14Q92 9 96 6Q100 3 105 3Q109 3 112 4Q116 6 118 7Q121 9 123 11Q124 13 124 14Q124 16 123 16Q123 17 121 17Q120 17 119 16Q117 15 116 14Q114 12 111 10Q109 8 105 8Q103 8 101 10Q100 10 98 12Q101 11 103 11Q107 11 112 13Q116 15 119 18Q122 21 124 25Q126 29 126 34Q126 40 124 44Q122 48 119 49Q116 51 113 51ZM5 49 10 49Q10 48 10 48Q11 47 12 47L14 47L16 48Q17 48 21 48Q24 48 29 48Q33 48 39 49Q44 49 49 49L51 48L53 41L55 42L54 45H58L70 41Q72 40 75 39Q78 39 81 38Q85 38 87 38Q89 38 91 38Q92 38 94 38Q92 36 91 32Q89 28 89 25Q89 21 90 16L86 18Q82 20 78 21Q73 23 70 23Q66 23 63 21Q59 19 57 17Q54 14 52 12Q51 9 48 7Q45 5 43 5Q43 7 42 9Q42 11 41 12L40 12Q40 11 40 10Q41 8 41 6Q41 4 40 3Q40 2 38 2Q37 2 36 3Q35 3 34 4L29 5L19 19Q20 20 20 21Q20 22 19 23L23 26L24 26L29 21L30 22L25 28L25 28L26 29H29L39 21L40 19L40 15H41L42 19L41 22L37 25L38 28V33L39 35L40 34Q40 32 41 31Q41 29 42 28L44 30Q43 30 43 32Q42 33 42 34Q41 37 40 39Q39 41 38 42V42Q37 43 34 43Q30 44 26 45Q21 45 17 45Q15 45 13 44Q10 43 8 43Q8 43 7 43Q6 43 5 43Q5 43 4 44Q3 45 2 45L2 46L5 44L6 46L3 47L3 48L6 46L6 48L5 48Q5 48 5 49Q5 49 5 49ZM30 3 33 3Q32 2 32 2Q31 2 30 3ZM113 49Q115 49 118 48Q121 46 122 43Q124 39 124 34Q124 30 122 26Q121 22 118 20Q115 17 111 15Q107 13 103 13Q100 13 97 14Q96 17 96 19Q95 21 95 23V25Q96 24 97 23Q98 22 100 22Q102 22 104 23Q106 24 106 26L104 26Q104 26 103 25Q102 24 100 24Q99 24 98 25Q97 26 96 26Q96 28 96 28Q96 32 98 35Q100 38 103 40Q106 42 108 42Q110 43 111 43Q114 43 116 43Q117 42 118 42L119 44Q118 44 116 45Q114 45 111 45Q110 45 107 44Q104 43 101 40Q98 38 95 34Q93 29 93 23Q93 19 94 15Q96 12 98 9Q101 7 105 7Q109 7 112 9Q115 11 117 13Q118 14 119 15Q120 15 121 15Q122 15 122 14Q122 13 121 12Q119 10 117 9Q115 7 112 6Q108 5 105 5Q101 5 99 7Q96 8 94 12Q92 14 92 18Q91 21 91 25Q91 29 93 33Q95 37 98 41Q101 45 105 47Q109 49 113 49ZM29 15Q28 15 28 14Q27 14 27 13Q27 13 28 12Q28 12 29 12Q30 12 31 12Q32 13 32 13Q32 14 31 14Q30 15 29 15ZM83 42Q85 42 88 42Q91 42 93 42Q95 42 96 42L95 40Q94 40 92 40Q90 40 87 40Q85 40 82 40Q78 40 76 41Q77 42 79 42Q80 42 83 42ZM81 49 84 48 103 48Q100 46 97 43Q95 44 91 44Q86 44 83 44Q80 44 77 43Q74 43 73 42Q72 42 71 43Q70 43 69 43V44H72V45H69V46H72V48H69V48Q69 48 70 48Q71 49 72 49H74Q74 49 75 48Q76 48 77 47Z"],"M":[102,102,"M2 102 0 101 2 98Q3 97 4 96Q4 95 8 95H21V71Q21 68 21 64Q20 60 20 56Q19 52 18 48L10 39Q7 35 5 31Q3 27 3 21Q3 16 4 11Q5 6 7 0H31Q32 4 33 9Q35 13 35 18Q38 19 42 21Q45 24 48 26Q50 27 52 28Q54 30 56 32L102 97L97 101L84 88L89 100L69 98L59 79L54 76L56 86L54 86L46 82V95H56Q59 95 59 96Q60 97 61 98L63 101L61 102L60 100H24L22 102L20 101L21 100H3ZM25 98H59L57 96H46L44 95V81L45 79L53 84L51 74L53 72L61 77L70 96L86 97L80 84L33 49Q32 48 29 46Q27 44 25 41Q23 38 23 34Q23 30 25 28Q28 26 31 25Q35 24 38 24Q41 24 43 24Q40 23 38 21Q35 20 33 19Q33 15 32 10Q31 5 29 2H8Q6 7 6 12Q5 17 5 22Q5 26 6 29Q7 32 9 34Q10 36 12 38L35 66Q38 69 39 73Q40 77 40 82V95L38 96H26ZM26 14Q24 14 23 13Q22 12 22 10Q22 9 23 8Q24 7 26 7Q27 7 28 8Q29 9 29 10Q29 12 28 13Q27 14 26 14ZM12 14Q10 14 9 13Q8 12 8 10Q8 9 9 8Q10 7 12 7Q13 7 14 8Q15 9 15 10Q15 12 14 13Q13 14 12 14ZM26 12Q26 12 27 12Q27 11 27 10Q27 9 27 9Q26 8 26 8Q24 8 24 10Q24 11 24 12Q25 12 26 12ZM12 12Q13 12 13 12Q14 11 14 10Q14 9 13 9Q13 8 12 8Q11 8 10 9Q10 9 10 10Q10 11 10 12Q11 12 12 12ZM18 23 15 14 16 13 19 19 21 13 22 14 20 23ZM97 99 99 96 54 33Q52 30 48 28Q45 26 39 26Q36 26 32 27Q29 27 27 29Q25 31 25 34Q25 39 28 41Q31 44 35 48L81 82ZM4 98H22L22 98Q23 97 24 96Q25 95 27 95V77L28 76L38 83V82Q38 76 37 73Q36 70 33 67L20 52Q22 56 22 61Q23 65 23 70V95L21 96H6ZM29 95H38V86L29 78Z"],"N":[110,20,"M23 20 16 11 9 19H0L16 0L23 8L29 0L36 8L42 0L49 8L55 0L61 8L68 0L74 8L81 0L87 8L94 0L110 19H101L94 11L87 20L80 11L74 20L68 11L61 20L55 11L49 20L42 11L36 20L29 11ZM4 17H8L16 8L23 16L29 8L36 16L42 8L49 16L55 8L61 16L68 8L74 16L80 8L87 16L94 8L102 17H106L94 3L87 12L81 3L74 12L68 3L61 12L55 3L49 12L42 3L36 12L29 3L23 12L16 3Z"],"O":[104,102,"M102 102Q96 96 92 88Q88 81 86 73Q86 70 85 66Q84 61 84 55Q83 50 83 44Q83 38 82 33Q82 28 82 25Q82 21 81 17Q80 13 77 10Q74 6 69 4Q63 2 55 2Q48 2 43 4Q39 6 36 10Q32 13 31 17Q30 21 30 24L30 59Q34 55 39 52Q45 50 49 50Q52 50 54 51Q57 51 58 53Q60 54 60 57Q60 59 59 61Q57 62 55 63Q54 64 52 64Q50 65 48 65Q45 65 41 64Q37 63 32 62Q34 65 36 68Q38 72 39 75Q41 79 41 83Q41 88 39 91Q37 94 34 96Q30 97 28 97Q24 97 21 95Q18 93 17 90Q15 87 15 84Q15 78 19 72Q22 67 27 62L28 61Q26 61 25 60Q24 60 22 59Q14 56 8 54Q2 51 0 50L1 48Q2 49 5 50Q9 52 13 54Q18 56 22 57Q24 58 25 58Q26 59 28 59L28 24Q28 21 29 17Q30 12 34 9Q37 5 42 2Q48 0 55 0Q64 0 70 2Q75 5 78 8Q82 12 83 17Q84 21 84 25Q84 28 84 33Q84 38 85 44Q85 49 86 55Q86 61 87 66Q88 70 88 73Q90 80 94 88Q98 95 104 100ZM48 63Q49 63 50 62Q52 62 53 62Q55 62 57 60Q58 59 58 57Q58 55 57 54Q55 53 53 52Q51 52 49 52Q45 52 41 54Q36 56 32 60Q36 61 40 62Q45 63 48 63ZM28 95Q30 95 32 94Q35 93 37 90Q39 88 39 83Q39 79 37 75Q36 71 33 68Q31 64 30 62L29 62Q26 65 23 69Q21 73 19 76Q17 80 17 84Q17 88 20 92Q23 95 28 95Z"],"P":[30,37,"M0 37V0H30V37ZM2 35H28V2H2Z"],"Q":[62,61,"M6 61Q2 61 1 59Q0 58 0 56Q0 53 3 52Q6 51 10 50Q13 49 16 48Q20 47 22 45Q26 43 29 39Q32 35 34 31Q36 26 38 22Q39 18 41 15Q43 11 45 7Q47 4 50 2Q52 0 55 0Q58 0 60 1Q61 2 62 4Q62 6 62 8V61ZM6 59H61V8Q61 6 60 4Q59 2 55 2Q53 2 50 4Q48 6 46 9Q44 12 43 16Q41 20 39 23Q38 27 35 32Q33 36 30 40Q27 44 23 47Q20 49 17 50Q14 51 11 51Q7 52 4 53Q2 54 2 56Q2 57 3 58Q4 59 6 59Z"],"R":[108,29,"M54 29Q44 29 34 27Q24 26 17 24Q9 22 4 19Q0 17 0 14Q0 12 4 9Q9 7 17 5Q24 3 34 1Q44 0 54 0Q64 0 74 1Q84 3 91 5Q99 7 103 9Q108 12 108 14Q108 17 103 19Q99 22 91 24Q84 26 74 27Q64 29 54 29ZM54 27Q62 27 69 26Q76 25 83 24Q90 22 95 21Q100 19 102 17Q105 16 105 14Q105 13 102 11Q100 10 95 8Q90 6 83 5Q76 4 69 3Q62 2 54 2Q46 2 39 3Q31 4 25 5Q18 6 13 8Q8 10 5 11Q3 13 3 14Q3 16 5 17Q8 19 13 21Q18 22 25 24Q31 25 39 26Q46 27 54 27Z"],"S":[32,126,"M0 126V19Q0 15 0 12Q1 8 2 6Q4 3 7 2Q10 0 16 0Q22 0 25 2Q28 4 30 6Q31 9 32 12Q32 16 32 19V92H24V19Q24 16 24 13Q23 11 22 9Q20 8 16 8Q12 8 11 10Q9 12 8 14Q8 16 8 19V126ZM2 124H6V19Q6 17 6 15Q7 12 8 10Q8 8 10 7Q13 6 16 6Q21 6 23 8Q25 10 25 13Q26 15 26 19V90H30V19Q30 16 30 13Q30 10 28 8Q27 5 24 3Q21 2 16 2Q11 2 8 3Q5 5 4 7Q3 10 2 13Q2 16 2 19Z"],"T":[54,26,"M0 26V24Q0 21 1 17Q3 13 6 9Q9 5 14 3Q20 0 27 0Q34 0 39 3Q44 5 47 9Q51 13 52 17Q54 21 54 24V26ZM2 24H52Q52 22 50 18Q49 14 46 10Q43 7 38 4Q34 2 27 2Q20 2 15 4Q10 7 8 10Q5 14 3 18Q2 22 2 24Z"],"U":[76,101,"M10 101 9 101Q9 100 9 98Q10 97 11 96Q13 95 16 95Q19 94 22 94Q25 93 26 92Q26 92 27 91Q27 90 28 88Q28 86 30 82L26 61Q24 59 22 55Q20 52 17 48Q15 45 14 42Q12 39 12 38L11 31Q11 29 10 26Q10 24 9 21Q9 19 9 19Q8 17 6 15Q3 14 0 13Q0 12 1 11Q2 10 3 9Q4 8 5 8Q6 7 7 7Q7 6 8 5Q10 3 12 2Q14 0 18 0Q22 0 25 2Q28 4 30 7Q33 10 35 13Q35 14 36 14Q36 15 37 15Q38 16 39 17Q41 19 43 22Q45 24 47 27Q48 29 49 32Q50 33 53 35Q55 37 57 40Q60 42 61 44Q62 46 63 48Q65 51 66 54Q68 57 70 60Q71 63 72 63Q73 65 73 65Q74 66 75 67Q76 69 76 70Q76 71 75 72Q74 73 72 73Q71 73 69 73Q67 73 66 73Q65 73 62 74Q59 75 56 75Q54 75 51 74Q48 74 46 73Q47 75 48 77Q49 80 49 82L45 95Q46 95 47 95Q49 95 50 95Q52 96 52 96Q54 97 54 98Q55 100 55 101L53 101Q53 101 53 100H23Q23 100 23 101Q23 101 23 101L21 101Q21 101 21 100H11Q11 100 11 101Q11 101 10 101ZM24 98H52L51 98Q51 97 48 97Q45 97 43 97V95L47 82Q47 81 46 79Q46 77 45 75Q44 73 43 71Q46 71 50 72Q53 73 56 73Q58 73 61 72Q64 71 66 70Q67 71 69 71Q71 71 72 71Q74 71 74 70Q74 69 74 68Q73 68 72 67Q72 66 71 66Q71 65 70 65Q69 63 68 61Q66 58 64 55Q63 52 62 49Q60 47 59 46Q58 44 56 42Q55 40 53 38Q51 36 49 34V35Q49 38 46 41Q44 44 39 44Q39 44 38 44Q37 44 36 44Q37 45 38 47Q39 49 39 50Q39 52 38 53Q38 55 35 55Q33 55 31 53Q28 51 25 49Q23 46 21 42Q19 39 19 35Q19 31 23 29Q26 28 34 28Q35 28 35 28Q36 28 37 28V30H34Q27 30 24 31Q21 32 21 35Q21 39 23 42Q24 45 27 47Q29 50 31 51Q33 53 35 53Q36 53 37 52Q37 51 37 50Q37 50 36 48Q35 47 34 44Q32 42 31 41Q33 41 35 42Q38 42 39 42Q43 42 45 40Q47 38 47 35Q47 34 47 34Q47 33 47 33Q47 30 45 28Q43 25 41 23Q39 21 37 19Q37 18 36 18Q36 17 35 17V17Q35 16 34 16Q34 15 33 14Q31 12 29 9Q27 6 24 4Q21 2 18 2Q14 2 12 4Q10 6 9 7Q10 8 10 10Q11 12 11 13Q10 13 8 13Q6 12 5 12Q9 14 11 18Q11 19 12 23Q12 27 13 31L14 37Q14 39 16 41Q17 44 19 47Q21 51 23 54Q25 57 27 60Q28 62 29 63Q30 64 31 66Q33 68 35 71Q38 73 40 76Q43 79 45 81L39 97Q37 96 34 97Q31 97 28 97Q25 97 24 98Q24 98 24 98ZM16 11Q14 11 13 10Q12 9 12 9Q12 9 13 8Q14 7 16 7Q18 7 19 7Q20 8 20 9Q20 10 19 10Q18 11 16 11ZM16 10Q17 10 17 9Q18 9 18 9Q18 8 16 8Q15 8 14 8Q14 9 14 9Q14 9 14 9Q15 10 16 10ZM9 11Q9 11 9 10Q8 9 8 9Q7 9 5 10Q4 10 3 11Q4 11 6 11Q8 11 9 11ZM12 98H22Q22 97 23 97Q23 96 24 96Q24 96 26 95Q27 95 29 95L35 81L33 72Q32 70 31 68Q29 67 28 66L32 82Q30 86 30 89Q29 91 28 92Q28 93 27 94Q25 95 22 95Q20 96 17 96Q14 97 12 98Q12 98 12 98ZM31 95Q33 95 35 95Q37 95 38 95L43 82Q42 81 40 79Q38 77 36 75L37 81Z"],"Y":[56,100,"M48 100V87Q48 84 47 81Q46 78 42 77L31 74L40 0L51 4Q53 5 54 8Q56 11 56 13V100ZM17 100V87Q17 84 16 81Q15 78 11 77L0 74L9 0L19 4Q22 5 23 8Q24 11 24 13V100ZM19 98H22V13Q22 11 22 9Q21 7 18 6L11 3L2 73L12 76Q15 76 16 78Q18 80 18 82Q19 84 19 86ZM50 98H54V13Q54 11 53 9Q52 7 50 6L42 3L33 73L43 76Q46 76 48 78Q49 80 50 82Q50 84 50 86Z"],"Z":[126,18,"M53 18Q48 18 45 16Q43 14 42 13H0V5H42Q43 4 45 2Q48 0 53 0Q56 0 59 2Q62 3 63 6Q64 3 67 2Q69 0 73 0Q78 0 80 2Q83 4 84 5H126V13H84Q83 14 80 16Q78 18 73 18Q69 18 67 17Q64 15 63 12Q62 15 59 17Q56 18 53 18ZM53 16Q56 16 59 14Q62 12 62 9Q62 6 59 4Q56 2 53 2Q50 2 48 3Q46 4 45 5Q43 6 43 7H2V11H43Q43 12 45 13Q46 14 48 15Q50 16 53 16ZM73 16Q76 16 78 15Q80 14 81 13Q83 12 83 11H124V7H83Q83 6 81 5Q80 4 78 3Q76 2 73 2Q69 2 67 4Q64 6 64 9Q64 12 67 14Q69 16 73 16Z"]};
const USA = {C: 'K', I: 'E', V: 'F', W: 'U'};
W.nome = f => {
  nudo(f); let t = 'ARTE';
  f.innerHTML = `<div class="eg v"><div class="nome-c"><svg role="img"></svg></div><p class="dice scritto" style="min-height:1.3em" data-nolingue></p><div class="tasti">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => `<button data-c="${c}">${c}</button>`).join('')}</div><div class="riga"><button data-c="-">Cancella l’ultima</button><button data-c="0">Ricomincia</button></div></div>`;
  const s = f.querySelector('svg'), p = f.querySelector('.scritto');
  const vedi = () => {
    const L = [...t].flatMap(c => c === 'X' ? ['K', 'S'] : [USA[c] || c]).map(c => SEGNI[c]); let x = 60, g = '';
    /* segni bassi uno sopra l’altro, come facevano gli scribi */
    for (let i = 0; i < L.length; i++) { const a = L[i], b = L[i + 1];
      if (b && a[1] <= 62 && b[1] <= 62) { const w = Math.max(a[0], b[0]); [[a, 34], [b, 104]].forEach(([q, y]) => { g += `<path transform="translate(${x + (w - q[0]) / 2} ${y + (46 - q[1]) / 2})" d="${q[2]}"/>`; }); x += w + 22; i++; }
      else { g += `<path transform="translate(${x} ${92 - a[1] / 2})" d="${a[2]}"/>`; x += a[0] + 22; } }
    const w = Math.max(x + 40, 260);
    s.setAttribute('viewBox', `0 0 ${w + 26} 184`); s.innerHTML = `<rect x="8" y="8" width="${w - 12}" height="168" rx="66" fill="#efb93a" stroke="#8a5a14" stroke-width="7"/><path d="M${w + 10} 8v168" stroke="#8a5a14" stroke-width="10" stroke-linecap="round"/><g fill="#221a14">${g}</g>`; p.textContent = t; };
  f.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c; t = c === '0' ? '' : c === '-' ? t.slice(0, -1) : t.length < 14 ? t + c : t; vedi(); });
  vedi(); return niente;
};

/* ---------- Abu Simbel: il tempio salvato dall’acqua ---------- */
W.sposta = f => {
  const col = x => `<g transform="translate(${x} 0)"><path d="M0 0v-22h4v-14h2v-8h8v8h2v14h4v22z" fill="#e0b57c" stroke="#8a5a2c" stroke-width="1.2"/></g>`;
  const tempio = `<path d="M-60 0V-62H60V0Z" fill="#c4915a" stroke="#8a5a2c" stroke-width="1.5"/>${[-54, -30, 10, 34].map(col).join('')}<path d="M-5 0v-22H5V0z" fill="#3a2819"/><g class="t tagli" stroke="#fff3d6" stroke-width="1.6" fill="none"><path d="M-60 -15H60M-60 -31H60M-60 -47H60M-36 0V-62M-14 0V-62M14 0V-62M36 0V-62"/></g>`;
  const svg = `<svg viewBox="0 0 700 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lo spostamento di Abu Simbel"><rect width="700" height="300" fill="#f3dcae"/><path d="M0 300V262H190L250 250L300 120L380 92L560 80L700 92V300Z" fill="#d6a463"/><path d="M0 300V262H190L700 262V300Z" fill="#b98a4e"/>
   <g class="t nuova"><path d="M420 82Q470 10 590 14Q680 20 700 60V92H420Z" fill="#c9985a"/></g>
   <g class="t acqua"><path d="M0 262Q60 256 120 262T240 262T360 262T480 262V540H0Z" fill="#3f86a3" opacity=".88"/></g><g class="t tempio"><g>${tempio}</g></g>
   <g class="t freccia" stroke="#b23f1c" stroke-width="4" fill="none"><path d="M330 236V96M330 96l-8 14M330 96l8 14"/><text x="342" y="174" font-size="19" font-weight="700" stroke="none" style="fill:#b23f1c">65 m</text></g></svg>`;
  passi(f, SPOSTA, svg, i => { const q = s => f.querySelector(s); q('.tempio').style.transform = i < 2 ? 'translate(262px,252px)' : 'translate(500px,84px)'; q('.tagli').style.opacity = i === 1 ? 1 : i === 2 ? .8 : 0;
    q('.acqua').style.transform = `translateY(${i === 3 ? -128 : 6}px)`; q('.nuova').style.opacity = i === 3 ? 1 : 0; q('.freccia').style.opacity = i === 2 ? 1 : 0; });
  return niente;
};

/* ---------- egizia o mesopotamica? ---------- */
W.quale = f => {
  nudo(f); let i = 0, giuste = 0, data = false;
  f.innerHTML = `<div class="eg v"><div class="qua"><img alt=""></div><p class="dice" aria-live="polite"></p><div class="riga"><button data-r="e">Arte egizia</button><button data-r="m">Arte mesopotamica</button><button class="pieno poi" hidden>Prossima immagine</button></div></div>`;
  const g = f.querySelector('img'), p = f.querySelector('.dice'), poi = f.querySelector('.poi'), R = f.querySelectorAll('[data-r]');
  const vedi = () => { data = false; g.src = QUALE[i].f; p.textContent = 'Osserva i materiali, gli abiti e i gesti. Da dove viene?'; poi.hidden = true; R.forEach(b => { b.hidden = false; b.removeAttribute('aria-pressed'); }); };
  f.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b === poi) { i = (i + 1) % QUALE.length; vedi(); return; }
    if (data) return; data = true; R.forEach(x => { x.hidden = x.dataset.r !== QUALE[i].r; x.setAttribute('aria-pressed', !x.hidden); }); poi.hidden = false; p.textContent = QUALE[i].d; });
  vedi(); return niente;
};

/* ---------- carte da girare: parole e ripasso ---------- */
W.carte = (f, m) => {
  const D = CARTE[m.k], n = D.length; nudo(f);
  f.innerHTML = `<div class="eg v"><div class="car" style="grid-template-columns:repeat(${n > 8 ? 5 : n > 6 ? 4 : 3},1fr);grid-auto-rows:1fr">${D.map((d, i) => `<button data-k="${i}" aria-pressed="false"><img src="${d.f}" alt="" style="object-position:${d.o || '50% 50%'}"><span>${d.n}</span><em>${d.d}</em></button>`).join('')}</div></div>`;
  f.addEventListener('click', e => { const b = e.target.closest('button[data-k],g[data-k],path[data-k]'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  return niente;
};
}

/* Attività aggiunte al Cinquecento con l'ordine del libro (unità 9, pp. 228-271).
   Il motore in index.html le unisce a WIDGETS: ogni funzione riceve il riquadro, la lezione (L.img = immagini) e la slide. */
{
const st = document.createElement('style');
st.textContent = `
.at{position:absolute;inset:0;display:flex;flex-direction:column;gap:clamp(8px,1.8%,20px);color:var(--fg);font-family:Archivo,sans-serif}
.at button{min-height:44px;padding:6px 15px;border:1px solid var(--line);border-radius:0;background:none;color:var(--fg);font:500 clamp(15px,1.2vw,21px)/1.15 Archivo,sans-serif;cursor:pointer;touch-action:manipulation}
.at button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}.at button:focus-visible,.at input:focus-visible,.at .pr:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.at .riga{flex:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}
.at .dice{flex:none;margin:0 auto;max-width:56em;min-height:2.7em;text-align:center;font-size:clamp(16px,1.45vw,25px);line-height:1.32}.at .dice b{color:var(--cap-t);font-weight:600}
.at>svg,.at .sc{flex:1;min-height:0;width:100%}.at .sc{display:flex;justify-content:center;align-items:center}.at .sc img{max-width:100%;max-height:100%;height:100%;object-fit:contain;min-width:0}
.at .li{fill:none;opacity:0;transition:opacity .5s}.at .li.on{opacity:1}.at .li *{vector-effect:non-scaling-stroke;stroke:#ffd84a;stroke-width:4px;stroke-linejoin:round}.at .ve{fill:#17120f;opacity:0;transition:opacity .5s}.at .ve.on{opacity:.42}
.at .due{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:clamp(10px,1.6vw,30px)}.at figure{margin:0;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px;align-items:center;text-align:center}
.at .im{flex:1;min-height:0;width:100%;background:center/contain no-repeat}.at figure b{font-size:clamp(16px,1.4vw,24px);font-weight:600;color:var(--cap-t)}.at figure p{margin:0;font-size:clamp(15px,1.3vw,22px);line-height:1.3;min-height:2.6em}.at figure small{font-size:clamp(12px,.95vw,16px);line-height:1.25;color:var(--muted);min-height:2.5em}
.at .dis{fill:none;stroke:currentColor;stroke-width:2.2}.at .dis .f{fill:currentColor;fill-opacity:.12}.at .mi{color:var(--cap-t);opacity:0;transition:opacity .4s}.at .mi.on{opacity:1}.at .mi *{stroke:var(--cap-t);stroke-width:5;fill:none}.at .mi .p{fill:var(--cap-t);fill-opacity:.32}.at svg text{font:600 20px Archivo,sans-serif;fill:currentColor;stroke:none!important;text-anchor:middle}
.at input[type=range]{width:min(560px,70%);height:44px;accent-color:var(--accent);touch-action:none}.at .gi{transition:transform 1.1s cubic-bezier(.5,.1,.3,1)}.at .ruo{transition:transform .9s;transform-origin:400px 300px}
.at .pr{flex:1;min-height:0;width:100%;touch-action:none;cursor:grab}.at .cam{display:inline-flex;width:84px;height:44px;padding:0;min-height:44px}.at .cam i{flex:1}.at .cam[aria-pressed=true]{outline:3px solid var(--accent);outline-offset:3px;border-color:transparent}
.at .giu{background:#2f7a45!important;border-color:#2f7a45!important;color:#fff!important}.at .no{opacity:.45;text-decoration:line-through}
@media(max-width:640px){.at .dice{font-size:15px}.at button{padding:5px 10px}.at .riga{gap:6px}.at figure small{font-size:11px}}
@media (prefers-reduced-motion:reduce){.at *{transition:none!important}}`;
document.head.append(st);

const T = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), src = (L, k) => L.img[k] ? L.img[k].s : k;
const tasti = v => `<div class="riga">${v.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="false">${T(x.n)}</button>`).join('')}</div>`;
/* un tasto alla volta; toccato di nuovo si spegne */
const scegli = (w, D, su) => { let c = -1; const b = [...w.querySelectorAll('[data-i]')], p = w.querySelector('.dice'); b.forEach((x, i) => x.addEventListener('click', () => { c = c === i ? -1 : i; b.forEach((y, j) => y.setAttribute('aria-pressed', j === c)); p.textContent = c < 0 ? D.inizio : D.v[c].d; su(c); })); };

/* ---------- linee sopra un dipinto ---------- */
const raggi = (x, y, P) => P.map(p => `<path d="M${x} ${y}L${p[0]} ${p[1]}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="13" fill="#ffd84a"/>`, tri = P => P.map(p => `<path d="M${p.join('L')}Z"/>`).join('');
const LINEE = {
  cena: {k: 's037_1', w: 1600, h: 900, inizio: 'Tocca un tasto.', v: [
    {n: 'Il punto di fuga', d: 'Le linee degli arazzi e del soffitto si incontrano sul volto di Cristo.', g: raggi(808, 451, [[36, 94], [1566, 97], [548, 91], [667, 91], [926, 91], [1063, 91]])},
    {n: 'I gruppi di tre', d: 'Gli apostoli sono divisi in quattro gruppi di tre, a forma di triangolo.', g: tri([['114 645', '246 428', '394 645'], ['396 645', '548 455', '703 645'], ['874 645', '1006 420', '1143 645'], ['1172 645', '1366 440', '1526 645']])},
    {n: 'Cristo al centro', d: 'Cristo è solo, calmo, con le braccia aperte: anche lui forma un triangolo.', g: tri([['703 632', '814 440', '920 632']])}]},
  atene: {k: 's161_1', w: 1600, h: 1241, inizio: 'Tocca un tasto.', v: [
    {n: 'Le linee del pavimento', d: 'Le linee del pavimento si incontrano tra Platone e Aristotele: è il punto di fuga.', g: raggi(821, 623, [[434, 990], [588, 990], [800, 990], [1068, 990], [1212, 990], [1380, 990]])},
    {n: 'Gli archi', d: 'Quattro archi, uno dietro l’altro, incorniciano i due filosofi come una serie di porte.', g: '<path d="M120 634A690 620 0 0 1 1509 634M672 343A157 178 0 0 1 985 343M718 378A111 98 0 0 1 939 378M757 543A66 70 0 0 1 889 543"/>'},
    {n: 'I due filosofi', d: 'Platone indica il cielo, il mondo delle idee. Aristotele indica la terra, il mondo che vediamo.', g: '<ellipse cx="791" cy="640" rx="46" ry="106"/><ellipse cx="864" cy="640" rx="48" ry="106"/>'}]},
  tinto: {k: 'n_tintoretto', w: 1337, h: 850, inizio: 'Tocca un tasto.', v: [
    {n: 'Il punto di fuga', d: 'Le linee principali si incontrano in alto a destra, lontano dal centro.', g: raggi(1163, 232, [[0, 861], [0, 520], [330, 0], [690, 0], [330, 850], [760, 850], [1020, 850]])},
    {n: 'Il tavolo in diagonale', d: 'Il tavolo parte in basso a sinistra e corre verso il fondo: la scena sembra muoversi.', g: '<path d="M330 575L500 590L862 396L742 388Z"/>'},
    {n: 'Le luci', d: 'La luce viene dalla lampada e dalla testa di Cristo.', g: '<circle cx="285" cy="130" r="95"/><circle cx="655" cy="292" r="66"/>'}]}
};
/* ---------- confronti ---------- */
const CAMBIA = {sin: 'Quattrocento', des: 'Cinquecento', v: [
  {n: 'Le cupole', a: ['n_dome', 'Cupola di Santa Maria del Fiore, Brunelleschi, 1420–1436, Firenze', 'Otto costoloni, un tamburo liscio con gli occhi rotondi, le tegole rosse.'], b: ['s139_1', 'Cupola di San Pietro, Michelangelo, dal 1547, Roma', 'Sedici costoloni, coppie di colonne sporgenti, tante finestre.']},
  {n: 'I portici', a: ['n_spedale', 'Spedale degli Innocenti, Brunelleschi, dal 1419, Firenze', 'Archi a tutto sesto su colonne sottili: tutto è leggero.'], b: ['n_basilica', 'Basilica Palladiana, Palladio, dal 1549, Vicenza', 'Serliane su due piani: tutto è grande e solenne.']},
  {n: 'I David', a: ['n_donatello', 'David, Donatello, 1440 ca., Firenze, Bargello', 'Un ragazzo sereno che ha già vinto.'], b: ['s092_1', 'David, Michelangelo, 1501–1504, Firenze, Accademia', 'Un giovane forte e teso, prima della lotta.']},
  {n: 'Le Madonne', a: ['n_senigallia', 'Madonna di Senigallia, Piero della Francesca, 1470–1485 ca., Urbino', 'Forme solide e contorni netti, dentro una stanza.'], b: ['s028_1', 'Sant’Anna, la Vergine e il Bambino, Leonardo, 1503–1519 ca., Parigi', 'Contorni sfumati, corpi a piramide, un paesaggio lontano.']},
  {n: 'La prospettiva', a: ['n_cestello', 'Annunciazione di Cestello, Botticelli, 1489–1490, Firenze', 'Il punto di fuga è verso il centro e la stanza è chiara.'], b: ['n_tintoretto', 'Ultima Cena, Tintoretto, 1592–1594, Venezia', 'Il punto di fuga è di lato e la stanza è buia.']}]};
const CL = 'Leonardo, 1495–1497, Milano', CT = 'Tintoretto, 1592–1594, Venezia', cc = (n, a, b) => ({n, a: ['s037_1', CL, a], b: ['n_tintoretto', CT, b]});
const CENE = {sin: 'Leonardo', des: 'Tintoretto', v: [
  cc('La stanza', 'Una sala ordinata e chiara, con tre aperture sul paesaggio.', 'Una stanza buia, illuminata da una lampada e dalle aureole.'),
  cc('La prospettiva', 'Il punto di fuga è al centro. Le due metà sono simmetriche.', 'Il punto di fuga è di lato. Il tavolo è in diagonale.'),
  cc('I personaggi', 'Solo Cristo e i dodici apostoli.', 'Ci sono anche angeli, servitori, un gatto e un cane.'),
  cc('Il momento', 'Gesù ha appena detto: «Uno di voi mi tradirà».', 'Gesù dà il pane agli apostoli: è l’Eucaristia.')]};
const PASSI = {inizio: 'Guarda l’opera e prova a rispondere, poi tocca un tasto.', v: [
  {n: 'Il soggetto', d: 'Maria tiene sulle ginocchia il corpo di Gesù, morto sulla croce.'},
  {n: 'Lo stile', d: 'Le due figure formano una piramide. Il marmo è lucidato e sembra pelle e stoffa vera.'},
  {n: 'Il significato', d: 'Il dolore è silenzioso. Maria apre la mano sinistra, come per mostrarci il suo dono.'}]};
/* ---------- colore ---------- */
const COLORE = [
  ['s236_1', 0, 'I verdi, gli azzurri e i marroni si fondono nella stessa luce del temporale. È di Giorgione.'],
  ['s156_1', 1, 'Rosso, verde, blu e giallo sono puri e in contrasto. È di Raffaello.'],
  ['n_filosofi', 0, 'I colori caldi del tramonto avvolgono figure e paesaggio. È di Giorgione.'],
  ['s071_1', 1, 'Rosa, giallo, blu e verde sono accesi e ben separati. È di Michelangelo.'],
  ['n_palma', 1, 'Le vesti hanno colori diversi e vivaci, separati uno dall’altro. È di Raffaello.'],
  ['n_venere', 0, 'La pelle, il prato e il cielo hanno la stessa luce morbida. È di Giorgione.']];
const COPPIE = [['Verde mela e rosa salmone', '#7e9b3a', '#f2a07b'], ['Rosa e giallo', '#ef9fc0', '#f0bf3a'], ['Lilla e rosso', '#a9b0e2', '#d3302b'], ['Viola e blu notte', '#7a4a9c', '#2b2a5e']];
/* ---------- di quale opera è? ---------- */
const VOLTI = [
  ['s134_3', 'Il David', ['Il David', 'La Pietà', 'La Creazione di Adamo'], 'Ha lo sguardo concentrato: sta per affrontare Golia.'],
  ['s023_6', 'La Dama con l’ermellino', ['La Gioconda', 'La Dama con l’ermellino', 'La Velata'], 'Ha girato la testa, come se qualcuno l’avesse chiamata.'],
  ['s134_2', 'La Creazione di Adamo', ['Il Giudizio universale', 'La Scuola di Atene', 'La Creazione di Adamo'], 'È Adamo, nella volta della Cappella Sistina.'],
  ['s191_1', 'La Madonna Sistina', ['La Madonna Sistina', 'La Pala Pesaro', 'L’Assunta'], 'I due angioletti annoiati sono in basso, sul bordo del quadro.'],
  ['n_nozdet', 'Il Banchetto di nozze', ['Le Nozze di Cana', 'Il Banchetto di nozze', 'La torre di Babele'], 'È il bambino che lecca il piatto, nel quadro di Bruegel.'],
  ['s225_1', 'La Madonna dal collo lungo', ['La Madonna dal collo lungo', 'La Venere di Urbino', 'Lo Sposalizio della Vergine'], 'Il collo e le dita sono lunghissimi: è Parmigianino.'],
  ['s231_3', 'Amor sacro e Amor profano', ['La Tempesta', 'Amor sacro e Amor profano', 'La Venere di Urbino'], 'È Cupido, che muove l’acqua della fontana.'],
  ['s226_1', 'La Testa reversibile', ['Le Quattro Stagioni', 'Vertumno', 'La Testa reversibile'], 'Capovolto è un cesto di frutta: è un gioco di Arcimboldo.']];
/* ---------- solidi platonici ---------- */
const F = (1 + Math.sqrt(5)) / 2, seg = [1, -1], cic = (a, b) => seg.flatMap(s => seg.flatMap(t => [[0, s * a, t * b], [s * a, t * b, 0], [t * b, 0, s * a]])), cubo = seg.flatMap(x => seg.flatMap(y => seg.map(z => [x, y, z])));
const SOLIDI = [
  {n: 'Tetraedro', d: '4 facce: triangoli equilateri.', c: '#d9772b', V: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]}, {n: 'Cubo', d: '6 facce: quadrati. Si chiama anche esaedro.', c: '#7ea23c', V: cubo},
  {n: 'Ottaedro', d: '8 facce: triangoli equilateri.', c: '#d7b52c', V: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]}, {n: 'Dodecaedro', d: '12 facce: pentagoni regolari.', c: '#b4473a', V: cubo.concat(cic(1 / F, F))},
  {n: 'Icosaedro', d: '20 facce: triangoli equilateri.', c: '#4d7fa3', V: cic(1, F)}];
const pv = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ps = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], me = (a, b) => a.map((x, i) => x - b[i]);
/* facce = piani con tutti i vertici da una parte sola */
const facce = V => { const R = {}; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) for (let k = j + 1; k < V.length; k++) {
  let n = pv(me(V[j], V[i]), me(V[k], V[i])); const l = Math.hypot(...n); if (l < 1e-6) continue; n = n.map(x => x / l); let d = ps(n, V[i]); if (d < 0) { n = n.map(x => -x); d = -d; }
  if (V.some(v => ps(n, v) > d + 1e-6)) continue; const q = V.map((v, m) => m).filter(m => ps(n, V[m]) > d - 1e-6), id = q.join(); if (R[id]) continue;
  const c = n.map(x => x * d), u = me(V[q[0]], c), t = pv(n, u); q.sort((a, b) => Math.atan2(ps(me(V[a], c), t), ps(me(V[a], c), u)) - Math.atan2(ps(me(V[b], c), t), ps(me(V[b], c), u))); R[id] = {n, q}; } return Object.values(R); };

const confronto = (w, L, D) => {
  w.innerHTML = `<div class="at">${tasti(D.v)}<div class="due"><figure><b>${D.sin}</b><div class="im" role="img"></div><p></p><small></small></figure><figure><b>${D.des}</b><div class="im" role="img"></div><p></p><small></small></figure></div></div>`;
  const b = [...w.querySelectorAll('[data-i]')], G = [...w.querySelectorAll('figure')];
  const vai = i => { b.forEach((y, j) => y.setAttribute('aria-pressed', j === i)); [D.v[i].a, D.v[i].b].forEach((x, k) => { const q = G[k].children; q[1].style.backgroundImage = `url("${src(L, x[0])}")`; q[1].setAttribute('aria-label', x[1]); q[2].textContent = x[2]; q[3].textContent = x[1]; }); };
  b.forEach((x, i) => x.addEventListener('click', () => vai(i))); vai(0);
};
const disegno = (w, D, vb, base, M, su) => {
  w.innerHTML = `<div class="at"><svg viewBox="${vb}" role="img" aria-label="${T(D.t)}">${base}${M.map(x => `<g class="mi">${x}</g>`).join('')}</svg>${tasti(D.v)}<p class="dice" aria-live="polite">${D.inizio}</p></div>`;
  const g = [...w.querySelectorAll('.mi')]; scegli(w, D, c => { g.forEach((y, j) => y.classList.toggle('on', j === c)); if (su) su(c); });
};

window.ATTIVITA = {
  linee(w, L, s) {
    const D = LINEE[s.q];
    w.innerHTML = `<div class="at"><svg viewBox="0 0 ${D.w} ${D.h}" role="img" aria-label="${T(L.img[D.k].t)}"><image href="${src(L, D.k)}" width="${D.w}" height="${D.h}"/><rect class="ve" width="${D.w}" height="${D.h}"/>${D.v.map(x => `<g class="li">${x.g}</g>`).join('')}</svg>${tasti(D.v)}<p class="dice" aria-live="polite">${D.inizio}</p></div>`;
    const g = [...w.querySelectorAll('.li')], v = w.querySelector('.ve'); scegli(w, D, c => { g.forEach((y, j) => y.classList.toggle('on', j === c)); v.classList.toggle('on', c >= 0); });
  },
  cambia(w, L) { confronto(w, L, CAMBIA); },
  duecene(w, L) { confronto(w, L, CENE); },
  passi3(w, L) { w.innerHTML = `<div class="at"><div class="sc"><img src="${src(L, 's052_1')}" alt="Pietà di Michelangelo"></div>${tasti(PASSI.v)}<p class="dice" aria-live="polite">${PASSI.inizio}</p></div>`; scegli(w, PASSI, () => {}); },
  aerea(w) {
    const N = 6, W = 1000, H = 470, onda = i => { const y = 150 + i * 52, P = []; for (let x = 0; x <= W; x += 10) P.push(`${x} ${(y - 46 * Math.sin(x / (92 + i * 17) + i * 1.9) - 26 * Math.sin(x / 41 + i * 3.1) - (i > 3 && x % 30 === 0 ? 13 : 0)).toFixed(1)}`); return `M0 ${H}L${P.join('L')}L${W} ${H}Z`; };
    w.innerHTML = `<div class="at"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Montagne una dietro l’altra"><rect width="${W}" height="${H}" fill="#dcebf4"/>${Array.from({length: N}, (_, i) => `<path d="${onda(i)}"/>`).join('')}</svg><div class="riga"><span>Senza aria</span><input type="range" min="0" max="100" value="0" aria-label="Quanta aria"><span>Con l’aria</span></div><p class="dice" aria-live="polite"></p></div>`;
    const P = [...w.querySelectorAll('path')], r = w.querySelector('input'), p = w.querySelector('.dice'), A = [[58, 82, 47], [70, 60, 36]], C = [188, 216, 234];
    const su = () => { const t = r.value / 100; P.forEach((x, i) => { const v = i / (N - 1), b = A[0].map((a, k) => a + (A[1][k] - a) * v), m = t * Math.pow(1 - v, .8) * .92; x.setAttribute('fill', `rgb(${b.map((a, k) => Math.round(a + (C[k] - a) * m)).join()})`); });
      p.textContent = t < .2 ? 'Tutte le montagne sono scure: sembrano una sola macchia piatta.' : t < .75 ? 'Le montagne lontane cominciano a schiarirsi.' : 'Ora si capisce quali sono vicine e quali lontane: è la prospettiva aerea.'; };
    r.addEventListener('input', su); su();
  },
  tonale(w, L) {
    let i = 0;
    w.innerHTML = `<div class="at"><div class="sc"><img alt="Dipinto da riconoscere"></div><div class="riga"><button type="button" data-r="0">Tonale</button><button type="button" data-r="1">Timbrica</button><button type="button" data-n>Un altro quadro</button></div><p class="dice" aria-live="polite"></p></div>`;
    const im = w.querySelector('img'), p = w.querySelector('.dice'), b = [...w.querySelectorAll('[data-r]')], su = () => { im.src = src(L, COLORE[i][0]); b.forEach(x => x.className = ''); p.innerHTML = `<b>${i + 1}/${COLORE.length}</b> <span>I colori sono vicini tra loro o in contrasto?</span>`; };
    b.forEach((x, k) => x.addEventListener('click', () => { const ok = k === COLORE[i][1]; b.forEach((y, j) => y.className = j === COLORE[i][1] ? 'giu' : 'no'); p.innerHTML = `<b>${ok ? 'Giusto!' : 'Riguarda bene i colori.'}</b> <span>${COLORE[i][2]}</span>`; }));
    w.querySelector('[data-n]').addEventListener('click', () => { i = (i + 1) % COLORE.length; su(); }); su();
  },
  serliana(w) {
    const pil = (x, y0, y1, r, k) => `<path class="f" d="M${x - r} ${y1}V${y0 + 16}H${x + r}V${y1}Z"/><path d="M${x - r - 5} ${y0 + 16}V${y0}H${x + r + 5}V${y0 + 16}ZM${x - r - 6} ${y1}H${x + r + 6}"/>${k ? `<circle cx="${x - r - 3}" cy="${y0 + 11}" r="6"/><circle cx="${x + r + 3}" cy="${y0 + 11}" r="6"/>` : ''}`;
    const piano = (y, k) => `<path d="M170 ${y}H630M170 ${y - 14}H630"/>${pil(200, y + 6, y + 210, 17, k)}${pil(600, y + 6, y + 210, 17, k)}${[270, 310, 490, 530].map(x => pil(x, y + 96, y + 210, 6, 0)).join('')}<path d="M218 ${y + 96}H320M480 ${y + 96}H582M218 ${y + 84}H314M486 ${y + 84}H582M320 ${y + 96}a80 80 0 0 1 160 0M306 ${y + 96}a94 94 0 0 1 188 0"/><circle cx="262" cy="${y + 44}" r="17"/><circle cx="538" cy="${y + 44}" r="17"/>`;
    const su = f => [40, 290].map(f).join('');
    disegno(w, {t: 'Schema di una serliana della Basilica di Vicenza', inizio: 'Questa è una sola campata del portico, su due piani. Tocca un tasto.', v: [
      {n: 'L’arco', d: 'Al centro c’è un arco a tutto sesto, più largo e più alto.'}, {n: 'I due passaggi', d: 'Ai lati dell’arco ci sono due aperture strette.'}, {n: 'L’architrave', d: 'Le aperture strette sono coperte da un tratto dritto: l’architrave.'},
      {n: 'Gli oculi', d: 'Sono buchi rotondi: alleggeriscono il muro e fanno passare la luce.'}, {n: 'Le colonne grandi', d: 'In basso sono tuscaniche, più semplici. In alto sono ioniche, con le volute.'}]}, '110 0 580 512',
      `<g class="dis">${piano(40, 1)}${piano(290, 0)}<path d="M225 262H575M225 284H575"/>${Array.from({length: 24}, (_, i) => `<path d="M${234 + i * 14.4} 262V284"/>`).join('')}</g>`,
      [su(y => `<path class="p" d="M320 ${y + 210}V${y + 96}a80 80 0 0 1 160 0V${y + 210}Z"/>`), su(y => `<path class="p" d="M218 ${y + 210}V${y + 98}H304V${y + 210}ZM496 ${y + 210}V${y + 98}H582V${y + 210}Z"/>`), su(y => `<path class="p" d="M218 ${y + 96}V${y + 84}H316V${y + 96}ZM484 ${y + 96}V${y + 84}H582V${y + 96}Z"/>`),
        su(y => `<circle class="p" cx="262" cy="${y + 44}" r="17"/><circle class="p" cx="538" cy="${y + 44}" r="17"/>`), su(y => `<path class="p" d="M178 ${y + 210}V${y + 6}H222V${y + 210}ZM578 ${y + 210}V${y + 6}H622V${y + 210}Z"/>`)]);
  },
  pianta(w) {
    const lato = k => `<g transform="rotate(${k * 90} 400 300)"><path d="M345 180V118H455V180M345 118V62H455V118M345 73H455M345 84H455M345 95H455M345 106H455"/>${Array.from({length: 6}, (_, i) => `<circle class="f" cx="${350 + i * 20}" cy="126" r="5"/>`).join('')}<path d="M392 180V245M408 180V245"/></g>`;
    disegno(w, {t: 'Pianta della Rotonda', inizio: 'La Rotonda vista dall’alto, senza il tetto. Tocca un tasto.', v: [
      {n: 'Il quadrato', d: 'Il corpo della villa è un quadrato, diviso in stanze.'}, {n: 'Il cerchio', d: 'Al centro c’è una sala rotonda, alta due piani, coperta dalla cupola.'}, {n: 'I quattro portici', d: 'Su ogni lato c’è un portico con sei colonne e una scalinata: non esiste una facciata principale.'}, {n: 'Ruotata di 45 gradi', d: 'Gli angoli della villa indicano nord, sud, est e ovest. Così ogni facciata riceve il sole per una parte del giorno.'}]}, '120 20 560 560',
      `<g class="ruo"><g class="dis"><rect x="280" y="180" width="240" height="240" stroke-width="7"/><circle cx="400" cy="300" r="55" stroke-width="5"/><path d="M280 262H352M448 262H520M280 338H352M448 338H520M362 180V260M438 180V260M362 340V420M438 340V420"/>${[0, 1, 2, 3].map(lato).join('')}</g>`,
      ['<rect class="p" x="280" y="180" width="240" height="240"/>', '<circle class="p" cx="400" cy="300" r="55"/>', [0, 1, 2, 3].map(k => `<rect class="p" x="345" y="62" width="110" height="118" transform="rotate(${k * 90} 400 300)"/>`).join(''), '']);
    const s = w.querySelector('svg'), g = s.querySelector('.ruo'); s.querySelectorAll('.mi').forEach(m => g.append(m)); s.insertAdjacentHTML('beforeend', '<g class="no4" style="opacity:0;transition:opacity .6s"><text x="400" y="42">Nord</text><text x="400" y="572">Sud</text><text x="156" y="306">Ovest</text><text x="650" y="306">Est</text></g>');
    const t = [...w.querySelectorAll('[data-i]')]; t.forEach(b => b.addEventListener('click', () => { const on = t[3].getAttribute('aria-pressed') === 'true'; g.style.transform = on ? 'rotate(45deg)' : ''; s.querySelector('.no4').style.opacity = on ? 1 : 0; }));
  },
  tavolozza(w) {
    /* figure inventate: solo stoffe in movimento, non copiate dal dipinto */
    const fig = (x, m) => `<g transform="translate(${x} 0)${m ? ' scale(-1 1)' : ''}"><path class="c1" d="M-34 96C-62 150-74 220-58 300C-52 340-70 372-92 402L58 402C66 330 34 270 30 210C28 160 36 130 32 96Z"/><path class="c2" d="M-36 100C-8 84 24 88 40 104C64 150 58 200 92 262C110 300 104 350 84 388C70 330 40 300 10 250C-10 210-30 160-36 100Z"/><path class="c2" d="M-30 108C-66 118-92 92-104 58L-90 52C-76 80-56 88-28 90Z"/><path class="c1" d="M30 104C62 108 84 84 112 78L116 90C94 104 70 130 34 128Z"/><path d="M-20 160C-30 230-18 300-34 392M0 200C4 270 22 320 16 396M44 150C50 210 74 260 82 340" fill="none" stroke="#17120f" stroke-opacity=".28" stroke-width="3"/><circle cx="0" cy="58" r="26" fill="#d9b89a"/><path class="c2" d="M-28 60C-34 20 34 16 30 58C22 40-14 38-28 60Z"/></g>`;
    w.innerHTML = `<div class="at"><svg viewBox="0 0 900 420" role="img" aria-label="Tre figure con vesti colorate">${fig(190)}${fig(450, 1)}${fig(710)}</svg><div class="riga">${COPPIE.map((c, i) => `<button type="button" class="cam" data-c="${i}" aria-label="${c[0]}" aria-pressed="false"><i style="background:${c[1]}"></i><i style="background:${c[2]}"></i></button>`).join('')}</div><p class="dice" aria-live="polite"></p></div>`;
    const b = [...w.querySelectorAll('[data-c]')], vai = k => { const c = COPPIE[k]; b.forEach((x, j) => x.setAttribute('aria-pressed', j === k)); w.querySelectorAll('.c1').forEach(x => x.setAttribute('fill', c[1])); w.querySelectorAll('.c2').forEach(x => x.setAttribute('fill', c[2])); w.querySelector('.dice').innerHTML = `<b>${c[0]}</b> · <span>Sono in armonia o in contrasto?</span>`; };
    b.forEach((x, k) => x.addEventListener('click', () => vai(k))); vai(0);
  },
  gira(w, L) {
    let g = 0;
    w.innerHTML = `<div class="at"><div class="sc"><img class="gi" src="${src(L, 's226_2')}" alt="Testa reversibile con canestro di frutta"></div><div class="riga"><button type="button">Gira il quadro</button></div><p class="dice" aria-live="polite">Che cosa vedi?</p></div>`;
    const im = w.querySelector('img'), f = () => { g += 180; im.style.transform = `rotate(${g}deg)`; w.querySelector('.dice').textContent = g % 360 ? 'Ora è girato a testa in giù. Che cosa è diventato il cesto?' : 'È tornato come prima. Riesci ancora a vedere l’altra immagine?'; };
    w.querySelector('button').addEventListener('click', f); im.addEventListener('click', f);
  },
  solidi(w) {
    w.innerHTML = `<div class="at"><svg class="pr" viewBox="-110 -110 220 220" role="img" tabindex="0" aria-label="Solido da girare"></svg>${tasti(SOLIDI)}<p class="dice" aria-live="polite"></p></div>`;
    const s = w.querySelector('svg'), b = [...w.querySelectorAll('[data-i]')]; let S, R, a = .5, e = -.42, giu = null;
    const rot = v => { const x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = -v[0] * Math.sin(a) + v[2] * Math.cos(a), y = v[1] * Math.cos(e) - z * Math.sin(e); return [x, y, v[1] * Math.sin(e) + z * Math.cos(e)]; };
    const fai = () => { const V = S.V.map(rot), k = 96 / Math.hypot(...S.V[0]), c = [1, 3, 5].map(i => parseInt(S.c.slice(i, i + 2), 16)), d = f => 'M' + f.q.map(i => (V[i][0] * k).toFixed(1) + ' ' + (-V[i][1] * k).toFixed(1)).join('L') + 'Z';
      s.innerHTML = R.map(f => ({f, n: rot(f.n)})).sort((x, y) => x.n[2] - y.n[2]).map(({f, n}) => n[2] < 0 ? `<path d="${d(f)}" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="1"/>` : `<path d="${d(f)}" fill="rgb(${c.map(x => Math.round(x * (.55 + .5 * Math.max(0, n[0] * -.4 + n[1] * .6 + n[2] * .7)))).join()})" fill-opacity=".93" stroke="#17120f" stroke-width="1.6" stroke-linejoin="round"/>`).join(''); };
    const vai = i => { S = SOLIDI[i]; R = facce(S.V); b.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); w.querySelector('.dice').innerHTML = `<b>${S.n}</b> <span>${S.d}</span>`; fai(); };
    b.forEach((x, i) => x.addEventListener('click', () => vai(i)));
    s.addEventListener('pointerdown', v => { giu = [v.clientX, v.clientY]; try { s.setPointerCapture(v.pointerId); } catch (_) {} });
    s.addEventListener('pointermove', v => { if (!giu) return; a += (v.clientX - giu[0]) * .011; e = Math.max(-1.5, Math.min(1.5, e - (v.clientY - giu[1]) * .011)); giu = [v.clientX, v.clientY]; fai(); });
    ['pointerup', 'pointercancel'].forEach(t => s.addEventListener(t, () => giu = null));
    s.addEventListener('keydown', v => { const m = {ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, .2], ArrowDown: [0, -.2]}[v.key]; if (m) { v.preventDefault(); v.stopPropagation(); a += m[0]; e += m[1]; fai(); } }); vai(1);
  },
  personaggi(w, L) {
    let i = 0, ok = 0;
    w.innerHTML = `<div class="at"><div class="sc"><img alt="Particolare da riconoscere"></div><div class="riga"></div><p class="dice" aria-live="polite"></p></div>`;
    const im = w.querySelector('img'), r = w.querySelector('.riga'), p = w.querySelector('.dice');
    const su = () => { const v = VOLTI[i]; let fatto = 0; im.src = src(L, v[0]); p.innerHTML = `<b>${i + 1}/${VOLTI.length}</b> <span>Da quale opera viene?</span>`; r.innerHTML = v[2].map(x => `<button type="button">${x}</button>`).join('');
      const b = [...r.children]; b.forEach((x, k) => x.addEventListener('click', () => { if (fatto) return; fatto = 1; const g = v[2][k] === v[1]; if (g) ok++; b.forEach((y, j) => y.className = v[2][j] === v[1] ? 'giu' : 'no'); const fine = i === VOLTI.length - 1; p.innerHTML = `<b>${g ? 'Giusto!' : v[1]}</b> <span>${v[3]}</span>${fine ? ` <b><span>Risposte giuste:</span> ${ok}/${VOLTI.length}</b>` : ''}`;
        const n = document.createElement('button'); n.type = 'button'; n.textContent = fine ? 'Ricomincia' : 'Avanti'; n.setAttribute('aria-pressed', 'true'); n.addEventListener('click', () => { if (fine) { i = 0; ok = 0; } else i++; su(); }); r.append(n); })); };
    su();
  }
};
}

/* Regia: la finestra del docente mentre la LIM mostra la presentazione. Slide attuale, slide seguente, testo, domande, fonti e appunti.
   Funziona con due finestre dello stesso browser (schermo del computer + LIM come schermo esteso): canale «arte-regia», vedi lezioni/comune/regia.js.
   Toccando un punto dell'immagine la LIM mostra quel dettaglio ingrandito. Gli appunti stanno in localStorage «arte-note-slide» {'lezione/slide': testo}.
   Per collegare un telefono o i tablet serve un servizio in rete: non c'è, per scelta ancora da fare (vedi REGISTRO.md). */
(() => {
'use strict';
const main = document.querySelector('main'), A = window.ARTE, K = 'arte-note-slide';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if (A && A.studente()) { main.innerHTML = '<h1 class="pp-h1">Regia</h1><p class="pp-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere negli strumenti.</p>'; return; }
const LEZ = (window.LEZIONI || []).filter(l => l && /^lezioni\//.test(l.cartella || '')), lez = id => LEZ.find(l => l.id === id), LAB = window.LABORATORI || [], num = (id, n) => window.numSlide ? window.numSlide(id, n) : n;
let IND = {}, NOTE = {}, s = null, visto = 0, zoom = 3, imm = 0, chiave = '', t0 = Date.now(); const IMM = {};
try { NOTE = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
const canale = window.BroadcastChannel ? new BroadcastChannel('arte-regia') : null, manda = m => canale && canale.postMessage(m);
/* il passo seguente: nella lezione personalizzata segue il percorso, altrimenti è la slide dopo */
function percorso() { if (!s.percorso) return null; try { const P = JSON.parse(localStorage.getItem('arte-mie-lezioni')).lezioni.find(x => x.id === s.percorso); return P && {nome: P.nome, passi: P.passi.filter(x => !x.nascosta && (x.t === 'lab' ? x.id : x.t === 'testo' ? x.titolo || x.testo : x.lez && x.n))}; } catch (e) { return null; } }
const slide = (l, n) => (IND[l] || [])[n - 1], foto = (l, p) => '/lezioni/' + l + '/' + p[0];
function scheda(p) { if (p.t === 'lab') return {h: (LAB.find(l => l.id === p.id) || {}).titolo || p.titolo, sopra: 'Laboratorio'}; if (p.t === 'testo') return {h: p.titolo, sopra: 'Cartello'}; const x = slide(p.lez, p.n); return x && {h: x.h, sopra: `${lez(p.lez).titolo}, ${num(p.lez, p.n)}`, im: x.pics && x.pics[0] ? foto(p.lez, x.pics[0]) : ''}; }
function vuoto() {
  main.innerHTML = `<h1 class="pp-h1">Regia</h1><p class="pp-intro">Tieni questa finestra sul tuo schermo e la presentazione sulla LIM, nello stesso browser. Vedi la slide seguente, le domande e i tuoi appunti; toccando l’immagine mostri un dettaglio alla classe.</p>
  <ol class="rr-passi"><li>Collega la LIM come secondo schermo: in Windows premi il tasto Windows con P e scegli «Estendi».</li><li>Apri una lezione e trascina quella finestra sulla LIM.</li><li>Questa pagina la trova da sola.</li></ol>
  <p class="pp-nota">Nessuna presentazione aperta in questo momento.</p><div class="rr-lez">${LEZ.map(l => `<a href="/${l.cartella}" target="_blank">${esc(l.titolo)}</a>`).join('')}</div>`;
}
async function disegna() {
  const x = slide(s.lez, s.n); if (!x) return; const k = `${s.lez}/${s.n}/${s.percorso}/${s.passo}`;
  if (k === chiave) { main.querySelector('.rr-testo').setAttribute('aria-pressed', String(s.testo)); main.querySelector('.rr-chiudi').hidden = !s.dettaglio; return; }
  chiave = k; imm = 0; document.title = `${x.h} · Regia`;
  const P = percorso(), qui = P && P.passi[s.passo], dopo = P ? P.passi.slice(s.passo + 1).find(y => !y.facolt) && scheda(P.passi.slice(s.passo + 1).find(y => !y.facolt)) : slide(s.lez, s.n + 1) && scheda({t: 'slide', lez: s.lez, n: s.n + 1});
  const cart = qui && qui.t !== 'slide' ? scheda(qui) : null, pics = cart ? [] : x.pics || [], nk = s.lez + '/' + s.n;
  main.innerHTML = `<div class="rr"><section class="rr-ora"><header><small>${esc(cart ? cart.sopra : `${lez(s.lez).titolo}, slide ${num(s.lez, s.n)}`)}</small><h1>${esc(cart ? cart.h : x.h)}</h1></header>
    <div class="rr-im">${pics[0] ? `<span><img src="${esc(foto(s.lez, pics[0]))}" alt=""></span>` : '<p>Nessuna immagine da ingrandire.</p>'}</div>
    ${pics.length > 1 ? `<div class="rr-mini">${pics.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}"><img src="${esc(foto(s.lez, p))}" alt="Immagine ${i + 1}"></button>`).join('')}</div>` : ''}
    ${pics.length ? `<p class="rr-aiuto">Tocca un punto: la LIM lo mostra ingrandito. <button type="button" data-z="1">Intera</button><button type="button" data-z="2">2×</button><button type="button" data-z="3">3×</button><button type="button" data-z="5">5×</button><button type="button" class="rr-chiudi" hidden>Torna alla slide</button></p>` : '<button type="button" class="rr-chiudi" hidden>Torna alla slide</button>'}</section>
  <section class="rr-poi"><div class="rr-dopo"><small>Dopo</small>${dopo ? `${dopo.im ? `<img src="${esc(dopo.im)}" alt="">` : ''}<b>${esc(dopo.h)}</b><span>${esc(dopo.sopra)}</span>` : '<b>Fine della lezione</b>'}</div>
    ${x.q && x.q.length && !cart ? `<div><h2>Domande</h2><ul>${x.q.map(q => `<li>${esc(q)}</li>`).join('')}</ul></div>` : ''}
    ${qui && qui.nota ? `<div><h2>Appunti della lezione</h2><p>${esc(qui.nota)}</p></div>` : ''}
    <div><h2>I miei appunti</h2><textarea rows="3" maxlength="2000" aria-label="I miei appunti su questa slide">${esc(NOTE[nk] || '')}</textarea></div>
    ${!cart && x.p ? `<div><h2>Testo</h2><p>${esc(x.p)}</p></div>` : ''}<div class="rr-fonti" hidden></div></section></div>
  <nav class="rr-barra"><span class="rr-ore"></span><button type="button" class="rr-testo" aria-pressed="${s.testo}">Testo sulla LIM</button><button type="button" data-v="prev" aria-label="Indietro">←</button><button type="button" class="primo" data-v="next" aria-label="Avanti">→</button></nav>`;
  zooma(); orologio();
  main.querySelector('textarea').oninput = e => { const v = e.target.value.trim(); if (v) NOTE[nk] = v; else delete NOTE[nk]; try { localStorage.setItem(K, JSON.stringify(NOTE)); } catch (x) {} };
  if (!IMM[s.lez]) try { IMM[s.lez] = (await (await fetch('/dati/immagini/' + s.lez + '.json')).json()).immagini || {}; } catch (e) { IMM[s.lez] = {}; }
  if (chiave !== k) return; const f = main.querySelector('.rr-fonti'), voci = pics.map(p => { const r = IMM[s.lez][p[0]] || {}; return [p[1], [r.autore, r.licenza].filter(Boolean).join(', ') || 'fonte da verificare']; });
  if (voci.length) { f.hidden = false; f.innerHTML = `<h2>Fonti</h2><ul>${voci.map(([a, b]) => `<li>${esc(a || 'Immagine')} <small>${esc(b)}</small></li>`).join('')}</ul>`; }
}
const zooma = () => main.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.z === zoom)));
const orologio = () => { const o = main.querySelector('.rr-ore'); if (o) { const m = Math.floor((Date.now() - t0) / 60000); o.textContent = new Date().toLocaleTimeString('it-IT', {hour: '2-digit', minute: '2-digit'}) + ' · ' + m + (m === 1 ? ' minuto' : ' minuti'); } };
let ultimo = null;
main.addEventListener('click', e => {
  const b = e.target.closest('button'), im = e.target.closest('.rr-im img');
  if (im) { const r = im.getBoundingClientRect(); ultimo = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; let c = im.nextElementSibling; if (!c) { c = document.createElement('i'); im.after(c); } c.style.left = ultimo[0] * 100 + '%'; c.style.top = ultimo[1] * 100 + '%'; manda({t: 'dettaglio', im: im.getAttribute('src'), x: ultimo[0], y: ultimo[1], z: zoom}); }
  if (!b) return;
  if (b.dataset.v) { ultimo = null; manda({t: b.dataset.v}); } else if (b.classList.contains('rr-testo')) manda({t: 'testo'}); else if (b.classList.contains('rr-chiudi')) manda({t: 'chiudi'});
  else if (b.dataset.z) { zoom = +b.dataset.z; zooma(); const i = main.querySelector('.rr-im img'); if (zoom === 1) ultimo = [.5, .5]; if (ultimo) manda({t: 'dettaglio', im: i.getAttribute('src'), x: ultimo[0], y: ultimo[1], z: zoom}); }
  else if (b.dataset.i) { imm = +b.dataset.i; ultimo = null; const p = slide(s.lez, s.n).pics[imm]; main.querySelector('.rr-im').innerHTML = `<span><img src="${esc(foto(s.lez, p))}" alt=""></span>`; main.querySelectorAll('[data-i]').forEach(y => y.setAttribute('aria-pressed', String(y === b))); }
});
addEventListener('keydown', e => { if (!s || /^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.altKey || e.metaKey) return; const v = ['ArrowRight', 'PageDown'].includes(e.key) ? 'next' : ['ArrowLeft', 'PageUp'].includes(e.key) ? 'prev' : ''; if (v) { e.preventDefault(); manda({t: v}); } else if (e.key === 'Escape') manda({t: 'chiudi'}); });
if (!canale) { main.innerHTML = '<h1 class="pp-h1">Regia</h1><p class="pp-intro">Questo browser non permette di collegare due finestre. Usa Chrome o Edge aggiornati.</p>'; return; }
fetch('/dati/indice.json?v=45d086da').then(r => r.json()).then(i => {
  IND = i; vuoto();
  canale.onmessage = e => { const m = e.data || {}; if (m.t !== 'stato' || !lez(m.lez) || !Number.isInteger(m.n)) return; if (!s) t0 = Date.now(); visto = Date.now(); s = m; disegna(); };
  const chiama = () => { manda({t: 'ciao'}); orologio(); if (s && Date.now() - visto > 7000) { s = null; chiave = ''; vuoto(); } };
  chiama(); setInterval(chiama, 2000);
}).catch(() => { main.innerHTML = '<p class="pp-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
})();

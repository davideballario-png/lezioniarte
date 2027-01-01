/* Generatore di verifiche (solo docente). Le domande nascono solo dalle slide segnate «fatte» nel registro (dati/registro.js).
   Tre tipi: domanda della slide (campo q dell'indice), opera da riconoscere e descrivere, immagini da abbinare ai titoli.
   Ogni domanda porta la slide da cui viene; la risposta attesa è una frase della slide, da rileggere e correggere prima di stampare.
   Indirizzo: #1A oppure #1A/sumeri. La bozza di ogni sezione sta in localStorage «arte-verifiche»; stampa col browser (foglio e correzione). */
(() => {
'use strict';
const main = document.querySelector('main'), A = window.ARTE, R = window.REGISTRO, K = 'arte-verifiche';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEZ = (window.LEZIONI || []).filter(l => l && l.cartella && /^lezioni\//.test(l.cartella)), lez = id => LEZ.find(l => l.id === id);
const num = (id, n) => window.numSlide ? window.numSlide(id, n) : n, foto = (id, f) => '/lezioni/' + id + '/' + f;
const mini = (id, f) => '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f);
if (A && A.studente()) { main.innerHTML = '<h1 class="pp-h1">Verifica</h1><p class="pp-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere negli strumenti.</p>'; return; }
let IND = {}, T = {}; try { T = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
const salva = () => { try { localStorage.setItem(K, JSON.stringify(T)); } catch (e) { avviso('Salvataggio non riuscito: la memoria di questo dispositivo è piena.'); } };
let tAvviso; function avviso(t) {
  let el = document.querySelector('.pp-avviso'); if (!el) { el = document.createElement('p'); el.className = 'pp-avviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.hidden = false; clearTimeout(tAvviso); tAvviso = setTimeout(() => { el.hidden = true; }, 5000);
}
const frasi = t => String(t || '').replace(/\n/g, '. ').replace(/([.!?:])\. /g, '$1 ').replace(/\b(a|d)\.\s?C\./g, '$1·C·').match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g)?.map(s => s.trim().replace(/\b(a|d)·C·/g, '$1.C.')).filter(s => s && !s.endsWith('?')) || [];
const parole = t => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{4,}/g) || []);
/* le frasi della slide che hanno più parole in comune con la domanda */
function attesa(x, q) {
  const F = frasi(x.p); if (!F.length) return '';
  const Q = parole(q + ' '), v = F.map((f, i) => ({f, i, s: [...parole(f)].filter(w => [...Q].some(z => z.slice(0, 5) === w.slice(0, 5))).length})).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 2);
  return (v[0].s ? v.filter(o => o.s) : v).sort((a, b) => a.i - b.i).map(o => o.f).join(' ');
}
const dida = p => (p && p[1] || '').replace(/\s*\.$/, '');
const opera = p => p && /^(?!.*(fotografia|foto |schema|mappa|ricostruzione|illustrazione|dettaglio|particolare|da verificare)).{8,110}$/i.test(p[1] || '') && !/n_L_/.test(p[0]);
/* senza didascalia, il titolo della slide vale come nome dell'opera solo se le sue parole sono nel testo */
const titoloVero = x => { const T = parole(x.p); return [...parole(x.h)].length > 0 && [...parole(x.h)].every(w => T.has(w)); };
/* tutte le proposte di una lezione, slide per slide */
function proposte(sez, id) {
  const E = IND[id] || [], o = [];
  for (const n of R.fatte(sez, id)) {
    const x = E[n - 1]; if (!x) continue;
    (x.q || []).forEach((q, j) => { if (String(x.p || '').length > 40) o.push({k: `${id}/${n}/q${j}`, t: 'domanda', id, n, d: q, r: attesa(x, q), righe: 3, im: x.pics && x.pics[0] && x.pics.length === 1 && /vedi|guarda|osserva/i.test(q) ? x.pics[0][0] : ''}); });
    const p = (x.pics || []).find(opera) || (x.pics && x.pics.length === 1 && !/n_L_|mapp/i.test(x.pics[0][0]) && titoloVero(x) ? x.pics[0] : null);
    if (p) o.push({k: `${id}/${n}/o`, t: 'opera', id, n, im: p[0], d: 'Riconosci quest’immagine: scrivi che cos’è e di quale epoca o civiltà. Poi descrivi due dettagli che lo fanno capire.', r: (dida(p) || x.h) + '. ' + frasi(x.p).slice(0, 2).join(' '), righe: 5});
  }
  return o;
}
function abbina(sez, ids) {   // quattro opere con titolo diverso, una per slide
  const v = ids.flatMap(id => R.fatte(sez, id).map(n => ({id, n, p: ((IND[id] || [])[n - 1] || {pics: []}).pics.find(opera)})).filter(o => o.p));
  const visti = new Set(), buone = mescola(v).filter(o => { const t = dida(o.p); if (visti.has(t)) return false; visti.add(t); return true; }).slice(0, 4);
  if (buone.length < 4) return null;
  const nomi = mescola(buone.map(o => dida(o.p)));
  return {k: 'abbina/' + buone.map(o => o.id + o.n).join('-'), t: 'abbina', id: buone[0].id, n: buone[0].n, v: buone.map(o => ({id: o.id, n: o.n, im: o.p[0], t: dida(o.p)})), nomi,
    d: 'Scrivi accanto a ogni titolo la lettera dell’immagine giusta.', r: nomi.map(t => `${t}: ${'ABCD'[buone.findIndex(o => dida(o.p) === t)]}`).join('\n'), righe: 0};
}
const mescola = v => { const a = v.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function proponi(sez, ids, q) {
  const P = mescola(ids.flatMap(id => proposte(sez, id))), D = P.filter(x => x.t === 'domanda' && x.r), O = P.filter(x => x.t === 'opera'), s = [], slide = new Set();
  const prendi = (v, k) => { for (const x of v) { if (k <= 0) break; if (slide.has(x.id + x.n)) continue; slide.add(x.id + x.n); s.push(x); k--; } };
  const a = q >= 5 ? abbina(sez, ids) : null, o = Math.min(O.length, Math.max(1, Math.round(q / 4)));
  prendi(D, q - o - (a ? 1 : 0)); prendi(O, o); if (s.length + (a ? 1 : 0) < q) prendi(P, q - s.length - (a ? 1 : 0)); if (a) s.push(a);
  return s;
}
const fonte = x => (x.v || [x]).map(o => `${lez(o.id).titolo}, slide ${num(o.id, o.n)}`).join(' · ');
const link = x => (x.v || [x]).map(o => `<a href="${esc(window.INDIRIZZO_SLIDE(lez(o.id), o.n))}" target="_blank" rel="noopener">${esc(lez(o.id).titolo)}, slide ${num(o.id, o.n)}</a>`).join(' · ');

function inizio() {
  document.title = 'Verifica · Lezioni di arte';
  main.innerHTML = `<h1 class="pp-h1">Verifica</h1><p class="pp-intro">Le domande nascono solo dalle slide che hai segnato fatte nel registro. Scegli la sezione.</p>
  <ul class="ve-sez">${A.sezioni.map(s => { const v = LEZ.filter(l => R.fatte(s, l.id).length); return `<li>${v.length ? `<a href="#${s}">${s}</a>` : `<b>${s}</b>`}<span>${v.length ? v.map(l => `${esc(l.titolo)}, ${R.fatte(s, l.id).length} slide`).join(' · ') : `Nessuna slide segnata. <a href="/registro/#${s}">Apri il registro</a>`}</span></li>`; }).join('')}</ul>`;
}
function pagina(sez, solo) {
  document.title = 'Verifica ' + sez + ' · Lezioni di arte';
  const con = LEZ.filter(l => R.fatte(sez, l.id).length);
  if (!con.length) { inizio(); return; }
  const V = T[sez] = T[sez] || {titolo: 'Verifica di storia dell’arte', ids: [], d: []};
  V.ids = solo && con.some(l => l.id === solo) ? [solo] : V.ids.filter(i => con.some(l => l.id === i)); if (!V.ids.length) V.ids = [con[0].id];
  /* una slide tolta dal registro toglie anche le sue domande */
  V.d = V.d.filter(x => (x.v || [x]).every(o => lez(o.id) && R.fatte(sez, o.id).includes(o.n)));
  main.innerHTML = `<div class="ve-lavoro"><p class="pp-torna"><a href="#">← Tutte le sezioni</a></p><h1 class="pp-h1">Verifica ${sez}</h1>
  <fieldset class="ve-lez"><legend>Lezioni</legend>${con.map(l => `<label><input type="checkbox" value="${l.id}"${V.ids.includes(l.id) ? ' checked' : ''}> ${esc(l.titolo)} (${R.fatte(sez, l.id).length} slide fatte)</label>`).join('')}</fieldset>
  <div class="pp-barra"><label>Domande <input type="number" class="ve-quante" min="1" max="20" value="8"></label><button type="button" class="primo" data-a="proponi">Proponi</button><button type="button" data-a="stampa">Stampa il foglio</button><button type="button" data-a="correzione">Stampa la correzione</button><a href="/registro/#${sez}">Registro</a></div>
  <div class="ve-col"><section><h2>La verifica</h2><label class="ve-tit">Titolo sul foglio <input value="${esc(V.titolo)}" maxlength="120"></label><ol class="ve-scelte"></ol></section>
  <section><h2>Altre domande</h2><p class="pp-nota">Tocca per aggiungere.</p><div class="ve-altre"></div></section></div></div><div class="ve-foglio" aria-hidden="true"></div>`;
  const $ = s => main.querySelector(s);
  function scelte() {
    $('.ve-scelte').innerHTML = V.d.map((x, i) => `<li data-i="${i}">${x.v ? `<div class="ve-quattro">${x.v.map(o => `<img src="${esc(mini(o.id, o.im))}" alt="${esc(o.t)}">`).join('')}</div>` : x.im ? `<img src="${esc(mini(x.id, x.im))}" alt="">` : ''}
      <label>Domanda <textarea data-c="d" rows="2">${esc(x.d)}</textarea></label><label>Risposta attesa, da controllare <textarea data-c="r" rows="${x.v ? 4 : 3}">${esc(x.r)}</textarea></label>
      <p class="ve-fonte">${link(x)}</p><div class="pp-cmd">${x.v ? '' : `<label>Righe <input type="number" data-c="righe" min="0" max="20" value="${x.righe}"></label>${x.im && x.t === 'domanda' ? '<button type="button" data-b="im">Togli l’immagine</button>' : ''}`}<button type="button" data-b="su" aria-label="Sposta su"${i ? '' : ' disabled'}>↑</button><button type="button" data-b="giu" aria-label="Sposta giù"${i < V.d.length - 1 ? '' : ' disabled'}>↓</button><button type="button" data-b="via">Togli</button></div></li>`).join('') || '<li class="pp-vuoto">Tocca «Proponi» oppure scegli le domande dall’elenco.</li>';
    $('.ve-scelte').querySelectorAll('textarea').forEach(t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; });
    altre();
  }
  function altre() {
    const gia = new Set(V.d.map(x => x.k)), P = V.ids.flatMap(id => proposte(sez, id)).filter(x => !gia.has(x.k));
    P_ = P; $('.ve-altre').innerHTML = `<button type="button" data-ab>Abbina quattro immagini ai titoli</button>` + P.map((x, i) => `<button type="button" data-p="${i}">${x.im ? `<img src="${esc(mini(x.id, x.im))}" alt="" loading="lazy">` : ''}<span>${esc(x.t === 'opera' ? 'Riconosci e descrivi: ' + IND[x.id][x.n - 1].h : x.d)}<small>${esc(fonte(x))}</small></span></button>`).join('');
  }
  let P_ = [];
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const li = b.closest('[data-i]'), i = li ? +li.dataset.i : -1, q = b.dataset;
    if (q.a === 'proponi') { if (V.d.length && !confirm('Sostituire le domande già scelte?')) return; V.d = proponi(sez, V.ids, Math.min(20, Math.max(1, +$('.ve-quante').value || 8))); }
    else if (q.a === 'stampa' || q.a === 'correzione') { if (!V.d.length) { avviso('Scegli almeno una domanda.'); return; } stampa(sez, V, q.a === 'correzione'); return; }
    else if ('ab' in q) { const a = abbina(sez, V.ids); if (!a) { avviso('Servono almeno quattro slide fatte con un’opera e il suo titolo.'); return; } V.d.push(a); }
    else if (q.p) V.d.push(P_[+q.p]);
    else if (q.b === 'im') V.d[i].im = ''; else if (q.b === 'via') V.d.splice(i, 1); else if (q.b === 'su') V.d.splice(i - 1, 0, V.d.splice(i, 1)[0]); else if (q.b === 'giu') V.d.splice(i + 1, 0, V.d.splice(i, 1)[0]); else return;
    salva(); scelte();
  };
  main.oninput = e => {
    const t = e.target, li = t.closest('[data-i]');
    if (li && t.dataset.c) V.d[+li.dataset.i][t.dataset.c] = t.type === 'number' ? Math.min(20, Math.max(0, +t.value || 0)) : t.value;
    else if (t.closest('.ve-tit')) V.titolo = t.value; else return; salva();
  };
  main.onchange = e => { if (!e.target.closest('.ve-lez')) return; V.ids = [...main.querySelectorAll('.ve-lez input:checked')].map(x => x.value); salva(); altre(); };
  scelte(); salva();
}
async function stampa(sez, V, corr) {
  const f = main.querySelector('.ve-foglio');
  f.innerHTML = `<header><h1>${esc(V.titolo)}${corr ? ' · correzione' : ''}</h1>${corr ? `<p>${sez}</p>` : '<p><span>Nome</span><span>Classe</span><span>Data</span></p>'}</header><ol>${V.d.map(x => `<li><p>${esc(x.d)}</p>${x.v ? `<div class="q4">${x.v.map((o, i) => `<figure><img src="${esc(foto(o.id, o.im))}" alt=""><figcaption>${'ABCD'[i]}</figcaption></figure>`).join('')}</div>${corr ? '' : `<ul>${x.nomi.map(t => `<li><i></i> ${esc(t)}</li>`).join('')}</ul>`}` : x.im ? `<img src="${esc(foto(x.id, x.im))}" alt="">` : ''}
    ${corr ? `<p class="risp">${esc(x.r)}</p><p class="da">${esc(fonte(x))}</p>` : '<hr>'.repeat(x.righe || 0)}</li>`).join('')}</ol>`;
  await Promise.all([...f.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
  print();
}
function mostra() { const [s, id] = decodeURIComponent(location.hash.slice(1)).split('/'); main.onclick = main.oninput = main.onchange = null; if (A.sezioni.includes(s)) pagina(s, id); else inizio(); }
main.innerHTML = '<p class="pp-intro">Caricamento…</p>';
fetch('/dati/indice.json?v=45d086da').then(r => r.json()).then(i => { IND = i; R.riallinea(IND); mostra(); addEventListener('hashchange', () => { mostra(); scrollTo(0, 0); }); })
  .catch(() => { main.innerHTML = '<p class="pp-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
})();

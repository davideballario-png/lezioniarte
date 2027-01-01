/* Atlante delle operazioni artistiche: griglia di verbi con immagini, scheda di ogni operazione (#<id>)
   ed elenco dei contenuti da verificare (#da-verificare, solo docente). Dati: dati/operazioni.js.
   Opere, epoche, classi, materiali e confronti si ricavano da dati/indice.json, dati/catalogo.json e dati/lezioni.js:
   qui non si scrive nessuna informazione storico-artistica. */
(() => {
'use strict';
const main = document.querySelector('main');
const OP = window.OPERAZIONI || [], EP = window.OPERAZIONI_EPOCHE || [], MAT = window.OPERAZIONI_MATERIALI || [];
const LEZ = window.LEZIONI || [], LAB = window.LABORATORI || [], CL = window.CLASSI || [];
const A = window.ARTE;
const studente = () => !!(A && A.studente());
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lez = id => LEZ.find(l => l.id === id);
const urlSlide = (id, n) => { const l = lez(id); return l && window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/lezioni/' + id + '/#slide-' + n; };
const img = (id, f) => '/lezioni/' + id + '/' + f;
const mini = (id, f) => '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f);
const epocaLez = id => (EP.find(e => e.lezioni.includes(id)) || {}).id || '';
const nomeEpoca = id => (EP.find(e => e.id === id) || {}).nome || '';
const classiLez = id => { const l = lez(id); if (!l) return []; const a = window.ALTRE_CLASSI ? window.ALTRE_CLASSI(l) : Object.keys(l.anche || {}); return [l.classe, ...a].filter(Boolean); };
const NOMI_CLASSI = {prima: 'Prima', seconda: 'Seconda', terza: 'Terza'};
CL.forEach(c => { if (c.id && c.nome) NOMI_CLASSI[c.id] = c.nome; });

/* ---------- filtri nell'indirizzo: ?epoca=&materiale=&classe= ---------- */
const q = new URLSearchParams(location.search);
const F = {epoca: q.get('epoca') || '', materiale: q.get('materiale') || '', classe: q.get('classe') || ''};
function scriviFiltri() {
  const p = new URLSearchParams();
  Object.entries(F).forEach(([k, v]) => { if (v) p.set(k, v); });
  history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
}

/* ---------- esempi arricchiti con i dati del sito ---------- */
let IND = {}, CAT = [];
function arricchisci(o, e) {
  const s = (IND[e.lez] || [])[e.n - 1];
  if (!s) return null;
  const j = e.j || 0, pic = s.pics && s.pics[j];
  const opere = CAT.filter(c => c.lezione === e.lez && +c.slide === e.n);
  const testo = [s.h, s.p, pic && pic[1], ...opere.map(c => c.materiali || '')].join(' ').toLowerCase();
  const mat = new Set(e.materiale ? [e.materiale] : []);
  MAT.forEach(m => { if (m.parole.some(w => testo.includes(w))) mat.add(m.id); });
  return {...e, op: o.id, s, j, pic, opere, epoca: e.epoca || epocaLez(e.lez), classi: classiLez(e.lez), materiali: [...mat]};
}
const passa = x => (!F.epoca || x.epoca === F.epoca) && (!F.materiale || x.materiali.includes(F.materiale)) && (!F.classe || x.classi.includes(F.classe));
const labPassa = l => !F.classe || l.classe === F.classe || (window.ALTRE_CLASSI ? window.ALTRE_CLASSI(l) : []).includes(F.classe);
let ES = new Map();   // id operazione → esempi arricchiti
function esempi(o) { return ES.get(o.id) || []; }
function copertina(o) {
  const lista = esempi(o).filter(passa);
  const scelta = o.immagine && !F.epoca && !F.materiale && !F.classe ? arricchisci(o, o.immagine) : lista.find(x => !x.verifica) || lista[0];
  return scelta && scelta.pic ? scelta : null;
}

/* ---------- filtri ---------- */
function barraFiltri() {
  const opt = (lista, v) => lista.map(x => `<option value="${esc(x.id)}"${x.id === v ? ' selected' : ''}>${esc(x.nome)}</option>`).join('');
  const classi = Object.keys(NOMI_CLASSI).map(id => ({id, nome: NOMI_CLASSI[id]}));
  return `<div class="op-filtri" role="group" aria-label="Filtri">
    <label>Epoca <select name="epoca"><option value="">Tutte</option>${opt(EP, F.epoca)}</select></label>
    <label>Materiale <select name="materiale"><option value="">Tutti</option>${opt(MAT, F.materiale)}</select></label>
    <label>Classe <select name="classe"><option value="">Tutte</option>${opt(classi, F.classe)}</select></label>
    ${F.epoca || F.materiale || F.classe ? '<button type="button" class="op-azzera">Azzera i filtri</button>' : ''}
  </div>`;
}
function collegaFiltri(ridisegna) {
  main.querySelectorAll('.op-filtri select').forEach(s => { s.onchange = () => { F[s.name] = s.value; scriviFiltri(); ridisegna(); }; });
  const b = main.querySelector('.op-azzera');
  if (b) b.onclick = () => { F.epoca = F.materiale = F.classe = ''; scriviFiltri(); ridisegna(); };
}

/* ---------- griglia dei verbi ---------- */
function griglia() {
  document.title = 'Atlante delle operazioni artistiche · Lezioni di arte';
  const voci = OP.map(o => ({o, n: esempi(o).filter(passa).length, c: copertina(o)}));
  const visibili = voci.filter(v => v.n);
  main.innerHTML = `<header class="op-testa"><h1>Atlante delle operazioni artistiche</h1>
    <p>La storia dell’arte attraverso le azioni degli artisti. Ogni verbo raccoglie esempi dalle lezioni, laboratori e confronti fra epoche. Accanto all’<a href="/atlante/">Atlante del tempo</a>.</p></header>
    ${barraFiltri()}
    <p class="op-conta" aria-live="polite">${visibili.length === OP.length ? OP.length + ' operazioni' : visibili.length + ' operazioni su ' + OP.length + ' con esempi per questi filtri'}</p>
    <ul class="op-griglia">${visibili.map(({o, n, c}) => `<li><a class="op-verbo fotonome" href="#${esc(o.id)}">${c ? `<img src="${esc(mini(c.lez, c.pic[0]))}" alt="" loading="lazy" decoding="async">` : ''}
      <span><b>${esc(o.verbo)}</b><small>${n} ${n === 1 ? 'esempio' : 'esempi'}</small></span></a></li>`).join('')}</ul>
    ${visibili.length ? '' : '<p class="op-vuoto">Nessuna operazione ha esempi con questi filtri.</p>'}
    ${studente() ? '' : '<p class="op-piede"><a href="#da-verificare">Contenuti da verificare</a> · per il docente</p>'}`;
  collegaFiltri(griglia);
}

/* ---------- scheda di un'operazione ---------- */
function confronti(lista) {
  // Esempi di epoche diverse, i più lontani nel tempo per primi: solo proposte, da guardare con «Confronta opere».
  const sicuri = lista.filter(x => !x.verifica && x.pic);
  const perEpoca = EP.map(e => sicuri.filter(x => x.epoca === e.id)).filter(g => g.length);
  const coppie = [];
  for (let i = 0, k = perEpoca.length - 1; i < k && coppie.length < 3; i++, k--) coppie.push([perEpoca[i][0], perEpoca[k][0]]);
  if (coppie.length < 3 && perEpoca.length >= 2) {
    for (let i = 0; i < perEpoca.length - 1 && coppie.length < 3; i++) {
      const a = perEpoca[i][1] || perEpoca[i][0], b = perEpoca[i + 1][0];
      if (!coppie.some(c => c.includes(a) && c.includes(b))) coppie.push([a, b]);
    }
  }
  return coppie;
}
function scheda(o) {
  document.title = o.verbo + ' · Atlante delle operazioni artistiche · Lezioni di arte';
  const tutti = esempi(o), lista = tutti.filter(passa), c = copertina(o) || tutti.find(x => x.pic);
  const i = OP.indexOf(o), prima = OP[(i - 1 + OP.length) % OP.length], dopo = OP[(i + 1) % OP.length];
  const doc = !studente();
  const opere = [...new Map(lista.flatMap(x => x.opere.map(op => [op.id, {op, x}]))).values()];
  const labs = (o.laboratori || []).map(r => ({r, l: LAB.find(x => x.id === r.id)})).filter(v => v.l && labPassa(v.l));
  const coppie = confronti(lista);
  const didascalia = x => x.pic && x.pic[1] ? x.pic[1] : x.s.h;
  main.innerHTML = `<nav class="op-briciole"><a href="#">← Tutte le operazioni</a><span><a href="#${esc(prima.id)}" aria-label="Operazione precedente: ${esc(prima.verbo)}">‹ ${esc(prima.verbo)}</a> <a href="#${esc(dopo.id)}" aria-label="Operazione seguente: ${esc(dopo.verbo)}">${esc(dopo.verbo)} ›</a></span></nav>
  <article class="op-scheda">
    <div class="op-apertura">
      <figure>${c ? `<img src="${esc(img(c.lez, c.pic[0]))}" alt="${esc(didascalia(c))}"><figcaption>${esc(didascalia(c))} <a href="${esc(urlSlide(c.lez, c.n))}">${esc((lez(c.lez) || {}).titolo || c.lez)}, slide ${numSlide(c.lez, c.n)}</a></figcaption>` : ''}</figure>
      <div><small>Operazione</small><h1>${esc(o.verbo)}</h1><p class="op-spiega">${esc(o.spiegazione)}</p>
        <p class="op-domanda"><span>Domanda aperta</span>${esc(o.domanda)}</p></div>
    </div>
    ${barraFiltri()}
    <section><h2>Nelle lezioni</h2>
      ${lista.length ? `<ul class="op-esempi">${lista.map(x => `<li${x.verifica && doc ? ' class="dubbio"' : ''}>
        <a href="${esc(urlSlide(x.lez, x.n))}" class="op-es-img">${x.pic ? `<img src="${esc(mini(x.lez, x.pic[0]))}" alt="" loading="lazy" decoding="async">` : ''}</a>
        <div><small>${esc((lez(x.lez) || {}).titolo || x.lez)} · slide ${numSlide(x.lez, x.n)} · ${esc(nomeEpoca(x.epoca))}</small>
        <b>${esc(x.s.h)}</b><q>${esc(x.frase)}</q>
        ${x.verifica && doc ? `<p class="op-nota">Da verificare: ${esc(x.verifica)}</p>` : ''}
        <a href="${esc(urlSlide(x.lez, x.n))}">Apri la slide →</a></div></li>`).join('')}</ul>` : '<p class="op-vuoto">Nessun esempio con questi filtri.</p>'}
    </section>
    ${opere.length ? `<section><h2>Opere di riferimento</h2><p class="op-fonte">Dalle schede dell’Atlante collegate a queste slide.</p><ul class="op-opere">${opere.map(({op}) => `<li><a href="/atlante/#${esc(op.id)}"><b>${esc(op.titolo)}</b><small>${esc([op.autoreCultura, op.luogo].filter(Boolean).join(' · '))}</small></a></li>`).join('')}</ul></section>` : ''}
    ${coppie.length ? `<section><h2>Confronti fra epoche</h2><p class="op-fonte">Due esempi della stessa operazione in epoche diverse: aprili affiancati in «Confronta opere».</p><ul class="op-confronti">${coppie.map(([a, b]) => `<li><a href="/studio/#confronto/${[a.lez, a.n, a.j, b.lez, b.n, b.j].map(encodeURIComponent).join('/')}">
        <span><img src="${esc(mini(a.lez, a.pic[0]))}" alt="" loading="lazy"><img src="${esc(mini(b.lez, b.pic[0]))}" alt="" loading="lazy"></span>
        <b>${esc(a.s.h)} · ${esc(b.s.h)}</b><small>${esc(nomeEpoca(a.epoca))} e ${esc(nomeEpoca(b.epoca))}</small></a></li>`).join('')}</ul></section>` : ''}
    ${labs.length ? `<section><h2>Laboratori</h2><ul class="op-labs">${labs.map(({r, l}) => `<li${r.verifica && doc ? ' class="dubbio"' : ''}><a href="/laboratori/#${esc(l.id)}">
        ${l.anteprima ? `<img src="/${esc(String(l.anteprima).replace(/^\//, ''))}" alt="" loading="lazy">` : '<span></span>'}
        <b>${esc(l.titolo)}</b><small>${esc([NOMI_CLASSI[l.classe], l.operazione].filter(Boolean).join(' · '))}</small></a>
        ${r.verifica && doc ? `<p class="op-nota">Da verificare: ${esc(r.verifica)}</p>` : ''}</li>`).join('')}</ul></section>` : ''}
    <section class="op-chiusa"><h2>Domanda aperta</h2><p>${esc(o.domanda)}</p></section>
  </article>`;
  collegaFiltri(() => scheda(o));
}

/* ---------- da verificare (solo docente) ---------- */
function daVerificare() {
  document.title = 'Da verificare · Atlante delle operazioni artistiche · Lezioni di arte';
  const ass = OP.flatMap(o => esempi(o).filter(x => x.verifica).map(x => ({o, x})));
  const labs = OP.flatMap(o => (o.laboratori || []).filter(r => r.verifica).map(r => ({o, r, l: LAB.find(y => y.id === r.id)})));
  const pochi = OP.filter(o => esempi(o).filter(x => !x.verifica).length < 3);
  const sito = OP.flatMap(o => esempi(o).filter(x => /da verificare/i.test((x.pic && x.pic[1]) || '')).map(x => ({o, x})));
  main.innerHTML = `<nav class="op-briciole"><a href="#">← Tutte le operazioni</a></nav>
  <h1 class="op-h1">Contenuti da verificare</h1>
  <p class="op-intro">Elenco per il docente. Ogni esempio cita una frase già presente nella slide (controllata da <code>node verifiche/operazioni.mjs</code>); qui sono raccolte le associazioni interpretative e i testi nuovi. Si correggono in <code>dati/operazioni.js</code>.</p>
  <section><h2>Associazioni da controllare (${ass.length + labs.length})</h2><ul class="op-lista">
    ${ass.map(({o, x}) => `<li><b>${esc(o.verbo)}</b> · <a href="${esc(urlSlide(x.lez, x.n))}">${esc((lez(x.lez) || {}).titolo)}, slide ${numSlide(x.lez, x.n)}</a> «${esc(x.s.h)}»: ${esc(x.verifica)}</li>`).join('')}
    ${labs.map(({o, r, l}) => `<li><b>${esc(o.verbo)}</b> · laboratorio <a href="/laboratori/#${esc(r.id)}">${esc(l ? l.titolo : r.id)}</a>: ${esc(r.verifica)}</li>`).join('')}
  </ul></section>
  <section><h2>Operazioni con pochi esempi sicuri (${pochi.length})</h2><p class="op-fonte">Meno di tre esempi senza dubbi: il sito per ora ha poco materiale su queste azioni.</p><ul class="op-lista">
    ${pochi.map(o => `<li><a href="#${esc(o.id)}">${esc(o.verbo)}</a>: ${esempi(o).filter(x => !x.verifica).length} sicuri su ${esempi(o).length}${(o.laboratori || []).length ? '' : ', nessun laboratorio'}</li>`).join('')}
  </ul></section>
  ${sito.length ? `<section><h2>Didascalie già segnate «da verificare» nelle lezioni</h2><ul class="op-lista">${sito.map(({o, x}) => `<li><b>${esc(o.verbo)}</b> · <a href="${esc(urlSlide(x.lez, x.n))}">${esc((lez(x.lez) || {}).titolo)}, slide ${numSlide(x.lez, x.n)}</a>: ${esc(x.pic[1])}</li>`).join('')}</ul></section>` : ''}
  <section><h2>Testi nuovi scritti per questa sezione (${OP.length * 2})</h2><p class="op-fonte">Spiegazioni e domande aperte sono redazionali: generali, senza date né attribuzioni, ma da rileggere.</p><ul class="op-lista">
    ${OP.map(o => `<li><b>${esc(o.verbo)}</b>: ${esc(o.spiegazione)} <i>Domanda:</i> ${esc(o.domanda)}</li>`).join('')}
  </ul></section>
  <section><h2>Ricavato in automatico</h2><p class="op-fonte">Epoca dalla lezione (o dal campo <code>epoca</code>), classe da <code>dati/lezioni.js</code>, materiale dalle parole del testo e delle didascalie o dalla scheda del catalogo, confronti fra esempi senza dubbi di epoche diverse. Il filtro per materiale può includere slide che nominano un materiale senza che sia quello dell’opera.</p></section>`;
}

/* ---------- indirizzo ---------- */
function mostra() {
  const h = decodeURIComponent(location.hash.slice(1));
  const o = OP.find(x => x.id === h);
  if (h === 'da-verificare' && !studente()) daVerificare();
  else if (o) scheda(o);
  else griglia();
}
main.innerHTML = '<p class="op-vuoto">Caricamento…</p>';
Promise.all([
  fetch('/dati/indice.json?v=45d086da').then(r => r.json()),
  fetch('/dati/catalogo.json?v=95f40390').then(r => r.json()).catch(() => [])
]).then(([i, c]) => {
  IND = i || {}; CAT = Array.isArray(c) ? c : [];
  OP.forEach(o => ES.set(o.id, (o.esempi || []).map(e => arricchisci(o, e)).filter(Boolean)));
  mostra();
}).catch(() => { main.innerHTML = '<p class="op-vuoto">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
addEventListener('hashchange', () => { mostra(); scrollTo(0, 0); });
})();

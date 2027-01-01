/* «Trova un laboratorio» (/laboratori/trova.html): strumento del docente per scegliere un'attività
   adatta alle condizioni reali della classe. Usa solo il catalogo laboratori/laboratori.js, senza servizi esterni.

   Ogni condizione dà per ogni laboratorio uno di questi esiti:
     si     lo dicono i dati del catalogo (tempo, materiali, modalita, lavoro) o il campo «condizioni»;
     forse  deduzione dichiarata dai dati (il motivo compare nel risultato): da controllare;
     ?      il catalogo non lo dice: da controllare;
     no     escluso dai dati.
   Risultati: «Adatti» (tutto confermato), «Probabili» (solo deduzioni dichiarate) e, in un elenco chiuso,
   quelli per cui il catalogo non indica qualche condizione.
   Per confermare o escludere una condizione si aggiunge al laboratorio, in laboratori.js, per esempio
     condizioni: {agitata: true, silenziosa: false, aperto: true}
   con le chiavi dell'elenco FILTRI qui sotto (la durata si indica sempre con «tempo»). */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const main = $('main');
const A = window.ARTE;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LAB = (window.LABORATORI || []).filter(l => l && l.id && l.titolo);
const LEZ = window.LEZIONI || [];
const lez = id => LEZ.find(l => l.id === id);
const NOMI = {prima: 'Prima', seconda: 'Seconda', terza: 'Terza'};
const src = p => !p ? '' : /^(https?:)?\//.test(p) ? p : '/' + p;
const slideUrl = (l, n) => window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/' + l.cartella + '#slide-' + n;
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const testo = l => norm([l.titolo, l.consegna, l.operazione, l.opera, (l.materiali || []).join(' '), l.descrizione].join(' '));

if (A && A.studente()) {
  main.innerHTML = '<h1 class="tr-h1">Trova un laboratorio</h1><p class="tr-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere nella pagina iniziale.</p>';
  return;
}

/* ---------- condizioni ---------- */
const DURATE = [10, 20, 30, 50, 100];
const GRUPPI = [
  {t: 'Materiali e strumenti', f: [
    {k: 'senzaMateriali', t: 'Non ho materiali'},
    {k: 'cartaMatita', t: 'Ho soltanto carta e matita'},
    {k: 'tablet', t: 'Ho i tablet'},
    {k: 'senzaInternet', t: 'Non ho internet'}]},
  {t: 'La classe', f: [
    {k: 'agitata', t: 'Ho una classe particolarmente agitata'},
    {k: 'italiano', t: 'Ho alunni che conoscono poco l’italiano'},
    {k: 'supplenza', t: 'Devo fare una supplenza'}]},
  {t: 'Che cosa voglio fare', f: [
    {k: 'aperto', t: 'Voglio lavorare all’aperto'},
    {k: 'silenziosa', t: 'Voglio un’attività silenziosa'},
    {k: 'coppie', t: 'Voglio un’attività a coppie'},
    {k: 'collettiva', t: 'Voglio un’attività collettiva'},
    {k: 'mostra', t: 'Voglio preparare una mostra'}]}
];
const FILTRI = GRUPPI.flatMap(g => g.f);
const nome = k => k === 'min' ? 'Ho ' + F.min + ' minuti' : (FILTRI.find(f => f.k === k) || {}).t || k;

const MATITA = /^(carta( quadrettata)?|foglio|fogli|matita( morbida)?|gomma)$/;
const COMUNI = /^(carta( quadrettata| lunga| colorata)?|foglio|fogli|cartoncino|matita( morbida)?|gomma|riga|pastelli|pennarell[oi]( nero)?|colori|colla|forbici|colori caldi e freddi)$/;
const mats = l => (l.materiali || []).map(m => norm(m).trim());
const analogica = l => l.modalita === 'analogica', digitale = l => l.modalita === 'digitale';
const conConsegna = l => !!(l.consegna && l.consegna.trim());
const gestuale = l => /^(tocca|trascina|premi|appoggia|scegli una forma|disegna a mano)/.test(norm(l.consegna));
let RIPASSO = {};
const S = (v, r) => ({v, r});

// Regole: ogni esito dichiara il motivo, mostrato nel risultato.
const REGOLE = {
  min: (l, m) => l.stimata ? (l.tempo <= m ? S('forse', 'Circa ' + l.tempo + ' minuti: è una stima') : S('no', 'Circa ' + l.tempo + ' minuti (stima)')) : l.tempo ? (l.tempo <= m ? S('si', 'Dura ' + l.tempo + ' minuti') : S('no', 'Dura ' + l.tempo + ' minuti')) : S('?', 'Durata non indicata'),
  senzaMateriali: l => digitale(l) ? S('si', 'Nessun materiale artistico: servono i tablet o la LIM') : mats(l).length ? S('no', 'Servono materiali') : S('?', 'Materiali non indicati'),
  cartaMatita: l => {
    if (!analogica(l)) return S('no', 'Servono tablet o altri strumenti');
    const m = mats(l); if (!m.length) return S('?', 'Materiali non indicati');
    const altri = m.filter(x => !MATITA.test(x));
    return !altri.length ? S('si', 'Bastano ' + l.materiali.join(', ').toLowerCase())
      : altri.length === 1 && altri[0] === 'riga' ? S('forse', 'Serve anche una riga') : S('no', 'Servono anche ' + altri.join(', '));
  },
  tablet: l => digitale(l) || l.modalita === 'mista' ? S('si', 'App per tablet') : S('no', 'Attività su carta'),
  senzaInternet: l => analogica(l)
    ? (/bran[io] music|video|audio/.test(testo(l)) ? S('forse', 'Servono brani musicali: prepararli prima') : S('si', 'Attività su carta: proietta o stampa la consegna prima'))
    : S('no', 'L’app si apre da internet'),
  agitata: l => l.lavoro === 'individuale' && conConsegna(l)
    ? S('forse', analogica(l) ? 'Lavoro individuale con consegna a passi brevi' : 'Lavoro individuale con un gesto alla volta')
    : S('?', 'Non indicato'),
  italiano: l => RIPASSO[l.lezione] ? S('forse', 'Nella scheda ci sono le parole chiave del Ripasso')
    : gestuale(l) ? S('forse', 'Si lavora con i gesti, poche parole') : S('?', 'Non indicato'),
  supplenza: l => {
    if (!conConsegna(l)) return S('?', 'Consegna non scritta nel catalogo');
    if (l.nota) return S('?', 'L’app non si apre con un collegamento diretto');
    if (analogica(l) && mats(l).some(x => !COMUNI.test(x))) return S('?', 'Servono materiali da preparare: ' + mats(l).filter(x => !COMUNI.test(x)).join(', '));
    return S('forse', 'Consegna pronta da proiettare' + (analogica(l) ? ', materiali comuni' : ', app con collegamento diretto'));
  },
  aperto: l => /veduta|paesaggio|all.aperto|cortile|giardino|ombr/.test(testo(l)) && analogica(l) ? S('forse', 'Si lavora su una veduta dal vero') : S('?', 'Non indicato'),
  silenziosa: l => /\bvoce\b|ascolt|music|brani|suon/.test(testo(l)) && !/forma e suono/.test(norm(l.operazione)) ? S('no', 'Si lavora con suoni o voce')
    : /forma e suono/.test(norm(l.operazione)) ? S('?', 'Lavora sul rapporto tra forma e suono')
    : l.lavoro === 'individuale' ? S('forse', 'Lavoro individuale') : S('?', 'Non indicato'),
  coppie: l => l.lavoro === 'coppia' ? S('si', 'Lavoro a coppie')
    : /scambia|compagn/.test(norm(l.consegna)) ? S('forse', 'La consegna prevede uno scambio con un compagno')
    : l.lavoro === 'individuale' ? S('no', 'Lavoro individuale') : S('?', 'Non indicato'),
  collettiva: l => l.lavoro === 'gruppo' ? S('si', 'Lavoro di gruppo')
    : /compagni|per la classe|valore comune/.test(norm([l.titolo, l.consegna].join(' '))) ? S('forse', 'Si lavora su qualcosa di comune alla classe')
    : l.lavoro === 'individuale' ? S('no', 'Lavoro individuale') : S('?', 'Non indicato'),
  mostra: l => analogica(l) || l.modalita === 'mista' ? S('forse', 'Produce un elaborato da esporre')
    : /salva|stampa|fotograf|invia/.test(norm(l.consegna)) ? S('forse', 'Il lavoro si può salvare') : S('?', 'Non indicato')
};
function valuta(l, k, m) {
  const c = l.condizioni || {};
  if (k !== 'min' && typeof c[k] === 'boolean') return S(c[k] ? 'si' : 'no', c[k] ? 'Indicato nel catalogo' : 'Escluso nel catalogo');
  return k === 'min' ? REGOLE.min(l, m) : REGOLE[k](l);
}

/* ---------- stato nell'indirizzo ---------- */
const q = new URLSearchParams(location.search);
const F = {min: DURATE.includes(+q.get('min')) ? +q.get('min') : 0, on: new Set((q.get('f') || '').split(',').filter(k => REGOLE[k] && k !== 'min')), classe: NOMI[q.get('classe')] ? q.get('classe') : ''};
function salvaIndirizzo() {
  const p = new URLSearchParams();
  if (F.min) p.set('min', F.min);
  if (F.on.size) p.set('f', [...F.on].join(','));
  if (F.classe) p.set('classe', F.classe);
  history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
}
const attivi = (stato = F) => [...(stato.min ? ['min'] : []), ...stato.on];

function cerca(stato = F) {
  const ks = attivi(stato);
  const r = LAB.filter(l => !stato.classe || l.classe === stato.classe).map(l => {
    const e = ks.map(k => ({k, ...valuta(l, k, stato.min)}));
    return {l, e, no: e.filter(x => x.v === 'no').length, dubbi: e.filter(x => x.v !== 'si').length};
  }).filter(x => !x.no);
  const ord = (a, b) => a.dubbi - b.dubbi || (a.e.filter(x => x.v === '?').length - b.e.filter(x => x.v === '?').length) || a.l.titolo.localeCompare(b.l.titolo, 'it');
  const ignoto = x => x.e.some(e => e.v === '?');
  const out = {adatti: r.filter(x => !x.dubbi).sort(ord), probabili: r.filter(x => x.dubbi && !ignoto(x)).sort(ord), ignoti: r.filter(x => x.dubbi && ignoto(x)).sort(ord)};
  out.tot = out.adatti.length + out.probabili.length + out.ignoti.length;
  return out;
}

/* Suggerimenti: quale condizione cambiare per avere risultati (o risultati confermati). */
function suggerimenti(conferma) {
  const s = [];
  if (F.min) for (const m of DURATE.filter(d => d > F.min)) {
    const r = cerca({...F, min: m});
    if (conferma ? r.adatti.length : r.tot) { s.push({azione: {min: m}, t: 'Prova con ' + m + ' minuti', r}); break; }
  }
  for (const k of attivi()) {
    const st = k === 'min' ? {...F, min: 0} : {...F, on: new Set([...F.on].filter(x => x !== k))};
    const r = cerca(st);
    if (conferma ? r.adatti.length : r.tot) s.push({azione: {togli: k}, t: k === 'min' ? 'Togli il limite di tempo' : 'Togli «' + nome(k) + '»', r});
  }
  if (F.classe) { const r = cerca({...F, classe: ''}); if (conferma ? r.adatti.length : r.tot) s.push({azione: {classe: ''}, t: 'Cerca in tutte le classi', r}); }
  return s.sort((a, b) => b.r.adatti.length - a.r.adatti.length || b.r.probabili.length - a.r.probabili.length || b.r.tot - a.r.tot).slice(0, 4);
}
const conta = r => !r.tot ? 'Nessun laboratorio' : [[r.adatti.length, ' adatto', ' adatti'], [r.probabili.length, ' probabile', ' probabili'], [r.ignoti.length, ' da controllare', ' da controllare']]
  .filter(([n]) => n).map(([n, a, b]) => n + (n === 1 ? a : b)).join(', ');

/* ---------- risultati ---------- */
const MINUTI = l => l.stimata ? 'Circa ' + l.tempo + ' minuti (stima)' : l.tempo ? l.tempo + ' minuti' : 'Durata non indicata';
const MATERIALI = l => (l.materiali || []).length ? l.materiali.join(', ') : digitale(l) ? 'Tablet o LIM' : 'Non indicati';
function apri(l) {
  if (/^https?:\/\//.test(l.app || '') || /^\/laboratori\//.test(l.app || '')) return {href: '/laboratori/#app/' + l.id, t: 'Apri l’app'};
  if (l.app === 'lezione' && lez(l.lezione)) return {href: slideUrl(lez(l.lezione), l.slide || 1), t: 'Apri nella slide'};
  if (l.app) return {href: l.app, t: 'Apri la consegna'};
  return {href: '/laboratori/#' + l.id, t: 'Apri la scheda'};
}
function risultato(x) {
  const l = x.l, L = lez(l.lezione), a = apri(l), im = src(l.anteprima);
  return `<li class="tr-lab">
    <a class="tr-pic" href="${esc(a.href)}" tabindex="-1" aria-hidden="true">${im ? `<img src="${esc(im)}" alt="" loading="lazy" decoding="async">` : ''}</a>
    <div class="tr-tx">
      <small>${esc(NOMI[l.classe] || '')}${L ? ' · ' + esc(L.titolo) : ''}</small>
      <h3><a href="${esc(a.href)}">${esc(l.titolo)}</a></h3>
      <dl><dt>Durata</dt><dd${l.tempo ? '' : ' class="nd"'}>${esc(MINUTI(l))}</dd><dt>Materiali</dt><dd${(l.materiali || []).length || digitale(l) ? '' : ' class="nd"'}>${esc(MATERIALI(l))}</dd><dt>Classe consigliata</dt><dd>${esc(NOMI[l.classe] || 'Non indicata')}</dd></dl>
      ${x.e.length ? `<ul class="tr-esiti">${x.e.map(e => `<li class="${e.v === 'si' ? 'ok' : 'dub'}"><span aria-hidden="true">${e.v === 'si' ? '✓' : '?'}</span> ${esc(e.r)}</li>`).join('')}</ul>` : ''}
      <p class="tr-az"><a class="tr-apri" href="${esc(a.href)}">${esc(a.t)}</a><a href="/laboratori/#${esc(l.id)}">Scheda</a><a href="/laboratori/#proietta/${esc(l.id)}">Proietta</a></p>
    </div></li>`;
}

function disegna() {
  salvaIndirizzo();
  const r = cerca(), box = main.querySelector('.tr-ris'), ks = attivi();
  let h = '';
  const sug = s => s.length ? `<ul class="tr-sug">${s.map((x, i) => `<li><button type="button" data-s="${i}">${esc(x.t)}</button> <span>${esc(conta(x.r))}</span></li>`).join('')}</ul>` : '';
  let sg = [];
  if (!r.tot) {
    sg = suggerimenti(false);
    h = `<div class="tr-vuoto"><h2>Nessun laboratorio con queste condizioni</h2>${sg.length ? '<p>Prova a cambiare una condizione:</p>' + sug(sg) : '<p>Togli qualche condizione.</p>'}</div>`;
  } else {
    if (ks.length && !r.adatti.length) {
      sg = suggerimenti(true);
      h += `<div class="tr-vuoto"><h2>Nessun laboratorio confermato dal catalogo</h2><p>${r.probabili.length ? 'Qui sotto ci sono attività probabili, da controllare.' : 'Il catalogo non indica tutte queste condizioni: le attività possibili sono nell’elenco «da controllare».'}${sg.length ? ' Per averne di confermate puoi cambiare una condizione:' : ''}</p>${sug(sg)}</div>`;
    }
    if (r.adatti.length) h += `<h2>${ks.length ? 'Adatti' : 'Tutti i laboratori'} <span>${r.adatti.length}</span></h2><ul class="tr-lista">${r.adatti.map(risultato).join('')}</ul>`;
    if (r.probabili.length) h += `<h2>Probabili <span>${r.probabili.length}</span></h2><p class="tr-nota">Deduzioni dai dati del catalogo: con <b>?</b> il motivo, da controllare.</p><ul class="tr-lista">${r.probabili.map(risultato).join('')}</ul>`;
    if (r.ignoti.length) h += `<details class="tr-altri"${!r.adatti.length && !r.probabili.length ? ' open' : ''}><summary>${r.adatti.length || r.probabili.length ? 'Altri ' : ''}${r.ignoti.length} laboratori da controllare: il catalogo non indica ${ks.filter(k => r.ignoti.some(x => x.e.some(e => e.k === k && e.v === '?'))).map(k => '«' + nome(k) + '»').join(', ')}</summary><ul class="tr-lista">${r.ignoti.map(risultato).join('')}</ul></details>`;
  }
  box.innerHTML = h;
  main.querySelector('.tr-conta').textContent = ks.length || F.classe ? conta(r) : LAB.length + ' laboratori nel catalogo';
  box.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const a = sg[+b.dataset.s].azione;
    if ('min' in a) F.min = a.min;
    if (a.togli === 'min') F.min = 0; else if (a.togli) F.on.delete(a.togli);
    if ('classe' in a) F.classe = a.classe;
    aggiornaFiltri(); disegna();
    main.querySelector('.tr-ris').scrollIntoView({block: 'start'});
  });
}
function aggiornaFiltri() {
  main.querySelectorAll('[data-min]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.min === F.min)));
  main.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', String(F.on.has(b.dataset.k))));
  main.querySelector('[data-classe]').value = F.classe;
}
function pagina() {
  const nd = LAB.filter(l => l.stimata || !l.tempo).length, nl = LAB.filter(l => !l.lavoro).length;
  main.innerHTML = `<header class="tr-testa"><h1 class="tr-h1">Trova un laboratorio</h1>
  <p class="tr-intro">Scegli le condizioni reali della classe, anche più di una. <a href="/laboratori/">Tutti i laboratori</a></p></header>
  <div class="tr-filtri">
    <div class="tr-gr" role="group" aria-labelledby="tr-g0"><span class="tr-leg" id="tr-g0">Tempo</span><div class="tr-chips">${DURATE.map(m => `<button type="button" data-min="${m}" aria-pressed="false">Ho ${m} minuti</button>`).join('')}</div></div>
    ${GRUPPI.map((g, i) => `<div class="tr-gr" role="group" aria-labelledby="tr-g${i + 1}"><span class="tr-leg" id="tr-g${i + 1}">${esc(g.t)}</span><div class="tr-chips">${g.f.map(f => `<button type="button" data-k="${f.k}" aria-pressed="false">${esc(f.t)}</button>`).join('')}</div></div>`).join('')}
    <div class="tr-riga"><label>Classe <select data-classe><option value="">Tutte</option>${Object.entries(NOMI).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
    <button type="button" class="tr-azzera">Azzera</button><span class="tr-conta" aria-live="polite"></span></div>
  </div>
  <div class="tr-ris"></div>
  <p class="tr-fonte">Nel catalogo ${nd} laboratori su ${LAB.length} hanno una durata stimata, da confermare in classe, e ${nl} non dicono se si lavora da soli, a coppie o in gruppo: compaiono tra quelli da controllare. Le condizioni si confermano nel file <code>laboratori/laboratori.js</code> (campi <code>tempo</code>, <code>materiali</code>, <code>lavoro</code>, <code>condizioni</code>).</p>`;
  main.querySelectorAll('[data-min]').forEach(b => b.onclick = () => { F.min = F.min === +b.dataset.min ? 0 : +b.dataset.min; aggiornaFiltri(); disegna(); });
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { const k = b.dataset.k; F.on.has(k) ? F.on.delete(k) : F.on.add(k); aggiornaFiltri(); disegna(); });
  main.querySelector('[data-classe]').onchange = e => { F.classe = e.target.value; disegna(); };
  main.querySelector('.tr-azzera').onclick = () => { F.min = 0; F.on.clear(); F.classe = ''; aggiornaFiltri(); disegna(); };
  aggiornaFiltri(); disegna();
}
fetch('/dati/percorsi.json?v=3f529a26').then(r => r.ok ? r.json() : {}).catch(() => ({})).then(p => {
  for (const k in p || {}) if (p[k] && (p[k].terms || []).length) RIPASSO[k] = true;
  pagina();
});
})();

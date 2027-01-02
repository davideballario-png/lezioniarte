/* Prepara lezione (solo modalità Docente): lezioni personalizzate fatte con le slide già presenti nel sito.
   - Si scelgono slide da tutte le presentazioni, si riordinano (trascinando la maniglia o con ↑ ↓),
     si nascondono per un po', si aggiungono appunti personali e laboratori del catalogo.
   - Le presentazioni originali non cambiano: «Presenta» apre la presentazione con ?percorso=<id>
     e lezioni/comune/percorso.js segue la sequenza.
   - Percorsi da 10, 30, 50 minuti: si costruiscono da una lezione (apertura, capitoli, chiusura)
     e una lezione salvata si adatta a una durata nascondendo slide, senza toglierle.
   - Salvataggio in localStorage «arte-mie-lezioni» (con copia della versione precedente
     in «arte-mie-lezioni-prec»), esportazione e importazione in un file .json.
   - «Quanti minuti ho?»: durata libera + argomento → fasi con i minuti (domanda, bozzetto o laboratorio, confronto, ritorno),
     anche a partire da una domanda aperta (dati/aperte.js, metodo Kora). Le slide con facolt sono approfondimenti da aprire solo se serve.
   - Passo {t:'testo', titolo, testo}: cartello a tutto schermo. min: minuti del passo; fase: nome della fase.
   Formato: {v:1, lezioni:[{id, nome, durata, ritmo, creata, modificata, passi:[
     {t:'slide', lez, n, h, u, nascosta?, nota?} | {t:'lab', id, titolo, nascosta?, nota?} ]}], esportato, modificato} */
(() => {
'use strict';
const main = document.querySelector('main');
const A = window.ARTE;
const K = 'arte-mie-lezioni', KP = K + '-prec';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEZ = (window.LEZIONI || []).filter(l => l && l.cartella && /^lezioni\//.test(l.cartella));
const LAB = (window.LABORATORI || []).filter(l => l && l.id && l.titolo);
const lez = id => LEZ.find(l => l.id === id);
const urlSlide = (id, n) => { const l = lez(id); return l && window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/lezioni/' + id + '/#slide-' + n; };
const miniatura = (id, f) => f ? '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f) : '';
const oggi = () => new Date().toISOString();
const data = t => { try { return new Date(t).toLocaleDateString('it-IT', {day:'numeric', month:'short', year:'numeric'}); } catch (e) { return ''; } };
const ora = t => { try { return new Date(t).toLocaleTimeString('it-IT', {hour:'2-digit', minute:'2-digit'}); } catch (e) { return ''; } };
const nuovoId = () => 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const RITMI = [1, 1.5, 2, 3], DURATE = [10, 25, 30, 50], LAB_MIN = 15;
const minLab = s => { if (s.t === 'testo') return 3; const l = LAB.find(x => x.id === s.id); return l && l.tempo ? l.tempo : LAB_MIN; };

if (A && A.studente()) {
  main.innerHTML = '<h1 class="pp-h1">Prepara lezione</h1><p class="pp-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere nella pagina iniziale.</p>';
  return;
}

/* ---------- salvataggio locale ---------- */
let errore = '', salvato = '';
function pulisci(o) {
  const passi = (Array.isArray(o.passi) ? o.passi : []).map(s => {
    if (!s || typeof s !== 'object') return null;
    const b = {};
    if (s.t === 'lab' && typeof s.id === 'string' && s.id.length < 200) { b.t = 'lab'; b.id = s.id; b.titolo = String(s.titolo || '').slice(0, 200); }
    else if ((s.t === 'slide' || !s.t) && /^[a-z-]{2,40}$/.test(s.lez || '') && Number.isInteger(+s.n) && +s.n > 0) {
      b.t = 'slide'; b.lez = s.lez; b.n = +s.n; b.h = String(s.h || '').slice(0, 300); b.u = urlSlide(s.lez, +s.n);
    } else if (s.t === 'testo' && (s.titolo || s.testo)) { b.t = 'testo'; b.titolo = String(s.titolo || '').slice(0, 300); b.testo = String(s.testo || '').slice(0, 1200); }
    else return null;
    if (+s.min > 0) b.min = Math.min(180, Math.round(+s.min * 2) / 2);
    if (s.fase) b.fase = String(s.fase).slice(0, 40);
    if (s.facolt) b.facolt = true;
    if (s.nascosta) b.nascosta = true;
    if (s.nota) b.nota = String(s.nota).slice(0, 4000);
    return b;
  }).filter(Boolean);
  return {id: typeof o.id === 'string' && /^[\w-]{1,60}$/.test(o.id) ? o.id : nuovoId(), nome: String(o.nome || 'Lezione senza nome').slice(0, 120),
    durata: +o.durata >= 1 && +o.durata <= 300 ? Math.round(+o.durata) : 0, ritmo: RITMI.includes(+o.ritmo) ? +o.ritmo : 1.5,
    creata: o.creata || oggi(), modificata: o.modificata || oggi(), passi};
}
function leggiDa(k) { try { const t = JSON.parse(localStorage.getItem(k)); if (t && Array.isArray(t.lezioni)) return t; } catch (e) {} return null; }
function carica() {
  let t = leggiDa(K);
  if (!t && localStorage.getItem(K)) { t = leggiDa(KP); errore = 'I dati salvati erano illeggibili: è stata ripresa la copia precedente.'; }
  t = t || {v:1, lezioni:[], esportato:null, modificato:null};
  t.lezioni = t.lezioni.map(pulisci);
  return t;
}
let DB = carica();
function salva(esportata) {
  DB.modificato = oggi();
  if (esportata) DB.esportato = DB.modificato;
  const txt = JSON.stringify(DB);
  try {
    const prima = localStorage.getItem(K);
    if (prima && prima !== txt) localStorage.setItem(KP, prima);
    localStorage.setItem(K, txt);
    if (localStorage.getItem(K) !== txt) throw new Error('verifica');
    errore = ''; salvato = ora(DB.modificato);
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (e) {
    errore = 'Salvataggio non riuscito su questo dispositivo (memoria piena o disattivata). Esporta subito una copia.';
  }
  statoSalvataggio();
}
function statoSalvataggio() {
  document.querySelectorAll('.pp-stato').forEach(el => {
    el.classList.toggle('errore', !!errore);
    el.textContent = errore || (salvato ? 'Salvato su questo dispositivo alle ' + salvato : 'Salvataggio automatico su questo dispositivo');
  });
  const s = document.querySelector('.pp-sicurezza');
  if (s) {
    const da = DB.lezioni.length && (!DB.esportato || DB.modificato > DB.esportato);
    s.hidden = !da;
    s.querySelector('span').textContent = DB.esportato ? 'Ci sono modifiche successive all’ultima copia esportata (' + data(DB.esportato) + ').' : 'Non hai ancora esportato una copia di sicurezza.';
  }
}
addEventListener('storage', e => { if (e.key === K && !document.activeElement.matches('input,textarea')) { DB = carica(); mostra(); } });

/* ---------- dati delle presentazioni ---------- */
let IND = null, OPERE = new Set();
const pronti = Promise.all([
  fetch('/dati/indice.json?v=45d086da').then(r => r.json()).catch(() => ({})),
  fetch('/dati/catalogo.json?v=95f40390').then(r => r.json()).catch(() => [])
]).then(([i, c]) => {
  IND = i || {};
  (Array.isArray(c) ? c : []).forEach(o => { if (o && o.lezione && o.slide) OPERE.add(o.lezione + '/' + o.slide); });
  // Se una presentazione è stata rinumerata, la slide si ritrova dal titolo.
  const DIVISE = {ottocento: ['postimpressionismo'], novecento: ['postimpressionismo', 'dopoguerra']};
  let cambiate = false;
  DB.lezioni.forEach(L => L.passi.forEach(s => {
    if (s.t !== 'slide' || !IND[s.lez]) return;
    const x = IND[s.lez][s.n - 1];
    if (x && (!s.h || x.h === s.h)) { if (!s.h) { s.h = x.h; cambiate = true; } return; }
    // …anche se è passata a un'altra lezione (Ottocento e Novecento divise il 23/12/2026).
    for (const l of [s.lez, ...(DIVISE[s.lez] || [])]) {
      const j = s.h && IND[l] ? IND[l].findIndex(y => y.h === s.h) : -1;
      if (j >= 0) { s.lez = l; s.n = j + 1; s.u = urlSlide(l, s.n); cambiate = true; break; }
    }
  }));
  if (cambiate) salva();
});
const slideDi = s => IND && IND[s.lez] ? IND[s.lez][s.n - 1] || null : null;
const valida = s => s.t === 'testo' ? true : s.t === 'lab' ? !!LAB.find(x => x.id === s.id) : !IND || !!slideDi(s);

/* ---------- durata e percorsi brevi ---------- */
function stima(L) {
  let m = 0;
  L.passi.forEach(s => { if (!s.nascosta && !s.facolt) m += s.min || (s.t === 'slide' ? L.ritmo : minLab(s)); });
  return Math.round(m);
}
// Struttura sensata: la prima slide apre, ogni capitolo è introdotto dalla sua prima slide,
// poi le slide con le opere del catalogo e con la spiegazione; l'ordine originale resta.
function punteggio(id, x, i, apre) {
  let p = 0;
  if (OPERE.has(id + '/' + x.n)) p += 3;
  if (apre) p += 2;
  if ((x.p || '').length > 150) p += 1;
  if ((x.pics || []).length) p += 0.5;
  return p - i * 0.001;
}
function scegli(voci, posti) {
  // voci: [{k, id, x}] nell'ordine della sequenza; restituisce l'insieme delle k da mostrare
  const tieni = new Set();
  if (!voci.length || posti <= 0) return tieni;
  tieni.add(voci[0].k); posti--;
  const gruppi = [];
  voci.slice(1).forEach((v, i) => {
    const g = gruppi[gruppi.length - 1], ch = v.id + '|' + (v.x ? v.x.ch : '');
    if (g && g.ch === ch) g.v.push(v); else gruppi.push({ch, v:[v]});
  });
  if (!gruppi.length) return tieni;
  let usati = gruppi;
  if (posti < gruppi.length) {   // pochi posti: capitoli distribuiti lungo la lezione
    usati = [];
    for (let i = 0; i < posti; i++) usati.push(gruppi[Math.round(i * (gruppi.length - 1) / Math.max(1, posti - 1))]);
    usati = [...new Set(usati)];
  }
  const quota = new Map(usati.map(g => [g, 1]));
  let resto = posti - usati.length;
  const tot = usati.reduce((a, g) => a + g.v.length, 0);
  // il resto dei posti in proporzione alla lunghezza del capitolo (metodo dei resti maggiori)
  const parti = usati.map(g => { const e = resto * g.v.length / tot; return {g, e, f: Math.floor(e)}; });
  parti.forEach(p => quota.set(p.g, Math.min(p.g.v.length, 1 + p.f)));
  resto = posti - [...quota.values()].reduce((a, b) => a + b, 0);
  parti.sort((a, b) => (b.e - b.f) - (a.e - a.f));
  for (let giro = 0; resto > 0 && giro < 50; giro++) {
    let mosso = false;
    for (const p of parti) { if (resto <= 0) break; if (quota.get(p.g) < p.g.v.length) { quota.set(p.g, quota.get(p.g) + 1); resto--; mosso = true; } }
    if (!mosso) break;
  }
  usati.forEach(g => {
    g.v.map((v, i) => ({v, s: v.x ? punteggio(v.id, v.x, i, i === 0) : (i === 0 ? 2 : 0) - i * 0.001}))
      .sort((a, b) => b.s - a.s).slice(0, quota.get(g)).forEach(o => tieni.add(o.v.k));
  });
  return tieni;
}
function adatta(L) {
  if (L.passi.some(s => s.fase)) {   // lezione a fasi: si scalano i minuti, le slide restano
    const k = L.durata / Math.max(1, stima(L)); L.passi.forEach(s => { if (s.min && !s.facolt) s.min = Math.max(.5, Math.round(s.min * k * 2) / 2); });
    return {fasi: true};
  }
  const labMin = L.passi.reduce((a, s) => a + (s.t !== 'slide' && !s.nascosta ? s.min || minLab(s) : 0), 0);
  const posti = Math.max(1, Math.floor((L.durata - labMin) / L.ritmo));
  const voci = L.passi.map((s, k) => ({k, s})).filter(o => o.s.t === 'slide').map(o => ({k:o.k, id:o.s.lez, x:slideDi(o.s)}));
  const tieni = scegli(voci, posti);
  let nasc = 0;
  voci.forEach(v => { const s = L.passi[v.k]; s.nascosta = !tieni.has(v.k) || undefined; if (s.nascosta) nasc++; });
  return {nasc, labMin};
}
function percorsoBreve(id, durata, ritmo, capitoli, labId) {
  const l = lez(id), S = IND[id] || [];
  const lab = labId ? LAB.find(x => x.id === labId) : null;
  const labMin = lab ? (lab.tempo || LAB_MIN) : 0;
  const voci = S.map((x, i) => ({k:i, id, x})).filter(v => v.k === 0 || capitoli.includes(v.x.ch));
  const tieni = scegli(voci, Math.max(1, Math.floor((durata - labMin) / ritmo)));
  const passi = voci.filter(v => tieni.has(v.k)).map(v => ({t:'slide', lez:id, n:v.x.n, h:v.x.h, u:urlSlide(id, v.x.n)}));
  if (lab) passi.push({t:'lab', id:lab.id, titolo:lab.titolo});
  return pulisci({nome: (l ? l.titolo : id) + ' · ' + durata + ' minuti', durata, ritmo, passi});
}

/* ---------- esportazione e importazione ---------- */
function scarica(nome, obj) {
  const b = new Blob([JSON.stringify(obj, null, 1)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = nome;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
const nomeFile = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'lezione';
function esporta(lista) {
  const tutte = !lista;
  scarica((tutte ? 'lezioni-personalizzate-' : nomeFile(lista[0].nome) + '-') + oggi().slice(0, 10) + '.json',
    {tipo:'lezioniarte-lezioni-personalizzate', v:1, esportato:oggi(), lezioni: lista || DB.lezioni});
  if (tutte) salva(true);
}
function importa(file) {
  const r = new FileReader();
  r.onload = () => {
    let o;
    try { o = JSON.parse(r.result); } catch (e) { return avviso('Il file non è una copia valida delle lezioni personalizzate.'); }
    const lista = Array.isArray(o && o.lezioni) ? o.lezioni : o && Array.isArray(o.passi) ? [o] : null;
    if (!lista) return avviso('Il file non contiene lezioni personalizzate.');
    let nuove = 0, uguali = 0;
    lista.forEach(x => {
      const L = pulisci(x), c = DB.lezioni.find(y => y.id === L.id);
      if (c && JSON.stringify(c.passi) === JSON.stringify(L.passi) && c.nome === L.nome) { uguali++; return; }
      if (c) { L.id = nuovoId(); L.nome += ' (importata)'; }
      DB.lezioni.push(L); nuove++;
    });
    salva(); mostra();
    avviso(nuove ? 'Importate ' + nuove + (nuove === 1 ? ' lezione' : ' lezioni') + (uguali ? ' (' + uguali + ' già presenti)' : '') + '.' : 'Nessuna lezione nuova: erano già tutte presenti.');
  };
  r.readAsText(file);
}
let tAvviso;
function avviso(t) {
  let el = document.querySelector('.pp-avviso');
  if (!el) { el = document.createElement('p'); el.className = 'pp-avviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.hidden = false;
  clearTimeout(tAvviso); tAvviso = setTimeout(() => { el.hidden = true; }, 5000);
}

/* ---------- presentare ---------- */
function presenta(L, da) {
  const vis = L.passi.filter(s => !s.nascosta && valida(s));
  if (!vis.length) return '';
  const j = Math.max(0, da || 0), s = vis[j];
  let u = s.u;
  if (s.t !== 'slide') {   // un laboratorio o un cartello si mostra dentro la presentazione più vicina del percorso
    const vicina = vis.slice(j).concat(vis.slice(0, j).reverse()).find(x => x.t === 'slide');
    const l = s.t === 'lab' && LAB.find(x => x.id === s.id);
    u = vicina ? vicina.u : l && l.lezione ? urlSlide(l.lezione, l.slide || 1) : '';
    if (!u) return s.t === 'lab' ? '/laboratori/#proietta/' + encodeURIComponent(s.id) : '';
  }
  const h = u.indexOf('#');
  return u.slice(0, h < 0 ? u.length : h) + '?percorso=' + encodeURIComponent(L.id) + '&passo=' + j + (h < 0 ? '' : u.slice(h));
}

/* ---------- elenco delle lezioni salvate e percorsi brevi ---------- */
function opzioniLezioni(sel) {
  return LEZ.map(l => `<option value="${esc(l.id)}"${l.id === sel ? ' selected' : ''}>${esc(l.titolo)}</option>`).join('');
}
function riassunto(L) {
  const vis = L.passi.filter(s => !s.nascosta), sl = vis.filter(s => s.t === 'slide').length, lb = vis.filter(s => s.t === 'lab').length, fa = vis.filter(s => s.facolt).length, nasc = L.passi.length - vis.length;
  return [sl + (sl === 1 ? ' slide' : ' slide'), lb ? lb + (lb === 1 ? ' laboratorio' : ' laboratori') : '', nasc ? nasc + (nasc === 1 ? ' nascosta' : ' nascoste') : '', fa ? fa + (fa === 1 ? ' facoltativa' : ' facoltative') : '',
    'circa ' + stima(L) + ' min' + (L.durata ? ' (obiettivo ' + L.durata + ')' : '')].filter(Boolean).join(' · ');
}
function elenco() {
  document.title = 'Prepara lezione · Lezioni di arte';
  const ultima = (() => { try { return localStorage.getItem('arte-ultima') || ''; } catch (e) { return ''; } })();
  const lp = lez(ultima) ? ultima : (LEZ[0] || {}).id;
  main.innerHTML = `<h1 class="pp-h1">Prepara lezione</h1>
  <p class="pp-intro">Componi una lezione con le slide del sito, nell’ordine che vuoi, con appunti e laboratori. Le presentazioni originali non cambiano.</p>
  <div class="pp-barra"><button type="button" class="primo" data-a="nuova">Nuova lezione</button>
    <button type="button" data-a="esporta"${DB.lezioni.length ? '' : ' disabled'}>Esporta tutte</button>
    <button type="button" data-a="importa">Importa…</button><input type="file" accept=".json,application/json" hidden>
    <span class="pp-stato" role="status"></span></div>
  <p class="pp-sicurezza" hidden><span></span> <button type="button" data-a="esporta">Esporta una copia di sicurezza</button></p>
  <section class="pp-blocco"><h2>Le mie lezioni</h2>
    ${DB.lezioni.length ? '<ul class="pp-mie">' + DB.lezioni.slice().sort((a, b) => String(b.modificata).localeCompare(String(a.modificata))).map(L => {
      const p = presenta(L, 0);
      return `<li><div><b>${esc(L.nome)}</b><small>${esc(riassunto(L))} · modificata il ${esc(data(L.modificata))}</small></div>
      <div class="pp-cmd">${p ? `<a class="primo" href="${esc(p)}">Presenta</a>` : ''}<a href="#modifica/${esc(L.id)}">Modifica</a>
      <button type="button" data-a="duplica" data-id="${esc(L.id)}">Duplica</button><button type="button" data-a="esporta1" data-id="${esc(L.id)}">Esporta</button>
      <button type="button" data-a="elimina" data-id="${esc(L.id)}">Elimina</button></div></li>`;
    }).join('') + '</ul>' : '<p class="pp-vuoto">Nessuna lezione ancora. Creane una nuova o parti da un percorso breve.</p>'}
  </section>
  <section class="pp-blocco pp-minuti"><h2>Quanti minuti ho?</h2>
    <form class="pp-form pp-ora">
      <label>Minuti <input name="minuti" type="number" min="5" max="180" value="25" inputmode="numeric"></label>
      <label>Lezione <select name="lez">${opzioniLezioni(lp)}</select></label>
      <label>Argomento <input name="arg" type="search" placeholder="scultura, sigilli, Policleto" autocomplete="off"></label>
      <label>Domanda di partenza <select name="dom"></select></label>
      <label class="pp-classe" hidden>La domanda della classe <input name="mia" maxlength="160" autocomplete="off"></label>
      <label class="pp-fare">Laboratorio <select name="lab"></select></label>
      <div class="pp-fasi" aria-live="polite"></div>
      <button type="submit" class="primo">Crea la lezione</button>
    </form>
  </section>
  <section class="pp-blocco pp-breve"><h2>Percorso breve da una lezione</h2>
    <p class="pp-nota">Apre con la prima slide, introduce ogni capitolo scelto con la sua prima slide e privilegia le opere dell’Atlante e le slide con la spiegazione. Il risultato si può modificare.</p>
    <form class="pp-form">
      <label>Lezione <select name="lez">${opzioniLezioni(lp)}</select></label>
      <fieldset class="pp-durate"><legend>Durata</legend>${DURATE.map(m => `<label><input type="radio" name="durata" value="${m}"${m === 30 ? ' checked' : ''}> ${m} minuti</label>`).join('')}</fieldset>
      <label>Ritmo <select name="ritmo">${RITMI.map(r => `<option value="${r}"${r === 1.5 ? ' selected' : ''}>${String(r).replace('.', ',')} min per slide</option>`).join('')}</select></label>
      <label>Laboratorio in chiusura <select name="lab"></select></label>
      <fieldset class="pp-capitoli"><legend>Capitoli</legend><div></div></fieldset>
      <p class="pp-anteprima" aria-live="polite"></p>
      <button type="submit" class="primo">Crea il percorso</button>
    </form>
  </section>`;
  const f = main.querySelector('.pp-breve .pp-form');
  const aggiornaForm = (nuovaLezione) => {
    const id = f.lez.value, durata = +f.durata.value, ritmo = +f.ritmo.value;
    if (nuovaLezione) {
      const chs = IND && IND[id] ? [...new Set(IND[id].map(x => x.ch))] : [];
      f.querySelector('.pp-capitoli div').innerHTML = chs.length ? chs.map(c => `<label><input type="checkbox" name="ch" value="${esc(c)}" checked> ${esc(c)}</label>`).join('') : '<i>Caricamento…</i>';
      const labs = LAB.filter(l => l.lezione === id);
      f.lab.innerHTML = '<option value="">Nessuno</option>' + labs.map(l => `<option value="${esc(l.id)}">${esc(l.titolo)} (${l.stimata ? 'circa ' : ''}${l.tempo || 'circa ' + LAB_MIN} min)</option>`).join('');
    }
    const lab = LAB.find(l => l.id === f.lab.value), labMin = lab ? (lab.tempo || LAB_MIN) : 0;
    const posti = Math.floor((durata - labMin) / ritmo);
    f.querySelector('.pp-anteprima').textContent = posti < 1 ? 'Il laboratorio occupa tutta la durata: scegli un ritmo, una durata o un laboratorio diversi.'
      : 'Circa ' + posti + ' slide' + (lab ? ' e il laboratorio' : '') + ' in ' + durata + ' minuti.';
  };
  f.lez.onchange = () => aggiornaForm(true);
  f.onchange = e => { if (e.target !== f.lez) aggiornaForm(false); };
  pronti.then(() => { if (main.contains(f)) aggiornaForm(true); });
  aggiornaForm(true);
  f.onsubmit = e => {
    e.preventDefault();
    if (!IND) return;
    const lab = LAB.find(l => l.id === f.lab.value), durata = +f.durata.value, ritmo = +f.ritmo.value;
    if (Math.floor((durata - (lab ? lab.tempo || LAB_MIN : 0)) / ritmo) < 1) return avviso('Il laboratorio occupa tutta la durata.');
    const ch = [...f.querySelectorAll('[name=ch]:checked')].map(x => x.value);
    if (!ch.length) return avviso('Scegli almeno un capitolo.');
    const L = percorsoBreve(f.lez.value, durata, ritmo, ch, f.lab.value);
    DB.lezioni.push(L); salva();
    location.hash = 'modifica/' + L.id;
  };
  moduloMinuti();
  azioniComuni();
}
/* ---------- «Quanti minuti ho?» ---------- */
// Proporzioni dal progetto del docente: 10 = 2+5+3, 25 = 3+10+7+5, 50 = 5+20+15+10.
function fasi(m, kora) {
  const corta = m <= 15, P = corta ? [2, 0, 5, 3] : m < 40 ? [3, 10, 7, 5] : [5, 20, 15, 10], tot = P.reduce((a, b) => a + b, 0);
  const N = kora ? ['Osservare', 'Fare', 'Confrontare', 'Ritornare'] : ['Domanda', m < 40 ? 'Bozzetto' : 'Laboratorio', 'Confronto', corta ? 'Discussione' : 'Ritorno'];
  const M = P.map(p => p && Math.max(1, Math.round(p * m / tot))); M[2] = Math.max(1, M[2] + m - M.reduce((a, b) => a + b, 0));
  return N.map((n, i) => ({n, m: M[i]}));
}
let archivio = null;
const conArchivio = fn => { if (archivio) return archivio.then(fn); archivio = Promise.all(['/dati/aperte.js', '/dati/kora.js', '/dati/domande.js'].map(u => new Promise(ok => { const s = document.createElement('script'); s.src = u; s.onload = s.onerror = ok; document.head.append(s); }))); archivio.then(fn); };
function domandePer(id) {
  const v = (window.DOMANDE_APERTE || []).filter(d => d.lez === id).map(d => ({...d, gruppo: 'Con le quattro consegne'}));
  ((window.KORA || {}).tappe || []).filter(t => t.lez.includes(id)).forEach(t => v.push({q: t.q, fai: t.lab ? t.lab.c + (t.lab.s ? ' ' + t.lab.s : '') : '', gruppo: 'Tappe Kora', slide: [t.o, t.a].map(o => o && /^([a-z-]+)\/#(?:slide-)?(\d+)$/.exec(o.slide || '')).filter(Boolean).map(m => [+m[2], '', m[1]])}));
  (window.GRANDI_DOMANDE || []).filter(d => d.stato === 'completo' && d.tappe.some(t => t.lez === id)).forEach(d => v.push({q: d.domanda, gruppo: 'Persone come noi', slide: d.tappe.filter(t => t.lez === id).map(t => [t.n, '', id]), altre: d.tappe.filter(t => t.lez !== id).map(t => [t.n, '', t.lez])}));
  return v.filter((d, i) => v.findIndex(e => e.q === d.q) === i);   // la stessa domanda può stare in due elenchi
}
function cercaSlide(id, arg) {
  const S = IND[id] || [], par = arg.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(w => w.length > 2).map(w => w.length > 5 ? w.slice(0, -1) : w);
  const pul = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return S.map(x => ({x, s: par.reduce((a, w) => a + (pul(x.h).includes(w) ? 3 : 0) + (pul(x.ch).includes(w) ? 2 : 0) + (pul(x.p + (x.pics || []).map(p => p[1])).includes(w) ? 1 : 0), 0)})).filter(o => (o.x.pics || []).length && (!par.length || o.s > 0));
}
function lezioneATempo({id, minuti, arg, dom, lab}) {
  const F = fasi(minuti, !!dom), C = window.APERTE_COMUNI || {}, passi = [];
  const conDomanda = (dom && dom.slide || []).map(([n, h, l]) => { const E = IND[l || id] || [], j = E[n - 1] && (!h || E[n - 1].h === h) ? n - 1 : E.findIndex(y => y.h === h); return j >= 0 ? {l: l || id, x: E[j]} : null; }).filter(Boolean);
  const facolt = (dom && dom.altre || []).map(([n, h, l]) => { const E = IND[l || id] || [], j = E[n - 1] && (!h || E[n - 1].h === h) ? n - 1 : E.findIndex(y => y.h === h); return j >= 0 ? {l: l || id, x: E[j]} : null; }).filter(Boolean);
  const trovate = cercaSlide(id, arg), posti = Math.max(2, Math.round(F[2].m / 2.5));
  // con un argomento contano prima i titoli, poi l'ordine della lezione
  const forti = arg ? trovate.slice().sort((a, b) => b.s - a.s || a.x.n - b.x.n).slice(0, Math.max(posti * 3, 8)).sort((a, b) => a.x.n - b.x.n) : trovate.filter(o => o.x.n > 1);
  const voci = forti.map((o, i) => ({k: i, id, x: o.x})), tieni = scegli(voci, posti), libere = voci.filter(v => tieni.has(v.k)).map(v => ({l: id, x: v.x}));
  const viste = new Set(), unica = v => v.filter(o => { const k = o.l + o.x.n; if (viste.has(k)) return false; viste.add(k); return true; });
  const scelte = unica(arg ? [...libere, ...conDomanda] : [...conDomanda, ...libere]).slice(0, posti);
  viste.clear(); unica(scelte); const extra = unica([...conDomanda, ...facolt, ...(arg || !dom ? voci.map(v => ({l: id, x: v.x})) : [])]).slice(0, 4);
  const q = dom ? dom.q : (scelte[0] && (scelte[0].x.q || [])[0]) || 'Che cosa vedi che ti fa dire questo?';
  passi.push({t: 'testo', titolo: q, testo: dom ? dom.osserva || C.osserva : 'Guarda in silenzio, poi rispondi indicando un dettaglio.', fase: F[0].n, min: F[0].m});
  if (F[1].m) {
    const l = lab && LAB.find(x => x.id === lab);
    passi.push(l ? {t: 'lab', id: l.id, titolo: l.titolo, fase: F[1].n, min: F[1].m} : {t: 'testo', titolo: (dom && dom.fai) || C.fai, testo: '', fase: F[1].n, min: F[1].m});
  }
  scelte.forEach((o, i) => { const m = F[2].m / scelte.length; passi.push({t: 'slide', lez: o.l, n: o.x.n, h: o.x.h, fase: F[2].n, min: i ? Math.max(.5, Math.floor(m * 2) / 2) : 0, nota: i ? '' : (dom && dom.confronta) || C.confronta}); });
  if (scelte.length) { const k = passi.length - scelte.length; passi[k].min = F[2].m - passi.slice(k + 1).reduce((a, s) => a + s.min, 0); }
  extra.forEach(o => passi.push({t: 'slide', lez: o.l, n: o.x.n, h: o.x.h, facolt: true}));
  passi.push({t: 'testo', titolo: dom ? dom.torna || C.torna : 'Che cosa avete notato che all’inizio non avevate visto?', testo: q, fase: F[3].n, min: F[3].m});
  return {trovate: scelte.length, corta: !F[1].m, L: pulisci({nome: (arg ? arg.charAt(0).toUpperCase() + arg.slice(1) : (lez(id) || {}).titolo) + ' · ' + minuti + ' minuti', durata: minuti, ritmo: 2, passi})};
}
function moduloMinuti() {
  const f = main.querySelector('.pp-ora'); let D = [];
  const min = () => Math.min(180, Math.max(5, Math.round(+f.minuti.value) || 25));
  const scelta = () => f.dom.value === 'mia' ? {q: f.mia.value.trim() || 'La domanda della classe'} : f.dom.value === '' ? null : D[+f.dom.value];
  function rivedi(nuova) {
    if (nuova) {
      D = domandePer(f.lez.value); const G = [...new Set(D.map(d => d.gruppo))];
      f.dom.innerHTML = '<option value="">Nessuna: domande delle slide</option>' + G.map(g => `<optgroup label="${esc(g)}">${D.map((d, i) => d.gruppo === g ? `<option value="${i}">${esc(d.q)}</option>` : '').join('')}</optgroup>`).join('') + '<option value="mia">La domanda la fa la classe…</option>';
      f.lab.innerHTML = '<option value="">Breve consegna sul banco</option>' + LAB.filter(l => l.lezione === f.lez.value).map(l => `<option value="${esc(l.id)}">${esc(l.titolo)}${l.tempo ? ' (' + (l.stimata ? 'circa ' : '') + l.tempo + ' min)' : ''}</option>`).join('');
    }
    const F = fasi(min(), !!scelta()), corta = !F[1].m, l = LAB.find(x => x.id === f.lab.value), n = IND ? cercaSlide(f.lez.value, f.arg.value).length : 0;
    f.querySelector('.pp-classe').hidden = f.dom.value !== 'mia'; f.querySelector('.pp-fare').hidden = corta;
    f.querySelector('.pp-fasi').innerHTML = F.filter(x => x.m).map(x => `<span style="flex-grow:${x.m}"><b>${x.m}</b>${x.n}</span>`).join('') +
      [corta ? 'In così poco tempo manca il laboratorio previsto da Kora.' : l && l.tempo > F[1].m ? 'Il laboratorio scelto dura ' + (l.stimata ? 'circa ' : '') + l.tempo + ' minuti: qui ne ha ' + F[1].m + '.' : '', f.arg.value.trim() && IND ? (n ? n + (n === 1 ? ' slide parla' : ' slide parlano') + ' dell’argomento.' : 'Nessuna slide con questo argomento in questa lezione.') : ''].filter(Boolean).map(t => `<p>${esc(t)}</p>`).join('');
  }
  f.oninput = () => rivedi(false); f.lez.onchange = () => rivedi(true);
  f.onsubmit = e => {
    e.preventDefault(); if (!IND) return;
    const r = lezioneATempo({id: f.lez.value, minuti: min(), arg: f.arg.value.trim(), dom: scelta(), lab: f.lab.value});
    if (!r.trovate) return avviso('Nessuna slide con questo argomento: prova un’altra parola.');
    DB.lezioni.push(r.L); salva(); location.hash = 'modifica/' + r.L.id;
    if (r.corta) avviso('Versione breve: manca il laboratorio previsto da Kora.');
  };
  rivedi(true); conArchivio(() => pronti.then(() => { if (main.contains(f)) rivedi(true); }));
  const m = /^#minuti\/([a-z-]+)$/.exec(location.hash); if (m && lez(m[1])) { f.lez.value = m[1]; pronti.then(() => { rivedi(true); f.scrollIntoView({block: 'center'}); }); }
}
function azioniComuni() {
  const file = main.querySelector('input[type=file]');
  if (file) file.onchange = () => { if (file.files[0]) importa(file.files[0]); file.value = ''; };
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const L = DB.lezioni.find(x => x.id === b.dataset.id);
    const a = b.dataset.a;
    if (a === 'nuova') { const n = pulisci({nome:'Nuova lezione', passi:[]}); DB.lezioni.push(n); salva(); location.hash = 'modifica/' + n.id; }
    else if (a === 'esporta') esporta();
    else if (a === 'importa') file && file.click();
    else if (a === 'esporta1' && L) esporta([L]);
    else if (a === 'duplica' && L) duplica(L);
    else if (a === 'elimina' && L) {
      if (!confirm('Eliminare «' + L.nome + '»? Le presentazioni originali non cambiano.')) return;
      DB.lezioni = DB.lezioni.filter(x => x !== L); salva(); mostra(); avviso('Lezione eliminata.');
    }
  };
  statoSalvataggio();
}
function duplica(L) {
  const c = pulisci(JSON.parse(JSON.stringify(L)));
  c.id = nuovoId(); c.nome = L.nome + ' (copia)'; c.creata = c.modificata = oggi();
  DB.lezioni.push(c); salva();
  location.hash = 'modifica/' + c.id;
}

/* ---------- modifica di una lezione ---------- */
let bib = {lez:'', ch:'', q:''}, noteAperte = new Set();
function modifica(L) {
  document.title = L.nome + ' · Prepara lezione · Lezioni di arte';
  if (!bib.lez) bib.lez = (L.passi.find(s => s.t === 'slide') || {}).lez || (LEZ[0] || {}).id;
  main.innerHTML = `<p class="pp-torna"><a href="#">← Le mie lezioni</a></p>
  <div class="pp-testa">
    <label class="pp-nome">Nome della lezione <input name="nome" value="${esc(L.nome)}" maxlength="120" autocomplete="off"></label>
    <div class="pp-tempo">
      <label>Durata <select name="durata"><option value="0">Libera</option>${[...new Set([...DURATE, L.durata])].filter(Boolean).sort((a, b) => a - b).map(m => `<option value="${m}"${L.durata === m ? ' selected' : ''}>${m} minuti</option>`).join('')}</select></label>
      <label>Ritmo <select name="ritmo">${RITMI.map(r => `<option value="${r}"${L.ritmo === r ? ' selected' : ''}>${String(r).replace('.', ',')} min per slide</option>`).join('')}</select></label>
      <button type="button" data-b="adatta"${L.durata ? '' : ' disabled'} title="Nasconde le slide meno necessarie, senza toglierle">Adatta alla durata</button>
      <span class="pp-stima"></span>
    </div>
    <div class="pp-barra"><a class="primo pp-presenta" href="#">Presenta</a>
      <button type="button" data-a="duplica" data-id="${esc(L.id)}">Duplica</button><button type="button" data-a="esporta1" data-id="${esc(L.id)}">Esporta</button>
      <button type="button" data-b="mostraTutte">Mostra tutte</button><button type="button" data-b="cartello">Aggiungi una domanda o una consegna</button>
      <span class="pp-stato" role="status"></span></div>
    <p class="pp-sicurezza" hidden><span></span> <button type="button" data-a="esporta">Esporta una copia di sicurezza</button></p>
  </div>
  <div class="pp-colonne">
    <section class="pp-bib" aria-label="Contenuti del sito">
      <h2>Contenuti del sito</h2>
      <div class="pp-filtri">
        <label>Lezione <select name="blez">${opzioniLezioni(bib.lez)}</select></label>
        <label>Capitolo <select name="bch"></select></label>
        <label>Cerca <input name="bq" type="search" value="${esc(bib.q)}" placeholder="titolo o testo"></label>
      </div>
      <div class="pp-griglia" aria-live="polite"></div>
      <h3>Laboratori</h3><div class="pp-labs"></div>
    </section>
    <section class="pp-seq" aria-label="La sequenza">
      <h2>La sequenza</h2>
      <ol class="pp-passi"></ol>
    </section>
  </div>`;
  const $ = s => main.querySelector(s);
  const cambia = (rid) => { L.modificata = oggi(); salva(); if (rid) disegnaSeq(); aggiornaTesta(); };
  function aggiornaTesta() {
    $('.pp-stima').textContent = riassunto(L);
    $('.pp-stima').classList.toggle('oltre', !!L.durata && stima(L) > L.durata);
    const p = presenta(L, 0); const a = $('.pp-presenta');
    a.href = p || '#'; a.classList.toggle('spento', !p); a.setAttribute('aria-disabled', String(!p));
    $('[data-b=adatta]').disabled = !L.durata;
    $('[data-b=mostraTutte]').hidden = !L.passi.some(s => s.nascosta);
    segnaBib();
  }
  $('[name=nome]').oninput = e => { L.nome = e.target.value.trim() || 'Lezione senza nome'; document.title = L.nome + ' · Prepara lezione · Lezioni di arte'; cambia(); };
  $('[name=durata]').onchange = e => { L.durata = +e.target.value; cambia(); };
  $('[name=ritmo]').onchange = e => { L.ritmo = +e.target.value; cambia(); };
  $('[data-b=adatta]').onclick = () => {
    if (!IND) return;
    const r = adatta(L);
    cambia(true);
    avviso(r.fasi ? 'I minuti delle fasi sono stati adattati alla durata.' : r.labMin >= L.durata ? 'I laboratori occupano già tutta la durata.' : 'Slide nascoste: ' + r.nasc + '. Nessuna è stata tolta: «Mostra» le rimette.');
  };
  $('[data-b=mostraTutte]').onclick = () => { L.passi.forEach(s => { delete s.nascosta; }); cambia(true); };
  $('[data-b=cartello]').onclick = () => { L.passi.push({t: 'testo', titolo: 'Che cosa vedi che ti fa dire questo?', testo: ''}); cambia(true); const u = $('.pp-passi').lastElementChild; if (u) { u.scrollIntoView({block: 'center'}); u.querySelector('textarea').focus(); } };
  $('.pp-presenta').onclick = e => { if ($('.pp-presenta').classList.contains('spento')) { e.preventDefault(); avviso('Aggiungi almeno una slide visibile.'); } };

  /* libreria: slide e laboratori delle presentazioni */
  const presenti = () => new Set(L.passi.map(s => s.t !== 'slide' ? 'lab:' + s.id : s.lez + '/' + s.n));
  function segnaBib() {
    const p = presenti();
    main.querySelectorAll('.pp-griglia [data-k], .pp-labs [data-k]').forEach(b => {
      const on = p.has(b.dataset.k);
      b.classList.toggle('dentro', on);
      b.setAttribute('aria-label', (on ? 'Già nella lezione. Aggiungi di nuovo: ' : 'Aggiungi: ') + b.dataset.t);
    });
  }
  function disegnaBib() {
    const S = IND && IND[bib.lez] || [];
    const chs = [...new Set(S.map(x => x.ch))];
    const sel = $('[name=bch]');
    sel.innerHTML = '<option value="">Tutti</option>' + chs.map(c => `<option${c === bib.ch ? ' selected' : ''}>${esc(c)}</option>`).join('');
    if (!chs.includes(bib.ch)) bib.ch = '';
    const q = bib.q.trim().toLowerCase();
    const lista = S.filter(x => (!bib.ch || x.ch === bib.ch) && (!q || (x.h + ' ' + x.p + ' ' + (x.pics || []).map(p => p[1]).join(' ')).toLowerCase().includes(q)));
    const g = $('.pp-griglia');
    if (!IND) { g.innerHTML = '<p class="pp-vuoto">Caricamento delle slide…</p>'; return; }
    g.innerHTML = (bib.ch ? `<button type="button" class="pp-tutto" data-b="capitolo">Aggiungi tutto il capitolo (${lista.length})</button>` : '') +
      (lista.length ? lista.map(x => {
        const im = x.pics && x.pics[0] ? miniatura(bib.lez, x.pics[0][0]) : '';
        return `<button type="button" class="pp-slide" data-k="${esc(bib.lez + '/' + x.n)}" data-n="${x.n}" data-t="${esc('slide ' + numSlide(bib.lez, x.n) + ', ' + x.h)}">
          ${im ? `<img src="${esc(im)}" alt="" loading="lazy" decoding="async">` : '<span class="pp-noimg pp-solotesto">senza immagine</span>'}<span><small>${numSlide(bib.lez, x.n)} · ${esc(x.ch)}</small>${esc(x.h)}</span></button>`;
      }).join('') : '<p class="pp-vuoto">Nessuna slide trovata.</p>');
    const labs = LAB.filter(l => l.lezione === bib.lez || (q && l.titolo.toLowerCase().includes(q)));
    $('.pp-labs').innerHTML = labs.length ? labs.map(l => `<button type="button" class="pp-lab" data-k="lab:${esc(l.id)}" data-id="${esc(l.id)}" data-t="${esc('laboratorio ' + l.titolo)}">
      <b>${esc(l.titolo)}</b><small>${esc([l.operazione, l.tempo ? (l.stimata ? 'circa ' : '') + l.tempo + ' min' : ''].filter(Boolean).join(' · '))}</small></button>`).join('') : '<p class="pp-vuoto">Nessun laboratorio collegato a questa lezione.</p>';
    segnaBib();
  }
  const aggiungi = s => { L.passi.push(s); cambia(true); const ol = $('.pp-passi'); const ult = ol.lastElementChild; if (ult && ult.scrollIntoView) ult.scrollIntoView({block:'nearest'}); };
  const passoSlide = (id, x) => ({t:'slide', lez:id, n:x.n, h:x.h, u:urlSlide(id, x.n)});
  $('[name=blez]').onchange = e => { bib.lez = e.target.value; bib.ch = ''; disegnaBib(); };
  $('[name=bch]').onchange = e => { bib.ch = e.target.value; disegnaBib(); };
  $('[name=bq]').oninput = e => { bib.q = e.target.value; disegnaBib(); };
  $('.pp-bib').addEventListener('click', e => {
    const s = e.target.closest('.pp-slide'), lb = e.target.closest('.pp-lab'), tutto = e.target.closest('[data-b=capitolo]');
    if (s) { const x = (IND[bib.lez] || [])[+s.dataset.n - 1]; if (x) aggiungi(passoSlide(bib.lez, x)); }
    else if (lb) { const l = LAB.find(y => y.id === lb.dataset.id); if (l) aggiungi({t:'lab', id:l.id, titolo:l.titolo}); }
    else if (tutto) { (IND[bib.lez] || []).filter(x => x.ch === bib.ch).forEach(x => L.passi.push(passoSlide(bib.lez, x))); cambia(true); }
  });

  /* sequenza: maniglia, ↑ ↓, nascondi, appunti, togli */
  function riga(s, i) {
    const x = s.t === 'slide' ? slideDi(s) : null, l = s.t === 'lab' ? LAB.find(y => y.id === s.id) : null, ok = valida(s);
    const im = x && x.pics && x.pics[0] ? miniatura(s.lez, x.pics[0][0]) : l && l.anteprima ? '/' + String(l.anteprima).replace(/^\//, '') : '';
    const tit = s.t === 'testo' ? s.titolo || 'Senza titolo' : s.t === 'lab' ? (l ? l.titolo : s.titolo || s.id) : (x ? x.h : s.h || 'Slide ' + numSlide(s.lez, s.n));
    const sopra = s.t === 'testo' ? 'Cartello' : s.t === 'lab' ? 'Laboratorio' + (l && l.tempo ? ' · ' + (l.stimata ? 'circa ' : '') + l.tempo + ' min' : '') : ((lez(s.lez) || {}).titolo || s.lez) + ' · slide ' + numSlide(s.lez, s.n) + (x ? ' · ' + x.ch : '');
    const vis = L.passi.filter(y => !y.nascosta && valida(y)), pv = vis.indexOf(s);
    const nota = noteAperte.has(s) || (s.nota && s.nota.trim());
    return `<li class="pp-passo${s.nascosta ? ' nascosta' : ''}${s.t === 'lab' ? ' lab' : ''}${ok ? '' : ' manca'}" data-i="${i}">
      <button type="button" class="maniglia" aria-label="Sposta il passo ${i + 1}: trascina, oppure frecce su e giù" title="Trascina per spostare">⠿</button>
      <span class="num">${i + 1}</span>
      ${im ? `<img src="${esc(im)}" alt="" loading="lazy" decoding="async">` : '<span class="pp-noimg"></span>'}
      <div class="tx"><small>${s.fase ? '<em class="fase">' + esc(s.fase) + '</em> ' : ''}${esc(sopra)}${s.nascosta ? ' · nascosta' : ''}</small>${s.t === 'testo' ? `<textarea rows="2" maxlength="300" data-t="titolo" aria-label="Testo del cartello">${esc(s.titolo)}</textarea><textarea rows="1" maxlength="1200" data-t="testo" aria-label="Seconda riga del cartello" placeholder="Seconda riga, più piccola">${esc(s.testo)}</textarea>` : `<b>${esc(tit)}</b>`}${ok ? '' : '<em>Non più presente nel sito</em>'}</div>
      <div class="cmd">
        <button type="button" data-c="su" aria-label="Sposta su"${i ? '' : ' disabled'}>↑</button>
        <button type="button" data-c="giu" aria-label="Sposta giù"${i < L.passi.length - 1 ? '' : ' disabled'}>↓</button>
        <button type="button" data-c="vedi" aria-pressed="${!!s.nascosta}">${s.nascosta ? 'Mostra' : 'Nascondi'}</button>
        <label class="min"><input type="number" min="0" max="180" step="0.5" value="${s.facolt ? '' : s.min || ''}" placeholder="${s.facolt ? '–' : s.t === 'slide' ? L.ritmo : minLab(s)}"${s.facolt ? ' disabled' : ''} aria-label="Minuti"> min</label>
        ${s.t === 'slide' ? `<button type="button" data-c="facolt" aria-pressed="${!!s.facolt}" title="Resta da parte: si apre con «Approfondisci»">Facoltativa</button>` : ''}
        <button type="button" data-c="nota" aria-expanded="${!!nota}"${s.nota && s.nota.trim() ? ' class="ha-nota"' : ''}>Appunti</button>
        ${pv >= 0 ? `<a href="${esc(presenta(L, pv))}" title="Presenta da questo passo" aria-label="Presenta da questo passo">▶</a>` : ''}
        <button type="button" data-c="togli" aria-label="Togli dalla lezione">✕</button>
      </div>
      ${nota ? `<label class="pp-nota-in"><span>Appunti personali (non compaiono agli studenti)</span><textarea rows="2" maxlength="4000">${esc(s.nota || '')}</textarea></label>` : ''}
    </li>`;
  }
  function disegnaSeq() {
    const ol = $('.pp-passi');
    ol.innerHTML = L.passi.length ? L.passi.map(riga).join('') : '<li class="pp-vuoto">Aggiungi slide e laboratori dai contenuti del sito: tocca una miniatura.</li>';
    aggiornaTesta();
  }
  const ol = $('.pp-passi');
  ol.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'), li = e.target.closest('.pp-passo'); if (!b || !li) return;
    const i = +li.dataset.i, s = L.passi[i];
    const c = b.dataset.c;
    if (c === 'su' && i > 0) { L.passi.splice(i - 1, 0, L.passi.splice(i, 1)[0]); cambia(true); fuoco(i - 1, 'su'); }
    else if (c === 'giu' && i < L.passi.length - 1) { L.passi.splice(i + 1, 0, L.passi.splice(i, 1)[0]); cambia(true); fuoco(i + 1, 'giu'); }
    else if (c === 'vedi') { s.nascosta = !s.nascosta || undefined; if (!s.nascosta) delete s.nascosta; cambia(true); fuoco(i, 'vedi'); }
    else if (c === 'facolt') { if (s.facolt) delete s.facolt; else s.facolt = true; cambia(true); fuoco(i, 'facolt'); }
    else if (c === 'nota') {
      if (!(s.nota && s.nota.trim()) && noteAperte.has(s)) noteAperte.delete(s); else noteAperte.add(s);
      disegnaSeq();
      const t = ol.children[i] && ol.children[i].querySelector('.pp-nota-in textarea'); if (t) t.focus();
    }
    else if (c === 'togli') { const via = L.passi.splice(i, 1)[0]; cambia(true); avviso('Tolto dalla lezione: «' + ((slideDi(via) || {}).h || via.titolo || via.h || '') + '». La slide originale resta nella presentazione.'); }
  });
  ol.addEventListener('input', e => {
    const s = L.passi[+e.target.closest('.pp-passo').dataset.i];
    if (e.target.type === 'number') { const m = +e.target.value; if (m > 0) s.min = Math.min(180, m); else delete s.min; cambia(); return; }
    if (e.target.dataset.t) { s[e.target.dataset.t] = e.target.value; cambia(); return; }
    if (!e.target.matches('textarea')) return;
    s.nota = e.target.value; if (!s.nota.trim()) delete s.nota;
    noteAperte.add(s);
    e.target.closest('.pp-passo').querySelector('[data-c=nota]').classList.toggle('ha-nota', !!s.nota);
    cambia();
  });
  function fuoco(i, c) { const b = ol.children[i] && ol.children[i].querySelector('[data-c=' + c + ']'); if (b && !b.disabled) b.focus(); else if (ol.children[i]) ol.children[i].querySelector('.maniglia').focus(); }
  // Trascinamento con dito, penna o mouse sulla maniglia; frecce su/giù sulla maniglia dalla tastiera.
  ol.addEventListener('keydown', e => {
    if (!e.target.matches('.maniglia') || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const i = +e.target.closest('.pp-passo').dataset.i, j = i + (e.key === 'ArrowUp' ? -1 : 1);
    if (j < 0 || j >= L.passi.length) return;
    L.passi.splice(j, 0, L.passi.splice(i, 1)[0]); cambia(true);
    ol.children[j].querySelector('.maniglia').focus();
  });
  ol.addEventListener('pointerdown', e => {
    const h = e.target.closest('.maniglia'); if (!h || e.button > 0) return;
    e.preventDefault();
    const li = h.closest('.pp-passo'), da = +li.dataset.i;
    li.classList.add('trascina'); ol.classList.add('ordina');
    let y0 = e.clientY, scorri = 0, raf = 0;
    const muovi = ev => {
      if (ev.pointerId !== e.pointerId) return;
      ev.preventDefault();
      y0 = ev.clientY;
      li.style.pointerEvents = 'none';
      const sotto = document.elementFromPoint(ev.clientX, ev.clientY);
      li.style.pointerEvents = '';
      const t = sotto && sotto.closest && sotto.closest('.pp-passo');
      if (t && t !== li && t.parentNode === ol) {
        const r = t.getBoundingClientRect();
        ol.insertBefore(li, ev.clientY < r.top + r.height / 2 ? t : t.nextSibling);
      }
      scorri = y0 < 70 ? -12 : y0 > innerHeight - 70 ? 12 : 0;
      if (scorri && !raf) raf = requestAnimationFrame(function giro() { if (!scorri) { raf = 0; return; } scrollBy(0, scorri); raf = requestAnimationFrame(giro); });
    };
    const fine = () => {
      removeEventListener('pointermove', muovi); removeEventListener('pointerup', fine); removeEventListener('pointercancel', fine);
      scorri = 0; li.classList.remove('trascina'); ol.classList.remove('ordina');
      const ordine = [...ol.children].map(x => +x.dataset.i);
      const a = ordine.indexOf(da);
      if (ordine.some((v, k) => v !== k)) { L.passi = ordine.map(k => L.passi[k]); cambia(true); }
      const b = ol.children[a] && ol.children[a].querySelector('.maniglia'); if (b) b.focus();
    };
    // ascolto sulla finestra: spostare la riga nel documento farebbe perdere la cattura del puntatore
    addEventListener('pointermove', muovi, {passive:false}); addEventListener('pointerup', fine); addEventListener('pointercancel', fine);
  });

  azioniComuni();
  disegnaSeq(); disegnaBib();
  pronti.then(() => { if (main.contains(ol)) { disegnaSeq(); disegnaBib(); } });
}

/* ---------- indirizzo: elenco oppure #modifica/<id> ---------- */
// Da «Persone come noi» (domande/): #domanda/<id> crea una lezione con le opere del percorso, poi apre la modifica.
function daDomanda(id) {
  const crea = () => pronti.then(() => {
    const d = (window.GRANDI_DOMANDE || []).find(x => x.id === id);
    if (!d || !IND) { location.replace('#'); return; }
    const viste = new Set(), passi = [];
    d.tappe.forEach(t => { const k = t.lez + '/' + t.n, x = (IND[t.lez] || [])[t.n - 1]; if (x && !viste.has(k)) { viste.add(k); passi.push({t: 'slide', lez: t.lez, n: t.n, h: x.h}); } });
    if (passi.length) passi[passi.length - 1].nota = 'Per discutere:\n' + (d.spunti || []).map(q => '· ' + q).join('\n');
    const n = pulisci({nome: d.domanda, passi});
    DB.lezioni.push(n); salva();
    location.replace('#modifica/' + n.id);
  });
  if (window.GRANDI_DOMANDE) return crea();
  const s = document.createElement('script'); s.src = '/dati/domande.js?v=878edaaf'; s.onload = crea; s.onerror = () => location.replace('#'); document.head.append(s);
}
function mostra() {
  const q = /^#domanda\/([a-z-]+)$/.exec(location.hash);
  if (q) { daDomanda(q[1]); return; }
  const m = /^#modifica\/(.+)$/.exec(location.hash);
  const L = m && DB.lezioni.find(x => x.id === decodeURIComponent(m[1]));
  if (L) modifica(L); else elenco();
  if (errore) statoSalvataggio();
}
addEventListener('hashchange', () => { noteAperte = new Set(); mostra(); scrollTo(0, 0); });
mostra();
})();

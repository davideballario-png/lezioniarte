/* Costruisci il tuo libro (solo docente): capitoli, pagine con immagine e testo delle slide, laboratori, pagine da disegnare e appunti.
   Prima del PDF il controllo elenca le immagini senza licenza verificata (dati/immagini/<lezione>.json): il docente decide se tenerle o toglierle.
   I PDF si fanno con la stampa del browser, nel formato scelto (@page). Dati in localStorage «arte-libri»:
   [{id, titolo, sotto, formato, senza:0|1, voci:[{t:'capitolo',titolo} | {t:'slide',lez,n,h,titolo?,testo?} | {t:'lab',id} | {t:'disegno',titolo,testo} | {t:'nota',titolo,testo}]}] */
(() => {
'use strict';
const main = document.querySelector('main'), A = window.ARTE, K = 'arte-libri';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEZ = (window.LEZIONI || []).filter(l => l && l.cartella && /^lezioni\//.test(l.cartella)), lez = id => LEZ.find(l => l.id === id), LAB = (window.LABORATORI || []).filter(l => l && l.id);
const num = (id, n) => window.numSlide ? window.numSlide(id, n) : n, foto = (id, f) => '/lezioni/' + id + '/' + f;
const mini = (id, f) => '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f);
const FORMATI = {libro: ['22 × 30 cm', 220, 300], a4: ['A4', 210, 297], a5: ['A5', 148, 210]};
if (A && A.studente()) { main.innerHTML = '<h1 class="pp-h1">Costruisci il tuo libro</h1><p class="pp-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere negli strumenti.</p>'; return; }
let IND = {}, DB = [], bib = {lez: '', q: ''}; const IMM = {};
try { DB = JSON.parse(localStorage.getItem(K)) || []; } catch (e) {}
const pulisci = b => ({id: /^[\w-]{1,40}$/.test(b.id || '') ? b.id : 'b' + Date.now().toString(36), titolo: String(b.titolo || 'Il mio libro').slice(0, 120), sotto: String(b.sotto || '').slice(0, 200), formato: FORMATI[b.formato] ? b.formato : 'libro', senza: b.senza ? 1 : 0,
  voci: (Array.isArray(b.voci) ? b.voci : []).map(v => { const x = {t: v && v.t}; if (!['capitolo', 'slide', 'lab', 'disegno', 'nota'].includes(x.t)) return null;
    if (x.t === 'slide') { if (!/^[a-z-]{2,40}$/.test(v.lez || '') || !(+v.n > 0)) return null; x.lez = v.lez; x.n = +v.n; x.h = String(v.h || '').slice(0, 300); }
    if (x.t === 'lab') x.id = String(v.id || '').slice(0, 200);
    if (v.titolo != null) x.titolo = String(v.titolo).slice(0, 300); if (v.testo != null) x.testo = String(v.testo).slice(0, 6000); return x; }).filter(Boolean)});
DB = (Array.isArray(DB) ? DB : []).map(pulisci);
let tAvviso; function avviso(t) {
  let el = document.querySelector('.pp-avviso'); if (!el) { el = document.createElement('p'); el.className = 'pp-avviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.hidden = false; clearTimeout(tAvviso); tAvviso = setTimeout(() => { el.hidden = true; }, 5000);
}
const salva = () => { try { localStorage.setItem(K, JSON.stringify(DB)); } catch (e) { avviso('Salvataggio non riuscito: la memoria di questo dispositivo è piena.'); } };
const slide = v => { const E = IND[v.lez] || []; let x = E[v.n - 1]; if (v.h && (!x || x.h !== v.h)) { const j = E.findIndex(y => y.h === v.h); if (j >= 0) { v.n = j + 1; x = E[j]; } } return x; };
async function registro(ids) { await Promise.all([...new Set(ids)].filter(i => !IMM[i]).map(async i => { try { IMM[i] = (await (await fetch('/dati/immagini/' + i + '.json')).json()).immagini || {}; } catch (e) { IMM[i] = {}; } })); }
/* 'si' = licenza letta che permette la stampa; 'riserva' = documentata ma con limiti; 'no' = fonte da verificare */
function licenza(id, f) {
  const r = (IMM[id] || {})[f]; if (!r || r.stato !== 'documentata' || !r.licenza) return {s: 'no', r};
  return {s: /^(cc0|cc by(-sa)?( |$)|pubblico dominio|public domain|dominio pubblico)/i.test(r.licenza.trim()) ? 'si' : 'riserva', r};
}
const credito = (f, L) => L.r && L.r.autore || L.r && L.r.licenza ? [L.r.titolo, L.r.autore, L.r.licenza].filter(Boolean).join(', ') : 'fonte da verificare';
const immagini = b => b.voci.flatMap((v, i) => { if (v.t !== 'slide') return []; const x = slide(v), p = x && x.pics && x.pics[0]; return p ? [{i, v, f: p[0], d: p[1], L: licenza(v.lez, p[0])}] : []; });

function elenco() {
  document.title = 'Costruisci il tuo libro · Lezioni di arte';
  main.innerHTML = `<div class="li-lavoro"><h1 class="pp-h1">Costruisci il tuo libro</h1><p class="pp-intro">Scegli testi, immagini e laboratori del sito, mettili in ordine e aggiungi le tue pagine. Alla fine hai un PDF da stampare.</p>
  <div class="pp-barra"><button type="button" class="primo" data-a="nuovo">Nuovo libro</button><button type="button" data-a="importa">Importa…</button><input type="file" accept=".json,application/json" hidden></div>
  ${DB.length ? `<ul class="pp-mie">${DB.map(b => `<li data-id="${b.id}"><div><b>${esc(b.titolo)}</b><small>${b.voci.length} ${b.voci.length === 1 ? 'pagina' : 'pagine'} · ${FORMATI[b.formato][0]}</small></div><div class="pp-cmd"><a class="primo" href="#${b.id}">Apri</a><button type="button" data-a="esporta">Esporta</button><button type="button" data-a="elimina">Elimina</button></div></li>`).join('')}</ul>` : '<p class="pp-vuoto">Nessun libro ancora.</p>'}</div>`;
  const f = main.querySelector('input[type=file]');
  f.onchange = async () => { try { const o = JSON.parse(await f.files[0].text()); if (o.tipo !== 'lezioniarte-libro') throw 0; const b = pulisci(o.libro); if (DB.some(x => x.id === b.id)) b.id = 'b' + Date.now().toString(36); DB.push(b); salva(); elenco(); } catch (e) { avviso('Il file non è un libro esportato da qui.'); } };
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const li = b.closest('li'), L = li && DB.find(x => x.id === li.dataset.id);
    if (b.dataset.a === 'nuovo') { const n = pulisci({}); DB.push(n); salva(); location.hash = n.id; }
    else if (b.dataset.a === 'importa') f.click();
    else if (b.dataset.a === 'esporta') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({tipo: 'lezioniarte-libro', v: 1, libro: L}, null, 1)], {type: 'application/json'})); a.download = 'libro-' + (L.titolo.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'arte') + '.json'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
    else if (b.dataset.a === 'elimina' && confirm(`Eliminare «${L.titolo}»?`)) { DB = DB.filter(x => x !== L); salva(); elenco(); }
  };
}

/* una pagina del libro: la stessa funzione serve all'anteprima e alla stampa */
function pagina(v, b, k) {
  const piede = `<footer>${k}</footer>`;
  if (v.t === 'capitolo') return `<section class="pg cap"><h2>${esc(v.titolo || 'Capitolo')}</h2>${v.testo ? `<p>${esc(v.testo)}</p>` : ''}${piede}</section>`;
  if (v.t === 'disegno') return `<section class="pg dis"><h3>${esc(v.titolo || 'Disegna qui')}</h3>${v.testo ? `<p>${esc(v.testo)}</p>` : ''}<div class="riq"></div>${piede}</section>`;
  if (v.t === 'nota') return `<section class="pg not"><h3>${esc(v.titolo || '')}</h3><p>${esc(v.testo || '')}</p>${piede}</section>`;
  if (v.t === 'lab') { const l = LAB.find(x => x.id === v.id); if (!l) return ''; const im = l.anteprima ? '/' + String(l.anteprima).replace(/^\//, '') : '';
    return `<section class="pg lab"><small>Laboratorio</small><h3>${esc(l.titolo)}</h3><p>${esc(v.testo ?? l.consegna ?? l.descrizione ?? '')}</p>${im ? `<div class="im"><img src="${esc(im)}" alt=""></div>` : '<div class="riq"></div>'}${piede}</section>`; }
  const x = slide(v); if (!x) return ''; const p = x.pics && x.pics[0], L = p && licenza(v.lez, p[0]), via = p && b.senza && L.s === 'no', t = v.testo ?? x.p;
  return `<section class="pg sl${t.length > 900 ? ' lungo' : ''}"><h3>${esc(v.titolo ?? x.h)}</h3>${p ? via ? '<div class="riq"></div>' : `<figure><img src="${esc(foto(v.lez, p[0]))}" alt=""><figcaption>${esc(p[1] || '')}</figcaption></figure>` : ''}<p>${esc(t)}</p>${piede}</section>`;
}
function libro(b) {   // copertina, pagine, crediti
  const I = immagini(b).filter(o => !(b.senza && o.L.s === 'no')), prima = I[0];
  return `<section class="pg cop">${prima ? `<img src="${esc(foto(prima.v.lez, prima.f))}" alt="">` : ''}<h1>${esc(b.titolo)}</h1>${b.sotto ? `<p>${esc(b.sotto)}</p>` : ''}</section>` + b.voci.map((v, i) => pagina(v, b, i + 2)).join('') +
    `<section class="pg cre"><h3>Crediti</h3>${I.length ? `<ol>${I.map(o => `<li>p. ${o.i + 2}: ${esc(o.d || (slide(o.v) || {}).h || '')}. <span>${esc(credito(o.f, o.L))}</span></li>`).join('')}</ol>` : ''}<p>Testi da Lezioni di arte: ${esc([...new Set(b.voci.filter(v => v.t === 'slide').map(v => lez(v.lez) && lez(v.lez).titolo))].filter(Boolean).join(', ') || 'pagine del docente')}.</p></section>`;
}
function modifica(b) {
  document.title = b.titolo + ' · Il tuo libro · Lezioni di arte';
  if (!bib.lez) bib.lez = (b.voci.find(v => v.lez) || {}).lez || 'sumeri';
  main.innerHTML = `<div class="li-lavoro"><p class="pp-torna"><a href="#">← I miei libri</a></p>
  <label class="pp-nome">Titolo <input name="titolo" value="${esc(b.titolo)}" maxlength="120" autocomplete="off"></label>
  <div class="pp-tempo"><label>Sottotitolo <input name="sotto" value="${esc(b.sotto)}" maxlength="200" autocomplete="off"></label><label>Formato <select name="formato">${Object.entries(FORMATI).map(([k, f]) => `<option value="${k}"${k === b.formato ? ' selected' : ''}>${f[0]}</option>`).join('')}</select></label></div>
  <div class="pp-barra"><button type="button" class="primo" data-a="pdf">Controlla e crea il PDF</button><button type="button" data-n="capitolo">+ Capitolo</button><button type="button" data-n="disegno">+ Pagina da disegnare</button><button type="button" data-n="nota">+ Appunti</button></div>
  <section class="li-controllo" hidden></section>
  <div class="li-col"><section><h2>Contenuti del sito</h2><div class="pp-filtri"><label>Lezione <select name="blez">${LEZ.map(l => `<option value="${l.id}"${l.id === bib.lez ? ' selected' : ''}>${esc(l.titolo)}</option>`).join('')}</select></label><label>Cerca <input name="bq" type="search" value="${esc(bib.q)}"></label></div><div class="pp-griglia"></div><h3>Laboratori</h3><div class="pp-labs"></div></section>
  <section><h2>Le pagine</h2><ol class="li-pagine"></ol></section></div></div><div class="li-foglio" aria-hidden="true"></div>`;
  const $ = s => main.querySelector(s), [, w, h] = FORMATI[b.formato];
  const stile = document.getElementById('li-formato') || document.head.appendChild(Object.assign(document.createElement('style'), {id: 'li-formato'}));
  stile.textContent = `@page{size:${w}mm ${h}mm;margin:0}.pg{width:${w}mm;height:${h}mm;--k:${w / 220}}`;
  function griglia() {
    const q = bib.q.trim().toLowerCase(), S = (IND[bib.lez] || []).filter(x => !q || (x.h + x.p).toLowerCase().includes(q)), gia = new Set(b.voci.filter(v => v.t === 'slide').map(v => v.lez + v.n));
    $('.pp-griglia').innerHTML = S.map(x => { const p = x.pics && x.pics[0]; return `<button type="button" class="pp-slide${gia.has(bib.lez + x.n) ? ' dentro' : ''}" data-s="${x.n}">${p ? `<img src="${esc(mini(bib.lez, p[0]))}" alt="" loading="lazy">` : '<span class="pp-noimg pp-solotesto">solo testo</span>'}<span><small>${num(bib.lez, x.n)}</small>${esc(x.h)}</span></button>`; }).join('');
    $('.pp-labs').innerHTML = LAB.filter(l => l.lezione === bib.lez).map(l => `<button type="button" class="pp-lab" data-l="${esc(l.id)}"><b>${esc(l.titolo)}</b></button>`).join('') || '<p class="pp-vuoto">Nessun laboratorio per questa lezione.</p>';
  }
  function pagine() {
    $('.li-pagine').innerHTML = b.voci.map((v, i) => {
      const x = v.t === 'slide' ? slide(v) : null, l = v.t === 'lab' ? LAB.find(y => y.id === v.id) : null, L = x && x.pics && x.pics[0] ? licenza(v.lez, x.pics[0][0]) : null;
      return `<li class="${v.t}" data-i="${i}"><div class="li-mini"><div style="width:${w}mm;height:${h}mm">${pagina(v, b, i + 2) || '<p>Non più presente nel sito</p>'}</div></div>
      <div class="li-campi"><small>p. ${i + 2} · ${{capitolo: 'Capitolo', slide: x ? `${esc(lez(v.lez).titolo)}, slide ${num(v.lez, v.n)}` : 'Slide', lab: 'Laboratorio', disegno: 'Pagina da disegnare', nota: 'Appunti'}[v.t]}${L ? `<em class="${L.s}">${{si: 'Immagine: si può includere', riserva: 'Immagine: controlla la licenza', no: 'Immagine: fonte da verificare'}[L.s]}</em>` : ''}</small>
      ${v.t === 'lab' ? `<b>${esc(l ? l.titolo : v.id)}</b>` : `<input data-c="titolo" aria-label="Titolo" maxlength="300" value="${esc(v.titolo ?? (x ? x.h : ''))}" placeholder="Titolo">`}
      <textarea data-c="testo" aria-label="Testo" rows="${v.t === 'slide' || v.t === 'nota' ? 4 : 2}" placeholder="${v.t === 'disegno' ? 'Consegna: disegna il tuo sigillo…' : 'Testo'}">${esc(v.testo ?? (x ? x.p : l ? l.consegna || l.descrizione || '' : ''))}</textarea>
      <div class="pp-cmd"><button type="button" data-b="su" aria-label="Sposta su"${i ? '' : ' disabled'}>↑</button><button type="button" data-b="giu" aria-label="Sposta giù"${i < b.voci.length - 1 ? '' : ' disabled'}>↓</button>${v.t === 'capitolo' ? '<button type="button" data-b="csu">Capitolo ↑</button><button type="button" data-b="cgiu">Capitolo ↓</button>' : ''}<button type="button" data-b="via">Togli</button></div></div></li>`; }).join('') || '<li class="pp-vuoto">Tocca una slide per aggiungerla.</li>';
    scala();
  }
  function scala() { main.querySelectorAll('.li-mini').forEach(m => { m.firstElementChild.style.transform = `scale(${m.clientWidth / (w * 96 / 25.4)})`; }); }
  const cambia = () => { salva(); $('.li-controllo').hidden = true; };
  const aggiungi = async v => { b.voci.push(v); if (v.lez) await registro([v.lez]); cambia(); pagine(); griglia(); const u = $('.li-pagine').lastElementChild; if (u && innerWidth > 900) u.scrollIntoView({block: 'nearest'}); };
  /* un capitolo porta con sé le sue pagine, fino al capitolo seguente */
  function capitolo(i, su) {
    const fine = j => { let k = j + 1; while (k < b.voci.length && b.voci[k].t !== 'capitolo') k++; return k; }, B = b.voci.splice(i, fine(i) - i);
    if (su) { let j = i - 1; while (j > 0 && b.voci[j].t !== 'capitolo') j--; b.voci.splice(Math.max(0, j), 0, ...B); } else b.voci.splice(i < b.voci.length ? fine(i) : i, 0, ...B);
  }
  function controllo() {
    const I = immagini(b), no = I.filter(o => o.L.s === 'no'), ris = I.filter(o => o.L.s === 'riserva'), c = $('.li-controllo'); c.hidden = false;
    c.innerHTML = `<h2>Prima del PDF</h2><p>${b.voci.length + 2} pagine in formato ${FORMATI[b.formato][0]}, con copertina e crediti. ${I.length} ${I.length === 1 ? 'immagine' : 'immagini'}: ${I.length - no.length - ris.length} si possono includere${ris.length ? `, ${ris.length} con licenza da rispettare` : ''}${no.length ? `, ${no.length} con fonte da verificare` : ''}.</p>
    ${ris.length ? `<ul>${ris.map(o => `<li>p. ${o.i + 2}: ${esc(credito(o.f, o.L))}</li>`).join('')}</ul>` : ''}
    ${no.length ? `<ul class="li-dubbie">${no.map(o => `<li><img src="${esc(mini(o.v.lez, o.f))}" alt="">p. ${o.i + 2}: ${esc(o.d || o.v.h)}</li>`).join('')}</ul><div class="pp-durate"><label><input type="radio" name="senza" value="1"${b.senza ? ' checked' : ''}> Toglile dal PDF e lascia un riquadro vuoto</label><label><input type="radio" name="senza" value="0"${b.senza ? '' : ' checked'}> Tienile: il libro resta in classe</label></div>` : ''}
    <div class="pp-barra"><button type="button" class="primo" data-a="stampa">Apri la stampa</button></div><p class="pp-nota">Nella finestra di stampa scegli «Salva come PDF», margini «Nessuno» e il formato proposto. Per diffondere il libro fuori dalla classe usa solo immagini che si possono includere.</p>`;
    c.scrollIntoView({block: 'start'});
  }
  main.onclick = async e => {
    const t = e.target.closest('button'); if (!t) return; const q = t.dataset, li = t.closest('[data-i]'), i = li ? +li.dataset.i : -1;
    if (q.s) { const x = IND[bib.lez][+q.s - 1]; await aggiungi({t: 'slide', lez: bib.lez, n: x.n, h: x.h}); }
    else if (q.l) await aggiungi({t: 'lab', id: q.l});
    else if (q.n) await aggiungi({t: q.n, titolo: {capitolo: 'Nuovo capitolo', disegno: 'Disegna qui', nota: 'Appunti'}[q.n], testo: ''});
    else if (q.a === 'pdf') { await registro(b.voci.filter(v => v.lez).map(v => v.lez)); if (!b.voci.length) return avviso('Aggiungi almeno una pagina.'); controllo(); }
    else if (q.a === 'stampa') { const f = $('.li-foglio'); f.innerHTML = libro(b); await Promise.all([...f.querySelectorAll('img')].map(m => m.decode().catch(() => {}))); print(); }
    else if (q.b) {
      if (q.b === 'via') b.voci.splice(i, 1); else if (q.b === 'csu' || q.b === 'cgiu') capitolo(i, q.b === 'csu'); else b.voci.splice(q.b === 'su' ? i - 1 : i + 1, 0, b.voci.splice(i, 1)[0]);
      cambia(); pagine(); griglia();
    }
  };
  let attesa = 0;
  main.oninput = e => {
    const t = e.target, li = t.closest('[data-i]');
    if (li && t.dataset.c) { b.voci[+li.dataset.i][t.dataset.c] = t.value; cambia(); clearTimeout(attesa); attesa = setTimeout(() => { li.querySelector('.li-mini>div').innerHTML = pagina(b.voci[+li.dataset.i], b, +li.dataset.i + 2); }, 400); }
    else if (t.name === 'titolo') { b.titolo = t.value.trim() || 'Il mio libro'; cambia(); } else if (t.name === 'sotto') { b.sotto = t.value; cambia(); }
    else if (t.name === 'bq') { bib.q = t.value; griglia(); } else if (t.name === 'senza') { b.senza = +t.value; salva(); }
  };
  main.onchange = e => { if (e.target.name === 'formato') { b.formato = e.target.value; salva(); modifica(b); } else if (e.target.name === 'blez') { bib.lez = e.target.value; griglia(); } };
  registro(b.voci.filter(v => v.lez).map(v => v.lez)).then(pagine); griglia(); onresize = scala;
}
function mostra() { main.onclick = main.oninput = main.onchange = null; const b = DB.find(x => x.id === location.hash.slice(1)); if (b) modifica(b); else elenco(); }
main.innerHTML = '<p class="pp-intro">Caricamento…</p>';
fetch('/dati/indice.json?v=45d086da').then(r => r.json()).then(i => { IND = i; mostra(); addEventListener('hashchange', () => { mostra(); scrollTo(0, 0); }); })
  .catch(() => { main.innerHTML = '<p class="pp-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
})();

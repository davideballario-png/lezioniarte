/* Registro delle lezioni (solo docente): per ogni sezione, le slide fatte, quelle saltate, da dove ripartire, i laboratori e una nota.
   Indirizzo: # elenco delle sezioni, #1A le lezioni della sezione, #1A/sumeri le slide della lezione.
   Dati: dati/registro.js (REGISTRO). Il segnalibro e le slide viste sono proposte: le conferma il docente.
   Si nominano solo le sezioni, mai gli alunni. */
(() => {
'use strict';
const main = document.querySelector('main'), A = window.ARTE, R = window.REGISTRO;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEZ = (window.LEZIONI || []).filter(l => l && l.cartella && /^lezioni\//.test(l.cartella)), LAB = (window.LABORATORI || []).filter(l => l && l.id);
const lez = id => LEZ.find(l => l.id === id);
const mini = (id, f) => '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f);
const num = (id, n) => window.numSlide ? window.numSlide(id, n) : n;
const apri = (sez, id, n) => { const u = window.INDIRIZZO_SLIDE(lez(id), n), h = u.indexOf('#'); return u.slice(0, h) + '?gruppo=' + sez + u.slice(h); };
const giorno = q => { const [a, m, g] = String(q).split('-').map(Number); return g ? new Date(a, m - 1, g).toLocaleDateString('it-IT', {day: 'numeric', month: 'long'}) : ''; };
if (A && A.studente()) { main.innerHTML = '<h1 class="pp-h1">Registro delle lezioni</h1><p class="pp-intro">È uno strumento del docente. Si usa in modalità Docente, da scegliere negli strumenti.</p>'; return; }

let IND = {}, tutte = {}, filtro = '';
const lezioniDi = sez => { const c = A.classeDi(sez); return LEZ.filter(l => l.classe === c || (l.anche && l.anche[c]) || R.voce(sez, l.id)); };
const conta = (sez, id) => { const v = R.voce(sez, id), t = (IND[id] || []).length; let f = 0, s = 0; if (v) for (const x of Object.values(v.s)) x[0] === 'f' ? f++ : s++; return {f, s, t}; };
/* da dove si ricomincia: scelta del docente, altrimenti la prima slide non fatta dopo l'ultima fatta, altrimenti il segnalibro */
function punto(sez, id) {
  const v = R.voce(sez, id), t = (IND[id] || []).length;
  if (v && v.riparti && v.riparti <= t) return v.riparti;
  const F = R.fatte(sez, id); if (F.length) { const n = F[F.length - 1] + 1; return n <= t ? n : 0; }
  const s = R.segnalibro(sez); return s && s.id === id && s.n <= t ? s.n : 0;
}
let tAvviso; function avviso(t) {
  let el = document.querySelector('.pp-avviso'); if (!el) { el = document.createElement('p'); el.className = 'pp-avviso'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.hidden = false; clearTimeout(tAvviso); tAvviso = setTimeout(() => { el.hidden = true; }, 5000);
}
const barra = (sez, id) => { const c = conta(sez, id); return `<span class="rg-barra" role="img" aria-label="${c.f} fatte e ${c.s} saltate su ${c.t}"><i style="width:${c.t ? c.f / c.t * 100 : 0}%"></i><i class="s" style="width:${c.t ? c.s / c.t * 100 : 0}%"></i></span>`; };
const sezioni = sel => `<nav class="rg-sez" aria-label="Sezioni">${A.sezioni.map(s => `<a href="#${s}"${s === sel ? ' aria-current="page"' : ''}>${s}</a>`).join('')}</nav>`;

function elenco() {
  document.title = 'Registro delle lezioni · Lezioni di arte';
  main.innerHTML = `<h1 class="pp-h1">Registro delle lezioni</h1>
  <p class="pp-intro">Ogni classe riparte dal suo punto. Scegli una sezione, conferma le slide fatte, segna quelle saltate.</p>
  <ul class="rg-classi">${A.sezioni.map(s => {
    const D = lezioniDi(s).filter(l => conta(s, l.id).f || (R.voce(s, l.id) || {}).nota || (R.voce(s, l.id) || {}).riparti), seg = R.segnalibro(s);
    const ult = D.sort((a, b) => R.voce(s, b.id).quando.localeCompare(R.voce(s, a.id).quando))[0], id = ult ? ult.id : seg && lez(seg.id) ? seg.id : '', n = id ? punto(s, id) : 0;
    return `<li><a class="rg-nome" href="#${s}">${s}</a>${id ? `<div><b>${esc(lez(id).titolo)}</b><small>${ult ? `aggiornato il ${giorno(R.voce(s, id).quando)}` : 'segnalibro da confermare'}</small>${barra(s, id)}${(R.voce(s, id) || {}).nota ? `<p>${esc(R.voce(s, id).nota)}</p>` : ''}</div>
      <span class="pp-cmd">${n ? `<a class="primo" href="${esc(apri(s, id, n))}">Riparti dalla ${num(id, n)}</a>` : ''}<a href="#${s}/${id}">Slide</a></span>` : '<div><small>Ancora niente nel registro.</small></div>'}</li>`; }).join('')}</ul>
  <div class="pp-barra"><button type="button" data-a="esporta">Esporta una copia</button><button type="button" data-a="importa">Importa…</button><input type="file" accept=".json,application/json" hidden></div>
  <p class="pp-nota">Il registro resta su questo dispositivo e parla solo di sezioni: non scrivere nomi di alunni nelle note. Per usarlo su un altro computer esporta una copia e importala là.</p>`;
}
function classe(sez) {
  document.title = sez + ' · Registro · Lezioni di arte';
  main.innerHTML = `<p class="pp-torna"><a href="#">← Tutte le sezioni</a></p>${sezioni(sez)}<h1 class="pp-h1">${sez}</h1>
  <ul class="rg-lez">${lezioniDi(sez).map(l => { const c = conta(sez, l.id), v = R.voce(sez, l.id), n = punto(sez, l.id); return `<li><a class="rg-foto" href="#${sez}/${l.id}"><img loading="lazy" src="${window.VOLTO(l.id)}" alt=""></a><div><a class="rg-tit" href="#${sez}/${l.id}">${esc(l.titolo)}</a><small>${c.f ? c.f + ' fatte' + (c.s ? ', ' + c.s + ' saltate' : '') + ' su ' + c.t : c.t + ' slide'}</small>${barra(sez, l.id)}${v && v.nota ? `<p>${esc(v.nota)}</p>` : ''}</div>${n ? `<a class="rg-via" href="${esc(apri(sez, l.id, n))}">Riparti dalla ${num(l.id, n)}</a>` : `<a class="rg-via" href="${esc(apri(sez, l.id, 1))}">Comincia</a>`}</li>`; }).join('')}</ul>
  <div class="pp-barra"><a href="/verifica/#${sez}">Prepara una verifica sulle slide fatte</a></div>`;
}
function lezione(sez, id) {
  const l = lez(id), E = IND[id] || [], cambia = fn => { if (!R.cambia(sez, id, fn)) avviso('Salvataggio non riuscito: la memoria di questo dispositivo è piena.'); };
  document.title = sez + ', ' + l.titolo + ' · Registro · Lezioni di arte';
  const labs = LAB.filter(x => x.lezione === id), seg = R.segnalibro(sez), viste = R.viste(sez, id);
  const capitoli = []; E.forEach((x, i) => { const u = capitoli[capitoli.length - 1]; if (u && u.ch === x.ch) u.v.push(i + 1); else capitoli.push({ch: x.ch, v: [i + 1]}); });
  main.innerHTML = `<p class="pp-torna"><a href="#${sez}">← ${sez}</a></p>${sezioni(sez)}<h1 class="pp-h1">${esc(l.titolo)}, ${sez}</h1>
  <div class="rg-testa"><p class="rg-stato"></p>${barra(sez, id)}</div>
  <p class="rg-proposta" hidden></p>
  <div class="rg-legenda"><span class="f">Fatta</span><span class="s">Saltata</span><span>Da fare</span><em>Tocca una slide per cambiare.</em></div>
  ${capitoli.map((c, k) => `<section class="rg-cap"><header><h2>${esc(c.ch || 'Slide')}</h2><button type="button" data-cap="${k}">Tutto fatto</button></header><ul>${c.v.map(n => { const x = E[n - 1], im = x.pics && x.pics[0]; return `<li data-n="${n}"><button type="button" class="rg-sl">${im ? `<img src="${esc(mini(id, im[0]))}" alt="" loading="lazy" decoding="async">` : '<i></i>'}<span><small>${num(id, n)}</small> ${esc(x.h)}</span></button><button type="button" class="rg-qui" aria-label="Riparti dalla slide ${num(id, n)}">Riparti qui</button></li>`; }).join('')}</ul></section>`).join('')}
  ${labs.length ? `<section class="pp-blocco"><h2>Laboratori</h2><div class="rg-labs">${labs.map(x => `<label><input type="checkbox" value="${esc(x.id)}"> ${esc(x.titolo)}</label>`).join('')}</div></section>` : ''}
  <section class="pp-blocco"><h2>Nota per la prossima volta</h2><textarea class="rg-nota" rows="3" maxlength="2000" aria-label="Nota per la prossima volta" placeholder="Il confronto tra i sigilli è finito: provare con l’argilla."></textarea></section>
  <div class="pp-barra rg-fine"><a class="primo" data-riparti href="#">Riparti</a><a href="/verifica/#${sez}/${id}">Prepara una verifica</a><button type="button" data-svuota>Svuota il registro di questa lezione</button></div>`;
  const $ = s => main.querySelector(s);
  function segna() {
    const v = R.voce(sez, id) || {s: {}, lab: {}}, c = conta(sez, id), p = punto(sez, id);
    main.querySelectorAll('.rg-cap li').forEach(li => { const n = +li.dataset.n, st = (v.s[n] || [''])[0]; li.className = (st || 'da') + (n === p ? ' qui' : ''); li.firstElementChild.setAttribute('aria-label', `Slide ${num(id, n)}, ${E[n - 1].h}: ${st === 'f' ? 'fatta' : st === 's' ? 'saltata' : 'da fare'}`); });
    main.querySelectorAll('[data-cap]').forEach(b => { const x = capitoli[+b.dataset.cap].v; b.textContent = x.every(n => (v.s[n] || [])[0] === 'f') ? 'Togli' : 'Tutto fatto'; });
    $('.rg-stato').textContent = `${c.f} fatte, ${c.s} saltate, ${c.t - c.f - c.s} da fare`;
    $('.rg-testa .rg-barra').outerHTML = barra(sez, id);
    $('[data-riparti]').hidden = !p; if (p) { $('[data-riparti]').href = apri(sez, id, p); $('[data-riparti]').textContent = 'Riparti dalla ' + num(id, p); }
    /* proposta: dal segnalibro e dalle slide rimaste sullo schermo */
    const nuove = viste.filter(n => n <= E.length && !v.s[n]), q = $('.rg-proposta'), arrivo = seg && seg.id === id && seg.n <= E.length ? seg.n : 0;
    q.hidden = !nuove.length && !(arrivo > 1 && !v.s[arrivo]);
    if (!q.hidden) q.innerHTML = nuove.length ? `<span>Con la ${sez} ${nuove.length === 1 ? 'è stata mostrata una slide' : 'sono state mostrate ' + nuove.length + ' slide'} non ancora nel registro${arrivo ? ', fino alla ' + num(id, arrivo) : ''}.</span> <button type="button" class="primo" data-viste>Conferma: sono fatte</button>`
      : `<span>Il segnalibro della ${sez} è alla slide ${num(id, arrivo)}.</span> <button type="button" class="primo" data-fino="${arrivo}">Segna fatte fino alla ${num(id, arrivo)}</button>`;
  }
  const metti = (v, n, st) => { if (st) v.s[n] = [st, E[n - 1].h]; else delete v.s[n]; };
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const li = b.closest('.rg-cap li'), n = li ? +li.dataset.n : 0;
    if (b.classList.contains('rg-sl')) cambia(v => { const st = (v.s[n] || [''])[0]; metti(v, n, {'': 'f', f: 's', s: ''}[st]); });
    else if (b.classList.contains('rg-qui')) cambia(v => { v.riparti = v.riparti === n ? 0 : n; });
    else if (b.dataset.cap) cambia(v => { const x = capitoli[+b.dataset.cap].v, si = !x.every(k => (v.s[k] || [])[0] === 'f'); x.forEach(k => metti(v, k, si ? 'f' : '')); });
    else if ('viste' in b.dataset) cambia(v => {   // le slide viste sono fatte; una o poche slide mai mostrate in mezzo (fino a cinque) risultano saltate
      const M = viste.filter(k => k <= E.length).sort((x, y) => x - y); M.forEach((k, i) => { if (!v.s[k]) metti(v, k, 'f'); const p = M[i - 1]; if (p && k - p > 1 && k - p <= 6) for (let j = p + 1; j < k; j++) if (!v.s[j]) metti(v, j, 's'); }); v.riparti = 0; });
    else if (b.dataset.fino) cambia(v => { for (let k = 1; k <= +b.dataset.fino; k++) if (!v.s[k]) metti(v, k, 'f'); v.riparti = 0; });
    else if ('svuota' in b.dataset) { if (!confirm(`Svuotare il registro di «${l.titolo}» per la ${sez}?`)) return; delete R.dati.sezioni[sez][id]; R.salva(); lezione(sez, id); return; }
    segna();
  };
  const v = R.voce(sez, id); if (v) { $('.rg-nota').value = v.nota; main.querySelectorAll('.rg-labs input').forEach(i => { i.checked = !!v.lab[i.value]; }); }
  $('.rg-nota').oninput = e => cambia(v => { v.nota = e.target.value.trim(); });
  main.querySelectorAll('.rg-labs input').forEach(i => { i.onchange = () => { cambia(v => { if (i.checked) v.lab[i.value] = 1; else delete v.lab[i.value]; }); }; });
  segna();
}
function comuni() {
  main.onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    if (b.dataset.a === 'importa') main.querySelector('input[type=file]').click();
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(R.esporta(), null, 1)], {type: 'application/json'})); a.download = 'registro-lezioni-' + new Date().toLocaleDateString('sv-SE') + '.json'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  };
  const f = main.querySelector('input[type=file]'); if (f) f.onchange = async () => {
    let q = -1; try { q = R.importa(JSON.parse(await f.files[0].text())); } catch (e) {}
    if (q >= 0) { R.riallinea(IND); mostra(); } avviso(q < 0 ? 'Il file non è una copia del registro.' : q ? 'Lezioni aggiornate: ' + q + '.' : 'Il registro era già aggiornato.');
  };
}
function mostra() {
  const [sez, id] = decodeURIComponent(location.hash.slice(1)).split('/');
  if (A.sezioni.includes(sez)) { if (id && lez(id)) lezione(sez, id); else { classe(sez); comuni(); } } else { elenco(); comuni(); }
}
main.innerHTML = '<p class="pp-intro">Caricamento…</p>';
fetch('/dati/indice.json?v=45d086da').then(r => r.json()).then(i => { IND = i; R.riallinea(IND); mostra(); addEventListener('hashchange', () => { mostra(); scrollTo(0, 0); }); })
  .catch(() => { main.innerHTML = '<p class="pp-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
})();

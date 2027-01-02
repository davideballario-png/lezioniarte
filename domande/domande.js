/* Le grandi domande: griglia delle domande, percorso visivo (#<id>), visione a tutto schermo (#<id>/<tappa>)
   ed elenco dei contenuti da verificare (#da-verificare, solo docente). Dati: dati/domande.js.
   Le immagini vengono prima: il testo è breve, piccolo e, nella visione, compare solo a richiesta (tasto T). */
(() => {
'use strict';
const main = document.querySelector('main');
const GD = window.GRANDI_DOMANDE || [], EP = window.OPERAZIONI_EPOCHE || [];
const CN = window.COME_NOI || [];
const LEZ = window.LEZIONI || [], LAB = window.LABORATORI || [];
const A = window.ARTE;
const studente = () => !!(A && A.studente());
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lez = id => LEZ.find(l => l.id === id);
const titoloLez = id => (lez(id) || {}).titolo || id;
const urlSlide = (id, n) => { const l = lez(id); return l && window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/lezioni/' + id + '/#slide-' + n; };
const img = (id, f) => '/lezioni/' + id + '/' + f;
const mini = (id, f) => '/lezioni/' + id + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(f) ? 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp') : f);
const epocaDi = t => t.epoca || (EP.find(e => e.lezioni.includes(t.lez)) || {}).id || '';
const nomeEpoca = id => (EP.find(e => e.id === id) || {}).nome || '';
const ridotto = matchMedia('(prefers-reduced-motion: reduce)');

let IND = {};
const slide = r => (IND[r.lez] || [])[r.n - 1] || null;
const foto = r => { const s = slide(r); return s && s.pics && s.pics[r.j || 0] ? s.pics[r.j || 0] : null; };
// La stessa opera può comparire in più domande: ogni tappa dice dove.
const altrove = (d, t) => GD.filter(x => x !== d && x.stato === 'completo' && x.tappe.some(y => y.lez === t.lez && y.n === t.n));
/* Filtro per classe: restano le opere delle lezioni di quella classe (anche in ripasso). */
const CLASSI = [['', 'Tutte le classi'], ['prima', 'Prima'], ['seconda', 'Seconda'], ['terza', 'Terza']];
let classe = '';
try { classe = sessionStorage.getItem('gd-classe') || ''; } catch (e) {}
if (!CLASSI.some(c => c[0] === classe)) classe = '';
const dellaClasse = id => { const l = lez(id); return !classe || !l || l.classe === classe || !!(l.anche && l.anche[classe]); };
const tappeDi = d => d.tappe.filter(t => foto(t) && dellaClasse(t.lez));
const confrontiDi = d => (d.confronti || []).filter(c => foto(c.a) && foto(c.b) && dellaClasse(c.a.lez) && dellaClasse(c.b.lez));
/* Le schermate della visione, in ordine: opere, confronti, una domanda alla volta, chiusura. */
const schermate = d => [...tappeDi(d).map(t => ({t})), ...confrontiDi(d).map(c => ({c})), ...(d.spunti || []).map(q => ({q})), {}];
const didascalia = r => { const s = slide(r), p = foto(r); return (p && p[1]) || (s ? s.h : ''); };

/* ---------- griglia ---------- */
function griglia() {
  document.title = 'Le grandi domande · Lezioni di arte';
  const pronte = GD.filter(d => d.stato === 'completo'), poi = GD.filter(d => d.stato !== 'completo');
  main.innerHTML = `<header class="gd-testa"><h1>Le grandi domande</h1>
    <p>Domande che attraversano epoche e culture. Nessuna ha una sola risposta: si guardano le opere, si confrontano, si discute.${CN.length ? ' <a href="#come-noi">Persone come noi</a>' : ''}</p></header>
    <ul class="gd-griglia">${pronte.map(d => {
      const t = d.tappe.filter(foto), cop = t[0];
      return `<li class="gd-pronta"><a class="fotonome" href="#${esc(d.id)}">
        <span class="gd-mosaico">${t.slice(0, 4).map(x => `<img src="${esc(mini(x.lez, foto(x)[0]))}" alt="" loading="lazy" decoding="async">`).join('')}</span>
        <span><b>${esc(d.domanda)}</b><small>${d.tappe.length} immagini · ${new Set(d.tappe.map(epocaDi)).size} epoche</small></span></a></li>`;
    }).join('')}</ul>
    ${CN.length ? `<section id="come-noi" class="gd-noi"><h2>Persone come noi</h2>
    <p>Dalle opere del passato, i problemi umani che incontriamo ogni giorno.</p>
    <ul class="gd-griglia">${CN.map(u => `<li class="gd-pronta"><a class="fotonome" href="/come-noi/${esc(u.id)}.html">
        <span class="gd-mosaico una"><img src="${esc(u.img)}" alt="" loading="lazy" decoding="async"></span>
        <span><b>${esc(u.domanda)}</b><small>${esc(u.opera)}</small></span></a></li>`).join('')}</ul></section>` : ''}
    ${poi.length ? `<h2 class="gd-sotto">In preparazione</h2>
    <ul class="gd-attese">${poi.map(d => `<li>${esc(d.domanda)}</li>`).join('')}</ul>` : ''}
    <p class="gd-piede">Le opere vengono da culture e religioni diverse: si osservano come testimonianze del loro tempo.${studente() ? '' : ' · <a href="#da-verificare">Contenuti da verificare</a> (per il docente)'}</p>`;
}

/* ---------- percorso ---------- */
function percorso(d) {
  document.title = d.domanda + ' · Le grandi domande · Lezioni di arte';
  const doc = !studente();
  if (d.stato !== 'completo') {
    main.innerHTML = `<nav class="gd-briciole"><a href="#">← Tutte le domande</a></nav><h1 class="gd-h1">${esc(d.domanda)}</h1>
      <p class="gd-intro">Questo percorso è in preparazione.${doc && (d.lezioni || []).length ? ' Lezioni da cui partire: ' + d.lezioni.map(l => `<a href="/${esc((lez(l) || {}).cartella || 'lezioni/' + l + '/')}">${esc(titoloLez(l))}</a>`).join(', ') + '.' : ''}</p>`;
    return;
  }
  const tappe = tappeDi(d), conf = confrontiDi(d);
  const labs = (d.laboratori || []).map(r => ({r, l: LAB.find(x => x.id === r.id)})).filter(v => v.l);
  main.innerHTML = `<nav class="gd-briciole"><a href="#">← Tutte le domande</a></nav>
  <header class="gd-apertura">
    <h1>${esc(d.domanda)}</h1>
    ${d.soglia ? `<p>${esc(d.soglia)}</p>` : ''}
    <a class="gd-guarda" href="#${esc(d.id)}/1">Guarda il percorso <span aria-hidden="true">→</span></a>
  </header>
  <div class="gd-barra"><div class="gd-classi" role="group" aria-label="Opere della classe">${CLASSI.map(([c, n]) => {
      const q = c ? d.tappe.filter(t => { const l = lez(t.lez); return l && (l.classe === c || (l.anche && l.anche[c])); }).length : d.tappe.length;
      return `<button type="button" data-classe="${c}" aria-pressed="${c === classe}"${q ? '' : ' disabled'}>${n} <small>${q}</small></button>`; }).join('')}</div>
    <a href="#${esc(d.id)}/${tappe.length + conf.length + 1}">Apri la discussione</a>
    ${doc ? `<a href="/prepara/#domanda/${esc(d.id)}">Porta in «Prepara lezione»</a>` : ''}</div>
  <ol class="gd-linea" aria-label="Le opere nel tempo">${EP.map(e => {
      const q = tappe.map((t, i) => [t, i]).filter(([t]) => epocaDi(t) === e.id);
      return `<li${q.length ? '' : ' class="vuota"'}><b>${esc(e.nome)}</b><span>${q.map(([t, i]) => `<a href="#${esc(d.id)}/${i + 1}" title="${esc(didascalia(t))}" aria-label="${esc(didascalia(t))}"><img src="${esc(mini(t.lez, foto(t)[0]))}" alt="" loading="lazy" decoding="async"></a>`).join('')}</span></li>`; }).join('')}</ol>
  <ol class="gd-tappe">${tappe.map((t, i) => `<li${t.verifica && doc ? ' class="dubbio"' : ''}>
    <a class="gd-foto" href="#${esc(d.id)}/${i + 1}" aria-label="Guarda a tutto schermo: ${esc(didascalia(t))}"><img src="${esc(img(t.lez, foto(t)[0]))}" alt="${esc(didascalia(t))}" loading="lazy" decoding="async"></a>
    <p class="gd-dida"><span>${esc(nomeEpoca(epocaDi(t)))}</span> ${esc(didascalia(t))}</p>
    <p class="gd-cita">«${esc(t.frase)}» <a href="${esc(urlSlide(t.lez, t.n))}">${esc(titoloLez(t.lez))}, slide ${numSlide(t.lez, t.n)}</a></p>
    ${altrove(d, t).length ? `<p class="gd-anche">Anche in: ${altrove(d, t).map(x => `<a href="#${esc(x.id)}">${esc(x.domanda)}</a>`).join(' · ')}</p>` : ''}
    ${t.verifica && doc ? `<p class="gd-nota">Da verificare: ${esc(t.verifica)}</p>` : ''}</li>`).join('')}</ol>
  ${conf.length ? `<section><h2>Guardare insieme</h2><ul class="gd-confronti">${conf.map((c, i) => `<li>
    <a href="#${esc(d.id)}/${tappe.length + i + 1}" class="gd-grande" aria-label="Confronto a tutto schermo"><span>${[c.a, c.b].map(x => `<img src="${esc(mini(x.lez, foto(x)[0]))}" alt="${esc(didascalia(x))}" loading="lazy">`).join('')}</span></a>
    <a href="/studio/#confronto/${[c.a.lez, c.a.n, c.a.j || 0, c.b.lez, c.b.n, c.b.j || 0].map(encodeURIComponent).join('/')}">
    <b>${esc(c.guida)}</b><small>Apri in «Confronta opere» · ${esc(nomeEpoca(epocaDi(c.a)))} e ${esc(nomeEpoca(epocaDi(c.b)))}</small></a></li>`).join('')}</ul></section>` : ''}
  ${(d.spunti || []).length ? `<section class="gd-spunti"><h2>Per discutere</h2><ul>${d.spunti.map((s, i) => `<li><a href="#${esc(d.id)}/${tappe.length + conf.length + i + 1}">${esc(s)}</a></li>`).join('')}</ul></section>` : ''}
  ${labs.length ? `<section><h2>Laboratori</h2><ul class="gd-labs">${labs.map(({r, l}) => `<li${r.verifica && doc ? ' class="dubbio"' : ''}><a href="/laboratori/#${esc(l.id)}">
    ${l.anteprima ? `<img src="/${esc(String(l.anteprima).replace(/^\//, ''))}" alt="" loading="lazy">` : '<span></span>'}<b>${esc(l.titolo)}</b></a>
    ${r.verifica && doc ? `<p class="gd-nota">Da verificare: ${esc(r.verifica)}</p>` : ''}</li>`).join('')}</ul></section>` : ''}
  ${(() => { const k = GD.indexOf(d), x = [1, 2, 3].map(q => GD[(k + q) % GD.length]).filter(y => y !== d && y.stato === 'completo');
    return `<section class="gd-altre"><h2>Altre domande</h2><p>${x.map(y => `<a href="#${esc(y.id)}">${esc(y.domanda)}</a>`).join('')}</p></section>`; })()}`;
  main.querySelector('.gd-classi').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    classe = b.dataset.classe; try { sessionStorage.setItem('gd-classe', classe); } catch (x) {}
    percorso(d);
    const n = main.querySelector('.gd-classi [aria-pressed=true]'); if (n) n.focus({preventScroll: true});
  };
}

/* ---------- visione a tutto schermo: una tappa alla volta ---------- */
let vis = null;
function visione(d, k) {
  const S = schermate(d), fine = S.length, tappe = tappeDi(d), nc = confrontiDi(d).length;
  k = Math.min(Math.max(1, k), fine);
  if (!vis) {
    vis = document.createElement('div');
    vis.className = 'gd-vis'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true');
    document.body.append(vis);
    document.documentElement.classList.add('gd-aperta');
  }
  vis.setAttribute('aria-label', d.domanda);
  const {t, c, q} = S[k - 1];
  const testo = vis.classList.contains('testo');
  vis.innerHTML = `<p class="gd-vis-q">${esc(d.domanda)}</p>
    <a class="gd-vis-chiudi" href="#${esc(d.id)}" aria-label="Chiudi">✕</a>
    ${t ? `<figure><img src="${esc(img(t.lez, foto(t)[0]))}" alt="${esc(didascalia(t))}">
      <figcaption><span>${esc(nomeEpoca(epocaDi(t)))}</span> ${esc(didascalia(t))}
      <q${testo ? '' : ' hidden'}>${esc(t.frase)}</q></figcaption></figure>`
    : c ? `<div class="gd-vis-due"><h2>${esc(c.guida)}</h2>${[c.a, c.b].map(x => `<figure><img src="${esc(img(x.lez, foto(x)[0]))}" alt="${esc(didascalia(x))}">
      <figcaption><span>${esc(nomeEpoca(epocaDi(d.tappe.find(y => y.lez === x.lez && y.n === x.n) || x)))}</span> ${esc(didascalia(x))}</figcaption></figure>`).join('')}</div>`
    : q ? `<div class="gd-vis-una"><h2>${esc(q)}</h2><span class="gd-vis-mini">${tappe.map((x, i) => `<a href="#${esc(d.id)}/${i + 1}" aria-label="${esc(didascalia(x))}"><img src="${esc(mini(x.lez, foto(x)[0]))}" alt=""></a>`).join('')}</span></div>`
    : `<div class="gd-vis-una fine"><h2>${esc(d.domanda)}</h2><span class="gd-vis-mini">${tappe.map((x, i) => `<a href="#${esc(d.id)}/${i + 1}" aria-label="${esc(didascalia(x))}"><img src="${esc(mini(x.lez, foto(x)[0]))}" alt=""></a>`).join('')}</span></div>`}
    <div class="gd-vis-cmd">
      <a href="#${esc(d.id)}/${k - 1}" class="gd-vis-prec${k > 1 ? '' : ' spento'}" aria-label="Immagine precedente"${k > 1 ? '' : ' aria-disabled="true" tabindex="-1"'}>←</a>
      <span aria-live="polite">${k} / ${fine}</span>
      <button type="button" class="gd-vis-testo" aria-pressed="${testo}" title="Mostra o nascondi il testo (T)"${t ? '' : ' hidden'}>Testo</button>
      <a href="#${esc(d.id)}/${k + 1}" class="gd-vis-succ${k < fine ? '' : ' spento'}" aria-label="Immagine seguente"${k < fine ? '' : ' aria-disabled="true" tabindex="-1"'}>→</a>
      <nav class="gd-vis-parti" aria-label="Parti del percorso">${[['Opere', 1, tappe.length], ['Confronti', tappe.length + 1, nc], ['Discussione', tappe.length + nc + 1, (d.spunti || []).length]].filter(x => x[2])
        .map(([n, da, q]) => `<a href="#${esc(d.id)}/${da}"${k >= da && k < da + q ? ' aria-current="step"' : ''}>${n}</a>`).join('')}</nav>
    </div>`;
  const b = vis.querySelector('.gd-vis-testo');
  if (b) b.onclick = () => { vis.classList.toggle('testo'); const q = vis.querySelector('q'); if (q) q.hidden = !vis.classList.contains('testo'); b.setAttribute('aria-pressed', String(vis.classList.contains('testo'))); };
  vis.querySelectorAll('.spento').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  // precarica la seguente
  const v = S[k] || {}; [v.t, v.c && v.c.a, v.c && v.c.b].filter(Boolean).forEach(x => { new Image().src = img(x.lez, foto(x)[0]); });
  if (!ridotto.matches) { const f = vis.querySelector('.gd-vis-due, .gd-vis-una, figure'); if (f && f.animate) f.animate([{opacity: 0}, {opacity: 1}], {duration: 220, easing: 'ease-out'}); }
  (vis.querySelector('.gd-vis-succ:not(.spento)') || vis.querySelector('.gd-vis-chiudi')).focus({preventScroll: true});
}
function chiudiVisione() { if (vis) { vis.remove(); vis = null; document.documentElement.classList.remove('gd-aperta'); } }
addEventListener('keydown', e => {
  if (!vis || e.ctrlKey || e.altKey || e.metaKey) return;
  const v = (sel) => { const a = vis.querySelector(sel); if (a && !a.classList.contains('spento')) location.hash = a.getAttribute('href'); };
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); v('.gd-vis-succ'); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); v('.gd-vis-prec'); }
  else if (e.key === 'Escape') { e.preventDefault(); v('.gd-vis-chiudi'); }
  else if (e.key === 't' || e.key === 'T') { const b = vis.querySelector('.gd-vis-testo'); if (b && !b.hidden) b.click(); }
});
// scorrimento col dito
let x0 = null;
addEventListener('pointerdown', e => { x0 = vis && e.isPrimary && e.target.closest && !e.target.closest('a,button') ? [e.clientX, e.clientY] : null; });
addEventListener('pointerup', e => {
  if (!vis || !x0) return;
  const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { const a = vis.querySelector(dx < 0 ? '.gd-vis-succ' : '.gd-vis-prec'); if (a && !a.classList.contains('spento')) location.hash = a.getAttribute('href'); }
});

/* ---------- da verificare (solo docente) ---------- */
function daVerificare() {
  document.title = 'Da verificare · Le grandi domande · Lezioni di arte';
  const voci = GD.flatMap(d => [...d.tappe.filter(t => t.verifica).map(t => `<li><b>${esc(d.domanda)}</b> · <a href="${esc(urlSlide(t.lez, t.n))}">${esc(titoloLez(t.lez))}, slide ${numSlide(t.lez, t.n)}</a>: ${esc(t.verifica)}</li>`),
    ...(d.laboratori || []).filter(r => r.verifica).map(r => `<li><b>${esc(d.domanda)}</b> · laboratorio <a href="/laboratori/#${esc(r.id)}">${esc((LAB.find(l => l.id === r.id) || {}).titolo || r.id)}</a>: ${esc(r.verifica)}</li>`)]);
  const sito = GD.flatMap(d => d.tappe.filter(t => /da verificare/i.test(didascalia(t))).map(t => `<li><b>${esc(d.domanda)}</b> · <a href="${esc(urlSlide(t.lez, t.n))}">${esc(titoloLez(t.lez))}, slide ${numSlide(t.lez, t.n)}</a>: ${esc(didascalia(t))}</li>`));
  const completi = GD.filter(d => d.stato === 'completo');
  main.innerHTML = `<nav class="gd-briciole"><a href="#">← Tutte le domande</a></nav><h1 class="gd-h1">Contenuti da verificare</h1>
  <p class="gd-intro">Ogni tappa cita una frase già presente nella slide (controllata da <code>node verifiche/domande.mjs</code>). Qui ci sono i collegamenti interpretativi e i testi nuovi. Si correggono in <code>dati/domande.js</code>.</p>
  <section><h2>Collegamenti da controllare (${voci.length})</h2><ul class="gd-lista">${voci.join('')}</ul></section>
  ${sito.length ? `<section><h2>Didascalie già segnate «da verificare» nelle lezioni</h2><ul class="gd-lista">${sito.join('')}</ul></section>` : ''}
  <section><h2>Testi nuovi scritti per questa sezione</h2><p class="gd-fonte">Frasi d’ingresso, domande per i confronti e spunti: aperti, senza date né attribuzioni nuove, senza domande sulla vita privata. Da rileggere.</p><ul class="gd-lista">
    ${completi.map(d => `<li><b>${esc(d.domanda)}</b> ${esc(d.soglia || '')} <i>Confronti:</i> ${d.confronti.map(c => esc(c.guida)).join(' · ')} <i>Spunti:</i> ${d.spunti.map(esc).join(' · ')}</li>`).join('')}</ul></section>
  ${GD.length > completi.length ? `<section><h2>Percorsi in preparazione (${GD.length - completi.length})</h2><ul class="gd-lista">${GD.filter(d => d.stato !== 'completo').map(d => `<li>${esc(d.domanda)}${(d.lezioni || []).length ? ' · lezioni da cui partire: ' + d.lezioni.map(l => esc(titoloLez(l))).join(', ') : ''}</li>`).join('')}</ul></section>` : ''}`;
}

/* ---------- indirizzo ---------- */
function mostra() {
  const h = decodeURIComponent(location.hash.slice(1));
  const m = /^([a-z-]+)(?:\/(\d+))?$/.exec(h);
  const d = m && GD.find(x => x.id === m[1]);
  if (d && m[2] && d.stato === 'completo') { if (!main.querySelector('.gd-tappe') || main.dataset.d !== d.id) { percorso(d); main.dataset.d = d.id; } visione(d, +m[2]); return; }
  chiudiVisione();
  main.dataset.d = d ? d.id : '';
  if (h === 'da-verificare' && !studente()) daVerificare();
  else if (d) percorso(d);
  else { griglia(); if (h === 'come-noi') { const r = document.getElementById('come-noi'); if (r) r.scrollIntoView(); } }
}
main.innerHTML = '<p class="gd-intro">Caricamento…</p>';
fetch('/dati/indice.json?v=45d086da').then(r => r.json()).then(i => { IND = i || {}; mostra(); })
  .catch(() => { main.innerHTML = '<p class="gd-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
let ultimo = location.hash;
addEventListener('hashchange', () => {
  const dentro = /\/\d+$/.test(location.hash) && /\/\d+$/.test(ultimo);
  ultimo = location.hash;
  mostra();
  if (!vis && !dentro && location.hash !== '#come-noi') scrollTo(0, 0);
});
})();

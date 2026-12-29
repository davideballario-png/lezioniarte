/* Le grandi domande: griglia delle domande, percorso visivo (#<id>), visione a tutto schermo (#<id>/<tappa>)
   ed elenco dei contenuti da verificare (#da-verificare, solo docente). Dati: dati/domande.js.
   Le immagini vengono prima: il testo è breve, piccolo e, nella visione, compare solo a richiesta (tasto T). */
(() => {
'use strict';
const main = document.querySelector('main');
const GD = window.GRANDI_DOMANDE || [], EP = window.OPERAZIONI_EPOCHE || [];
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
const didascalia = r => { const s = slide(r), p = foto(r); return (p && p[1]) || (s ? s.h : ''); };

/* ---------- griglia ---------- */
function griglia() {
  document.title = 'Le grandi domande · Lezioni di arte';
  const pronte = GD.filter(d => d.stato === 'completo'), poi = GD.filter(d => d.stato !== 'completo');
  main.innerHTML = `<header class="gd-testa"><h1>Le grandi domande</h1>
    <p>Domande che attraversano epoche e culture. Nessuna ha una sola risposta: si guardano le opere, si confrontano, si discute.</p></header>
    <ul class="gd-griglia">${pronte.map(d => {
      const t = d.tappe.filter(foto), cop = t[0];
      return `<li class="gd-pronta"><a class="fotonome" href="#${esc(d.id)}">
        <span class="gd-mosaico">${t.slice(0, 4).map(x => `<img src="${esc(mini(x.lez, foto(x)[0]))}" alt="" loading="lazy" decoding="async">`).join('')}</span>
        <span><b>${esc(d.domanda)}</b><small>${d.tappe.length} immagini · ${new Set(d.tappe.map(epocaDi)).size} epoche</small></span></a></li>`;
    }).join('')}</ul>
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
  const tappe = d.tappe.filter(foto);
  const labs = (d.laboratori || []).map(r => ({r, l: LAB.find(x => x.id === r.id)})).filter(v => v.l);
  main.innerHTML = `<nav class="gd-briciole"><a href="#">← Tutte le domande</a></nav>
  <header class="gd-apertura">
    <h1>${esc(d.domanda)}</h1>
    ${d.soglia ? `<p>${esc(d.soglia)}</p>` : ''}
    <a class="gd-guarda" href="#${esc(d.id)}/1">Guarda il percorso <span aria-hidden="true">→</span></a>
  </header>
  <ol class="gd-tappe">${tappe.map((t, i) => `<li${t.verifica && doc ? ' class="dubbio"' : ''}>
    <a class="gd-foto" href="#${esc(d.id)}/${i + 1}" aria-label="Guarda a tutto schermo: ${esc(didascalia(t))}"><img src="${esc(img(t.lez, foto(t)[0]))}" alt="${esc(didascalia(t))}" loading="lazy" decoding="async"></a>
    <p class="gd-dida"><span>${esc(nomeEpoca(epocaDi(t)))}</span> ${esc(didascalia(t))}</p>
    <p class="gd-cita">«${esc(t.frase)}» <a href="${esc(urlSlide(t.lez, t.n))}">${esc(titoloLez(t.lez))}, slide ${numSlide(t.lez, t.n)}</a></p>
    ${t.verifica && doc ? `<p class="gd-nota">Da verificare: ${esc(t.verifica)}</p>` : ''}</li>`).join('')}</ol>
  ${(d.confronti || []).length ? `<section><h2>Guardare insieme</h2><ul class="gd-confronti">${d.confronti.map(c => `<li>
    <a href="/studio/#confronto/${[c.a.lez, c.a.n, c.a.j || 0, c.b.lez, c.b.n, c.b.j || 0].map(encodeURIComponent).join('/')}">
    <span>${[c.a, c.b].map(x => foto(x) ? `<img src="${esc(mini(x.lez, foto(x)[0]))}" alt="${esc(didascalia(x))}" loading="lazy">` : '').join('')}</span>
    <b>${esc(c.guida)}</b><small>Apri in «Confronta opere» · ${esc(nomeEpoca(epocaDi(c.a)))} e ${esc(nomeEpoca(epocaDi(c.b)))}</small></a></li>`).join('')}</ul></section>` : ''}
  ${(d.spunti || []).length ? `<section class="gd-spunti"><h2>Per discutere</h2><ul>${d.spunti.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>` : ''}
  ${labs.length ? `<section><h2>Laboratori</h2><ul class="gd-labs">${labs.map(({r, l}) => `<li${r.verifica && doc ? ' class="dubbio"' : ''}><a href="/laboratori/#${esc(l.id)}">
    ${l.anteprima ? `<img src="/${esc(String(l.anteprima).replace(/^\//, ''))}" alt="" loading="lazy">` : '<span></span>'}<b>${esc(l.titolo)}</b></a>
    ${r.verifica && doc ? `<p class="gd-nota">Da verificare: ${esc(r.verifica)}</p>` : ''}</li>`).join('')}</ul></section>` : ''}`;
}

/* ---------- visione a tutto schermo: una tappa alla volta ---------- */
let vis = null;
function visione(d, k) {
  const tappe = d.tappe.filter(foto), fine = tappe.length + 1;   // l'ultima schermata ripropone la domanda
  k = Math.min(Math.max(1, k), fine);
  if (!vis) {
    vis = document.createElement('div');
    vis.className = 'gd-vis'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true');
    document.body.append(vis);
    document.documentElement.classList.add('gd-aperta');
  }
  vis.setAttribute('aria-label', d.domanda);
  const t = tappe[k - 1];
  const testo = vis.classList.contains('testo');
  vis.innerHTML = `<p class="gd-vis-q">${esc(d.domanda)}</p>
    <a class="gd-vis-chiudi" href="#${esc(d.id)}" aria-label="Chiudi">✕</a>
    ${t ? `<figure><img src="${esc(img(t.lez, foto(t)[0]))}" alt="${esc(didascalia(t))}">
      <figcaption><span>${esc(nomeEpoca(epocaDi(t)))}</span> ${esc(didascalia(t))}
      <q${testo ? '' : ' hidden'}>${esc(t.frase)}</q></figcaption></figure>`
    : `<div class="gd-vis-fine"><h2>${esc(d.domanda)}</h2>${(d.spunti || []).length ? `<ul>${d.spunti.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      <span class="gd-vis-mini">${tappe.map(x => `<img src="${esc(mini(x.lez, foto(x)[0]))}" alt="">`).join('')}</span></div>`}
    <div class="gd-vis-cmd">
      <a href="#${esc(d.id)}/${k - 1}" class="gd-vis-prec${k > 1 ? '' : ' spento'}" aria-label="Immagine precedente"${k > 1 ? '' : ' aria-disabled="true" tabindex="-1"'}>←</a>
      <span aria-live="polite">${k} / ${fine}</span>
      <button type="button" class="gd-vis-testo" aria-pressed="${testo}" title="Mostra o nascondi il testo (T)"${t ? '' : ' hidden'}>Testo</button>
      <a href="#${esc(d.id)}/${k + 1}" class="gd-vis-succ${k < fine ? '' : ' spento'}" aria-label="Immagine seguente"${k < fine ? '' : ' aria-disabled="true" tabindex="-1"'}>→</a>
    </div>`;
  const b = vis.querySelector('.gd-vis-testo');
  if (b) b.onclick = () => { vis.classList.toggle('testo'); const q = vis.querySelector('q'); if (q) q.hidden = !vis.classList.contains('testo'); b.setAttribute('aria-pressed', String(vis.classList.contains('testo'))); };
  vis.querySelectorAll('.spento').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  // precarica la seguente
  const n = tappe[k]; if (n) { const p = new Image(); p.src = img(n.lez, foto(n)[0]); }
  if (!ridotto.matches) { const f = vis.querySelector('figure, .gd-vis-fine'); if (f && f.animate) f.animate([{opacity: 0}, {opacity: 1}], {duration: 220, easing: 'ease-out'}); }
  vis.querySelector('.gd-vis-succ:not(.spento), .gd-vis-chiudi').focus({preventScroll: true});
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
  else griglia();
}
main.innerHTML = '<p class="gd-intro">Caricamento…</p>';
fetch('/dati/indice.json?v=1').then(r => r.json()).then(i => { IND = i || {}; mostra(); })
  .catch(() => { main.innerHTML = '<p class="gd-intro">Non è stato possibile caricare le lezioni. Riprova più tardi.</p>'; });
let ultimo = location.hash;
addEventListener('hashchange', () => {
  const dentro = /\/\d+$/.test(location.hash) && /\/\d+$/.test(ultimo);
  ultimo = location.hash;
  mostra();
  if (!vis && !dentro) scrollTo(0, 0);
});
})();

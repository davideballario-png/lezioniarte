/* Pagina «Laboratori»: ricerca, scheda e app con ritorno alla lezione.
   Dati: /laboratori/laboratori.js (catalogo unico). Indirizzi:
     /laboratori/?classe=prima&lezione=preistoria      elenco filtrato
     /laboratori/#prime-pareti                         scheda del laboratorio
     /laboratori/?da=preistoria&slide=69#app/prime-pareti   app, con «← Torna alla lezione, slide 69»
   Docente/Studente cambia solo ciò che si vede (dati/sezioni.js): non è un accesso protetto. */
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const A = window.ARTE;
const studente = () => !!(A && A.studente());
const LAB = (window.LABORATORI || []).filter(l => l && l.id && l.titolo);
const LEZ = window.LEZIONI || [];
const lez = id => LEZ.find(l => l.id === id);
const NOMI = {prima: 'Prima', seconda: 'Seconda', terza: 'Terza'};
const CLASSI = ['prima', 'seconda', 'terza'];
const main = $('main'), box = $('#app');
const q = new URLSearchParams(location.search);
/* provenienza: la lezione e la slide da cui si è arrivati (tasto «Prova tu») */
const da = lez(q.get('da')) ? {l: lez(q.get('da')), n: +q.get('slide') || 1} : null;
const slideUrl = (l, n) => window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/' + l.cartella + '#slide-' + n;
const src = p => !p ? '' : /^(https?:)?\//.test(p) ? p : '/' + p;
const minuti = t => t ? (t >= 60 && t % 60 === 0 ? (t / 60) + (t === 60 ? ' ora' : ' ore') : t + ' minuti') : '';
// la durata non ancora provata in classe si dichiara come stima
const quanto = l => l.stimata ? 'circa ' + minuti(l.tempo) + ' (stima)' : minuti(l.tempo);
const durata = t => !t ? 'nd' : t <= 30 ? '30' : t <= 60 ? '60' : 'piu';
const DUR = {'': 'Qualsiasi durata', '30': 'Fino a 30 minuti', '60': 'Fino a 60 minuti', piu: 'Oltre un’ora', nd: 'Durata non indicata'};
const MOD = {analogica: 'Analogica', digitale: 'Digitale', mista: 'Analogica e digitale'};
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const uniq = a => [...new Set(a.filter(Boolean))].sort((x, y) => x.localeCompare(y, 'it'));
const materiali = l => (l.materiali || []).map(m => cap(m.trim().toLowerCase()));
const appUrl = l => l.app === 'lezione' && lez(l.lezione) ? slideUrl(lez(l.lezione), l.slide || 1) : l.app || '';
const esterna = l => /^https?:\/\//.test(l.app || '');

/* ---------- elenco con ricerca ---------- */
const F = {testo: q.get('q') || '', classe: q.get('classe') || '', lezione: q.get('lezione') || '', operazione: q.get('operazione') || '',
  durata: q.get('durata') || '', materiale: q.get('materiale') || '', modalita: q.get('modalita') || ''};
function filtra() {
  const t = norm(F.testo).split(/\s+/).filter(Boolean);
  return LAB.filter(l => (!F.classe || l.classe === F.classe) && (!F.lezione || l.lezione === F.lezione) &&
    (!F.operazione || l.operazione === F.operazione) && (!F.durata || durata(l.tempo) === F.durata) &&
    (!F.materiale || materiali(l).includes(F.materiale)) && (!F.modalita || l.modalita === F.modalita) &&
    (!t.length || (h => t.every(w => h.includes(w)))(norm([l.titolo, l.opera, l.operazione, l.consegna, (l.materiali || []).join(' '),
      l.lezione && lez(l.lezione) ? lez(l.lezione).titolo : '', l.sito, l.descrizione].join(' ')))));
}
const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(label)}</option>`;
const sel = (k, label, items) => `<label><span>${label}</span><select data-f="${k}">${items.map(([v, t]) => opt(v, F[k], t)).join('')}</select></label>`;
function card(l) {
  const L = lez(l.lezione), im = src(l.anteprima);
  return `<a class="lab" href="#${esc(l.id)}">
    <span class="pic">${im ? `<img src="${esc(im)}" alt="" loading="lazy" decoding="async">` : ''}</span>
    <span class="tx"><small>${esc(NOMI[l.classe] || '')}${L ? ' · ' + esc(L.titolo) : ''}${l.slide && L ? ', slide ' + numSlide(l.lezione, l.slide) : ''}</small>
    <b>${esc(l.titolo)}</b>
    <span class="tags">${[l.operazione, MOD[l.modalita], quanto(l)].filter(Boolean).map(x => `<i>${esc(x)}</i>`).join('')}</span></span></a>`;
}
function elenco() {
  document.title = 'Laboratori · Lezioni di arte';
  box.hidden = true; main.hidden = false;
  const ops = uniq(LAB.map(l => l.operazione)), mats = uniq(LAB.flatMap(materiali));
  const lzs = LEZ.filter(l => LAB.some(x => x.lezione === l.id));
  main.innerHTML = `${da ? `<p class="torna"><a href="${esc(slideUrl(da.l, da.n))}">← Torna a ${esc(da.l.titolo)}, slide ${numSlide(da.l.id, da.n)}</a></p>` : ''}
    <h1>Laboratori</h1>
    <p class="intro">Attività pratiche collegate alle lezioni: consegne da fare in classe e app dei laboratori. Cerca per classe, durata, materiali o operazione artistica.</p>
    ${studente() ? '' : '<p class="trova-link"><a href="/laboratori/trova.html">Trova un laboratorio adatto alla tua classe →</a> <span>tempo, materiali, internet, supplenza…</span></p>'}
    <form class="filtri" role="search" onsubmit="return false">
      <label class="cerca"><span>Cerca</span><input type="search" data-f="testo" value="${esc(F.testo)}" placeholder="Titolo, opera, materiale…" autocomplete="off"></label>
      ${sel('classe', 'Classe', [['', 'Tutte le classi'], ...CLASSI.map(c => [c, NOMI[c]])])}
      ${sel('lezione', 'Lezione', [['', 'Tutte le lezioni'], ...lzs.map(l => [l.id, l.titolo])])}
      ${sel('operazione', 'Operazione artistica', [['', 'Tutte'], ...ops.map(o => [o, o])])}
      ${sel('durata', 'Durata', Object.entries(DUR))}
      ${sel('materiale', 'Materiali', [['', 'Tutti i materiali'], ...mats.map(m => [m, m])])}
      ${sel('modalita', 'Modalità', [['', 'Tutte'], ...Object.entries(MOD)])}
      <button type="button" class="azzera">Azzera</button>
    </form>
    <p class="conta" aria-live="polite"></p><div class="labs"></div>`;
  const disegna = () => {
    const r = filtra();
    main.querySelector('.conta').textContent = r.length === 1 ? '1 laboratorio' : r.length + ' laboratori';
    main.querySelector('.labs').innerHTML = r.length ? CLASSI.map(c => {
      const g = r.filter(l => l.classe === c);
      return g.length ? `<h2>${NOMI[c]}</h2><div class="griglia">${g.map(card).join('')}</div>` : '';
    }).join('') : '<p>Nessun laboratorio con questi criteri. Prova ad azzerare un filtro.</p>';
    const p = new URLSearchParams();
    if (da) { p.set('da', da.l.id); p.set('slide', da.n); }
    for (const [k, v] of Object.entries(F)) if (v) p.set(k === 'testo' ? 'q' : k, v);
    for (const k of ['sezione', 'classe', 'modo']) if (q.get(k) && !p.has(k)) p.set(k, q.get(k));
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
  };
  main.querySelector('.filtri').addEventListener('input', e => { const k = e.target.dataset.f; if (k) { F[k] = e.target.value; disegna(); } });
  main.querySelector('.azzera').onclick = () => { for (const k in F) F[k] = ''; elenco(); };
  disegna();
}

/* ---------- scheda: modello a tre sezioni (pagina.js) ---------- */
// Dati reali usati dal modello quando un campo manca: slide di riferimento (indice.json) e Ripasso (percorsi.json).
let dati = null;
const caricaDati = () => dati || (dati = Promise.all(['indice', 'percorsi'].map(n => fetch('/dati/' + n + '.json?v=1').then(r => r.ok ? r.json() : null).catch(() => null)))
  .then(([indice, percorsi]) => ({indice, percorsi})));
let D = {indice:null, percorsi:null};
const slideDi = l => l.lezione && l.slide && D.indice && (D.indice[l.lezione] || []).find(x => x.n === l.slide) || null;
const picUrl = (l, p) => '/lezioni/' + l.lezione + '/' + p;
function contesto(l) {
  const L = lez(l.lezione), url = appUrl(l);
  const c = {
    studente: studente(), minuti, quanto, materiali,
    etichetta: x => [NOMI[x.classe] ? 'Classe ' + NOMI[x.classe].toLowerCase() : '', L ? L.titolo : ''].filter(Boolean).join(' · '),
    alternativa: x => {
      if (x.modalita === 'analogica' || !x.lezione) return '';
      const a = LAB.find(y => y.id !== x.id && y.lezione === x.lezione && y.modalita === 'analogica');
      return a ? {html: `<p><a href="#${esc(a.id)}">${esc(a.titolo)}</a>: ${esc(a.consegna || '')}${(a.materiali || []).length ? ' <small>(' + esc(materiali(a).join(', ')) + ')</small>' : ''}</p>`} : '';
    },
    app: x => {
      if (!url || url.startsWith('/studio/')) return '';
      if (x.app === 'lezione') return {html: `<p><a class="primo" href="${esc(url)}">Apri l’attività nella slide ${numSlide(x.lezione, x.slide)} →</a></p>`};
      return {html: `<p><a class="primo" href="#app/${esc(x.id)}">Prova tu →</a> <a href="${esc(url)}" target="_blank" rel="noopener">Apri in una nuova scheda ↗</a></p>${x.sito ? `<p class="nota">${esc(x.sito)}</p>` : ''}`};
    },
    stampabili: x => (x.stampabili || []).length ? {html: '<ul>' + x.stampabili.map(m => typeof m === 'string' ? `<li><a href="${esc(src(m))}" target="_blank" rel="noopener">${esc(m.split('/').pop())}</a></li>` : `<li><a href="${esc(src(m.file))}" target="_blank" rel="noopener">${esc(m.titolo || m.file)}</a></li>`).join('') + '</ul>'} : '',
    timer: x => {
      const m = x.tempo || 10, scelte = [...new Set([5, 10, 15, x.tempo].filter(Boolean))].sort((a, b) => a - b);
      return {html: `<div class="timer" data-min="${m}" role="group" aria-label="Timer"><output aria-live="off">${m}:00</output>
        <div class="t-cmd">${scelte.map(v => `<button type="button" data-m="${v}" aria-pressed="${v === m}">${v} min</button>`).join('')}
        <button type="button" class="t-via" aria-pressed="false">Avvia</button><button type="button" class="t-zero">Azzera</button></div></div>`};
    },
    opera: x => {
      const sl = slideDi(x), p = sl && sl.pics && sl.pics[0];
      const atl = x.scheda ? ` · <a href="/atlante/#${esc(x.scheda)}">Scheda dell’Atlante</a>` : '';
      if (p) return {html: `<figure class="rif"><img src="${esc(picUrl(x, p[0]))}" alt="${esc(p[1] || sl.h)}" loading="lazy"><figcaption><b>${esc(x.opera || sl.h)}</b> ${esc(p[1] && p[1] !== x.opera ? p[1] : '')}<br><a href="${esc(slideUrl(L, x.slide))}">${esc(L.titolo)}, slide ${numSlide(x.lezione, x.slide)}</a>${atl}</figcaption></figure>`};
      if (x.opera) return {html: `<p><b>${esc(x.opera)}</b>${L && x.slide ? ` · <a href="${esc(slideUrl(L, x.slide))}">${esc(L.titolo)}, slide ${numSlide(x.lezione, x.slide)}</a>` : ''}${atl}</p>`};
      return '';
    },
    domande: x => {
      const sl = slideDi(x), q = [...(sl && sl.q || [])];
      if (L && L.domanda && !q.includes(L.domanda)) q.push(L.domanda);
      const fonte = sl && sl.q && sl.q.length ? 'Dalla slide ' + numSlide(x.lezione, x.slide) + (L && L.domanda ? ' e dalla domanda guida della lezione.' : '.') : 'Dalla domanda guida della lezione.';
      return q.length ? {html: '<ul>' + q.map(d => '<li>' + esc(d) + '</li>').join('') + '</ul><p class="fonte">' + fonte + '</p>'} : '';
    },
    collegati: x => {
      const r = [...LAB.filter(y => y.id !== x.id && x.lezione && y.lezione === x.lezione), ...LAB.filter(y => y.id !== x.id && x.operazione && y.operazione === x.operazione && y.lezione !== x.lezione)].slice(0, 4);
      return r.length ? {html: '<p class="fonte">Altri laboratori collegati:</p><div class="griglia mini">' + r.map(card).join('') + '</div>'} : '';
    },
    parole: x => {
      const t = D.percorsi && x.lezione && D.percorsi[x.lezione] && D.percorsi[x.lezione].terms || [];
      return t.length ? {html: '<p class="fonte">Parole chiave della lezione (dal Ripasso), da mostrare scritte e con le immagini:</p><dl class="parole">' + t.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('') + '</dl>'} : '';
    },
    immagine: x => {
      const sl = slideDi(x), p = sl && sl.pics && sl.pics[0], im = p ? picUrl(x, p[0]) : src(x.anteprima);
      return im ? `<img src="${esc(im)}" alt="">` : '';
    }
  };
  return c;
}
let timers = [];
function avviaTimer(root) { timers = [...root.querySelectorAll('.timer')].map(t => window.PaginaLab.timer(t)); }
const timerAttivo = () => timers.some(t => t.attivo());
function scheda(l) {
  document.title = l.titolo + ' · Laboratori · Lezioni di arte';
  box.hidden = true; main.hidden = false; document.body.classList.remove('proiezione');
  const L = lez(l.lezione), im = src(l.anteprima), c = contesto(l), doc = !studente();
  const tag = [l.operazione, MOD[l.modalita], quanto(l), cap(l.lavoro)].filter(Boolean);
  main.innerHTML = `<p class="torna">${da ? `<a href="${esc(slideUrl(da.l, da.n))}">← Torna a ${esc(da.l.titolo)}, slide ${numSlide(da.l.id, da.n)}</a> · ` : ''}<a href="${esc(location.pathname + location.search)}">Tutti i laboratori</a></p>
    <article class="scheda-lab">
      <figure>${im ? `<img src="${esc(im)}" alt="">` : ''}</figure>
      <div>
        <small>${esc(c.etichetta(l))}${L && l.slide ? `, <a href="${esc(slideUrl(L, l.slide))}">slide ${numSlide(l.lezione, l.slide)}</a>` : ''}${l.sito ? ' · ' + esc(l.sito) : ''}</small>
        <h1>${esc(l.titolo)}</h1>
        ${tag.length ? `<p class="tags">${tag.map(x => `<i>${esc(x)}</i>`).join('')}</p>` : ''}
        ${l.descrizione && l.consegna ? `<p>${esc(l.descrizione)}</p>` : ''}
        <div class="actions">${doc ? `<a class="primo" href="#proietta/${esc(l.id)}">Proietta per la classe</a>` : ''}${doc && A ? '<button type="button" class="condividi">Condividi con la classe</button>' : ''}${doc ? '<button type="button" class="stampa">Stampa la scheda</button>' : ''}</div>
      </div>
    </article>
    <div class="modello-lab"></div>`;
  const corpo = main.querySelector('.modello-lab');
  const disegna = () => { corpo.innerHTML = window.PaginaLab.pagina(l, c); avviaTimer(corpo); };
  disegna();
  if (!D.indice) caricaDati().then(x => { D = x; if (main.contains(corpo) && !timerAttivo()) disegna(); });
  const b = main.querySelector('.condividi');
  if (b) b.onclick = () => {
    const o = {titolo: l.titolo, gruppo: (localStorage.getItem('arte-ultima') || ''), scelte: [{etichetta: 'Laboratorio · ' + l.titolo, percorso: '/laboratori/', hash: '#' + l.id}]};
    const go = () => window.Condividi.apri(o);
    if (window.Condividi) return go();
    const s = document.createElement('script'); s.src = '/condividi.js?v=9f36c714'; s.onload = go; document.head.append(s);
  };
  const st = main.querySelector('.stampa');
  if (st) st.onclick = () => { main.querySelectorAll('details.docente').forEach(d => { d.open = true; }); window.print(); };
  scrollTo(0, 0);
}
/* ---------- vista da proiettare: niente note per il docente ---------- */
function proietta(l) {
  document.title = l.titolo + ' · Laboratori · Lezioni di arte';
  box.hidden = true; main.hidden = false; document.body.classList.add('proiezione');
  const c = contesto(l);
  const disegna = () => {
    main.innerHTML = `<div class="proietta"><a class="esci" href="#${esc(l.id)}" aria-label="Chiudi la proiezione">← Scheda</a>${window.PaginaLab.proiezione(l, c)}</div>`;
    avviaTimer(main);
  };
  disegna();
  if (!D.indice) caricaDati().then(x => { D = x; if (document.body.classList.contains('proiezione') && !timerAttivo()) disegna(); });
  scrollTo(0, 0);
}

/* ---------- app a tutta finestra, con il ritorno alla lezione ---------- */
function app(l) {
  const url = appUrl(l);
  if (!esterna(l) && !(url || '').startsWith('/laboratori/')) return scheda(l);
  document.title = l.titolo + ' · Laboratori · Lezioni di arte';
  main.hidden = true; box.hidden = false;
  const back = box.querySelector('.ritorno'), L = da ? da.l : lez(l.lezione), n = da ? da.n : l.slide;
  if (L) { back.href = slideUrl(L, n || 1); back.textContent = '← ' + L.titolo + (n ? ', slide ' + numSlide(L.id, n) : ''); }
  else { back.href = '#' + l.id; back.textContent = '← Scheda'; }
  box.querySelector('.apptit').textContent = l.titolo;
  box.querySelector('.nuova').href = url;
  const fr = box.querySelector('iframe');
  if (fr.getAttribute('src') !== url) fr.src = url;
}

function mostra() {
  const h = decodeURIComponent(location.hash.slice(1)), m = /^(app|proietta)\/(.+)$/.exec(h);
  const l = LAB.find(x => x.id === (m ? m[2] : h));
  document.body.classList.remove('proiezione');
  if (!l) { box.querySelector('iframe').removeAttribute('src'); return elenco(); }
  if (!m || m[1] !== 'app') box.querySelector('iframe').removeAttribute('src');
  // La proiezione è uno strumento del docente; in modalità Studente si apre la scheda (già senza note).
  (!m ? scheda : m[1] === 'app' ? app : studente() ? scheda : proietta)(l);
}
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('proiezione')) location.hash = location.hash.replace(/^#proietta\//, '#'); });
addEventListener('hashchange', mostra);
mostra();
})();

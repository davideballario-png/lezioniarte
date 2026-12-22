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
    <span class="tx"><small>${esc(NOMI[l.classe] || '')}${L ? ' · ' + esc(L.titolo) : ''}${l.slide && L ? ', slide ' + l.slide : ''}</small>
    <b>${esc(l.titolo)}</b>
    <span class="tags">${[l.operazione, MOD[l.modalita], minuti(l.tempo)].filter(Boolean).map(x => `<i>${esc(x)}</i>`).join('')}</span></span></a>`;
}
function elenco() {
  document.title = 'Laboratori · Lezioni di arte';
  box.hidden = true; main.hidden = false;
  const ops = uniq(LAB.map(l => l.operazione)), mats = uniq(LAB.flatMap(materiali));
  const lzs = LEZ.filter(l => LAB.some(x => x.lezione === l.id));
  main.innerHTML = `${da ? `<p class="torna"><a href="${esc(slideUrl(da.l, da.n))}">← Torna a ${esc(da.l.titolo)}, slide ${da.n}</a></p>` : ''}
    <h1>Laboratori</h1>
    <p class="intro">Attività pratiche collegate alle lezioni: consegne da fare in classe e app dei laboratori. Cerca per classe, durata, materiali o operazione artistica.</p>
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

/* ---------- scheda ---------- */
function riga(t, v) { return v ? `<dt>${t}</dt><dd>${v}</dd>` : ''; }
function scheda(l) {
  document.title = l.titolo + ' · Laboratori · Lezioni di arte';
  box.hidden = true; main.hidden = false;
  const L = lez(l.lezione), im = src(l.anteprima), url = appUrl(l);
  const mancano = studente() ? [] : [['operazione', 'operazione artistica'], ['consegna', 'consegna'], ['tempo', 'tempo'], ['materiali', 'materiali'], ['lavoro', 'lavoro individuale o di gruppo']]
    .filter(([k]) => !l[k] || (Array.isArray(l[k]) && !l[k].length)).map(x => x[1]);
  const apri = !url ? '' : l.app === 'lezione' ? `<a class="primo" href="${esc(url)}">Apri l’attività nella slide ${l.slide} →</a>`
    : url.startsWith('/studio/') ? `<a class="primo" href="${esc(url)}">Apri la consegna nello Studio →</a>`
    : `<a class="primo" href="#app/${esc(l.id)}">Prova tu →</a><a href="${esc(url)}" target="_blank" rel="noopener">Apri in una nuova scheda ↗</a>`;
  main.innerHTML = `<p class="torna">${da ? `<a href="${esc(slideUrl(da.l, da.n))}">← Torna a ${esc(da.l.titolo)}, slide ${da.n}</a> · ` : ''}<a href="${esc(location.pathname + location.search)}">Tutti i laboratori</a></p>
    <article class="scheda-lab">
      <figure>${im ? `<img src="${esc(im)}" alt="">` : ''}</figure>
      <div>
        <small>${esc(NOMI[l.classe] ? 'Classe ' + NOMI[l.classe].toLowerCase() : '')}${l.sito ? ' · ' + esc(l.sito) : ''}</small>
        <h1>${esc(l.titolo)}</h1>
        ${l.consegna ? `<p class="consegna">${esc(l.consegna)}</p>` : l.descrizione ? `<p class="consegna">${esc(l.descrizione)}</p>` : ''}
        ${l.verifica ? `<p><b>Verifica il risultato.</b> ${esc(l.verifica)}</p>` : ''}
        ${l.nota ? `<p class="nota">${esc(l.nota)}</p>` : ''}
        <div class="actions">${apri}${!studente() && A ? '<button type="button" class="condividi">Condividi con la classe</button>' : ''}</div>
        <dl>
          ${riga('Lezione', L ? `<a href="${esc(slideUrl(L, l.slide || 1))}">${esc(L.titolo)}${l.slide ? ', slide ' + l.slide : ''}</a>` : '')}
          ${riga('Opera o tema', l.opera ? (l.scheda ? `<a href="/atlante/#${esc(l.scheda)}">${esc(l.opera)}</a>` : esc(l.opera)) : '')}
          ${riga('Operazione', esc(l.operazione))}
          ${riga('Tempo', esc(minuti(l.tempo)))}
          ${riga('Materiali', esc(materiali(l).join(', ')))}
          ${riga('Modalità', esc(MOD[l.modalita] || ''))}
          ${riga('Lavoro', esc(cap(l.lavoro)))}
        </dl>
        ${mancano.length ? `<p class="manca">Da completare in <code>laboratori/laboratori.js</code>: ${esc(mancano.join(', '))}. <small>(Lo vede solo il docente.)</small></p>` : ''}
      </div>
    </article>`;
  const b = main.querySelector('.condividi');
  if (b) b.onclick = () => {
    const o = {titolo: l.titolo, gruppo: (localStorage.getItem('arte-ultima') || ''), scelte: [{etichetta: 'Laboratorio · ' + l.titolo, percorso: '/laboratori/', hash: '#' + l.id}]};
    const go = () => window.Condividi.apri(o);
    if (window.Condividi) return go();
    const s = document.createElement('script'); s.src = '/condividi.js'; s.onload = go; document.head.append(s);
  };
  scrollTo(0, 0);
}

/* ---------- app a tutta finestra, con il ritorno alla lezione ---------- */
function app(l) {
  const url = appUrl(l);
  if (!esterna(l) && !(url || '').startsWith('/laboratori/')) return scheda(l);
  document.title = l.titolo + ' · Laboratori · Lezioni di arte';
  main.hidden = true; box.hidden = false;
  const back = box.querySelector('.ritorno'), L = da ? da.l : lez(l.lezione), n = da ? da.n : l.slide;
  if (L) { back.href = slideUrl(L, n || 1); back.textContent = '← ' + L.titolo + (n ? ', slide ' + n : ''); }
  else { back.href = '#' + l.id; back.textContent = '← Scheda'; }
  box.querySelector('.apptit').textContent = l.titolo;
  box.querySelector('.nuova').href = url;
  const fr = box.querySelector('iframe');
  if (fr.getAttribute('src') !== url) fr.src = url;
}

function mostra() {
  const h = decodeURIComponent(location.hash.slice(1)), m = /^app\/(.+)$/.exec(h);
  const l = LAB.find(x => x.id === (m ? m[1] : h));
  if (!l) { box.querySelector('iframe').removeAttribute('src'); return elenco(); }
  if (!m) box.querySelector('iframe').removeAttribute('src');
  (m ? app : scheda)(l);
}
addEventListener('hashchange', mostra);
mostra();
})();

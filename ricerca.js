/* Motore della ricerca del sito, comune a Cerca (Studio) e Atlante.
   L'indice dati/ricerca.json (slide, Atlante, laboratori, voci) si scarica solo alla prima ricerca;
   le miniature si caricano solo per i risultati mostrati. Per aggiornare l'indice:
     node verifiche/ricerca.mjs --aggiorna
   Gestisce accenti, maiuscole, apostrofi, varianti e sinonimi (dati/voci.js) ed errori di battitura comuni. */
window.Ricerca = (() => {
  const norm = s => ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const STOP = new Set(('di a da in con su per tra fra il lo la i gli le un uno una e ed o del dello della dei degli delle al allo alla ai agli alle ' +
    'dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle l d dell all dall nell sull un che come chi cosa').split(' '));
  const TIPI = [['artista', 'Artisti'], ['opera', 'Opere'], ['movimento', 'Movimenti artistici'], ['periodo', 'Periodi storici'],
    ['civilta', 'Civiltà'], ['luogo', 'Luoghi'], ['tecnica', 'Tecniche']];
  const NOME_TIPO = {artista: 'Artista', opera: 'Opera', movimento: 'Movimento artistico', periodo: 'Periodo storico', civilta: 'Civiltà', luogo: 'Luogo', tecnica: 'Tecnica'};
  let D = null, promessa = null, VOC = null;

  function prepara(d) {
    const S = d.slide.map(([li, n, h, ci, t, im], i) => ({i, id: d.lezioni[li], li, n, h, ch: d.capitoli[li][ci], t, im,
      H: norm(h + ' ' + d.capitoli[li][ci]), T: norm(t)}));
    const A = d.atlante.map(([id, titolo, tipo, autore, luogo, im, testo]) => ({id, titolo, tipo, autore, luogo, im, testo,
      H: norm(titolo + ' ' + autore), N: norm([titolo, autore, luogo, testo].join(' '))}));
    const X = d.laboratori.map(([id, titolo, classe, op, lezione, slide, im, testo]) => ({id, titolo, classe, op, lezione, slide, im, testo,
      N: norm([titolo, op, testo].join(' '))}));
    const E = d.voci.map(([t, n, v, scheda, sog, cit]) => ({t, n, v, scheda, sog, cit, K: [n, ...v].map(norm)}));
    const G = (d.domande || []).map(([id, titolo, tappe, im, testo]) => ({id, titolo, tappe, im, testo, N: norm(titolo + ' ' + testo)}));
    D = {S, A, X, E, G};
    return D;
  }
  const carica = () => promessa || (promessa = fetch('/dati/ricerca.json?v=f762d95a').then(r => { if (!r.ok) throw Error('ricerca.json'); return r.json(); }).then(prepara));

  /* vocabolario per correggere gli errori di battitura (costruito alla prima correzione) */
  function vocabolario() {
    if (VOC) return VOC;
    const conta = new Map();
    const add = (s, peso) => { for (const w of s.split(' ')) if (w.length > 2) conta.set(w, (conta.get(w) || 0) + peso); };
    for (const e of D.E) e.K.forEach(k => add(k, 50));
    for (const s of D.S) { add(s.H, 3); add(s.T, 1); }
    for (const a of D.A) add(a.N, 2);
    for (const x of D.X) add(x.N, 2);
    for (const g of D.G) add(g.N, 2);
    VOC = {parole: [...conta.keys()].sort(), conta};
    return VOC;
  }
  const radice = w => w.length >= 5 ? w.replace(/[aeio]$/, '') : w;
  const c_e = (txt, w) => txt.includes(' ' + radice(w));
  function esiste(w) {   // c'è una parola che comincia così? (ricerca binaria)
    const {parole} = vocabolario(), r = radice(w);
    let a = 0, b = parole.length;
    while (a < b) { const m = (a + b) >> 1; if (parole[m] < r) a = m + 1; else b = m; }
    return a < parole.length && parole[a].startsWith(r);
  }
  function distanza(a, b, max) {   // Damerau-Levenshtein con uscita anticipata
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2 = null, p = Array.from({length: b.length + 1}, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let min = i;
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c.push(v); if (v < min) min = v;
      }
      if (min > max) return max + 1;
      p2 = p; p = c;
    }
    return p[b.length];
  }
  function correggi(w) {
    if (w.length < 4 || /\d/.test(w) || esiste(w)) return w;
    const {parole, conta} = vocabolario(), max = w.length >= 7 ? 2 : 1;
    let best = w, bd = max + 1, bc = 0;
    for (const p of parole) {
      if (Math.abs(p.length - w.length) > max) continue;
      const d = distanza(w, p, max);
      if (d < bd || (d === bd && conta.get(p) > bc)) { best = p; bd = d; bc = conta.get(p); }
    }
    return bd <= max ? best : w;
  }

  /* ---------- ricerca ---------- */
  function cerca(q, opz = {}) {
    if (!D) return null;
    const grezze = norm(q).trim().split(' ').filter(Boolean);
    let parole = grezze.filter(w => !STOP.has(w));
    if (!parole.length) parole = grezze;
    if (!parole.length || parole.join('').length < 2) return {q, parole: [], vuota: true};
    const corrette = parole.map(correggi);
    const correzione = corrette.join(' ') !== parole.join(' ') ? corrette.join(' ') : '';
    parole = corrette;
    const frase = parole.join(' ');
    const tutte = txt => parole.every(w => c_e(txt, w));
    // voci: tutte le parole dentro lo stesso nome o variante
    const voci = [];
    for (const e of D.E) {
      let p = 0;
      for (const k of e.K) {
        if (!tutte(k)) continue;
        const s = k.trim() === frase ? 3 : k.startsWith(' ' + frase) ? 2 : 1;
        if (s > p) p = s;
      }
      if (p) voci.push({e, p});
    }
    voci.sort((a, b) => b.p - a.p || (b.e.sog.length + b.e.cit.length) - (a.e.sog.length + a.e.cit.length));
    // le voci riconosciute con sicurezza allargano la ricerca nelle slide ai loro sinonimi
    // (solo quelle col punteggio migliore: «Michelangelo» è Buonarroti, non Michelangelo Merisi)
    const best = voci.length ? voci[0].p : 0;
    const forti = best >= 2 || parole.join('').length >= 5 ? voci.filter(v => v.p === best).slice(0, 3) : [];
    const sog = new Set(), cit = new Set();
    for (const {e} of forti) { e.sog.forEach(i => sog.add(i)); e.cit.forEach(i => cit.add(i)); }
    const ded = [], cits = [], alt = [];
    for (const s of D.S) {
      if (opz.lezione && s.id !== opz.lezione) continue;
      if (sog.has(s.i) || (!forti.length && tutte(s.H))) ded.push(s);
      else if (cit.has(s.i)) cits.push(s);
      else if (tutte(s.H + s.T)) alt.push(s);
    }
    const sched = new Set(forti.map(v => v.e.scheda).filter(Boolean));
    const atlante = D.A.filter(a => sched.has(a.id) || tutte(a.N)).sort((a, b) => (sched.has(b.id) || tutte(b.H)) - (sched.has(a.id) || tutte(a.H)));
    const domande = D.G.filter(g => tutte(g.N) || forti.some(v => v.e.K.some(k => g.N.includes(k))));
    const ops = new Map();
    const laboratori = D.X.filter(x => tutte(x.N) || forti.some(v => v.e.K.some(k => x.N.includes(k))));
    for (const x of D.X) if (x.op && (tutte(norm(x.op)) || laboratori.includes(x))) ops.set(x.op, (ops.get(x.op) || 0) + 1);
    const operazioni = [...ops].filter(([op]) => tutte(norm(op)) || laboratori.some(x => x.op === op)).map(([nome, n]) => ({nome, n}));
    return {q, parole, correzione, voci: voci.map(v => v.e), operazioni, laboratori, domande, atlante, dedicate: ded, citazioni: cits, altri: alt,
      totale: voci.length + operazioni.length + laboratori.length + domande.length + atlante.length + ded.length + cits.length + alt.length};
  }

  /* ---------- risultati in HTML ---------- */
  const lezTitolo = id => ((window.LEZIONI || []).find(l => l.id === id) || {}).titolo || id;
  const slideUrl = (id, n) => { const l = (window.LEZIONI || []).find(x => x.id === id); return l && window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(l, n) : '/lezioni/' + id + '/#slide-' + n; };
  function evidenzia(t, parole, max = 170) {
    const N = norm(t).slice(1), w = parole.map(radice).find(r => N.includes(r)) || '';
    const at = w ? Math.max(0, N.indexOf(w) - 50) : 0;
    let s = t.slice(at, at + max);
    const LET = {a: 'aàáâä', e: 'eèéêë', i: 'iìíîï', o: 'oòóôö', u: 'uùúûü', c: 'cç', n: 'nñ'};
    for (const r of parole.map(radice).filter(x => x.length > 2)) {
      const pat = r.split('').map(c => LET[c] ? '[' + LET[c] + ']' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('');
      s = s.replace(new RegExp('(^|[^\\p{L}])(' + pat + '\\p{L}*)', 'giu'), '$1\u0001$2\u0002');
    }
    s = esc(s).replace(/\u0001/g, '<mark>').replace(/\u0002/g, '</mark>');
    return (at ? '…' : '') + s + (t.length > at + max ? '…' : '');
  }
  const img = src => src ? `<img src="${esc(src)}" alt="" loading="lazy" decoding="async">` : '<span class="ric-vuota" aria-hidden="true"></span>';
  const thumbS = s => s.im ? '/lezioni/' + s.id + '/img/th/' + s.im : '';
  const numero = (id, n) => window.numSlide ? window.numSlide(id, n) : String(n), laterale = (id, n) => numero(id, n).includes('.');
  function intervalli(lista) {   // slide di una lezione → «12–15, 18»
    const id = lista[0].id, num = x => numero(id, x), n = lista.map(s => s.n).sort((a, b) => a - b), out = [];
    for (let i = 0; i < n.length; i++) { let j = i; while (j + 1 < n.length && n[j + 1] === n[j] + 1 && laterale(id, n[j + 1]) === laterale(id, n[j])) j++; out.push(i === j ? num(n[i]) : num(n[i]) + '–' + num(n[j])); i = j; }
    return out.join(', ');
  }
  function perLezione(idx, o) {
    const g = new Map();
    for (const i of idx) { const s = D.S[i]; if (o.lezione && s.id !== o.lezione) continue; if (!g.has(s.id)) g.set(s.id, []); g.get(s.id).push(s); }
    return [...g].map(([id, ss]) => `<a href="${esc(o.slide(id, ss[0].n))}">${esc(lezTitolo(id))}, slide ${intervalli(ss)}</a>`).join(' · ');
  }
  function voce(e, o) {
    const s0 = e.sog.length ? D.S[e.sog[0]] : e.cit.length ? D.S[e.cit[0]] : null, a = e.scheda && D.A.find(x => x.id === e.scheda);
    const sogg = perLezione(e.sog, o), citN = e.cit.filter(i => !o.lezione || D.S[i].id === o.lezione).length;
    return `<article class="ric-voce"><span class="ric-pic">${img((s0 && thumbS(s0)) || (a && a.im))}</span><div>
      <small>${NOME_TIPO[e.t] || ''}</small><b>${esc(e.n)}</b>
      ${sogg ? `<p><span class="ric-et">Argomento principale</span> ${sogg}</p>` : ''}
      ${citN ? `<details class="ric-cit"><summary>Citato in ${citN === 1 ? 'una slide' : citN + ' slide'}</summary><p>${perLezione(e.cit, o)}</p></details>` : ''}
      ${a ? `<p><a href="/atlante/#${esc(a.id)}">Scheda dell’Atlante →</a></p>` : ''}</div></article>`;
  }
  const rigaSlide = (s, o, parole) => `<a class="ric-item" href="${esc(o.slide(s.id, s.n))}">${img(thumbS(s))}<span><small>${esc(lezTitolo(s.id))} · slide ${numero(s.id, s.n)}${s.ch && s.ch !== s.h ? ' · ' + esc(s.ch) : ''}</small>
    <b>${esc(s.h || s.ch)}</b><span class="ric-txt">${evidenzia(s.t || '', parole)}</span></span></a>`;
  const rigaAtl = a => `<a class="ric-item" href="/atlante/#${esc(a.id)}">${img(a.im)}<span><small>Atlante · ${esc(a.tipo)}${a.luogo ? ' · ' + esc(a.luogo) : ''}</small><b>${esc(a.titolo)}</b>${a.autore ? `<span class="ric-txt">${esc(a.autore)}</span>` : ''}</span></a>`;
  const rigaLab = x => `<a class="ric-item" href="/laboratori/#${esc(x.id)}">${img(x.im ? '/' + x.im : '')}<span><small>Laboratorio · ${esc(x.classe)}${x.lezione ? ' · ' + esc(lezTitolo(x.lezione)) : ''}</small><b>${esc(x.titolo)}</b>${x.op ? `<span class="ric-txt">${esc(x.op)}</span>` : ''}</span></a>`;
  const rigaDom = g => `<a class="ric-item" href="/domande/#${esc(g.id)}">${img(g.im ? '/' + g.im : '')}<span><small>Le grandi domande · ${g.tappe} opere</small><b>${esc(g.titolo)}</b></span></a>`;
  function blocco(id, titolo, items, riga, quanti = 6) {
    if (!items.length) return '';
    const primi = items.slice(0, quanti).map(riga).join(''), resto = items.slice(quanti);
    return `<section class="ric-cat" id="ric-${id}"><h2>${titolo} <small>${items.length}</small></h2><div class="ric-lista">${primi}</div>
      ${resto.length ? `<details class="ric-altri"><summary>Mostra tutti (${items.length})</summary><div class="ric-lista" data-resto="${id}"></div></details>` : ''}</section>`;
  }
  function html(r, opz = {}) {
    const o = {slide: opz.slide || slideUrl, lezione: opz.lezione || '', compatto: !!opz.compatto};
    if (!r || r.vuota) return '';
    const parti = [], indice = [];
    const metti = (id, titolo, items, riga, quanti) => { const h = blocco(id, titolo, items, riga, quanti); if (h) { parti.push(h); indice.push([id, titolo, items.length]); } };
    for (const [t, titolo] of TIPI) metti(t, titolo, r.voci.filter(e => e.t === t), e => voce(e, o), o.compatto ? 2 : 4);
    metti('operazioni', 'Operazioni artistiche', r.operazioni, x => `<a class="ric-item ric-op" href="/laboratori/?operazione=${encodeURIComponent(x.nome)}"><span><small>Operazione artistica</small><b>${esc(x.nome)}</b><span class="ric-txt">${x.n === 1 ? '1 laboratorio' : x.n + ' laboratori'}</span></span></a>`);
    metti('laboratori', 'Laboratori', r.laboratori, rigaLab, o.compatto ? 3 : 6);
    metti('domande', 'Le grandi domande', r.domande, rigaDom, o.compatto ? 3 : 6);
    metti('atlante', 'Schede dell’Atlante', r.atlante, rigaAtl, o.compatto ? 3 : 6);
    metti('dedicate', 'Slide dedicate', r.dedicate, s => rigaSlide(s, o, r.parole), o.compatto ? 4 : 8);
    metti('citazioni', 'Citato nelle slide', r.citazioni, s => rigaSlide(s, o, r.parole), o.compatto ? 3 : 8);
    metti('altri', r.dedicate.length || r.citazioni.length ? 'Altri testi delle slide' : 'Testi delle slide', r.altri, s => rigaSlide(s, o, r.parole), o.compatto ? 3 : 8);
    const nav = !o.compatto && indice.length > 1 ? `<nav class="ric-nav" aria-label="Categorie">${indice.map(([id, t, n]) => `<a href="#ric-${id}" data-salta="ric-${id}">${t} <small>${n}</small></a>`).join('')}</nav>` : '';
    const corr = r.correzione ? `<p class="ric-corr">Risultati per <b>${esc(r.correzione)}</b> (hai scritto «${esc(r.q)}»).</p>` : '';
    const div = document.createElement('div');
    div.innerHTML = corr + nav + parti.join('');
    // il resto di ogni categoria si disegna solo quando si apre «Mostra tutti»
    const resti = {
      ...Object.fromEntries(TIPI.map(([t]) => [t, () => r.voci.filter(e => e.t === t).slice(o.compatto ? 2 : 4).map(e => voce(e, o))])),
      operazioni: () => [], laboratori: () => r.laboratori.slice(o.compatto ? 3 : 6).map(rigaLab), domande: () => r.domande.slice(o.compatto ? 3 : 6).map(rigaDom), atlante: () => r.atlante.slice(o.compatto ? 3 : 6).map(rigaAtl),
      dedicate: () => r.dedicate.slice(o.compatto ? 4 : 8).map(s => rigaSlide(s, o, r.parole)), citazioni: () => r.citazioni.slice(o.compatto ? 3 : 8).map(s => rigaSlide(s, o, r.parole)),
      altri: () => r.altri.slice(o.compatto ? 3 : 8).map(s => rigaSlide(s, o, r.parole))};
    div.querySelectorAll('details.ric-altri').forEach(d => d.addEventListener('toggle', () => {
      const box = d.querySelector('[data-resto]');
      if (d.open && !box.childElementCount) box.innerHTML = resti[box.dataset.resto]().join('');
    }));
    div.querySelectorAll('[data-salta]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); div.querySelector('#' + a.dataset.salta)?.scrollIntoView({block: 'start'}); }));
    return div;
  }
  return {carica, cerca, html, norm, pronto: () => !!D};
})();

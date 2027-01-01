/* Archivio delle immagini (/fonti/): tutte le immagini delle lezioni in una griglia a righe piene, con i crediti sotto.
   Dati: /dati/archivio.json, scritto da «node verifiche/immagini.mjs --aggiorna» (non si modifica a mano).
   Le righe si aggiungono scorrendo. Un tocco apre l'immagine grande con i crediti completi e il collegamento alla slide.
   #img (o niente) mostra le immagini; ogni altro indirizzo (#documenti, #ur, …) mostra «Opere e fonti». */
(() => {
  'use strict';
  const $ = id => document.getElementById(id), esc = window.Fonti.esc, LEZ = window.LEZIONI || [];
  const griglia = $('arGriglia'), barra = document.querySelector('.ar-barra'), visore = $('arVisore'), testata = document.querySelector('header.top');
  const sottoBarra = () => Math.max(0, barra.getBoundingClientRect().bottom); // sul telefono la barra scorre via
  const SPAZIO = 6, A_BLOCCO = 10;
  const piatto = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').toLowerCase();
  let tutte = [], scelte = [], righe = [], fatte = 0, largo = 0, aperta = -1, pronto = false;

  const credito = v => v.stato === 'non-documentata' ? 'Fonte da documentare'
    : [v.autore, v.licenza].filter(Boolean).join(' · ') || v.titolo || 'Fonte indicata';
  const indirizzo = (v, n) => window.INDIRIZZO_SLIDE ? window.INDIRIZZO_SLIDE(v.l, n) : '/' + v.l.cartella + (v.l.indirizzo || '#slide-') + n;

  /* ---------- griglia ---------- */
  // ogni riga riempie la larghezza; le immagini restano intere. Solo le più strette hanno un riquadro minimo, per far stare i crediti.
  function componi() {
    largo = griglia.clientWidth;
    const alta = Math.max(125, Math.min(300, 92 + largo * .07)), stretta = Math.min(.62, 104 / alta);
    righe = [];
    let da = 0, somma = 0;
    const chiudi = (a, h) => { righe.push({da, a, h}); da = a; somma = 0; };
    scelte.forEach((v, i) => {
      v.q = Math.max(v.r, stretta);
      const prima = somma, n = i - da, h = (largo - SPAZIO * n) / (somma + v.q);
      somma += v.q;
      if (h > alta) return;
      // si tiene l'altezza più vicina a quella voluta: con o senza questa immagine
      const senza = n ? (largo - SPAZIO * (n - 1)) / prima : Infinity;
      if (senza - alta < alta - h) { chiudi(i, senza); somma = v.q; } else chiudi(i + 1, h);
    });
    if (da < scelte.length) chiudi(scelte.length, Math.min(alta, (largo - SPAZIO * (scelte.length - da - 1)) / somma));
  }
  function aggiungi() {
    const pezzo = righe.slice(fatte, fatte + A_BLOCCO); fatte += pezzo.length;
    griglia.insertAdjacentHTML('beforeend', pezzo.map(({da, a, h}) => '<div class="ar-riga">' + scelte.slice(da, a).map((v, k) => {
      const c = credito(v);
      return `<button type="button" class="ar-t" data-i="${da + k}" style="width:${Math.floor(v.q * h * 100) / 100}px" title="${esc(v.nome + ' · ' + v.l.titolo)}"><img src="${esc(v.mini)}" alt="" loading="lazy" decoding="async" style="height:${h.toFixed(1)}px"><b>${esc(v.nome)}</b><small>${esc(c)}</small></button>`;
    }).join('') + '</div>').join(''));
    $('arFine').hidden = fatte < righe.length || !scelte.length;
  }
  const riempi = () => { while (fatte < righe.length && !$('archivio').hidden && griglia.getBoundingClientRect().bottom < innerHeight * 2.5) aggiungi(); };
  function disegna(tieni) {
    if (!pronto || $('archivio').hidden) return;
    componi(); griglia.innerHTML = ''; fatte = 0;
    if (!scelte.length) griglia.innerHTML = '<p class="ar-vuoto">Nessuna immagine con questi filtri.</p>';
    if (tieni > 0) {
      while (fatte < righe.length && righe[Math.max(0, fatte - 1)].a <= tieni) aggiungi();
      const t = griglia.querySelector(`[data-i="${tieni}"]`);
      if (t) scrollTo(0, t.getBoundingClientRect().top + scrollY - sottoBarra());
    }
    riempi();
  }
  function filtra() {
    const parole = piatto($('arCerca').value).split(/\s+/).filter(Boolean), l = $('arLezione').value, c = $('arCrediti').value;
    scelte = tutte.filter(v => (!l || v.l.id === l) && (!c || (c === 'si') === (v.stato !== 'non-documentata')) && parole.every(p => v.testo.includes(p)));
    const con = scelte.filter(v => v.stato !== 'non-documentata').length, num = n => n.toLocaleString('it-IT', {useGrouping: true});
    $('arConta').textContent = scelte.length === 1 ? '1 immagine' : `${num(scelte.length)} immagini · ${num(con)} con crediti`;
    if (scrollY && !$('archivio').hidden) scrollTo(0, 0);
    disegna();
  }

  /* ---------- immagine grande ---------- */
  const FRECCIA = {via: 'M6 6l12 12M18 6L6 18', prima: 'M15 5l-7 7 7 7', dopo: 'M9 5l7 7-7 7'};
  function mostra(i) {
    const v = scelte[i]; if (!v) return;
    aperta = i;
    const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`, num = n => window.numSlide ? window.numSlide(v.l.id, n) : n;
    const voci = [['Autore', esc(v.autore)], ['Licenza', v.licenza && (v.licenzaUrl ? link(v.licenzaUrl, v.licenza) : esc(v.licenza))],
      ['Fonte', v.url ? link(v.url, v.titolo || v.url.split('/')[2]) : esc(v.titolo)], ['Ultima verifica', v.verificata && window.Fonti.data(v.verificata)], ['Lezione', esc(v.l.titolo)]].filter(x => x[1]);
    const nota = [v.stato === 'non-documentata' && 'Fonte da documentare: non sappiamo ancora chi ha realizzato la foto né a quali condizioni si può riusare.',
      v.stato === 'dichiarata' && 'Autore indicato nella lezione, ancora da verificare.',
      v.stato === 'commons' && 'Stessa immagine trovata su Wikimedia Commons: non è detto che la foto della lezione venga da lì.', v.nota].filter(Boolean).join(' ');
    const tasto = (az, nome, no) => `<button type="button" data-az="${az}" aria-label="${nome}" title="${nome}"${no ? ' disabled' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FRECCIA[az]}"/></svg></button>`;
    visore.innerHTML = `<div class="av-foto"><img src="${esc(v.file)}" alt="${esc(v.nome)}"></div><div class="av-testo"><div class="av-tasti">${tasto('prima', 'Immagine precedente', i === 0)}${tasto('dopo', 'Immagine successiva', i === scelte.length - 1)}${tasto('via', 'Chiudi')}</div>
      <h2>${esc(v.nome)}</h2><dl>${voci.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${nota ? `<p class="av-nota">${esc(nota)}</p>` : ''}
      ${v.slide.map(n => `<a href="${esc(indirizzo(v, n))}">Apri la slide ${esc(num(n))}</a>`).join('')}</div>`;
    if (!visore.open) visore.showModal();
  }
  const passa = (d, az) => {
    if (!scelte[aperta + d]) return;
    mostra(aperta + d);
    const b = visore.querySelector(`[data-az=${az}]`); (b.disabled ? visore.querySelector('[data-az=via]') : b).focus();
  };
  visore.addEventListener('click', e => {
    const az = e.target.closest('[data-az]')?.dataset.az;
    if (az === 'via') visore.close(); else if (az) passa(az === 'dopo' ? 1 : -1, az);
  });
  visore.addEventListener('keydown', e => { if (e.key === 'ArrowRight') passa(1, 'dopo'); else if (e.key === 'ArrowLeft') passa(-1, 'prima'); });
  visore.addEventListener('close', () => {
    while (fatte < righe.length && !griglia.querySelector(`[data-i="${aperta}"]`)) aggiungi();
    const t = griglia.querySelector(`[data-i="${aperta}"]`); visore.innerHTML = '';
    if (t) { t.focus({preventScroll: true}); const r = t.getBoundingClientRect(); if (r.top < sottoBarra() || r.bottom > innerHeight - 60) t.scrollIntoView({block: 'center'}); }
  });
  griglia.addEventListener('click', e => { const t = e.target.closest('.ar-t'); if (t) mostra(+t.dataset.i); });

  /* ---------- le due viste ---------- */
  function vista() {
    const img = ['', '#img'].includes(location.hash), cambia = $('archivio').hidden === img;
    $('archivio').hidden = !img; $('documenti').hidden = img; $('arFiltri').hidden = $('arConta').hidden = !img;
    document.querySelectorAll('.ar-viste button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.vista === 'img') === img)));
    if (cambia) { scrollTo(0, 0); if (img) disegna(); }
  }
  document.querySelector('.ar-viste').addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = b.dataset.vista; });
  addEventListener('hashchange', vista); vista();

  const altezza = () => barra.style.setProperty('--ar-top', (getComputedStyle(testata).position === 'sticky' ? testata.offsetHeight : 0) + 'px');
  altezza();
  addEventListener('scroll', riempi, {passive: true});
  let attesa = 0;
  addEventListener('resize', () => { clearTimeout(attesa); attesa = setTimeout(() => {
    altezza(); if (griglia.clientWidth === largo) { riempi(); return; }
    const sotto = sottoBarra(), t = scrollY ? [...griglia.querySelectorAll('.ar-t')].find(x => x.getBoundingClientRect().bottom > sotto) : null;
    disegna(t ? +t.dataset.i : 0);
  }, 150); });
  $('arFiltri').addEventListener('submit', e => e.preventDefault());
  $('arLezione').onchange = $('arCrediti').onchange = filtra;
  let scrive = 0; $('arCerca').oninput = () => { clearTimeout(scrive); scrive = setTimeout(filtra, 200); };

  fetch('/dati/archivio.json?v=f9ebff3f').then(r => { if (!r.ok) throw Error('Archivio non disponibile'); return r.json(); }).then(db => {
    for (const l of LEZ) {
      if (!db.lezioni[l.id]) continue;
      $('arLezione').add(new Option(l.titolo, l.id));
      for (const riga of db.lezioni[l.id]) {
        const v = {}; db.campi.forEach((c, k) => { v[c] = riga[k] || ''; });
        const base = '/' + l.cartella;
        v.l = l; v.r = v.proporzione; v.mini = base + (v.miniatura ? v.file.replace('img/', 'img/th/').replace(/\.\w+$/, '.webp') : v.file); v.file = base + v.file;
        v.testo = piatto([v.nome, v.autore, v.titolo, v.licenza, l.titolo].join(' '));
        tutte.push(v);
      }
    }
    pronto = true; filtra();
  }).catch(() => { $('arConta').textContent = 'L’archivio non è disponibile in questo momento.'; });
})();

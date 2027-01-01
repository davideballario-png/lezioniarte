/* Fonti e crediti: componente comune (Atlante, pagina «Crediti e fonti», registro, presentazioni).
   Dati in /dati/fonti.json; regole in fonti/LEGGIMI.md. Mostra solo ciò che è scritto nei dati:
   un campo senza fonte consultata compare con il suo stato («dalla lezione», «da verificare»).
   window.Fonti.carica()                 → Promise con i dati
   window.Fonti.pannello(db, opera)      → <details> discreto con dati, immagini, rubrica e fonti
   window.Fonti.scheda(db, opera)        → HTML del contenuto (senza <details>)
   window.Fonti.opera(db, id) / perCatalogo(db, id) / perSlide(db, lezione, n)
   window.Fonti.registro(db)             → voci da verificare: quelle scritte e quelle ricavate dai dati
   window.Fonti.immagini(lezione)        → Promise con il registro delle immagini (/dati/immagini/<lezione>.json)
   window.Fonti.crediti(voci)            → HTML dell'elenco delle immagini con stato, autore, licenza e collegamento
   window.Fonti.lezione(M, lezione)      → tasto «Fonti» nelle presentazioni (chiamato da museo.js) */
(() => {
  'use strict';
  if (window.Fonti) return;
  const CAMPI = [['titolo','Titolo'],['autore','Autore o cultura'],['datazione','Datazione'],['tecnica','Tecnica'],
    ['materiali','Materiali'],['dimensioni','Dimensioni'],['collocazione','Collocazione'],['provenienza','Provenienza dell’opera']];
  const STATI = {
    'verificato': 'Verificato', 'incerto': 'Incerto nelle fonti', 'discordante': 'La lezione dice altro',
    'dalla-lezione': 'Dalla lezione, senza fonte', 'dal-catalogo': 'Dal catalogo, non ancora verificato', 'da-verificare': 'Da verificare'
  };
  const STATI_IMG = {'documentata': 'Documentata', 'commons': 'Trovata su Wikimedia Commons', 'dichiarata': 'Dichiarata, da verificare', 'non-documentata': 'Provenienza non documentata'};
  const RUBRICA = [['osservare','Cosa possiamo osservare'],['fonti','Cosa sappiamo dalle fonti'],
    ['interpretazioni','Quali interpretazioni sono state proposte'],['incerto','Cosa resta incerto']];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = s => { if (!s) return ''; const [a, m, g] = s.split('-'); return +g + '/' + +m + '/' + a; };
  let promessa = null;

  function carica() {
    promessa ||= fetch('/dati/fonti.json?v=1ccef6aa', {cache: 'no-cache'})
      .then(r => { if (!r.ok) throw Error('Fonti non disponibili'); return r.json(); })
      .catch(e => { promessa = null; throw e; });
    return promessa;
  }
  const registri = {};
  function immagini(lezione) {
    registri[lezione] ||= fetch('/dati/immagini/' + encodeURIComponent(lezione) + '.json', {cache: 'no-cache'})
      .then(r => { if (!r.ok) throw Error('Registro non disponibile'); return r.json(); })
      .catch(e => { delete registri[lezione]; throw e; });
    return registri[lezione];
  }
  // voci: [[file, dati], …] dal registro delle immagini
  const NOTE_IMG = {
    'commons': 'Un confronto automatico ha trovato la stessa immagine su Wikimedia Commons. Non è detto che la foto della lezione venga da lì.',
    'non-documentata': 'Non sappiamo ancora chi ha realizzato la foto né a quali condizioni si può riusare.'
  };
  function crediti(voci, opz = {}) {
    const usate = new Set();
    return `<ul class="fn-img fn-crediti">${voci.map(([file, i], n) => {
      const righe = [['Autore', i.autore && esc(i.autore)],
        ['File', i.url && `<a href="${esc(i.url)}" rel="noopener" target="_blank">${esc(i.titolo || 'pagina della fonte')}</a>`],
        ['Licenza indicata', i.licenza && (i.licenzaUrl ? `<a href="${esc(i.licenzaUrl)}" rel="noopener" target="_blank">${esc(i.licenza)}</a>` : esc(i.licenza))],
        ['Ultima verifica', i.verificata && data(i.verificata)]].filter(r => r[1]).map(([a, b]) => `<li><b>${a}:</b> ${b}</li>`).join('');
      const nota = usate.has(i.stato) || opz.note === false ? '' : NOTE_IMG[i.stato] || ''; usate.add(i.stato);
      return `<li><span>${esc(i.didascalia || 'Immagine ' + (n + 1))}${opz.slide ? ' · ' + opz.slide(i.slide) : ''}</span> ${bollo(i.stato, STATI_IMG)}${righe ? `<ul>${righe}</ul>` : ''}${nota || i.nota ? `<small>${esc([nota, i.nota].filter(Boolean).join(' '))}</small>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  const opera = (db, id) => db.opere.find(o => o.id === id) || null;
  const perCatalogo = (db, id) => db.opere.find(o => o.catalogo === id) || null;
  const perSlide = (db, lezione, n) => db.opere.filter(o => o.lezione === lezione && ((n >= o.slide[0] && n <= o.slide[1]) || (o.anche || []).includes(n)));

  // numerazione delle fonti citate in una scheda, nell'ordine in cui compaiono
  function citazioni(db, o) {
    const ordine = [];
    const usa = ids => (ids || []).forEach(id => { if (db.fonti[id] && !ordine.includes(id)) ordine.push(id); });
    for (const [k] of CAMPI) usa(o.dati?.[k]?.fonti);
    usa(o.fontiExtra);
    for (const [k] of RUBRICA) (o.rubrica?.[k] || []).forEach(v => usa(v.fonti));
    return ordine;
  }
  const rimandi = (ids, ordine, pre) => (ids || []).filter(id => ordine.includes(id))
    .map(id => `<a class="fn-rif" href="#fn-${esc(pre)}-${esc(id)}" title="Fonte ${ordine.indexOf(id) + 1}">[${ordine.indexOf(id) + 1}]</a>`).join('');
  const linkFonte = f => f.url ? `<a href="${esc(f.url)}" rel="noopener" target="_blank">${esc(f.titolo)}</a>` : esc(f.titolo); // il libro di testo non ha un indirizzo
  const bollo = (stato, mappa) => stato ? `<span class="fn-stato fn-${esc(stato)}">${esc((mappa || STATI)[stato] || stato)}</span>` : '';

  function scheda(db, o, opz = {}) {
    if (!o) return '<p class="fn-vuoto">Per quest’opera le fonti non sono ancora documentate.</p>';
    const ordine = citazioni(db, o);
    const righe = CAMPI.map(([k, nome]) => {
      const c = o.dati?.[k];
      if (!c) return `<div class="fn-riga fn-manca"><dt>${nome}</dt><dd>Non ancora documentato.</dd></div>`;
      return `<div class="fn-riga"><dt>${nome}</dt><dd>${c.valore ? esc(c.valore) : '<i>Non indicato</i>'} ${rimandi(c.fonti, ordine, o.id)} ${bollo(c.stato)}${c.nota ? `<small>${esc(c.nota)}</small>` : ''}</dd></div>`;
    }).join('');
    const immagini = (o.immagini || []).map(i => {
      const voci = [['Provenienza', i.provenienza], ['Autore', i.autore],
        ['Collegamento alla fonte', i.url ? `<a href="${esc(i.url)}" rel="noopener" target="_blank">${esc(i.url.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>` : null, true],
        ['Licenza', i.licenza], ['Condizioni di riutilizzo', i.condizioni], ['Ultima verifica', data(i.verificata)]]
        .filter(v => v[1]).map(([n, v, html]) => `<li><b>${n}:</b> ${html ? v : esc(v)}</li>`).join('');
      return `<li><span>${esc(i.descrizione || i.file.split('/').pop())}${i.slide ? ` · slide ${window.numSlide ? numSlide(o.lezione, i.slide) : i.slide}` : ''}</span> ${bollo(i.stato, STATI_IMG)}
        ${voci ? `<ul>${voci}</ul>` : ''}${i.stato === 'non-documentata' ? '<small>Non sappiamo ancora chi ha scattato la foto né a quali condizioni si può riusare.</small>' : ''}${i.nota ? `<small>${esc(i.nota)}</small>` : ''}</li>`;
    }).join('');
    const r = o.rubrica;
    const rubrica = r ? `<section class="fn-rubrica"><h3>Le cose stanno proprio così?</h3>${RUBRICA.map(([k, nome], n) => {
      const voci = (r[k] || []).map(v => typeof v === 'string' ? `<li>${esc(v)}</li>` : `<li>${esc(v.testo)} ${rimandi(v.fonti, ordine, o.id)}</li>`).join('');
      return `<div class="fn-r fn-r-${k}"><h4><span>${n + 1}</span>${nome}</h4>${voci ? `<ul>${voci}</ul>` : `<p class="fn-vuoto">${k === 'interpretazioni' ? 'Le fonti consultate non riportano interpretazioni diverse.' : 'Ancora da documentare.'}</p>`}</div>`;
    }).join('')}</section>` : (opz.rubrica === false ? '' : '<p class="fn-vuoto">La rubrica «Le cose stanno proprio così?» per quest’opera è in preparazione.</p>');
    const fonti = ordine.length ? `<ol class="fn-fonti">${ordine.map(id => { const f = db.fonti[id];
      return `<li id="fn-${esc(o.id)}-${esc(id)}">${esc(f.ente)} · ${linkFonte(f)} <small>${f.consultata ? 'consultata il ' + data(f.consultata) : 'non ancora consultata'}${f.nota ? ' · ' + esc(f.nota) : ''}</small></li>`; }).join('')}</ol>`
      : '<p class="fn-vuoto">Nessuna fonte ancora consultata: i dati vengono dalla lezione.</p>';
    return `<p class="fn-verifica">${o.verificata ? 'Ultima verifica: ' + data(o.verificata) : 'Non ancora verificata con fonti esterne.'}</p>
      <dl class="fn-dati">${righe}</dl>
      ${rubrica}
      <h3>Immagini</h3>${immagini ? `<ul class="fn-img">${immagini}</ul>` : '<p class="fn-vuoto">Nessuna immagine documentata.</p>'}
      <h3>Fonti</h3>${fonti}
      ${opz.collegamento === false ? '' : `<p class="fn-altro"><a href="/fonti/${o.nonDocumentata ? '' : '#' + esc(o.id)}">Crediti e fonti del sito</a></p>`}`;
  }

  function pannello(db, o, opz = {}) {
    const d = document.createElement('details');
    d.className = 'fonti-pannello';
    d.innerHTML = `<summary>Fonti e crediti${o?.verificata ? '' : ' <small>da verificare</small>'}</summary><div class="fn-corpo">${scheda(db, o, opz)}</div>`;
    return d;
  }

  // scheda del catalogo dell'Atlante non ancora documentata in fonti.json: mostra i campi che il catalogo ha già
  function daCatalogo(db, x, datazione) {
    const c = v => v ? {valore: v, fonti: [], stato: 'dal-catalogo'} : null;
    const dati = {titolo: c(x.titolo), autore: c(x.autoreCultura), datazione: c(datazione), tecnica: c(x.tecnica), materiali: c(x.materiali),
      dimensioni: c(x.dimensioni), collocazione: c(x.conservazione), provenienza: c(x.provenienza)};
    for (const k in dati) if (!dati[k]) delete dati[k];
    const url = x.fonteMuseale || x.fonte;
    const fonti = url ? {...db.fonti, catalogo: {ente: 'Indicata nel catalogo', titolo: url.replace(/^https:\/\/(www\.)?/, '').split('/')[0], url, consultata: null, nota: x.bibliografia || ''}} : db.fonti;
    const immagini = x.file ? [{file: x.file, descrizione: 'Immagine della scheda', provenienza: x.creditiFoto || null, licenza: x.licenzaImmagine || null, stato: x.creditiFoto ? 'dichiarata' : 'non-documentata'}] : [];
    return {db: {...db, fonti}, opera: {id: x.id, verificata: null, dati, immagini, nonDocumentata: true, fontiExtra: url ? ['catalogo'] : []}};
  }
  function pannelloCatalogo(db, x, datazione) {
    const o = perCatalogo(db, x.id);
    if (o) return pannello(db, o);
    const p = daCatalogo(db, x, datazione);
    return pannello(p.db, p.opera, {rubrica: true, collegamento: true});
  }

  // voci del registro interno: quelle scritte in daVerificare più le lacune ricavate dai dati
  function registro(db) {
    const voci = (db.daVerificare || []).filter(v => !v.chiuso).map(v => ({...v, origine: 'scritta'}));
    for (const o of db.opere) {
      const nome = o.dati?.titolo?.valore || o.id;
      for (const [k, etichetta] of CAMPI) {
        const c = o.dati?.[k];
        if (!c) voci.push({id: o.id + '-' + k, opera: o.id, lezione: o.lezione, slide: o.slide[0], testo: nome + ' · ' + etichetta, problema: 'Campo non ancora documentato.', fonti: [], priorita: 'bassa', origine: 'automatica'});
        else if (c.stato === 'dalla-lezione' || c.stato === 'da-verificare') voci.push({id: o.id + '-' + k, opera: o.id, lezione: o.lezione, slide: o.slide[0], testo: nome + ' · ' + etichetta + (c.valore ? ': ' + c.valore : ''), problema: c.stato === 'dalla-lezione' ? 'Dato preso dalla lezione, senza una fonte consultata.' : 'Dato mancante.', fonti: [], priorita: 'bassa', origine: 'automatica'});
      }
      for (const i of o.immagini || []) if (i.stato !== 'documentata')
        voci.push({id: o.id + '-img-' + i.file.split('/').pop(), opera: o.id, lezione: o.lezione, slide: i.slide, testo: nome + ' · immagine «' + (i.descrizione || i.file) + '»', problema: i.stato === 'dichiarata' ? 'Crediti dichiarati, ma senza collegamento alla fonte originale.' : 'Provenienza, autore e licenza dell’immagine non documentati.', fonti: [], priorita: 'media', origine: 'automatica'});
      if (!o.rubrica) voci.push({id: o.id + '-rubrica', opera: o.id, lezione: o.lezione, slide: o.slide[0], testo: nome + ' · rubrica «Le cose stanno proprio così?»', problema: 'Rubrica non ancora scritta.', fonti: [], priorita: 'bassa', origine: 'automatica'});
    }
    for (const [id, f] of Object.entries(db.fonti)) if (!f.consultata)
      voci.push({id: 'fonte-' + id, opera: null, lezione: null, slide: null, testo: f.ente + ' · ' + f.titolo, problema: 'Fonte citata ma non ancora consultata.', fonti: [id], priorita: 'bassa', origine: 'automatica'});
    const peso = {alta: 0, media: 1, bassa: 2};
    return voci.sort((a, b) => peso[a.priorita] - peso[b.priorita] || (a.origine === b.origine ? 0 : a.origine === 'scritta' ? -1 : 1));
  }

  /* ---------- presentazioni: tasto discreto in basso a sinistra: opere documentate e immagini della slide ---------- */
  function lezione(M, id) {
    if (!M || !id || document.getElementById('fontiTasto')) return;
    Promise.all([carica(), immagini(id).catch(() => null)]).then(([db, reg]) => {
      const perPagina = new Map(); // slide → immagini del registro
      for (const v of Object.entries(reg?.immagini || {})) for (const n of v[1].slide) { if (!perPagina.has(n)) perPagina.set(n, []); perPagina.get(n).push(v); }
      if (!perPagina.size && !db.opere.some(o => o.lezione === id)) return;
      const d = document;
      if (!d.querySelector('link[href^="/fonti/fonti.css"]')) { const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = '/fonti/fonti.css?v=ff82bb0a'; d.head.append(l); }
      const tasto = d.createElement('button');
      tasto.type = 'button'; tasto.id = 'fontiTasto'; tasto.hidden = true;
      tasto.setAttribute('aria-expanded', 'false'); tasto.setAttribute('aria-controls', 'fontiFoglio');
      tasto.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 9v5M10 6.2v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Fonti</span>';
      const foglio = d.createElement('aside');
      foglio.id = 'fontiFoglio'; foglio.hidden = true; foglio.setAttribute('aria-label', 'Fonti e crediti');
      const ferma = el => { for (const t of ['click','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup','wheel']) el.addEventListener(t, e => e.stopPropagation());
        // Invio, Spazio, Esc e scorrimento restano qui; frecce laterali e telecomando continuano a cambiare slide
        el.addEventListener('keydown', e => { if (!['ArrowLeft','ArrowRight','PageUp','PageDown'].includes(e.key)) e.stopPropagation(); }); };
      ferma(tasto); ferma(foglio);
      d.body.append(tasto, foglio);
      let attuali = [], foto = [];
      const apri = (on, fuoco = true) => {
        foglio.hidden = !on; tasto.setAttribute('aria-expanded', String(on));
        if (on) {
          foglio.innerHTML = `<header><h2>Fonti e crediti</h2><button type="button" class="fn-chiudi" aria-label="Chiudi le fonti">×</button></header>` +
            attuali.map(o => `<section><h2 class="fn-titolo">${esc(o.dati?.titolo?.valore || o.id)}</h2>${scheda(db, o)}</section>`).join('') +
            (foto.length ? `<section><h2 class="fn-titolo">${foto.length > 1 ? 'Immagini di questa slide' : 'Immagine di questa slide'}</h2>${crediti(foto)}<p class="fn-altro"><a href="/fonti/#img">Crediti e fonti del sito</a></p></section>` : '');
          foglio.querySelector('.fn-chiudi').onclick = () => { apri(false); tasto.focus(); };
          if (fuoco) foglio.querySelector('.fn-chiudi').focus();
        }
      };
      tasto.onclick = () => apri(foglio.hidden);
      // Esc chiude il pannello ovunque sia il fuoco (in cattura, prima degli altri comandi)
      addEventListener('keydown', e => { if (e.key === 'Escape' && !foglio.hidden) { e.stopPropagation(); apri(false); tasto.focus(); } }, true);
      foglio.addEventListener('click', e => {
        const a = e.target.closest('.fn-rif'); if (!a) return;
        e.preventDefault(); foglio.querySelector('#' + CSS.escape(a.getAttribute('href').slice(1)))?.scrollIntoView({block: 'nearest'});
      });
      let ultima = -1, attesa = 0;
      // nascosto anche con l'immagine ingrandita o l'indice aperto
      const coperto = () => { try { return !!(M.zoomAperto?.() || M.indiceAperto?.()); } catch (e) { return false; } };
      // si scrive solo se cambia: riscrivere «hidden» risveglierebbe l'osservatore a ogni fotogramma
      const mostra = () => { attesa = 0; const n = !(attuali.length || foto.length) || (coperto() && foglio.hidden); if (tasto.hidden !== n) tasto.hidden = n; };
      new MutationObserver(() => { attesa ||= requestAnimationFrame(mostra); })
        .observe(d.body, {attributes: true, subtree: true, attributeFilter: ['class', 'hidden']});
      const aggiorna = () => {
        const i = M.cur(); if (i === ultima) return; ultima = i;
        attuali = perSlide(db, id, i + 1); foto = perPagina.get(i + 1) || [];
        mostra();
        tasto.title = attuali.length ? 'Fonti e crediti: ' + attuali.map(o => o.dati?.titolo?.valore || o.id).join(', ') : 'Fonti e crediti delle immagini';
        if (!foglio.hidden) { if (attuali.length || foto.length) apri(true, false); else apri(false); }
      };
      new MutationObserver(aggiorna).observe(M.contatore, {childList: true, characterData: true, subtree: true});
      aggiorna();
    }).catch(() => {});
  }

  // rimandi [1] [2]: scorre alla fonte senza cambiare l'indirizzo (l'Atlante usa l'indirizzo per la scheda)
  document.addEventListener('click', e => {
    const a = e.target.closest?.('.fn-rif'); if (!a) return;
    e.preventDefault(); document.getElementById(a.getAttribute('href').slice(1))?.scrollIntoView({block: 'nearest'});
  });

  window.Fonti = {carica, immagini, crediti, linkFonte, opera, perCatalogo, perSlide, scheda, pannello, pannelloCatalogo, daCatalogo, registro, lezione, esc, data, CAMPI, STATI, STATI_IMG, RUBRICA};
})();

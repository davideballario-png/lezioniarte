/* Modello di pagina del laboratorio (/laboratori/#<id>) e vista da proiettare (/laboratori/#proietta/<id>).
   Tre sezioni (Prima della lezione · In classe · Dopo la lezione) e il pannello del docente «Come lo insegno?».
   Ogni voce legge il campo omonimo di laboratori/laboratori.js; alcune, se il campo manca, usano dati reali
   già presenti nel sito (indicati qui sotto con «se manca»). Le voci vuote e le sezioni vuote non compaiono.
   Per il docente: «Prima della lezione», «Valutazione delle decisioni», «Come lo insegno?» e l'elenco dei campi
   da completare sono chiusi all'apertura, non compaiono in modalità Studente né nella vista da proiettare.
   Per aggiungere una voce basta una riga in SEZIONI o INSEGNO e il campo nel catalogo. */
window.PaginaLab = (() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const frasi = t => String(t || '').trim().split(/(?<=[.!?])\s+(?=[A-ZÀ-Ú«"“])/).map(s => s.trim()).filter(Boolean);

  // k: campo del catalogo · t: titolo · v: valore (se manca il campo) · docente: solo per il docente
  // calcolata: il campo del catalogo con lo stesso nome (tempo, materiali, app, opera…) è un dato grezzo, sempre presentato da v
  const SEZIONI = [
    {id:'prima', titolo:'Prima della lezione', docente:true, voci:[
      {k:'obiettivi', t:'Obiettivi'},
      {k:'tempo', t:'Durata', calcolata:true, v:(l, c) => c.minuti(l.tempo)},
      {k:'materiali', t:'Materiali', calcolata:true, v:(l, c) => c.materiali(l)},
      {k:'preparazione', t:'Preparazione', v:l => l.nota},                    // se manca: indicazione per aprire l'app
      {k:'difficolta', t:'Difficoltà prevedibili'},
      {k:'senzaTablet', t:'Alternativa senza tablet', v:(l, c) => c.alternativa(l)} // se manca: consegna su carta della stessa lezione
    ]},
    {id:'classe', titolo:'In classe', voci:[
      {k:'frase', t:'La consegna in una frase', v:l => frasi(l.consegna || l.descrizione).length === 1 ? frasi(l.consegna || l.descrizione)[0] : '', cls:'frase'},
      {k:'passaggi', t:'Consegna', v:l => frasi(l.consegna).length > 1 ? {ol:frasi(l.consegna)} : ''},
      {k:'app', t:'Applicazione interattiva', calcolata:true, v:(l, c) => c.app(l)},
      {k:'stampabili', t:'Materiali stampabili', calcolata:true, v:(l, c) => c.stampabili(l)},
      {k:'dimostrazione', t:'Dimostrazione tecnica'},
      {k:'timer', t:'Timer', calcolata:true, v:(l, c) => c.timer(l), facoltativa:true}
    ]},
    {id:'dopo', titolo:'Dopo la lezione', voci:[
      {k:'confronto', t:'Confronto fra elaborati'},
      {k:'opera', t:'Opera di riferimento', calcolata:true, v:(l, c) => c.opera(l)},
      {k:'domande', t:'Domande di discussione', v:(l, c) => c.domande(l)},    // se manca: domande della slide e della lezione
      {k:'valutazione', t:'Valutazione delle decisioni', docente:true},
      {k:'autovalutazione', t:'Autovalutazione', v:l => l.verifica},           // se manca: «verifica il risultato»
      {k:'estensioni', t:'Possibili estensioni', v:(l, c) => c.collegati(l)}    // se manca: altri laboratori collegati
    ]}
  ];
  const INSEGNO = [
    {k:'introdurre', t:'Come introdurre l’attività'},
    {k:'nonAnticipare', t:'Cosa evitare di anticipare'},
    {k:'bloccati', t:'Quando gli studenti sono bloccati'},
    {k:'simili', t:'Quando tutti producono risultati simili'},
    {k:'italiano', t:'Per chi conosce poco l’italiano', v:(l, c) => c.parole(l)} // se manca: parole chiave del Ripasso
  ];

  // Testo → paragrafo; elenco → punti; {ol} → passaggi numerati; {html} → markup già sicuro.
  function valore(x) {
    if (x == null || x === '' || (Array.isArray(x) && !x.length)) return '';
    if (Array.isArray(x)) return '<ul>' + x.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>';
    if (typeof x === 'object') return x.html || (x.ol && x.ol.length ? '<ol>' + x.ol.map(v => '<li>' + esc(v) + '</li>').join('') + '</ol>' : '');
    return frasi(x).length > 1 && String(x).length > 220 ? frasi(x).map(p => '<p>' + esc(p) + '</p>').join('') : '<p>' + esc(x) + '</p>';
  }
  const leggi = (voce, l, c) => { const p = voce.calcolata ? null : l[voce.k]; return valore(p != null && p !== '' && !(Array.isArray(p) && !p.length) ? p : voce.v ? voce.v(l, c) : ''); };
  // Voci rimaste vuote anche dopo i dati reali di ripiego: il docente sa quali campi scrivere (solo per il docente).
  function mancanti(l, c) {
    const v = [...SEZIONI.flatMap(s => s.voci), ...INSEGNO.map(x => ({...x, ins:true}))].filter(x => !x.facoltativa && !x.calcolata && !['frase','passaggi'].includes(x.k));
    return v.filter(x => x.ins ? !valore((l.insegno || {})[x.k]) && !(x.v && valore(x.v(l, c))) : !leggi(x, l, c)).map(x => x.t);
  }

  function pagina(l, c) {
    const docente = !c.studente;
    const sezioni = SEZIONI.filter(s => docente || !s.docente).map(s => {
      const voci = s.voci.filter(v => docente || !v.docente).map(v => {
        const h = leggi(v, l, c);
        if (!h) return '';
        const corpo = `<h3>${esc(v.t)}</h3>${h}`;
        return v.docente ? `<details class="voce docente"><summary>${esc(v.t)} <small>· per il docente</small></summary>${h}</details>`
          : `<div class="voce ${v.cls || ''}" data-voce="${v.k}">${corpo}</div>`;
      }).filter(Boolean);
      if (!voci.length) return '';
      const testa = `<h2 id="lab-${s.id}">${esc(s.titolo)}</h2>`;
      return s.docente ? `<details class="sez docente" id="sez-${s.id}"><summary><span>${esc(s.titolo)}</span><small>per il docente · tocca per aprire</small></summary><div class="voci">${voci.join('')}</div></details>`
        : `<section class="sez" id="sez-${s.id}">${testa}<div class="voci">${voci.join('')}</div></section>`;
    }).join('');
    let pannello = '';
    if (docente) {
      const ins = l.insegno || {};
      const voci = INSEGNO.map(v => { const h = valore(ins[v.k] != null && ins[v.k] !== '' ? ins[v.k] : v.v ? v.v(l, c) : ''); return h ? `<div class="voce"><h3>${esc(v.t)}</h3>${h}</div>` : ''; }).filter(Boolean);
      const m = mancanti(l, c);
      pannello = `<details class="insegno docente" id="come-lo-insegno"><summary><span>Come lo insegno?</span><small>preparazione del docente · non compare agli studenti</small></summary>
        ${voci.length ? `<div class="voci">${voci.join('')}</div>` : '<p class="vuoto">Nessuna indicazione ancora per questo laboratorio.</p>'}
        ${m.length ? `<p class="manca">Voci ancora vuote, da scrivere in <code>laboratori/laboratori.js</code> se servono: ${esc(m.join(', '))}.</p>` : ''}</details>`;
    }
    return sezioni + pannello;
  }

  // Vista per la classe: solo ciò che serve agli studenti, a caratteri grandi.
  function proiezione(l, c) {
    const f = frasi(l.consegna || l.descrizione);
    const img = c.immagine(l);
    return `<div class="proietta-in">
      ${img ? `<figure>${img}</figure>` : ''}
      <div class="proietta-tx">
        <small>${esc(c.etichetta(l))}</small>
        <h1>${esc(l.titolo)}</h1>
        ${l.frase ? `<p class="frase">${esc(l.frase)}</p>` : f.length === 1 ? `<p class="frase">${esc(f[0])}</p>` : f.length ? `<ol class="passi">${f.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
        ${c.app(l) ? `<div class="proietta-app">${c.app(l).html}</div>` : ''}
        ${c.timer(l).html}
      </div></div>`;
  }

  /* Timer facoltativo: non parte da solo. */
  function timer(box) {
    const out = box.querySelector('output'), via = box.querySelector('.t-via');
    let totale = +box.dataset.min * 60, resto = totale, t = null, fine = 0;
    const mostra = () => { const m = Math.floor(resto / 60), s = resto % 60; out.textContent = m + ':' + String(s).padStart(2, '0'); box.classList.toggle('finito', resto <= 0); };
    const ferma = () => { clearInterval(t); t = null; via.textContent = resto < totale && resto > 0 ? 'Riprendi' : 'Avvia'; via.setAttribute('aria-pressed', 'false'); };
    via.onclick = () => {
      if (t) return ferma();
      if (resto <= 0) resto = totale;
      fine = Date.now() + resto * 1000;
      t = setInterval(() => { resto = Math.max(0, Math.round((fine - Date.now()) / 1000)); mostra(); if (!resto) { ferma(); out.textContent = 'Tempo!'; } }, 250);
      via.textContent = 'Pausa'; via.setAttribute('aria-pressed', 'true');
    };
    box.querySelector('.t-zero').onclick = () => { ferma(); resto = totale; mostra(); };
    box.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
      ferma(); totale = resto = +b.dataset.m * 60; mostra();
      box.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    });
    mostra();
    return {attivo:() => !!t};
  }
  return {pagina, proiezione, timer, frasi, SEZIONI, INSEGNO};
})();

/* Disegna la home (tre classi) e le pagine delle classi (lezioni | laboratori).
   I contenuti stanno in dati/lezioni.js e laboratori/laboratori.js. */
{
const B = document.body, ROOT = B.dataset.root || '';
const CL = window.CLASSI || [], LZ = window.LEZIONI || [];
const LB = (window.LABORATORI || []).filter(x => x && x.titolo && x.foto && x.foto.length);
/* laboratori del catalogo unico (laboratori/laboratori.js) collegati a una lezione: tasto «Prova tu» */
const labLez = id => (window.LABORATORI || []).filter(x => x && x.lezione === id).length;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const N = (n, one, many) => n === 1 ? '1 ' + one : n + ' ' + many;
const arrow = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
const num = c => esc(c.n.replace('ª', '')) + '<sup>a</sup>';
const ICON_LEZ = '<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="5" width="22" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9.5v6l5-3z" fill="currentColor"/><path d="M9 24h10" stroke="currentColor" stroke-width="2"/></svg>';
const ICON_LAB = '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 23c3 0 5-1.5 5-4 0-1.6-1.2-2.8-2.7-2.8S5 17.5 5 19c0 2-1 3-2 3.6.6.3 1.2.4 2 .4z" fill="currentColor"/><path d="M11 16.5 23.5 4a1.6 1.6 0 0 1 2.3 2.3L13.3 18.8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* "classe" è la classe principale; "anche" le altre in cui la lezione o il laboratorio compare (vedi dati/lezioni.js) */
const altre = x => window.ALTRE_CLASSI ? window.ALTRE_CLASSI(x) : (x.anche || []);
const inClass = (x, id) => x.classe === id || altre(x).includes(id);
const ruolo = (l, id) => window.RUOLO ? window.RUOLO(l, id) : '';
const nomeClasse = id => (CL.find(x => x.id === id) || {nome: ''}).nome.toLowerCase();
/* conteggio: lezioni della classe e, a parte, quelle di altre classi usate come ripasso o approfondimento */
const conta = (lz, id) => {
  const proprie = lz.filter(l => l.classe === id).length, altri = lz.length - proprie;
  return N(proprie, 'lezione', 'lezioni') + (altri ? ' · ' + altri + (lz.filter(l => ruolo(l, id) === 'ripasso').length === altri ? ' di ripasso' : ' condivise') : '');
};
const labsOf = id => LB.filter(x => inClass(x, id));
const lezOf = id => LZ.filter(x => inClass(x, id)).sort((a,b) => a.linea[0]-b.linea[0] || a.linea[1]-b.linea[1]);

const classe = CL.find(x => x.id === B.dataset.classe);
const anno = c => c.n.charAt(0);
const leggi = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
/* sezioni e modalità: dati/sezioni.js (window.ARTE). Docente/Studente cambia solo ciò che si vede. */
const A = window.ARTE;
const isStudente = () => A ? A.studente() : leggi('arte-modo') === 'studente';
const valido = g => A ? A.gruppo(g) : (/^[123][A-Z]?$/.test(g) ? g : '');
const visitaG = () => A ? A.gruppoVisita() : '';
function gruppoDi(c) {
  const v = visitaG();                       // studente arrivato da un collegamento condiviso
  if (v && v[0] === anno(c)) return v;
  const g = valido(leggi('arte-gruppo-' + c.id));
  return g && g[0] === anno(c) ? g : anno(c);
}
/* docente: /seconda/?sezione=2B sceglie la sezione (come il menu) */
if (classe && A && !A.inVisita()) {
  const u = A.daIndirizzo().gruppo;
  if (u && u[0] === anno(classe)) try { localStorage.setItem('arte-gruppo-' + classe.id, u); } catch {}
}
const indirizzo = (l,g) => ROOT + l.cartella + 'index.html?gruppo=' + g;
const strumenti = document.createElement('nav');
strumenti.className = 'strumenti';
strumenti.setAttribute('aria-label','Strumenti per la lezione');
strumenti.innerHTML = `<a href="/atlante/">Atlante</a><a href="/atlante/opere.html">Mappa delle opere</a><a href="/atlante/operazioni.html">Operazioni</a><a href="/domande/">Grandi domande</a><a href="/studio/#cerca">Cerca</a><a href="/studio/#percorsi">Ripassi</a><a href="/laboratori/">Laboratori</a><a href="/studio/#confronto">Confronta opere</a><a href="/approfondimenti/">Approfondimenti</a><a href="/offline/">Senza connessione</a><a href="/fonti/">Crediti e fonti</a><a href="/prepara/" class="solo-docente">Prepara lezione</a>
<label>Modalità <select id="modo"><option value="docente">Docente</option><option value="studente">Studente</option></select></label>`;
document.querySelector('.intro, .head').after(strumenti);
const modo = strumenti.querySelector('select');
modo.value = isStudente() ? 'studente' : 'docente';
modo.onchange = () => {
  if (A) A.impostaModo(modo.value); else try { localStorage.setItem('arte-modo',modo.value); } catch {}
  aggiorna();
};
const barra = document.createElement('div');
barra.className = 'ripresa';
document.querySelector('.intro, .head').after(barra);
if (classe) {
  barra.innerHTML = '<label>Sezione <select id="gruppo"></select></label>';
  const scelta = barra.querySelector('select');
  scelta.add(new Option('Senza sezione',anno(classe)));
  // sezioni di dati/sezioni.js; una sezione salvata ma tolta dall'elenco resta selezionabile, per non perdere il segnalibro
  const elenco = A ? A.sezioniDi(classe.id) : [];
  const salvata = valido(leggi('arte-gruppo-' + classe.id));
  if (salvata.length === 2 && salvata[0] === anno(classe) && !elenco.includes(salvata)) elenco.push(salvata);
  for (const g of elenco) scelta.add(new Option(g,g));
  scelta.value = gruppoDi(classe);
  scelta.onchange = () => {
    try { localStorage.setItem('arte-gruppo-' + classe.id, scelta.value); } catch {}
    aggiorna();
  };
}
const stato = document.createElement('div');
stato.setAttribute('aria-live','polite');
barra.append(stato);
function aggiorna() {
  const studente = modo.value==='studente';
  if(classe) barra.querySelector('label').hidden=studente;
  document.querySelectorAll('.condividi').forEach(b => { b.hidden = studente; });
  strumenti.querySelectorAll('.solo-docente').forEach(a => { a.hidden = studente; });   // Prepara lezione: solo per il docente
  const g = classe ? barra.querySelector('select').value : leggi('arte-ultima');
  const c = CL.find(x => anno(x) === g[0]);
  document.querySelectorAll('[data-lezione]').forEach(a => {
    const l = LZ.find(x => x.id === a.dataset.lezione);
    const base = CL[l.linea[0]];
    const da = CL.find(x => x.id === a.dataset.da), n = a.dataset.slide;   // fasce della home: classe e slide di partenza
    a.href = studente ? '/studio/#leggi/'+l.id+'/'+(n || 1) : indirizzo(l, classe ? g : gruppoDi(da || (inClass(l,base.id) ? base : CL.find(x=>x.id===l.classe)))) + (n ? '#slide-'+n : '');
  });
  if(studente){
    // avanzamento dello studente, separato per sezione; mai i segnalibri del docente
    const k = x => A ? A.chiave(x) : x, vg = visitaG();
    const ult=leggi(k('studio-ultimo')), punto=LZ.some(x=>x.id===ult) ? window.PUNTO_STUDIO(ult, k) : null;
    const l=punto && LZ.find(x=>x.id===punto.id), n=punto && punto.n;
    let pres = '';
    if (vg) try {
      const p = JSON.parse(leggi('arte-studente-' + vg)), lp = LZ.find(x => x.id === p?.id);
      if (rinumera(p)) try { localStorage.setItem('arte-studente-' + vg, JSON.stringify(p)); } catch {}
      if (lp && /^#(?:slide-)?\d+$/.test(p.hash) && (!classe || inClass(lp,classe.id))) pres = `<a href="${A.linkStudente('/'+lp.cartella, vg, p.hash)}">Riprendi la presentazione · ${esc(lp.titolo)} · slide ${numSlide(lp.id, p.hash.replace(/\D/g,''))}</a>`;
    } catch {}
    stato.innerHTML=(vg ? `<strong>${vg.length === 2 ? 'Sezione ' + esc(vg) : esc(A.etichetta(vg))}</strong>` : '') + pres + (l && n && (!classe || inClass(l,classe.id)) ?
      `<a href="/studio/#leggi/${l.id}/${n}">Riprendi la lettura · ${esc(l.titolo)} · slide ${numSlide(l.id, n)}</a>` :
      (pres ? '' : 'Apri una lettura con immagini, domande e glossario.'));
    return;
  }
  stato.textContent = classe ? 'Scegli la sezione prima di aprire la lezione. Il punto resta in questo browser.' : '';
  if (!c || !/^[123][A-Z]?$/.test(g)) return;
  let pos;
  try { pos = JSON.parse(leggi('arte-pos-' + g)); } catch { return; }
  if (rinumera(pos)) try { localStorage.setItem('arte-pos-' + g, JSON.stringify(pos)); } catch {}
  const l = lezOf(c.id).find(x => x.id === pos?.id);
  const m = /^#(?:slide-)?([1-9]\d*)$/.exec(pos?.hash);
  if (!l || !m) return;
  const totale = parseInt(l.info[0],10);
  stato.innerHTML = `<a href="${indirizzo(l,g)+pos.hash}"><strong>Riprendi${classe ? ' · ' + (g.length===1 ? c.nome : g) : g.length===2 ? ' · ' + g : ''}</strong> <b>${esc(l.titolo)}</b> <span>Slide ${numSlide(l.id, +m[1])} di ${numSlide(l.id, totale)}</span><progress aria-label="Punto raggiunto" max="${totale}" value="${m[1]}"></progress> →</a>`;
}
/* Slide rinumerate (dati/lezioni.js): applica a un segnalibro le tabelle che non ha ancora applicato. */
function rinumera(pos) {
  let t = pos && (window.RINUMERATE || {})[pos.id];
  if (!t) return false;
  if (!Array.isArray(t)) t = [t];
  const da = +pos.r || 0;
  if (da >= t.length) return false;
  for (const tab of t.slice(da)) {
    const n = /(\d+)$/.exec(pos.hash || '');
    const v = n && tab[n[1]];
    if (typeof v === 'string') {   // la slide è passata a un'altra lezione
      const [id, k] = v.split('/');
      pos.id = id; pos.hash = '#slide-' + k; pos.r = 1;
      return true;
    }
    if (v) pos.hash = pos.hash.replace(/\d+$/, v);
  }
  pos.r = t.length;
  return true;
}
addEventListener('pageshow', () => {modo.value=isStudente()?'studente':'docente'; aggiorna();});
/* «Condividi con la classe»: collegamento in modalità Studente, QR e «Copia link» (condividi.js, caricato al primo uso) */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.condividi');
  if (!b) return;
  const g = classe ? barra.querySelector('select').value : '';
  let o;
  if (b.dataset.lezione) {
    const l = LZ.find(x => x.id === b.dataset.lezione), p = '/' + l.cartella, scelte = [];
    try {
      const pos = JSON.parse(leggi('arte-pos-' + g));
      if (pos && pos.id === l.id && /^#(?:slide-)?\d+$/.test(pos.hash)) scelte.push({etichetta: 'Presentazione dalla slide ' + numSlide(l.id, +pos.hash.replace(/\D/g,'')) + ' (punto della sezione)', percorso: p, hash: pos.hash});
    } catch {}
    scelte.push({etichetta: 'Presentazione dall’inizio', percorso: p, hash: ''},
      {etichetta: 'Lettura guidata', percorso: '/studio/', hash: '#leggi/' + l.id + '/1'},
      {etichetta: 'Ripasso', percorso: '/studio/', hash: '#ripasso/' + l.id},
      {etichetta: 'Laboratorio', percorso: '/studio/', hash: '#laboratorio/' + l.id});
    o = {titolo: l.titolo, gruppo: g, scelte};
  } else {
    const x = LB[+b.dataset.lab];
    o = {titolo: x.titolo, gruppo: g, scelte: [{etichetta: 'Laboratorio · ' + x.titolo, percorso: '/' + x.pagina, hash: ''}]};
  }
  const apri = () => window.Condividi.apri(o);
  if (window.Condividi) return apri();
  const s = document.createElement('script'); s.src = '/condividi.js'; s.onload = apri; document.head.append(s);
});
addEventListener('storage', aggiorna);

/* ---------- HOME ----------
   «Volti nel tempo»: un volto per lezione (img/home/volti/). Il primo tocco apre la fascia e mostra la domanda,
   il secondo apre la lezione. Sul telefono le fasce sono riquadri e si aprono subito. */
if (B.dataset.page === 'home') {
  const volti = document.getElementById('volti');
  // Le sedici fasce: [classe, foto, lezione, slide di partenza (0 = inizio), titolo, domanda ('' = quella della lezione),
  // punto della foto (% da sinistra, % dall'alto) dove cade l'occhio che resta visibile a fascia chiusa]
  const FASCE = [
    [0,'preistoria','preistoria',0,'Preistoria','',34,28],
    [0,'sumeri','sumeri',0,'Mesopotamia','',33,50],
    [0,'egitto','egitto',0,'Egitto','',26,45],
    [0,'arte-greca','arte-greca',0,'Greci','',39,28],
    [0,'etruschi','etruschi',0,'Etruschi','',45,35],
    [0,'etruschi-e-romani','etruschi-e-romani',0,'Romani','',48,30],
    [0,'arte-paleocristiana','arte-paleocristiana',0,'Arte paleocristiana','',47,36],
    [1,'gotico','gotico',0,'Romanico e Gotico','',31,35],
    [1,'quattrocento','quattrocento',0,'Primo Rinascimento','',32,48],
    [1,'cinquecento','cinquecento',0,'Tardo Rinascimento','',39,37],
    [2,'barocco','barocco',0,'Barocco e Settecento','',41,45],
    [2,'neoclassicismo','neoclassicismo',0,'Neoclassicismo e Romanticismo','',42,48],
    [2,'realismo','ottocento',0,'Realismo e Impressionismo','',53,38],
    [2,'ottocento','postimpressionismo',0,'Postimpressionismo e Decadentismo','',49,45],
    [2,'novecento','novecento',0,'Avanguardie','',36,31],
    [2,'dopoguerra','dopoguerra',0,'Dopoguerra e\u00a0oggi','',57,46]
  ];
  volti.innerHTML = CL.map((c, t) => {
    const fs = FASCE.filter(f => f[0] === t);
    return `<section class="vg" data-classe="${c.id}" style="--n:${fs.length}"><div class="vs">${fs.map(([, foto, id, slide, titolo, domanda, x, y]) => {
      const l = LZ.find(k => k.id === id);
      return `<a class="volto${/\S{14}/.test(titolo) ? ' lungo' : ''}" data-fascia="${foto}" data-lezione="${id}" data-da="${c.id}"${slide ? ` data-slide="${slide}"` : ''} style="--x:${x}%;--y:${y}%" href="${esc(l.cartella)}index.html${slide ? '#slide-' + slide : ''}"><span class="vf"><img src="img/home/volti/${foto}.webp?v=13" alt="" width="816" height="1200" decoding="async"></span><span class="vt"><b>${esc(titolo).replace(/ (e [A-Z])/, ' <span>$1').replace(/(<span>.*)$/, '$1</span>')}</b><span class="vd"><span>${esc(domanda || l.domanda)}</span><i>Apri la lezione →</i></span></span></a>`; }).join('')}</div>
      <a class="cl" data-classe="${c.id}" href="${c.id}/index.html"><h2>${esc(c.nome)}</h2><p class="per">${esc(c.periodo)}</p>${arrow.replace('#fff', 'currentColor')}</a></section>`;
  }).join('');
  const fasce = [...volti.querySelectorAll('.volto')];
  const apri = a => {
    fasce.forEach(x => x.classList.toggle('aperta', x === a));
    volti.querySelectorAll('.vg').forEach(g => g.classList.toggle('con-aperta', !!a && g.contains(a)));
  };
  // all'inizio è aperta l'ultima lezione usata, altrimenti l'Egitto
  let prima = '';
  try { prima = JSON.parse(leggi('arte-pos-' + leggi('arte-ultima')))?.id; } catch {}
  apri(fasce.find(a => a.dataset.lezione === prima) || fasce.find(a => a.dataset.lezione === 'egitto') || fasce[0]);
  let eraAperta = null;
  volti.addEventListener('pointerdown', e => { const a = e.target.closest('.volto'); eraAperta = a && a.classList.contains('aperta') ? a : null; }, true);
  volti.addEventListener('focusin', e => { const a = e.target.closest('.volto'); if (a && a.matches(':focus-visible') && !stretto()) apri(a); });
  volti.addEventListener('click', e => {
    const a = e.target.closest('.volto');
    // e.detail è 0 quando si preme Invio: la fascia è già aperta dal focus
    if (!a || !e.detail || a === eraAperta || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (stretto()) mostra(false); apri(a);   // con gli Strumenti aperti: il pannello si chiude e si apre la fascia toccata
  });
  // Strumenti: il pannello entra da destra e le fasce si stringono (editoriale.css); sugli schermi stretti scorre sopra
  barra.remove();   // nella home niente «Riprendi»: si apre già la fascia dell'ultima lezione usata
  const tasto = document.getElementById('strumentiTasto');
  const pannello = document.createElement('aside');
  pannello.id = 'strumenti'; pannello.className = 'pannello';
  pannello.innerHTML = '<div class="pn"><div class="pt"><h2>Strumenti</h2><button type="button" aria-label="Chiudi gli strumenti"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>';
  pannello.firstChild.append(strumenti);
  document.querySelector('main').append(pannello);
  const aperto = () => document.documentElement.classList.contains('con-strumenti');
  // con il pannello accanto nessuna fascia è aperta: si stringono tutte allo stesso modo; alla chiusura torna quella di prima
  let sospesa = null;
  const accanto = () => getComputedStyle(pannello).position !== 'fixed';
  const stretto = () => aperto() && accanto();
  const mostra = si => {
    if (si === aperto()) return;
    if (si && accanto()) { sospesa = fasce.find(x => x.classList.contains('aperta')); apri(null); }
    document.documentElement.classList.toggle('con-strumenti', si); tasto.setAttribute('aria-expanded', String(si));
    if (!si && sospesa) { apri(sospesa); sospesa = null; }
  };
  tasto.onclick = () => mostra(!aperto());
  pannello.querySelector('button').onclick = () => { mostra(false); tasto.focus(); };
  // dove il pannello copre le fasce, un tocco fuori lo chiude e basta
  document.addEventListener('click', e => {
    if (!aperto() || accanto() || e.target.closest('#strumenti,#strumentiTasto')) return;
    e.preventDefault(); e.stopPropagation(); mostra(false);
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && aperto()) { mostra(false); tasto.focus(); } });
}

/* tasto tema chiaro / scuro: /tema.js, comune a tutte le pagine con l'intestazione */

/* ---------- CLASSE ---------- */
if (B.dataset.page === 'classe') {
  const c = CL.find(x => x.id === B.dataset.classe) || CL[0];
  document.title = `${c.nome} · Lezioni di arte`;
  document.querySelectorAll('.tabs a').forEach(a => { if (a.dataset.c === c.id) a.setAttribute('aria-current', 'page'); });
  document.getElementById('head').innerHTML = `<div class="num" aria-hidden="true">${num(c)}</div><div><h1>Classe ${esc(c.nome.toLowerCase())}</h1><p>${esc(c.periodo)}</p></div>`;

  const lz = lezOf(c.id), lb = labsOf(c.id);
  document.getElementById('les').innerHTML = `<div class="ch">${ICON_LEZ}<h2>Lezioni</h2><small>${lz.length ? conta(lz, c.id) : ''}</small></div>
    <div class="cards">${lz.map(l => `<article class="scheda"><a class="lez" data-lezione="${l.id}" href="${ROOT + esc(l.cartella)}index.html">
      <div class="pic"><img decoding="async" src="${ROOT + esc(l.copertina)}" alt="" loading="lazy">${ruolo(l, c.id) ? `<span class="ruolo">${esc(ruolo(l, c.id) === 'ripasso' ? 'Ripasso' : 'Approfondimento')} · dalla ${esc(nomeClasse(l.classe))}</span>` : ''}</div>
      <div class="bd"><b>${esc(l.titolo)}${l.sottotitolo ? `<em>${esc(l.sottotitolo)}</em>` : ''}</b><strong>${esc(l.domanda)}</strong><p>${esc(l.testo)}</p>
      <div class="facts">${[...l.info, "Domande in 7 lingue"].map(f => `<span>${esc(f)}</span>`).join('')}</div><span class="open">Apri dall’inizio →</span></div></a>
      <div class="extra">${l.unita?`<a href="/approfondimenti/#${l.id}">Approfondimento</a>`:''}<a href="/studio/#ripasso/${l.id}">Ripasso</a><a href="/studio/#laboratorio/${l.id}">Laboratorio</a>${labLez(l.id) ? `<a href="/laboratori/?lezione=${l.id}">Prova tu · ${labLez(l.id)}</a>` : ''}<a href="/studio/#confronto/${l.id}">Confronta</a><button type="button" class="condividi" data-lezione="${l.id}">Condividi con la classe</button></div></article>`).join('')}
      ${lz.length ? '' : `<div class="soon">${ICON_LEZ}<b>Lezioni in arrivo</b></div>`}</div>`;

  const tutti = (window.LABORATORI || []).filter(x => x && x.classe === c.id).length;
  document.getElementById('lab').innerHTML = `<div class="ch">${ICON_LAB}<h2>Laboratori</h2><small>${lb.length ? N(lb.length, 'attività sul sito', 'attività sul sito') : ''}</small></div>
    ${tutti ? `<p class="labtutti"><a href="/laboratori/?classe=${c.id}">Cerca tra i ${tutti} laboratori della ${esc(c.nome.toLowerCase())}: classe, durata, materiali, operazione artistica →</a></p>` : ''}
    ${c.sitoLab ? `<div class="labsite"><a class="labsite-a" href="${esc(c.sitoLab)}" target="_blank" rel="noopener">${esc(c.sitoLabNome)} <span>Apri in una nuova scheda ↗</span></a><iframe src="${esc(c.sitoLabFinestra || c.sitoLab)}" class="${c.sitoLabAltezza === 'tutto' ? 'auto' : 'scr'}" title="${esc(c.sitoLabNome || 'Sito dei laboratori')}" loading="lazy" allow="fullscreen; autoplay; clipboard-write" allowfullscreen></iframe></div>` : ''}
    <div class="cards">${lb.map(x => `${x.pagina ? '<article class="scheda">' : ''}<${x.pagina ? `a href="${ROOT + esc(x.pagina)}"` : 'button'} class="labc" data-i="${LB.indexOf(x)}">
      <div class="pic"><img src="${ROOT}laboratori/img/${esc(x.foto[0])}" alt="" loading="lazy">${x.foto.length > 1 ? `<span>${x.foto.length} foto</span>` : ''}</div>
      ${x.tecnica ? `<span class="tec">${esc(x.tecnica)}</span>` : ''}<b>${esc(x.titolo)}</b>${x.descrizione ? `<p>${esc(x.descrizione)}</p>` : ''}${x.pagina ? '<span class="open">Apri →</span>' : ''}</${x.pagina ? 'a' : 'button'}>${x.pagina ? `<div class="extra"><button type="button" class="condividi" data-lab="${LB.indexOf(x)}">Condividi con la classe</button></div></article>` : ''}`).join('')}
      ${lb.length || c.sitoLab ? '' : '<p>Laboratori in preparazione</p>'}</div>`;

  /* finestra del sito dei laboratori: si allunga fino a mostrare tutte le app;
     quando dentro si apre un'app, torna alta come lo schermo */
  const lf = document.querySelector('.labsite iframe.auto');
  if (lf) {
    let main = null;
    const pick = d => {
      let best = null, bh = 0;
      d.querySelectorAll('body > *, body > * > *').forEach(e => {
        const oy = getComputedStyle(e).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && e.clientHeight > bh && e.offsetParent !== null) { best = e; bh = e.clientHeight; }
      });
      return best;
    };
    const fit = () => {
      let d; try { d = lf.contentDocument; } catch (e) { return; }
      if (!d || !d.body) return;
      if (!d.getElementById('nobar')) { const st = d.createElement('style'); st.id = 'nobar';
        st.textContent = 'html,body,*{scrollbar-width:none}::-webkit-scrollbar{width:0!important;height:0!important;display:none}';
        (d.head || d.documentElement).appendChild(st); }
      const play = d.getElementById('play'), H = lf.clientHeight;
      let want;
      if (play && !play.classList.contains('hidden') && play.offsetHeight > 0) {
        if (!lf.dataset.app) { lf.dataset.app = '1'; lf.parentNode.style.height = lf.offsetHeight + 'px'; lf.classList.add('big'); }
        return;
      } else {
        if (lf.dataset.app) { delete lf.dataset.app; lf.classList.remove('big'); lf.parentNode.style.height = ''; }
        if (!main || !main.isConnected || main.offsetParent === null) main = pick(d);
        const el = main || d.body, r = el.getBoundingClientRect();
        let bottom = 0;
        [].forEach.call(el.children, ch => { const b = ch.getBoundingClientRect(); if (b.height) bottom = Math.max(bottom, b.bottom); });
        const pad = parseFloat(getComputedStyle(el).paddingBottom) || 0;
        const content = bottom - r.top + (el.scrollTop || 0) + pad;
        want = Math.max(480, Math.ceil(H - el.clientHeight + content + 4));
      }
      if (Math.abs(want - H) > 2) lf.style.height = want + 'px';
    };
    lf.addEventListener('load', fit);
    setInterval(() => {
      if (!document.hidden && lf.getBoundingClientRect().top < innerHeight + 300) fit();
    }, 900);
  }

  /* galleria */
  const box = document.getElementById('lb'), im = box.querySelector('img'), cap = box.querySelector('.cap'),
        pv = box.querySelector('.pv'), nx = box.querySelector('.nx');
  let cur = null, k = 0, last = null;
  const show = () => {
    const f = cur.foto;
    im.src = ROOT + 'laboratori/img/' + f[k]; im.alt = cur.titolo;
    const d = (cur.didascalie && cur.didascalie[k]) || (k === 0 ? cur.descrizione : '');
    cap.innerHTML = `<b>${esc(cur.titolo)}</b>${f.length > 1 ? `<span class="n">${k + 1} / ${f.length}</span>` : ''}${d ? `<p>${esc(d)}</p>` : ''}`;
    pv.hidden = nx.hidden = f.length < 2;
  };
  const open = (x, btn) => { cur = x; k = 0; last = btn; show(); box.hidden = false; box.querySelector('.x').focus(); };
  const close = () => { box.hidden = true; im.removeAttribute('src'); if (last) last.focus(); };
  const step = d => { if (!cur) return; k = (k + d + cur.foto.length) % cur.foto.length; show(); };
  document.getElementById('lab').addEventListener('click', e => { const b = e.target.closest('button.labc'); if (b) open(LB[+b.dataset.i], b); });
  box.querySelector('.x').onclick = close; pv.onclick = () => step(-1); nx.onclick = () => step(1);
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('st')) close(); });
  addEventListener('keydown', e => { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let sx = null;
  box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });
}
aggiorna();
}

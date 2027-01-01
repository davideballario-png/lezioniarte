/* Disegna la home e le pagine delle classi: la stessa striscia di fasce, tutta o filtrata per classe.
   I contenuti stanno in dati/lezioni.js e laboratori/laboratori.js. */
{
const B = document.body, ROOT = '/';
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

let classe = CL.find(x => x.id === B.dataset.classe);   // null = tutte le lezioni; cambia con la barra in basso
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
strumenti.innerHTML = `${window.STRUMENTI_HTML}
<label>Modalità <select id="modo"><option value="docente">Docente</option><option value="studente">Studente</option></select></label>
<label title="Come si presentano le slide delle lezioni">Interfaccia slide <select id="interfaccia"><option value="am">AM</option><option value="kora">Kora</option></select></label>`;
document.querySelector('.intro').after(strumenti);
const modo = strumenti.querySelector('select');
modo.value = isStudente() ? 'studente' : 'docente';
modo.onchange = () => {
  if (A) A.impostaModo(modo.value); else try { localStorage.setItem('arte-modo',modo.value); } catch {}
  aggiorna();
};
const faccia = strumenti.querySelector('#interfaccia');  // AM o Kora: cambia solo le slide (lezioni/comune/kora.js)
if (A) { faccia.value = A.interfaccia(); faccia.onchange = () => A.impostaInterfaccia(faccia.value); }
const barra = document.createElement('div');
barra.className = 'ripresa';
document.querySelector('.intro').after(barra);
barra.innerHTML = '<label title="Scegli la sezione prima di aprire la lezione. Il punto resta in questo browser."><span>Sezione </span><select id="gruppo" aria-label="Sezione"></select></label>';
const scelta = barra.querySelector('select');
function sezioni() {
  if (!classe) return;
  scelta.replaceChildren(new Option('Sezione',anno(classe)));
  // sezioni di dati/sezioni.js; una sezione salvata ma tolta dall'elenco resta selezionabile, per non perdere il segnalibro
  const elenco = A ? [...A.sezioniDi(classe.id)] : [];
  const salvata = valido(leggi('arte-gruppo-' + classe.id));
  if (salvata.length === 2 && salvata[0] === anno(classe) && !elenco.includes(salvata)) elenco.push(salvata);
  for (const g of elenco) scelta.add(new Option(g,g));
  scelta.value = gruppoDi(classe);
}
sezioni();
scelta.onchange = () => {
  try { localStorage.setItem('arte-gruppo-' + classe.id, scelta.value); } catch {}
  aggiorna();
};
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
  document.querySelectorAll('.f-riprendi').forEach(a => { a.hidden = true; a.nextElementSibling.textContent = 'Apri la lezione'; });
  if(studente){
    // avanzamento dello studente, separato per sezione; mai i segnalibri del docente
    const k = x => A ? A.chiave(x) : x, vg = visitaG();
    const ult=leggi(k('studio-ultimo')), punto=LZ.some(x=>x.id===ult) ? window.PUNTO_STUDIO(ult, k) : null;
    const l=punto && LZ.find(x=>x.id===punto.id), n=punto && punto.n;
    let pres = null;
    if (vg) try {
      const p = JSON.parse(leggi('arte-studente-' + vg)), lp = LZ.find(x => x.id === p?.id);
      if (rinumera(p)) try { localStorage.setItem('arte-studente-' + vg, JSON.stringify(p)); } catch {}
      if (lp && /^#(?:slide-)?\d+$/.test(p.hash) && (!classe || inClass(lp,classe.id))) pres = [lp.id, A.linkStudente('/'+lp.cartella, vg, p.hash), 'Riprendi la presentazione · slide ' + numSlide(lp.id, p.hash.replace(/\D/g,''))];
    } catch {}
    if (!classe) return;
    stato.innerHTML = vg ? `<strong>${vg.length === 2 ? 'Sezione ' + esc(vg) : esc(A.etichetta(vg))}</strong>` : '';
    if (l && n) riprendi(l.id, `/studio/#leggi/${l.id}/${n}`, 'Riprendi la lettura · slide ' + numSlide(l.id, n));
    if (pres) riprendi(...pres);
    return;
  }
  stato.textContent = '';
  if (!c || !/^[123][A-Z]?$/.test(g)) return;
  let pos;
  try { pos = JSON.parse(leggi('arte-pos-' + g)); } catch { return; }
  if (rinumera(pos)) try { localStorage.setItem('arte-pos-' + g, JSON.stringify(pos)); } catch {}
  const l = lezOf(c.id).find(x => x.id === pos?.id);
  const m = /^#(?:slide-)?([1-9]\d*)$/.exec(pos?.hash);
  if (!l || !m) return;
  if (classe) riprendi(l.id, indirizzo(l,g) + pos.hash, `Riprendi · slide ${numSlide(l.id, +m[1])} di ${numSlide(l.id, parseInt(l.info[0],10))}`);
}
/* tasto «Riprendi» dentro la fascia della lezione */
function riprendi(id, href, testo) {
  const a = document.querySelector(`.f-riprendi[data-riprendi="${id}"]`);
  if (a) { a.href = href; a.textContent = testo; a.hidden = false; a.nextElementSibling.textContent = 'Dall’inizio'; }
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
      rinumera(pos);   // anche la nuova lezione può essere stata rinumerata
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
  const s = document.createElement('script'); s.src = '/condividi.js?v=9f36c714'; s.onload = apri; document.head.append(s);
});
addEventListener('storage', aggiorna);

/* Strumenti: il pannello entra da destra e le fasce si stringono (editoriale.css); sugli schermi stretti scorre sopra.
   apri(fascia o null) e corrente() dicono quale fascia è aperta. */
function creaPannello(apri, corrente) {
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
    if (si && accanto()) { sospesa = corrente(); apri(null); }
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
  return {stretto, mostra};
}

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

/* ---------- FASCE ----------
   «Volti nel tempo»: un volto per lezione (img/home/volti/), più i laboratori di ogni classe, su un'unica striscia.
   Le classi nella barra in basso filtrano la striscia senza cambiare pagina: le fasce delle altre classi scorrono fuori
   a sinistra o a destra, quelle della classe si allargano. L'indirizzo diventa /prima/, /seconda/, /terza/, che si aprono anche da soli. */
if (B.dataset.page === 'home') {
  const volti = document.getElementById('volti'), radice = document.documentElement;
  const LAB_TOT = id => (window.LABORATORI || []).filter(x => x && x.classe === id).length;
  const tasto = t => `<button type="button" class="f-tasto" aria-expanded="false"><b>${esc(t).replace(/ (e [A-Z])/, ' <span>$1').replace(/(<span>.*)$/, '$1</span>')}</b></button>`;
  const lezione = ([t, foto, id, slide, titolo, domanda, x, y]) => {
    const l = LZ.find(k => k.id === id);
    return `<section class="volto${/\S{14}/.test(titolo) ? ' lungo' : ''}" data-id="${id}" data-fascia="${foto}" style="--x:${x}%;--y:${y}%" aria-label="${esc(titolo)}">
      <span class="vf"><img src="/img/home/volti/${foto}.webp?v=13" alt="" width="816" height="1200" decoding="sync"></span>${tasto(titolo)}
      <div class="f-testo">${CL.filter(c => inClass(l, c.id) && ruolo(l, c.id)).map(c => `<small data-ruolo="${c.id}" hidden>${ruolo(l, c.id) === 'ripasso' ? 'Ripasso' : 'Approfondimento'} · dalla ${esc(nomeClasse(l.classe))}</small>`).join('')}
        <h2>${esc(titolo)}</h2><p class="f-dom">${esc(domanda || l.domanda)}</p><p class="f-de">${esc(l.testo)}</p>
        <div class="f-az"><a class="f-go f-riprendi" data-riprendi="${id}" hidden></a><a class="f-go" data-lezione="${id}" data-da="${CL[t].id}"${slide ? ` data-slide="${slide}"` : ''} href="${ROOT + esc(l.cartella)}index.html">Apri la lezione</a>
        <a href="/studio/#ripasso/${id}">Ripasso</a><a href="/studio/#laboratorio/${id}">Laboratorio</a>${labLez(id) ? `<a href="/laboratori/?lezione=${id}">Prova tu · ${labLez(id)}</a>` : ''}<a href="/studio/#confronto/${id}">Confronta</a>${l.unita ? `<a href="/approfondimenti/#${id}">Approfondimento</a>` : ''}<button type="button" class="condividi" data-lezione="${id}">Condividi con la classe</button></div></div></section>`;
  };
  const laboratori = c => {
    const lb = labsOf(c.id), tutti = LAB_TOT(c.id);
    return `<section class="volto f-lab" data-id="laboratori" data-lab="${c.id}" data-classe="${c.id}" aria-label="Laboratori">${tasto('Laboratori')}
      <div class="f-testo"><h2>Laboratori</h2>
        ${lb.length ? `<div class="f-att">${lb.map(x => { const i = LB.indexOf(x), dentro = `<img src="${ROOT}laboratori/img/${esc(x.foto[0])}" alt="" loading="lazy"><b>${esc(x.titolo)}</b>`;
          return `<div>${x.pagina ? `<a class="labc" href="${ROOT + esc(x.pagina)}">${dentro}</a><button type="button" class="condividi" data-lab="${i}">Condividi con la classe</button>` : `<button type="button" class="labc" data-i="${i}">${dentro}</button>`}</div>`; }).join('')}</div>` : ''}
        ${tutti ? `<p class="f-dom">${N(tutti, 'laboratorio', 'laboratori')} da scegliere per durata, materiali e operazione artistica</p>` : ''}
        <div class="f-az">${tutti ? `<a class="f-go" href="/laboratori/?classe=${c.id}">Cerca un laboratorio</a>` : ''}<a class="f-go" href="/laboratori/fasce/?classe=${c.id}">Laboratori interattivi</a></div></div></section>`;
  };
  volti.innerHTML = `<div class="vs">${CL.map((c, t) => FASCE.filter(f => f[0] === t).map(lezione).join('') + laboratori(c)).join('')}</div>
    <div class="sotto"><nav class="cls" aria-label="Classi">${CL.map(c => `<a class="cl" data-classe="${c.id}" href="/${c.id}/"><h2>${esc(c.nome)}</h2><p class="per">${esc(c.periodo)}</p><svg viewBox="0 0 20 20" aria-hidden="true"><path class="va" d="M4 10h11M11 5l5 5-5 5"/><path class="vx" d="M5 5l10 10M15 5L5 15"/></svg></a>`).join('')}</nav></div>`;
  volti.querySelector('.sotto').append(barra);
  const fasce = [...volti.querySelectorAll('.volto')], schede = [...volti.querySelectorAll('.cl')];
  const lez = f => LZ.find(l => l.id === f.dataset.id);
  const dentro = f => f.dataset.lab ? !!classe && f.dataset.lab === classe.id : !classe || inClass(lez(f), classe.id);
  const larga = new Map();   // larghezza di ogni fascia, in percentuale della striscia
  const metti = (f, da, w) => { larga.set(f, w); f.style.setProperty('--l', da.toFixed(4)); f.style.setProperty('--w', w.toFixed(4)); };
  /* posto di ogni fascia: quelle scelte riempiono la striscia; le altre aspettano, in fila, oltre il bordo sinistro o destro */
  function disponi() {
    const si = fasce.map(dentro), a = si.indexOf(true), z = si.lastIndexOf(true);
    const peso = f => !f.classList.contains('aperta') ? 1 : classe ? 6 : 4;
    const somma = fasce.reduce((n, f, i) => n + (si[i] ? peso(f) : 0), 0);
    const ferma = f => larga.has(f) ? larga.get(f) : f.dataset.lab ? 0 : 100 / 19;
    let x = 0;
    for (let i = a; i <= z; i++) { const w = si[i] ? peso(fasce[i]) / somma * 100 : 0; metti(fasce[i], x, w); x += w; }
    x = 0; for (let i = a - 1; i >= 0; i--) { const w = ferma(fasce[i]); x -= w; metti(fasce[i], x, w); }
    x = 100; for (let i = z + 1; i < fasce.length; i++) { const w = ferma(fasce[i]); metti(fasce[i], x, w); x += w; }
    fasce.forEach((f, i) => f.classList.toggle('fuori', !si[i]));
    // con tutte le lezioni ogni classe sta sotto le sue fasce; con una classe scelta la barra in basso resta ferma
    if (!classe || !schede[0].style.getPropertyValue('--w')) {
      const p = CL.map((c, t) => fasce.reduce((n, f) => n + (!f.dataset.lab && FASCE.some(k => k[0] === t && k[2] === f.dataset.id) ? classe ? 1 : peso(f) : 0), 0)), s = p[0] + p[1] + p[2];
      schede.forEach((k, i) => k.style.setProperty('--w', (p[i] / s * 100).toFixed(4)));
    }
  }
  const corrente = () => fasce.find(f => dentro(f) && f.classList.contains('aperta'));
  /* la pagina della lezione aperta si scarica in anticipo: «Apri la lezione» risponde subito */
  const pronte = new Set();
  let attesa = 0;
  const prepara = f => { clearTimeout(attesa); const a = f?.querySelector('a[data-lezione]'); if (!a || navigator.connection?.saveData) return;
    attesa = setTimeout(() => { const u = a.href.split('#')[0]; if (pronte.has(u)) return; pronte.add(u); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.append(l); }, 700); };
  const apri = f => {
    prepara(f);
    fasce.forEach(x => { if (dentro(x)) { x.classList.toggle('aperta', x === f); x.querySelector('.f-tasto').setAttribute('aria-expanded', String(x === f)); } });
    disponi();
  };
  /* all'inizio è aperta l'ultima lezione usata (dalla sezione, se c'è una classe), altrimenti la prima della classe o l'Egitto */
  const iniziale = () => {
    let id = '';
    try { id = JSON.parse(leggi(!classe ? 'arte-pos-' + leggi('arte-ultima') : isStudente() ? 'arte-studente-' + visitaG() : 'arte-pos-' + gruppoDi(classe)))?.id; } catch {}
    const f = fasce.filter(x => dentro(x) && !x.dataset.lab);
    return f.find(x => x.dataset.id === id) || f.find(x => classe ? lez(x).classe === classe.id : x.dataset.id === 'egitto') || f[0];
  };
  const {stretto, mostra} = creaPannello(apri, corrente);
  function segna() {
    radice.classList.toggle('classe', !!classe);
    document.title = (classe ? classe.nome + ' · ' : '') + 'Lezioni di arte';
    document.querySelector('.intro h1').textContent = classe ? 'Classe ' + classe.nome.toLowerCase() : 'Volti nel tempo';
    schede.forEach(k => {
      const q = !!classe && k.dataset.classe === classe.id;
      if (q) k.setAttribute('aria-current', 'page'); else k.removeAttribute('aria-current');
      k.href = q ? '/' : '/' + k.dataset.classe + '/'; k.title = q ? 'Mostra di nuovo tutte le lezioni' : '';
    });
    volti.querySelectorAll('[data-ruolo]').forEach(x => { x.hidden = !classe || x.dataset.ruolo !== classe.id; });
  }
  /* sceglie una classe, o tutte (''): resta aperta la fascia di prima, se c'è ancora */
  let timer = 0;
  function scegli(id) {
    if ((classe ? classe.id : '') === id) return;
    mostra(false);
    const era = corrente();
    classe = CL.find(c => c.id === id);
    sezioni(); segna(); aggiorna();
    radice.classList.add('scorre');
    apri(era && dentro(era) ? era : iniziale());
    clearTimeout(timer);
    timer = setTimeout(() => {   // fuori scena: si chiudono, pronte a rientrare
      fasce.forEach(f => { if (!dentro(f)) { f.classList.remove('aperta'); larga.delete(f); } });
      disponi(); radice.classList.remove('scorre');
    }, 700);
    if (scrollY) scrollTo({top: 0});
  }
  segna(); apri(iniziale());
  volti.offsetWidth; radice.classList.add('pronte');   // da qui in poi i cambi sono animati
  document.addEventListener('click', e => {
    const a = e.target.closest('.cl,.logo');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const id = /^\/(\w+)\//.exec(a.getAttribute('href'))?.[1] || '';
    if (id !== (classe ? classe.id : '')) history.pushState(null, '', id ? '/' + id + '/' : '/');
    scegli(id);
  });
  addEventListener('popstate', () => { const id = location.pathname.split('/')[1]; scegli(CL.some(c => c.id === id) ? id : ''); });
  scelta.addEventListener('change', () => { if (!stretto()) apri(iniziale()); });
  volti.addEventListener('click', e => {
    const t = e.target.closest('.f-tasto');
    if (!t) {   // con tutte le lezioni la fascia aperta è tutta un tasto: il secondo tocco apre la lezione
      const f = !classe && e.target.closest('.aperta');
      if (f && !e.target.closest('a,button')) f.querySelector('[data-lezione]').click();
      return;
    }
    const f = t.parentNode;
    if (stretto()) mostra(false);   // con gli Strumenti aperti: il pannello si chiude e si apre la fascia toccata
    apri(f);
    // da tastiera il tasto della fascia aperta sparisce: si passa al primo comando
    if (!e.detail) [...f.querySelectorAll('.f-go')].find(x => x.offsetWidth)?.focus();
    if (classe && matchMedia('(max-width:740px),(orientation:portrait)').matches) f.scrollIntoView({block: 'nearest'});
  });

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
  volti.addEventListener('click', e => { const b = e.target.closest('button.labc'); if (b) open(LB[+b.dataset.i], b); });
  box.querySelector('.x').onclick = close; pv.onclick = () => step(-1); nx.onclick = () => step(1);
  box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('st')) close(); });
  addEventListener('keydown', e => { if (box.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let sx = null;
  box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); sx = null; });
}

/* ---------- LABORATORI A FASCE (/laboratori/fasce/?classe=seconda) ----------
   Ogni laboratorio è una fascia (dati/fasce-laboratori.js): il primo tocco la apre, il secondo avvia il laboratorio qui dentro (#app/<id>).
   La barra in basso cambia classe facendo scorrere le fasce di lato. */
if (B.dataset.page === 'laboratori-fasce') {
  const volti = document.getElementById('volti'), tutti = window.LABORATORI || [];
  const elenco = id => (window.FASCE_LAB[id] || '').split(',').map(r => { const [k, x] = r.trim().split(/\s+/); return {l: tutti.find(t => t.id === k), x}; }).filter(o => o.l);
  const daUrl = () => { const c = new URLSearchParams(location.search).get('classe'); return Math.max(0, CL.findIndex(x => x.id === c)); };
  let qui = daUrl();
  volti.innerHTML = `<div class="vs">${CL.map(c => `<div class="lp" data-classe="${c.id}"></div>`).join('')}</div><div class="sotto"><nav class="cls" aria-label="Classi">${CL.map((c, i) =>
    `<a class="cl" data-classe="${c.id}" href="/laboratori/fasce/?classe=${c.id}" style="--w:${[7, 3, 6][i] / .16}"><h2>${esc(c.nome)}</h2><svg viewBox="0 0 20 20" aria-hidden="true"><path class="va" d="M4 10h11M11 5l5 5-5 5"/></svg></a>`).join('')}</nav></div>`;
  const pagine = [...volti.querySelectorAll('.lp')], schede = [...volti.querySelectorAll('.cl')];
  const fascia = ({l, x}) => `<section class="volto" data-id="${l.id}" style="--x:${x}%;--o:${Math.min(100, 30 + l.titolo.length * 3)}%" aria-label="${esc(l.titolo)}"><span class="vf"><img src="/${esc(l.anteprima)}" alt="" width="160" height="100"></span>
    <button type="button" class="f-tasto" aria-expanded="false"><b>${esc(l.titolo)}</b></button>
    <div class="f-testo"><h2>${esc(l.titolo)}</h2>${l.consegna || l.operazione ? `<p class="f-dom">${esc(l.consegna || l.operazione)}</p>` : ''}<div class="f-az"><a class="f-go" href="#app/${l.id}">Apri il laboratorio</a></div></div></section>`;
  /* le fasce stanno su una riga, o su due quando sono tante; in ogni riga una è aperta */
  const riempi = i => {
    if (pagine[i].firstChild) return;
    const e = elenco(CL[i].id), m = e.length > 16 ? Math.ceil(e.length / 2) : e.length;
    pagine[i].innerHTML = [e.slice(0, m), e.slice(m)].filter(r => r.length).map(r => `<div class="lr">${r.map(fascia).join('')}</div>`).join('');
    pagine[i].querySelectorAll('.lr').forEach((r, k) => apri(r.children[Math.min(k ? r.children.length - 4 : 3, r.children.length - 1)]));
  };
  const apri = (f, riga = f.parentNode) => [...riga.children].forEach(x => { x.classList.toggle('aperta', x === f); x.querySelector('.f-tasto').setAttribute('aria-expanded', String(x === f)); });
  const mettiti = () => {
    riempi(qui); volti.offsetWidth;
    pagine.forEach((p, i) => { p.style.setProperty('--p', i - qui); p.classList.toggle('fuori', i !== qui); });
    schede.forEach((k, i) => { if (i === qui) k.setAttribute('aria-current', 'page'); else k.removeAttribute('aria-current'); });
    document.title = 'Laboratori di ' + CL[qui].nome.toLowerCase() + ' · Lezioni di arte';
    document.querySelector('.intro h1').textContent = 'Laboratori di ' + CL[qui].nome.toLowerCase();
  };
  const {stretto, mostra} = creaPannello(() => {}, () => null);
  mettiti(); volti.offsetWidth; document.documentElement.classList.add('pronte');
  schede.forEach((k, i) => k.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); if (i === qui) return;
    if (stretto()) mostra(false);
    qui = i; history.pushState(null, '', k.href); mettiti(); scrollTo(0, 0);
  }));
  volti.addEventListener('click', e => {
    const f = e.target.closest('.volto'); if (!f) return;
    if (e.target.closest('.f-tasto')) { apri(f); if (!e.detail) f.querySelector('.f-go').focus(); }
    else if (!e.target.closest('a')) f.querySelector('.f-go').click();
  });

  /* Il laboratorio si apre qui sopra. Per i due siti si passa da /lab/… (_redirects), che è sul nostro indirizzo: così si preme da soli
     il suo riquadro e restano «Invia», la guida e i laboratori senza una pagina propria. Se non riesce, si apre la pagina del laboratorio. */
  const box = document.getElementById('appLab'), posto = box.querySelector('.al-app'), nuova = box.querySelector('a');
  const SITI = {prime: ['/lab/prime/', 'https://prime111.netlify.app/'], seconde: ['/lab/seconde/', 'https://seconde2.netlify.app/']};
  const pulito = t => t.replace(/[’']/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  let dentro = false, chiamante = null;
  function avvia(l) {
    const sito = SITI[l.id.split('-')[0]], f = document.createElement('iframe');
    box.querySelector('b').textContent = l.titolo; nuova.href = l.app || sito[1];
    f.title = l.titolo; f.allow = 'fullscreen; clipboard-write; autoplay; camera; microphone';
    const pronta = () => f.classList.add('pronta');
    if (!sito) { f.onload = pronta; f.src = l.app; }
    else {
      let volte = 0;
      const premi = () => {
        if (!f.isConnected) return;
        try {
          const d = f.contentDocument, r = [...d.querySelectorAll('#home .card[data-i]')].find(x => pulito((x.querySelector('b') || x).textContent.replace(/^\s*\d+\.\s*/, '')) === pulito(l.titolo));
          if (r) {
            const s = d.createElement('style'); s.textContent = '#back{display:none!important}#tt{visibility:hidden}'; d.head.append(s);
            r.click();
            if (d.querySelector('#stage iframe')) return pronta();
          }
        } catch {}
        if (++volte < 25) return setTimeout(premi, 200);
        f.onload = pronta; f.src = l.app || sito[1];
      };
      f.onload = premi; f.onerror = premi; f.src = sito[0];
    }
    posto.replaceChildren(f); box.hidden = false; document.documentElement.classList.add('app-aperta');
  }
  function segui() {
    const l = tutti.find(x => '#app/' + x.id === location.hash && x.sito);
    if (l) { avvia(l); box.querySelector('.al-esci').focus({preventScroll: true}); return; }
    if (box.hidden) return;
    box.hidden = true; posto.replaceChildren(); document.documentElement.classList.remove('app-aperta');
    if (chiamante) chiamante.focus({preventScroll: true});
  }
  volti.addEventListener('click', e => { const a = e.target.closest('.f-go'); if (a) { dentro = true; chiamante = a; } });
  const esci = () => { if (dentro) { dentro = false; history.back(); } else { history.replaceState(null, '', location.pathname + location.search); segui(); } };
  box.querySelector('.al-esci').onclick = esci;
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) esci(); });
  addEventListener('hashchange', segui);
  addEventListener('popstate', () => { if (daUrl() !== qui) { qui = daUrl(); mettiti(); } });
  segui();
}
aggiorna();
}

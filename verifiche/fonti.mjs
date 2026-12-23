// Controllo di dati/fonti.json (fonti e provenienza). Eseguire dalla radice: node verifiche/fonti.mjs
// Regola di fondo: nessun dato è «verificato» senza una fonte consultata, nessuna immagine è «documentata»
// senza provenienza, collegamento, licenza e data di verifica; le interpretazioni dicono sempre da chi vengono.
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';

const read = p => JSON.parse(readFileSync(p, 'utf8'));
const db = read('dati/fonti.json'), catalogo = read('dati/catalogo.json'), indice = read('dati/indice.json');
const ctx = {window: {}}; vm.runInNewContext(readFileSync('dati/lezioni.js', 'utf8'), ctx);
const lezioni = ctx.window.LEZIONI;
const errori = [], err = m => errori.push(m);
const ora = new Date(), oggi = new Date(ora - ora.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); // data locale, non UTC
const giorno = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s)) && s <= oggi;
const CAMPI = ['titolo', 'autore', 'datazione', 'tecnica', 'materiali', 'dimensioni', 'collocazione', 'provenienza'];
const STATI = ['verificato', 'incerto', 'discordante', 'dalla-lezione', 'da-verificare'];
const CON_FONTE = ['verificato', 'incerto', 'discordante'];
const STATI_IMG = ['documentata', 'dichiarata', 'non-documentata'];
const RUBRICA = ['osservare', 'fonti', 'interpretazioni', 'incerto'];
const PRIORITA = ['alta', 'media', 'bassa'];

if (!giorno(db.aggiornato)) err('aggiornato: data non valida o futura');
for (const [id, f] of Object.entries(db.fonti)) {
  if (!/^[a-z0-9-]+$/.test(id)) err(`fonte ${id}: identificativo`);
  if (!f.ente || !f.titolo) err(`fonte ${id}: ente o titolo mancante`);
  if (f.tipo === 'libro di testo' ? f.url !== null : !/^https:\/\//.test(f.url || '')) err(`fonte ${id}: collegamento https mancante`);
  if (f.consultata !== null && !giorno(f.consultata)) err(`fonte ${id}: data di consultazione non valida o futura`);
}
const consultata = id => !!db.fonti[id]?.consultata;
const fontiOk = (ids, dove, obbligo) => {
  for (const id of ids || []) if (!db.fonti[id]) err(`${dove}: fonte «${id}» inesistente`);
  if (obbligo && !(ids || []).some(consultata)) err(`${dove}: serve almeno una fonte consultata`);
};
const lezioneOk = (lez, slide, dove) => {
  const l = lezioni.find(x => x.id === lez);
  if (!l) { err(`${dove}: lezione «${lez}» inesistente`); return null; }
  if (slide != null && !indice[lez]?.[slide - 1]) err(`${dove}: slide ${slide} inesistente`);
  return l;
};

const ids = new Set();
for (const o of db.opere) {
  const d = 'opera ' + o.id;
  if (!/^[a-z0-9-]+$/.test(o.id) || ids.has(o.id)) err(`${d}: identificativo non valido o ripetuto`);
  ids.add(o.id);
  const l = lezioneOk(o.lezione, null, d);
  if (!Array.isArray(o.slide) || o.slide.length !== 2 || o.slide[0] > o.slide[1]) err(`${d}: slide deve essere [prima, ultima]`);
  else for (const n of o.slide) lezioneOk(o.lezione, n, d);
  for (const n of o.anche || []) { lezioneOk(o.lezione, n, d); if (n >= o.slide[0] && n <= o.slide[1]) err(`${d}: «anche» ripete la slide ${n}`); }
  if (o.catalogo != null) {
    const x = catalogo.find(c => c.id === o.catalogo);
    if (!x) err(`${d}: scheda di catalogo «${o.catalogo}» inesistente`);
    else {
      if (x.lezione !== o.lezione) err(`${d}: il catalogo la collega a un'altra lezione`);
      // i campi del catalogo già compilati devono coincidere con i dati verificati
      for (const [k, c] of [['tecnica', 'tecnica'], ['materiali', 'materiali'], ['dimensioni', 'dimensioni'], ['conservazione', 'collocazione']]) {
        const v = o.dati?.[c];
        if (x[k] && v && v.stato === 'verificato' && x[k] !== v.valore) err(`${d}: catalogo.${k} («${x[k]}») diverso dal dato verificato («${v.valore}»)`);
      }
    }
  }
  if (o.verificata != null) {
    if (!giorno(o.verificata)) err(`${d}: data di verifica non valida o futura`);
    if (!CAMPI.some(k => o.dati?.[k]?.stato === 'verificato')) err(`${d}: «verificata» senza alcun dato verificato`);
  }
  for (const [k, c] of Object.entries(o.dati || {})) {
    const dd = `${d}, ${k}`;
    if (!CAMPI.includes(k)) err(`${dd}: campo sconosciuto`);
    if (!STATI.includes(c.stato)) err(`${dd}: stato «${c.stato}» sconosciuto`);
    if (c.valore == null && c.stato !== 'da-verificare') err(`${dd}: valore mancante`);
    fontiOk(c.fonti, dd, CON_FONTE.includes(c.stato));
    if (c.stato === 'dalla-lezione' && (c.fonti || []).length) err(`${dd}: con una fonte lo stato non è «dalla-lezione»`);
  }
  for (const i of o.immagini || []) {
    const di = `${d}, immagine ${i.file}`;
    if (!existsSync(i.file)) err(`${di}: file inesistente`);
    if (!STATI_IMG.includes(i.stato)) err(`${di}: stato «${i.stato}» sconosciuto`);
    if (i.slide != null) lezioneOk(o.lezione, i.slide, di);
    if (l && i.slide && /\.webp$/.test(i.file)) {
      const rel = i.file.slice(l.cartella.length);
      if (!i.file.startsWith(l.cartella) || !(indice[o.lezione][i.slide - 1]?.pics || []).some(p => p[0] === rel)) err(`${di}: non compare nella slide ${i.slide}`);
    }
    if (i.stato === 'documentata' && !(i.provenienza && /^https:\/\//.test(i.url || '') && i.licenza && giorno(i.verificata))) err(`${di}: «documentata» richiede provenienza, collegamento https, licenza e data di verifica`);
    if (i.stato === 'dichiarata' && !(i.autore || i.provenienza)) err(`${di}: «dichiarata» richiede almeno autore o provenienza`);
    if (i.stato === 'non-documentata' && (i.licenza || i.url || i.verificata)) err(`${di}: con licenza, collegamento o verifica non è «non-documentata»`);
    if (i.verificata != null && !giorno(i.verificata)) err(`${di}: data di verifica non valida`);
  }
  if (o.rubrica) {
    for (const k of Object.keys(o.rubrica)) if (!RUBRICA.includes(k)) err(`${d}: rubrica, sezione «${k}» sconosciuta`);
    if (!(o.rubrica.osservare || []).length) err(`${d}: rubrica senza «Cosa possiamo osservare»`);
    for (const k of ['fonti', 'interpretazioni', 'incerto']) for (const v of o.rubrica[k] || []) {
      if (typeof v !== 'object' || !v.testo) { err(`${d}: rubrica ${k}, voce senza testo`); continue; }
      fontiOk(v.fonti, `${d}: rubrica ${k} «${v.testo.slice(0, 40)}…»`, k !== 'incerto');
    }
    for (const v of o.rubrica.osservare || []) if (typeof v !== 'string') err(`${d}: rubrica osservare, le voci sono frasi semplici`);
  }
}

const vid = new Set();
for (const v of db.daVerificare || []) {
  const d = 'da verificare ' + v.id;
  if (!v.id || vid.has(v.id)) err(`${d}: identificativo mancante o ripetuto`);
  vid.add(v.id);
  if (!PRIORITA.includes(v.priorita)) err(`${d}: priorità`);
  if (!v.testo || !v.problema) err(`${d}: testo o problema mancante`);
  if (!giorno(v.aperto)) err(`${d}: data di apertura`);
  if (v.chiuso && (!giorno(v.chiuso) || !v.esito)) err(`${d}: una voce chiusa vuole data ed esito`);
  if (v.opera != null && !ids.has(v.opera)) err(`${d}: opera «${v.opera}» inesistente`);
  if (v.lezione != null) lezioneOk(v.lezione, v.slide, d);
  fontiOk(v.fonti, d, false);
}

if (errori.length) { console.error(errori.join('\n')); process.exit(1); }
const ver = db.opere.filter(o => o.verificata).length, img = db.opere.flatMap(o => o.immagini || []);
console.log(`${db.opere.length} opere (${ver} verificate), ${Object.keys(db.fonti).length} fonti, ${img.length} immagini (${img.filter(i => i.stato === 'documentata').length} documentate), ${db.daVerificare.filter(v => !v.chiuso).length} voci da verificare. Fonti verificate.`);

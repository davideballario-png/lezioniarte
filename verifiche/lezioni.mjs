// Coerenza di dati/lezioni.js con le lezioni vere. Eseguire dalla radice:
//   node verifiche/lezioni.mjs             controlla
//   node verifiche/lezioni.mjs --aggiorna  corregge anche il numero di slide ("N slide" in info)
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const aggiorna = process.argv.includes('--aggiorna');
const FILE = 'dati/lezioni.js';
let testo = readFileSync(FILE, 'utf8');
const window = {};
runInNewContext(testo, {window});
const {CLASSI, LEZIONI, ALTRE_CLASSI, RUOLO, INDIRIZZO_SLIDE} = window;
const indice = JSON.parse(readFileSync('dati/indice.json', 'utf8'));
const errori = [];
const check = (ok, msg) => { if (!ok) errori.push(msg); };

// Numero reale di slide: window.LESSON.slides (presentazioni con tutto in index.html) o const S in data.js.
function lessonC(html) {
  const i = html.indexOf('window.LESSON=') + 14;
  let d = 0, j = i, str = false, q = '';
  for (; j < html.length; j++) {
    const c = html[j];
    if (str) { if (c === '\\') { j++; continue; } if (c === q) str = false; continue; }
    if (c === '"' || c === "'") { str = true; q = c; continue; }
    if (c === '{') d++; else if (c === '}') { d--; if (!d) { j++; break; } }
  }
  return JSON.parse(html.slice(i, j));
}
// Numero reale di slide. Presentazioni con window.LESSON: si legge qui. Le altre trasformano S in app.js
// (ordine, slide aggiunte, window.RANGE): il loro totale si confronta nel browser in verifiche/lim.py.
function slideVere(l) {
  const html = readFileSync(l.cartella + 'index.html', 'utf8');
  if (html.includes('window.LESSON=')) return {n: lessonC(html).slides.length, motore: 'C'};
  return {n: (indice[l.id] || []).length, motore: 'S'};
}

const ids = new Set();
for (const l of LEZIONI) {
  const nome = l.id;
  check(!ids.has(nome), nome + ': id ripetuto'); ids.add(nome);
  check(l.cartella === 'lezioni/' + nome + '/', nome + ': la cartella deve essere lezioni/' + nome + '/ (gli indirizzi non cambiano)');
  check(existsSync(l.cartella + 'index.html'), nome + ': manca index.html');
  check(existsSync(l.copertina), nome + ': manca la copertina');
  const principale = CLASSI.findIndex(c => c.id === l.classe);
  check(principale >= 0, nome + ': classe principale sconosciuta');
  check(Array.isArray(l.linea) && l.linea[0] === principale, nome + ': la tappa della linea del tempo non è la classe principale');
  check(l.linea[1] >= 0 && l.linea[1] <= 1, nome + ': punto della linea fuori da 0-1');
  for (const c of ALTRE_CLASSI(l)) {
    check(c !== l.classe && CLASSI.some(x => x.id === c), nome + ': classe condivisa non valida ' + c);
    check(['ripasso', 'approfondimento'].includes(RUOLO(l, c)), nome + ': manca il ruolo (ripasso o approfondimento) per ' + c);
  }
  // indirizzo delle slide e tasto "← Classe" predefinito
  const html = readFileSync(l.cartella + 'index.html', 'utf8');
  const vere = slideVere(l);
  if (vere.motore === 'C') check(JSON.stringify((lessonC(html).deviazioni || []).map(v => [v.da, v.dal, v.al])) === JSON.stringify((l.deviazioni || []).map(v => [v.da, v.dal, v.al])), nome + ': "deviazioni" diverse tra dati/lezioni.js e la lezione');
  else {   // motore S: window.DEVIAZIONI in data.js
    const d = existsSync(l.cartella + 'data.js') && /window\.DEVIAZIONI = (\[[^\]]*\])/.exec(readFileSync(l.cartella + 'data.js', 'utf8'));
    const vd = d ? runInNewContext(d[1]) : [];
    check(JSON.stringify(vd.map(v => [v.da, v.dal, v.al])) === JSON.stringify((l.deviazioni || []).map(v => [v.da, v.dal, v.al])), nome + ': "deviazioni" diverse tra dati/lezioni.js e data.js');
  }
  check((l.indirizzo === '#') === (vere.motore === 'C'), nome + ': "indirizzo" deve essere "#" solo per le presentazioni con window.LESSON');
  check(INDIRIZZO_SLIDE(l, 2) === '/' + l.cartella + (vere.motore === 'C' ? '#2' : '#slide-2'), nome + ': indirizzo delle slide');
  const homel = /<a class='homel'[^>]*href='\/([a-z]+)\/'/.exec(html);
  check(homel && homel[1] === l.classe, nome + ': il tasto "← Classe" deve portare alla classe principale (' + l.classe + ')');
  // numero di slide: lezione, indice di ricerca, scheda
  check((indice[nome] || []).length === vere.n, nome + ': dati/indice.json ha ' + (indice[nome] || []).length + ' slide, la lezione ' + vere.n);
  const m = /^(\d+) slide$/.exec(l.info[0]);
  check(m, nome + ': info[0] deve essere "N slide"');
  if (m && +m[1] !== vere.n) {
    if (aggiorna) {
      const vecchio = `id: "${nome}"`;
      const da = testo.indexOf(vecchio), a = testo.indexOf(l.info[0], da);
      assert.ok(da >= 0 && a > da, nome);
      testo = testo.slice(0, a) + vere.n + ' slide' + testo.slice(a + l.info[0].length);
      console.log(nome + ': ' + m[1] + ' → ' + vere.n + ' slide');
    } else check(false, nome + ': info dice ' + m[1] + ' slide, la lezione ne ha ' + vere.n + ' (usa --aggiorna)');
  }
}
// sezioni: un solo elenco (dati/sezioni.js), caricato da tutte le pagine che usano modalità e sezioni
{
  const ctx = {window: {}, location: {search: '', origin: 'https://lezioniarte.netlify.app'}, URLSearchParams,
    sessionStorage: {getItem: () => null, setItem() {}, removeItem() {}}, localStorage: {getItem: () => null, setItem() {}, removeItem() {}},
    document: {readyState: 'complete', querySelector: () => null}};
  runInNewContext(readFileSync('dati/sezioni.js', 'utf8'), ctx);
  const {SEZIONI, ARTE} = ctx.window;
  check(Array.isArray(SEZIONI) && SEZIONI.length, 'dati/sezioni.js: elenco SEZIONI vuoto');
  for (const s of SEZIONI) check(/^[123][A-Z]$/.test(s), 'dati/sezioni.js: sezione non valida ' + s);
  check(new Set(SEZIONI).size === SEZIONI.length, 'dati/sezioni.js: sezioni ripetute');
  CLASSI.forEach(c => check(ARTE.anni[c.n.charAt(0)] === c.id, 'dati/sezioni.js: anno ' + c.n + ' non corrisponde a ' + c.id));
  check(ARTE.daIndirizzo('?sezione=2b&modo=studente').gruppo === '2B' && ARTE.daIndirizzo('?classe=terza&sezione=D').gruppo === '3D'
    && ARTE.daIndirizzo('?classe=prima&sezione=2B').gruppo === '' && ARTE.daIndirizzo('?gruppo=1').gruppo === '1', 'dati/sezioni.js: lettura dell’indirizzo');
  const pagine = ['index.html', 'prima/index.html', 'seconda/index.html', 'terza/index.html', 'studio/index.html', 'approfondimenti/index.html',
    ...LEZIONI.map(l => l.cartella + 'index.html'), 'laboratori/kiki-bouba/index.html', 'laboratori/tre-video/index.html'];
  for (const p of pagine) {
    const h = readFileSync(p, 'utf8');
    check(/dati\/sezioni\.js/.test(h), p + ': manca dati/sezioni.js');
    if (h.includes('ripresa.js')) check(h.indexOf('dati/sezioni.js') < h.indexOf('ripresa.js'), p + ': dati/sezioni.js va caricato prima di ripresa.js');
  }
  for (const f of ['sito.js', 'studio/studio.js', 'lezioni/comune/ripresa.js', 'approfondimenti/percorsi.js'])
    check(!/ABCDEFGHIJKLMNOPQRSTUVWXYZ|"1A"|'1A'/.test(readFileSync(f, 'utf8')), f + ': elenco di sezioni scritto a mano (usa dati/sezioni.js)');
}
// home: ogni tappa della linea del tempo ha almeno una lezione, e le classi coprono tutte le lezioni
CLASSI.forEach((c, t) => check(LEZIONI.some(l => l.linea[0] === t), c.id + ': nessuna lezione sulla linea del tempo'));
if (aggiorna) writeFileSync(FILE, testo);
if (errori.length) { console.error(errori.join('\n')); process.exit(1); }
const per = CLASSI.map(c => c.nome + ' ' + LEZIONI.filter(l => l.classe === c.id).length + (LEZIONI.some(l => ALTRE_CLASSI(l).includes(c.id)) ? '+' + LEZIONI.filter(l => ALTRE_CLASSI(l).includes(c.id)).length : '')).join(', ');
console.log(LEZIONI.length + ' lezioni coerenti (' + per + '). Classi, linea del tempo, indirizzi, tasti di ritorno e numero di slide verificati.');

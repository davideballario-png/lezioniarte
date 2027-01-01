// Controlla il catalogo unico dei laboratori (laboratori/laboratori.js):
// identificativi, classi, lezioni e slide, schede dell'Atlante, anteprime, collegamenti alle app,
// e che i laboratori dentro le lezioni (campo lab delle slide) siano nel catalogo.
//   node verifiche/laboratori.mjs
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {window: {}};
vm.createContext(ctx);
for (const f of ['dati/lezioni.js', 'laboratori/laboratori.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx);
const LAB = ctx.window.LABORATORI, LEZ = ctx.window.LEZIONI;
const indice = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8'));
const catalogo = JSON.parse(readFileSync(join(root, 'dati/catalogo.json'), 'utf8'));
const SITI = /^https:\/\/(prime111|seconde2|pinocchiohm)\.netlify\.app\//;
let err = 0;
const no = (l, m) => { console.error(`${l.id || l.titolo}: ${m}`); err++; };
const ids = new Set();
for (const l of LAB) {
  if (!l.id || !/^[a-z0-9-]+$/.test(l.id)) no(l, 'id mancante o non valido');
  if (ids.has(l.id)) no(l, 'id ripetuto'); ids.add(l.id);
  if (!l.titolo) no(l, 'titolo mancante');
  if (!['prima', 'seconda', 'terza'].includes(l.classe)) no(l, 'classe non valida');
  if (l.lezione) {
    if (!LEZ.some(x => x.id === l.lezione)) no(l, 'lezione inesistente ' + l.lezione);
    else if (l.slide != null && !(Number.isInteger(l.slide) && l.slide >= 1 && l.slide <= (indice[l.lezione] || []).length)) no(l, 'slide fuori dalla lezione: ' + l.slide);
  } else if (l.slide != null) no(l, 'slide senza lezione');
  if (l.scheda && !catalogo.some(c => c.id === l.scheda)) no(l, 'scheda dell’Atlante inesistente ' + l.scheda);
  if (l.anteprima && !existsSync(join(root, l.anteprima))) no(l, 'anteprima mancante ' + l.anteprima);
  else if (/\.svg$/.test(l.anteprima || '')) {
    // un attributo ripetuto rende l'SVG non valido: il browser non lo mostra
    for (const tag of readFileSync(join(root, l.anteprima), 'utf8').match(/<[a-zA-Z][^>]*>/g) || []) {
      const nomi = (tag.match(/\s([\w:-]+)=/g) || []).map(x => x.trim());
      const doppio = nomi.find((x, i) => nomi.indexOf(x) !== i);
      if (doppio) { no(l, 'anteprima SVG non valida: attributo ripetuto ' + doppio.slice(0, -1)); break; }
    }
  }
  const cond = ['senzaMateriali', 'cartaMatita', 'tablet', 'senzaInternet', 'agitata', 'italiano', 'supplenza', 'aperto', 'silenziosa', 'coppie', 'collettiva', 'mostra'];
  for (const [k, v] of Object.entries(l.condizioni || {})) if (!cond.includes(k) || typeof v !== 'boolean') no(l, 'condizione non valida: ' + k + ' (usa true o false con: ' + cond.join(', ') + ')');
  for (const f of l.foto || []) if (!existsSync(join(root, 'laboratori/img', f))) no(l, 'foto mancante ' + f);
  if (l.modalita && !['analogica', 'digitale', 'mista'].includes(l.modalita)) no(l, 'modalità non valida');
  if (l.lavoro && !['individuale', 'coppia', 'gruppo'].includes(l.lavoro)) no(l, 'lavoro non valido');
  if (l.tempo != null && !(typeof l.tempo === 'number' && l.tempo > 0)) no(l, 'tempo non valido (minuti)');
  if (!l.tempo) no(l, 'manca la durata: «tempo» se provata in classe, altrimenti «stima»');
  if (l.materiali && !Array.isArray(l.materiali)) no(l, 'materiali: serve un elenco');
  const a = l.app || '';
  if (a === 'lezione') { if (!l.lezione || !l.slide) no(l, 'app nella lezione senza lezione e slide'); }
  else if (a.startsWith('/studio/#laboratorio/')) { if (!LEZ.some(x => x.id === a.split('/').pop())) no(l, 'consegna dello Studio inesistente'); }
  else if (a.startsWith('/')) { if (!existsSync(join(root, a.split(/[?#]/)[0], a.endsWith('/') ? 'index.html' : ''))) no(l, 'pagina inesistente ' + a); }
  else if (a && !SITI.test(a)) no(l, 'collegamento non riconosciuto ' + a);
}
// i laboratori dentro le slide (campo lab) devono avere la loro scheda nel catalogo, con la stessa slide
for (const les of LEZ) {
  const p = join(root, les.cartella, 'data.js');
  if (!existsSync(p)) continue;
  for (const m of readFileSync(p, 'utf8').matchAll(/"lab":\{"t":"[^"]*","src":"([^"]+)"/g)) {
    const l = LAB.find(x => x.app === m[1]);
    if (!l) { console.error(`${les.id}: il laboratorio ${m[1]} della lezione non è nel catalogo`); err++; continue; }
    const n = indice[les.id].findIndex(e => e.h && l.opera === e.h) + 1;
    if (l.lezione !== les.id || l.slide !== n) { console.error(`${l.id}: lezione o slide diverse da quelle della lezione (${les.id} ${n})`); err++; }
  }
}
if (err) { console.error(err + ' problemi nei laboratori.'); process.exit(1); }
const conLez = LAB.filter(l => l.lezione).length;
console.log(`${LAB.length} laboratori (${conLez} collegati a una lezione). Identificativi, lezioni, slide, anteprime e collegamenti verificati.`);

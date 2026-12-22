// Atlante delle operazioni artistiche (dati/operazioni.js): ogni esempio deve citare una frase che è davvero
// nella slide indicata (titolo, testo o didascalia), l'immagine deve esistere, i laboratori devono essere nel catalogo.
//   node verifiche/operazioni.mjs
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {window: {}};
vm.createContext(ctx);
for (const f of ['dati/operazioni.js', 'laboratori/laboratori.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx);
const {OPERAZIONI: OP, OPERAZIONI_EPOCHE: EP, LABORATORI: LAB} = ctx.window;
const I = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8'));
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
let errori = 0, esempi = 0, daVerificare = 0;
const err = m => { console.error(m); errori++; };
const ids = new Set();
for (const o of OP) {
  if (!o.id || !/^[a-z-]+$/.test(o.id) || ids.has(o.id)) err(`id non valido o ripetuto: ${o.id}`);
  ids.add(o.id);
  if (!o.verbo || !o.spiegazione || !o.domanda) err(`${o.id}: mancano verbo, spiegazione o domanda`);
  if (!(o.esempi || []).length) err(`${o.id}: nessun esempio`);
  const tutte = [...(o.esempi || []), ...(o.immagine ? [{...o.immagine, frase: null}] : [])];
  for (const e of tutte) {
    const s = I[e.lez] && I[e.lez][e.n - 1];
    if (!s || s.n !== e.n) { err(`${o.id}: slide ${e.lez} ${e.n} inesistente`); continue; }
    const j = e.j || 0;
    if (!s.pics || !s.pics[j]) err(`${o.id}: ${e.lez} ${e.n} non ha l'immagine ${j}`);
    else if (!existsSync(join(root, 'lezioni', e.lez, s.pics[j][0]))) err(`${o.id}: manca il file ${e.lez}/${s.pics[j][0]}`);
    if (e.frase === null) continue;
    esempi++;
    if (e.verifica) daVerificare++;
    const testo = norm([s.h, s.p, ...(s.pics || []).map(p => p[1])].join(' \n '));
    if (!e.frase || !testo.includes(norm(e.frase))) err(`${o.id}: la frase non è nella slide ${e.lez} ${e.n}: «${e.frase}»`);
    if (e.epoca && !EP.some(x => x.id === e.epoca)) err(`${o.id}: epoca sconosciuta ${e.epoca}`);
  }
  for (const l of o.laboratori || []) {
    if (!LAB.some(x => x.id === l.id)) err(`${o.id}: laboratorio inesistente ${l.id}`);
    if (l.verifica) daVerificare++;
  }
}
for (const l of Object.keys(I)) if (!EP.some(x => x.lezioni.includes(l))) err(`lezione ${l} senza epoca in OPERAZIONI_EPOCHE`);
if (errori) { console.error(`${errori} errori.`); process.exit(1); }
console.log(`${OP.length} operazioni, ${esempi} esempi con frase verificata nelle slide, ${daVerificare} associazioni segnalate da verificare.`);

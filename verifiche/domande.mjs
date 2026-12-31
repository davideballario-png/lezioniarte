// Le grandi domande (dati/domande.js): ogni tappa cita una frase che è davvero nella slide indicata,
// immagini e laboratori esistono, i percorsi completi attraversano almeno tre epoche e hanno confronti e spunti.
//   node verifiche/domande.mjs
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = {window: {}};
vm.createContext(ctx);
for (const f of ['dati/domande.js', 'dati/operazioni.js', 'laboratori/laboratori.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx);
const {GRANDI_DOMANDE: GD, OPERAZIONI_EPOCHE: EP, LABORATORI: LAB} = ctx.window;
const I = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8'));
const norm = s => String(s || '').replace(/\s+/g, ' ').trim();
const epocaLez = l => (EP.find(e => e.lezioni.includes(l)) || {}).id;
let errori = 0, tappe = 0, dubbi = 0;
const err = m => { console.error(m); errori++; };
function immagine(id, r) {
  const s = I[r.lez] && I[r.lez][r.n - 1];
  if (!s || s.n !== r.n) { err(`${id}: slide ${r.lez} ${r.n} inesistente`); return null; }
  const p = s.pics && s.pics[r.j || 0];
  if (!p) err(`${id}: ${r.lez} ${r.n} non ha l'immagine ${r.j || 0}`);
  else if (/n_L_/.test(p[0])) err(`${id}: ${r.lez} ${r.n} mostra un segnaposto, non l'opera`);
  else if (!existsSync(join(root, 'lezioni', r.lez, p[0]))) err(`${id}: manca il file ${r.lez}/${p[0]}`);
  return s;
}
const ids = new Set();
for (const d of GD) {
  if (!/^[a-z-]+$/.test(d.id || '') || ids.has(d.id)) err(`id non valido o ripetuto: ${d.id}`);
  ids.add(d.id);
  if (!d.domanda || !/\?$/.test(d.domanda)) err(`${d.id}: la domanda deve finire con il punto interrogativo`);
  for (const t of d.tappe || []) {
    const s = immagine(d.id, t); if (!s) continue;
    tappe++; if (t.verifica) dubbi++;
    const testo = norm([s.h, s.p, ...(s.pics || []).map(p => p[1])].join(' \n '));
    if (!t.frase || !testo.includes(norm(t.frase))) err(`${d.id}: la frase non è nella slide ${t.lez} ${t.n}: «${t.frase}»`);
    if (t.epoca && !EP.some(e => e.id === t.epoca)) err(`${d.id}: epoca sconosciuta ${t.epoca}`);
  }
  for (const c of d.confronti || []) { immagine(d.id, c.a); immagine(d.id, c.b); if (!c.guida) err(`${d.id}: confronto senza domanda guida`); }
  for (const l of d.laboratori || []) { if (!LAB.some(x => x.id === l.id)) err(`${d.id}: laboratorio inesistente ${l.id}`); if (l.verifica) dubbi++; }
  for (const l of d.lezioni || []) if (!I[l]) err(`${d.id}: lezione inesistente ${l}`);
  // nessuna richiesta di confessioni personali negli spunti
  for (const q of d.spunti || []) if (/\b(tu|tuo|tua|tuoi|tue|ti|hai|sei|credi|racconta)\b/i.test(q)) err(`${d.id}: spunto rivolto alla vita personale: «${q}»`);
  if (d.stato === 'completo') {
    const epoche = new Set(d.tappe.map(t => t.epoca || epocaLez(t.lez)));
    if (d.tappe.length < 8 || epoche.size < 4) err(`${d.id}: percorso completo con meno di 8 tappe o di 4 epoche`);
    if ((d.confronti || []).length < 2 || !(d.spunti || []).length || !d.soglia) err(`${d.id}: mancano confronti, spunti o soglia`);
  } else if (d.stato !== 'in-preparazione') err(`${d.id}: stato sconosciuto ${d.stato}`);
}
if (errori) { console.error(`${errori} errori.`); process.exit(1); }
const completi = GD.filter(d => d.stato === 'completo').length;
console.log(`${GD.length} domande (${completi} percorsi completi, ${GD.length - completi} in preparazione), ${tappe} tappe con frase verificata, ${dubbi} collegamenti da verificare.`);

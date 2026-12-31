/* Controlla dati/kora.js: immagini e slide esistenti, testi completi, crediti di img/kora/, niente note riservate al docente. */
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), testo = readFileSync(join(root, 'dati/kora.js'), 'utf8');
const window = {}; new Function('window', testo)(window);
const K = window.KORA, indice = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8')), crediti = readFileSync(join(root, 'img/kora/crediti.txt'), 'utf8');
const errori = [], ids = new Set(), usate = new Set();
const no = (c, m) => { if (c) errori.push(m); };
for (const t of K.tappe) {
  no(ids.has(t.id), 'tappa doppia: ' + t.id); ids.add(t.id);
  for (const k of ['nome', 'q', 'ind', 'passa', 'o']) no(!t[k], `${t.id}: manca ${k}`);
  for (const l of t.lez) no(!indice[l], `${t.id}: lezione sconosciuta ${l}`);
  if (t.lab) no(!t.lab.c || !t.lab.s, `${t.id}: laboratorio incompleto`);
  for (const x of [t.o, t.a].filter(Boolean)) {
    no(!x.t || (!x.im && !x.manca), `${t.id}: opera senza titolo o immagine`);
    for (const f of [x.im, ...(x.rotolo || [])].filter(Boolean)) { usate.add(f); no(!existsSync(join(root, f)), `${t.id}: immagine mancante ${f}`); }
    if (x.slide) { const [l, n] = x.slide.split(/\/#(?:slide-)?/); no(!indice[l]?.some(s => s.n === +n), `${t.id}: slide inesistente ${x.slide}`); }
  }
}
for (const f of readdirSync(join(root, 'img/kora')).filter(f => f.endsWith('.webp'))) {
  no(!usate.has('/img/kora/' + f), 'immagine non usata: ' + f);
  no(!crediti.includes(f.replace(/-\d\.webp$/, '-1')), 'senza crediti: ' + f);
}
no(/Per chi insegna\.|peso possibile/i.test(testo), 'note riservate al docente nei dati pubblici');
if (errori.length) { console.error(errori.join('\n')); process.exit(1); }
console.log(`Kora: ${K.tappe.length} tappe, ${K.tappe.filter(t => t.lab).length} con laboratorio, ${K.tappe.filter(t => t.a?.prova).length} accostamenti da confermare, ${usate.size} immagini.`);

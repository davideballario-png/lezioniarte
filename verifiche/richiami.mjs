// Controlla i richiami (dati/richiami.js): i numeri di slide devono corrispondere ai titoli in dati/indice.json.
//   node verifiche/richiami.mjs            controlla
//   node verifiche/richiami.mjs --aggiorna ricalcola i numeri dai titoli (dopo aver aggiunto o spostato slide)
import {readFileSync, writeFileSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), file = join(root, 'dati/richiami.js');
const testo = readFileSync(file, 'utf8'), J = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8'));
const R = JSON.parse(testo.slice(testo.indexOf('{'), testo.lastIndexOf('}') + 1));
const aggiorna = process.argv.includes('--aggiorna');
let errori = 0, tot = 0, cambi = 0;
const err = t => { console.error(t); errori++; };
const vicino = (L, titolo, n) => (J[L] || []).filter(x => x.h === titolo).map(x => x.n).sort((a, b) => Math.abs(a - n) - Math.abs(b - n))[0];
for (const L in R) for (const r of R[L]) {
  tot++;
  if (r.length !== 6) { err(`${L}: riga incompleta ${JSON.stringify(r)}`); continue; }
  const [da, al, t, M, n, u] = r, giusta = (l, k, h) => (J[l] || []).some(x => x.n === k && x.h === h);
  if (giusta(L, da, t) && giusta(L, al, t) && al >= da && giusta(M, n, u)) { if (L === M && n >= da && n <= al) err(`${L} ${da} «${t}»: richiama se stessa`); continue; }
  const a = vicino(L, t, da), b = vicino(M, u, n);
  if (aggiorna && a && b) { r[0] = a; r[1] = a + al - da; r[4] = b; cambi++; } else err(`${L} ${da} «${t}» → ${M} ${n} «${u}»: i titoli non corrispondono`);
}
if (cambi) {
  const righe = L => '  ' + JSON.stringify(L) + ': [\n' + R[L].map(v => '    [' + v.map(x => JSON.stringify(x)).join(', ') + ']').join(',\n') + '\n  ]';
  writeFileSync(file, testo.slice(0, testo.indexOf('{')) + '{\n' + Object.keys(R).map(righe).join(',\n') + '\n};\n');
}
if (errori) { console.error(`${errori} richiami da correggere.`); process.exit(1); }
console.log(`Richiami corretti: ${tot}${cambi ? `, ${cambi} aggiornati` : ''}.`);

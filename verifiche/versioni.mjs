// Versioni dei file CSS e JavaScript richiamati con ?v= nelle pagine.
// La versione è un'impronta del contenuto del file: cambia solo quando il file cambia,
// ed è la stessa in tutte le pagine. Così il browser non mescola file di versioni diverse.
//   node verifiche/versioni.mjs            controlla (esce con errore se qualcosa non torna)
//   node verifiche/versioni.mjs --aggiorna aggiorna i ?v= di tutte le pagine
import {readFileSync, writeFileSync, readdirSync, statSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join, dirname, resolve, relative} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const aggiorna = process.argv.includes('--aggiorna');
const skip = new Set(['.git', '.netlify', '.claude', 'node_modules', 'verifiche', '.lavoro']);
function pages(dir, out = [], tipo = /\.html$/) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name), st = statSync(p);
    if (st.isDirectory()) pages(p, out, tipo);
    else if (tipo.test(name)) out.push(p);
  }
  return out;
}
const hashes = new Map();
function impronta(file) {
  if (!hashes.has(file)) hashes.set(file, createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8));
  return hashes.get(file);
}
const ref = /(<(?:script|link)\b[^<>]*?\s(?:src|href)=")([^"?#:]+\.(?:css|js))(?:\?v=([^"&#]*))?(")/gi;
// file caricati dagli script con un indirizzo dalla radice: s.src = '/x.js', l.href = '/x.css', fetch('/dati/x.json'), import '/x.js'
const refjs = /((?:\.(?:src|href)\s*=\s*|\bfetch\(|\bimport\(|\bfrom\s*)['"`])(\/(?!lab\/)[\w\/.-]+\.(?:css|js|json))(?:\?v=([^'"`&#]*))?(['"`])/g;
let errori = 0, cambiati = 0, controllati = 0;
function allinea(page, regola, conta) {
  const text = readFileSync(page, 'utf8');
  const nuovo = text.replace(regola, (all, a, path, v, z) => {
    const file = path.startsWith('/') ? join(root, path) : join(dirname(page), path);
    if (!existsSync(file)) { if (conta) { console.error(`${relative(root, page)}: manca ${path}`); errori++; } return all; }
    if (conta) controllati++;
    const h = impronta(file);
    if (v === h) return all;
    if (!aggiorna) { console.error(`${relative(root, page)}: ${path}?v=${v} dovrebbe essere ?v=${h}`); errori++; }
    return a + path + '?v=' + h + z;
  });
  if (!aggiorna || nuovo === text) return false;
  writeFileSync(page, nuovo); hashes.delete(page); return true;
}
// Prima gli script: uno può caricarne un altro, quindi si ripete finché le impronte non cambiano più.
const script = pages(root, [], /\.js$/).filter(p => !/[\\/]vendor[\\/]|three[^\\/]*\.js$/.test(p) && statSync(p).size < 3e6);
for (let giro = 0; ; giro++) {
  let mossi = 0;
  for (const p of script) if (allinea(p, refjs, giro === 0)) mossi++;
  if (!mossi) break;
  if (giro > 15) { console.error('Due script si richiamano a vicenda: le versioni non si stabilizzano.'); process.exit(1); }
}
for (const page of pages(root)) { const a = allinea(page, ref, true), b = allinea(page, refjs, true); if (a || b) cambiati++; }
if (aggiorna) console.log(`${controllati} riferimenti, ${cambiati} pagine aggiornate.`);
else if (errori) { console.error(`${errori} riferimenti da aggiornare: node verifiche/versioni.mjs --aggiorna`); process.exit(1); }
else console.log(`${controllati} riferimenti con ?v= allineati al contenuto dei file.`);

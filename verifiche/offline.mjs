// Elenchi dei file per salvare una lezione sul dispositivo (pagina /offline/, service worker /sw.js).
// Per ogni lezione: dati/offline/<lezione>.json con i file della cartella (solo quelli nel repository,
// quindi pubblicati), le risorse comuni richiamate dalle sue pagine, i byte e una versione calcolata
// dal contenuto. I video restano esclusi: si vedono solo con la connessione.
//   node verifiche/offline.mjs            controlla che gli elenchi siano aggiornati
//   node verifiche/offline.mjs --aggiorna  li ricostruisce
import {readFileSync, writeFileSync, existsSync, mkdirSync, statSync} from 'node:fs';
import {join, dirname, resolve, posix} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const aggiorna = process.argv.includes('--aggiorna');
const ctx = {window: {}};
vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'dati/lezioni.js'), 'utf8'), ctx);
const LEZ = ctx.window.LEZIONI.filter(l => existsSync(join(root, l.cartella, 'index.html')));
const tracciati = new Set(execFileSync('git', ['ls-files', '-z'], {cwd: root, encoding: 'utf8'}).split('\0').filter(Boolean));
const VIDEO = /\.(mp4|webm|mov|m4v)$/i, ESCLUSI = /\.(pptx?|docx?|md|py|mjs|zip|psd|ai)$|(^|\/)\.|(^|\/)(_|originali?\/)/i;
const hash = f => createHash('sha1').update(readFileSync(join(root, f))).digest('hex').slice(0, 10);
const byte = f => statSync(join(root, f)).size;

// risorse comuni usate da tutte le lezioni, anche se caricate dagli script
const COMUNI_SEMPRE = [...tracciati].filter(f => /^(lezioni\/comune\/|fonts\/)/.test(f) && !ESCLUSI.test(f) && !/^fonts\/(jost|source-serif)/.test(f))
  .concat(['firma.webp', 'icone/icona.svg', 'laboratori/laboratori.js', 'manifest.webmanifest', 'fonti/fonti.js', 'fonti/fonti.css', 'dati/fonti.json', 'dati/richiami.js', 'dati/kora.js'].filter(f => tracciati.has(f)));

// opere del percorso Kora di ogni lezione (dati/kora.js), anche se stanno in un'altra lezione
const finestra = {}; new Function('window', readFileSync(join(root, 'dati/kora.js'), 'utf8'))(finestra);
const operedikora = id => finestra.KORA.tappe.filter(t => t.lez.includes(id)).flatMap(t => [t.o, t.a]).filter(Boolean).flatMap(x => [x.im, ...(x.rotolo || [])]).filter(Boolean).map(f => f.slice(1));

function riferimenti(html, base) {
  const out = new Map();
  for (const m of html.matchAll(/<(?:script|link|img|source|iframe)\b[^>]*?\s(?:src|href)=["']([^"'#]+)["']/gi)) {
    const u = m[1];
    if (/^(https?:|data:|blob:|mailto:|\/\/)/i.test(u)) continue;
    const [p, q] = u.split('?');
    const f = p.startsWith('/') ? p.slice(1) : posix.normalize(posix.join(base, p));
    out.set(f, q ? '?' + q : '');
  }
  return out;
}

let errori = 0, cambiati = 0;
const dir = join(root, 'dati/offline');
if (aggiorna && !existsSync(dir)) mkdirSync(dir);
const riepilogo = [];
for (const l of LEZ) {
  const base = l.cartella.replace(/\/$/, '');
  const propri = [...tracciati].filter(f => f.startsWith(base + '/') && !ESCLUSI.test(f));
  const video = propri.filter(f => VIDEO.test(f));
  const file = propri.filter(f => !VIDEO.test(f));
  // versioni (?v=) e risorse comuni richiamate dalle pagine HTML della lezione
  const query = new Map(), comuni = new Set([...COMUNI_SEMPRE, `dati/immagini/${l.id}.json`, ...operedikora(posix.basename(base)).filter(f => !f.startsWith(base + '/'))].filter(f => tracciati.has(f)));
  for (const h of file.filter(f => f.endsWith('.html'))) {
    for (const [f, q] of riferimenti(readFileSync(join(root, h), 'utf8'), posix.dirname(h))) {
      if (!tracciati.has(f)) continue;
      if (q) query.set(f, q);
      if (!f.startsWith(base + '/')) comuni.add(f);
    }
  }
  const voce = f => ({u: '/' + f + (query.get(f) || ''), b: byte(f)});
  const pagina = {u: '/' + base + '/', b: byte(base + '/index.html')};
  const elenco = [pagina, ...file.map(voce)];
  const comuniL = [...comuni].filter(f => tracciati.has(f) && !VIDEO.test(f)).sort().map(voce);
  const firma = createHash('sha1');
  for (const f of [...file, ...[...comuni].sort()]) if (tracciati.has(f)) firma.update(f + (query.get(f) || '') + hash(f));
  const dati = {
    lezione: l.id, titolo: l.titolo, versione: firma.digest('hex').slice(0, 12),
    byte: elenco.reduce((s, x) => s + x.b, 0) + comuniL.reduce((s, x) => s + x.b, 0),
    video: {n: video.length, byte: video.reduce((s, f) => s + byte(f), 0)},
    file: elenco, comuni: comuniL
  };
  const testo = JSON.stringify(dati) + '\n';
  const p = join(dir, l.id + '.json');
  const vecchio = existsSync(p) ? readFileSync(p, 'utf8') : '';
  if (vecchio !== testo) {
    cambiati++;
    if (aggiorna) writeFileSync(p, testo);
    else { console.error(`dati/offline/${l.id}.json non aggiornato: esegui node verifiche/offline.mjs --aggiorna`); errori++; }
  }
  riepilogo.push(`${l.id} ${(dati.byte / 1e6).toFixed(1)} MB${video.length ? ` (+${video.length} video esclusi, ${(dati.video.byte / 1e6).toFixed(1)} MB)` : ''}`);
}
// indice delle lezioni salvabili
const indice = JSON.stringify(LEZ.map(l => l.id)) + '\n', pi = join(dir, 'indice.json');
if ((existsSync(pi) ? readFileSync(pi, 'utf8') : '') !== indice) { if (aggiorna) writeFileSync(pi, indice); else { console.error('dati/offline/indice.json non aggiornato'); errori++; } }
if (errori) process.exit(1);
console.log(`${LEZ.length} lezioni salvabili per l'uso senza rete${aggiorna && cambiati ? ` (${cambiati} elenchi aggiornati)` : ''}: ${riepilogo.join('; ')}.`);

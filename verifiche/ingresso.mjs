// PIN all'ingresso: controlla che ogni pagina carichi lezioni/comune/ingresso.js prima di ogni altro script.
// node verifiche/ingresso.mjs               controllo
// node verifiche/ingresso.mjs --aggiorna    aggiunge lo script alle pagine che non lo hanno
// node verifiche/ingresso.mjs --pin 000000  cambia il PIN (sei cifre): nel sito resta solo l'impronta
// Poi: node verifiche/versioni.mjs --aggiorna e node verifiche/offline.mjs --aggiorna
import {readFileSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pbkdf2Sync, randomBytes} from 'node:crypto';
process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replace(/%20/g, ' '));
const JS = 'lezioni/comune/ingresso.js', arg = process.argv.slice(2);
if (arg[0] === '--pin') {
  if (!/^\d{6}$/.test(arg[1] || '')) { console.error('Servono sei cifre.'); process.exit(1); }
  const s = readFileSync(JS, 'utf8'), giri = +/GIRI = (\d+)/.exec(s)[1], sale = randomBytes(16).toString('hex');
  const h = pbkdf2Sync(arg[1], sale, giri, 32, 'sha256').toString('hex');
  writeFileSync(JS, s.replace(/SALE = '[^']*', IMPRONTA = '[^']*'/, `SALE = '${sale}', IMPRONTA = '${h}'`));
  console.log('PIN cambiato: i dispositivi lo chiederanno di nuovo.');
}
const pagine = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '*.html'], {encoding: 'utf8'}).split('\0').filter(Boolean);
let errori = 0, messi = 0;
if (!/IMPRONTA = '[0-9a-f]{64}'/.test(readFileSync(JS, 'utf8'))) { console.error('ingresso.js: manca l’impronta del PIN'); errori++; }
for (const p of pagine) {
  let s = readFileSync(p, 'utf8');
  if (!s.includes('/' + JS) && arg[0] === '--aggiorna') {
    const c = s.search(/<meta[^>]*charset/i), q = s.search(/<script\b/i), t = `<script src="/${JS}"></script>`;
    s = c >= 0 && (q < 0 || c < q) ? s.replace(/<meta[^>]*charset[^>]*>/i, m => m + '\n' + t) : s.replace(/<head[^>]*>/i, m => m + t); writeFileSync(p, s); messi++;
  }
  const i = s.indexOf(`<script src="/${JS}`), primo = s.search(/<script\b/i);
  if (i < 0 || i !== primo) { console.error(`${p}: ingresso.js ${i < 0 ? 'manca' : 'non è il primo script'}`); errori++; }
}
console.log(errori ? `${errori} errori` : `${pagine.length} pagine con il PIN all'ingresso${messi ? ` (${messi} aggiunte)` : ''}.`);
process.exit(errori ? 1 : 0);

// Galleria modellini: file, miniature, filtri e slide. Eseguire dalla radice: node verifiche/galleria.mjs
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import vm from 'node:vm';
const c = {}; c.window = c; vm.createContext(c);
for (const f of ['dati/modellini.js', 'dati/lezioni.js']) vm.runInContext(readFileSync(f, 'utf8'), c);
const errori = [], visti = new Set(), F = c.MODELLINI_FILTRI, lezioni = Object.fromEntries(c.LEZIONI.map(l => [l.id, l]));
for (const m of c.MODELLINI) {
  const no = t => errori.push(`${m.id}: ${t}`);
  if (visti.has(m.id)) no('id ripetuto'); visti.add(m.id);
  for (const k of ['n', 'l', 'd', 'lez', 'slide']) if (!m[k]) no('manca ' + k);
  for (const k of ['e', 'a', 't']) if (!F[k][m[k]]) no('filtro sconosciuto ' + k);
  if (!existsSync(`img/galleria/${m.id}.webp`)) no('manca la miniatura');
  if (m.f && !existsSync(`lezioni/${m.lez}/${m.f}`)) no('manca ' + m.f);
  if (m.g && !m.g.startsWith('sumeri:') && !existsSync(m.g.slice(1))) no('manca ' + m.g);
  if (m.g && m.g.startsWith('sumeri:') && !readFileSync('lezioni/sumeri/glb.js', 'latin1').includes(`"${m.g.slice(7)}":`)) no('manca nel file glb.js');
  const n = lezioni[m.lez] && parseInt(lezioni[m.lez].info?.[0] ?? lezioni[m.lez].info, 10);
  if (!lezioni[m.lez]) no('lezione sconosciuta'); else if (n && m.slide > n) no(`la slide ${m.slide} non esiste`);
}
// ogni pagina di modello del sito deve stare nella galleria
for (const l of readdirSync('lezioni')) if (existsSync(`lezioni/${l}/index.html`)) for (const f of readdirSync('lezioni/' + l)) if (/-3d\.html$|^vaso-francois\.html$|^app-ziqqurat/.test(f) && !c.MODELLINI.some(m => m.lez === l && m.f === f) && f !== 'altezze-3d.html') errori.push(`${l}/${f} non è nella galleria`);
errori.forEach(e => console.log('✗ ' + e));
console.log(errori.length ? `${errori.length} problemi` : `Galleria: ${c.MODELLINI.length} modelli a posto.`); process.exit(errori.length ? 1 : 0);

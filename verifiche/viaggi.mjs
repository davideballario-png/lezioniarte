// Viaggi nel tempo, domande aperte, «In scala» e «Che cosa sappiamo»: immagini, slide e dati. Dalla radice: node verifiche/viaggi.mjs
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
const c = {}; c.window = c; vm.createContext(c);
for (const f of ['viaggi', 'aperte', 'scala', 'sappiamo', 'modellini', 'lezioni']) vm.runInContext(readFileSync(`dati/${f}.js`, 'utf8'), c);
const I = JSON.parse(readFileSync('dati/indice.json', 'utf8')), errori = [], no = (d, t) => errori.push(`${d}: ${t}`);
const slide = (d, s) => { if (!s || !I[s[0]]?.[s[1] - 1]) no(d, 'slide inesistente ' + s); };
const comune = (d, o) => { if (!existsSync(o.im.slice(1))) no(d, 'manca ' + o.im); if (!o.t || !o.d) no(d, 'manca titolo o data in ' + o.im); if (o.s) slide(d, o.s); else if (!o.im.startsWith('/img/')) no(d, 'manca la slide di ' + o.t); };
const doppi = (nome, a) => { const v = new Set(); for (const x of a) { if (v.has(x.id)) no(nome, 'id ripetuto ' + x.id); v.add(x.id); } };
doppi('passato', c.VIAGGI_PASSATO); doppi('stesso', c.VIAGGI_STESSO); doppi('scala', c.SCALA); doppi('sappiamo', c.SAPPIAMO);
for (const v of c.VIAGGI_PASSATO) {
  if (!v.q || v.passi.length < 2) no(v.id, 'servono una domanda e almeno due passi');
  v.passi.forEach((p, i) => { comune(v.id, p); if (i && (!['legame', 'somiglia'].includes(p.l) || !p.p)) no(v.id, 'il passo non dice se è un legame o una somiglianza: ' + p.t); });
}
for (const v of c.VIAGGI_STESSO) {
  if (!v.q || v.opere.length < 2) no(v.id, 'servono una domanda e almeno due opere');
  for (const o of v.opere) { comune(v.id, o); if (!(o.da <= o.a)) no(v.id, 'date in ordine sbagliato: ' + o.t); for (const k of ['area', 'luogo', 'm']) if (!o[k]) no(v.id, `manca ${k}: ${o.t}`); }
  if (new Set(v.opere.map(o => o.area)).size < 2) no(v.id, 'le opere vengono tutte dalla stessa area');
}
// domande aperte: ogni slide citata per numero deve avere ancora quel titolo
for (const a of c.DOMANDE_APERTE) for (const [n, h] of [...a.slide, ...(a.altre || [])]) if (I[a.lez]?.[n - 1]?.h !== h) no(a.q, `la slide ${n} ora è «${I[a.lez]?.[n - 1]?.h}», non «${h}»`);
const M = new Set(c.MODELLINI.map(m => m.id));
for (const s of c.SCALA) { if (!M.has(s.id)) no(s.id, 'non è nella galleria'); if (!(s.h > 0) || !s.mis) no(s.id, 'manca la misura'); if (!existsSync(`img/galleria/scala/${s.id}.webp`)) no(s.id, 'manca l’immagine in scala'); }
for (const s of c.SAPPIAMO) { if (!M.has(s.id)) no(s.id, 'non è nella galleria'); for (const k of ['oggi', 'origine']) if (!existsSync(`img/galleria/ieri/${s.id}-${k}.webp`)) no(s.id, 'manca l’immagine ' + k); if (!s.resti.length || !s.ipo.length) no(s.id, 'mancano resti o ipotesi'); }
errori.forEach(e => console.log('✗ ' + e));
const senza = c.SAPPIAMO.flatMap(s => [...s.resti, ...s.doc, ...s.ipo]).filter(v => !v[1]).length;
console.log(errori.length ? `${errori.length} problemi` : `Viaggi: ${c.VIAGGI_PASSATO.length} dal presente, ${c.VIAGGI_STESSO.length} nello stesso tempo; ${c.SCALA.length} oggetti in scala, ${c.SAPPIAMO.length} modelli confrontati (${senza} fonti da indicare).`);
process.exit(errori.length ? 1 : 0);

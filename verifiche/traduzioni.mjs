// Copertura e coerenza delle traduzioni delle presentazioni. Eseguire dalla radice.
//   node verifiche/traduzioni.mjs                              controlla i file lingue/*.json e stampa la copertura
//   node verifiche/traduzioni.mjs --elenco sumeri en           testi italiani ancora da tradurre, numerati
//   node verifiche/traduzioni.mjs --scrivi sumeri en file.txt  aggiunge le traduzioni (una per riga: numero|testo)
// La chiave è sempre il testo italiano della lezione. In un file di testo «\n» indica un a capo.
import {readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync} from 'node:fs';
import vm from 'node:vm';

const LINGUE = ['en', 'fr', 'es', 'bn', 'ary', 'ar', 'zh', 'wo'];
const base = l => `lezioni/${l}/`;
const leggi = p => readFileSync(p, 'utf8');
const lezioni = readdirSync('lezioni').filter(l => existsSync(base(l) + 'index.html')).sort();
const FILE_IGNORA = 'verifiche/traduzioni-ignora.json', IGNORA = new Set(existsSync(FILE_IGNORA) ? JSON.parse(leggi(FILE_IGNORA)) : []);
// frasi che la pagina compone unendo più pezzi (per esempio «Peso 2 di 4: …»): non si ricavano dal codice, si elencano qui per lezione
const FILE_COMPOSTE = 'verifiche/traduzioni-composte.json', COMPOSTE = existsSync(FILE_COMPOSTE) ? JSON.parse(leggi(FILE_COMPOSTE)) : {};
const SIGLE = new Set(['sea', 'riv', 'reg', 'des']); // tipi di etichetta delle mappe, non testi
const umano = x => typeof x === 'string' && !SIGLE.has(x) && !/^\S{80,}$/.test(x) && !/^(data:|#[\da-f]{3,8}$)/i.test(x) && /\p{L}{2,}/u.test(x) && !/^(https?:|\/)|\.(webp|jpg|png|mp4|glb|html|svg)(\?.*)?$/i.test(x.trim());

function contesto(files) {
  const c = {console: {log() {}}}; c.window = c; vm.createContext(c);
  for (const [f, coda] of files) if (existsSync(f)) vm.runInContext(leggi(f) + (coda || ''), c);
  return c;
}
function LESSON(l) {
  const h = leggi(base(l) + 'index.html'), a = h.indexOf('window.LESSON='); if (a < 0) return null;
  let i = a + 14, d = 0, s = false; const da = i;
  for (; i < h.length; i++) { const c = h[i]; if (s) { if (c === '\\') i++; else if (c === '"') s = false; } else if (c === '"') s = true; else if (c === '{' || c === '[') d++; else if ((c === '}' || c === ']') && --d === 0) break; }
  return JSON.parse(h.slice(da, i + 1));
}

/* frasi scritte dentro il codice delle attività (glossari, carte, linee del tempo): stringhe intere e pezzi di testo tra un tag e l'altro.
   Le parole che non sono testi per la classe si segnano con «numero|-» in --scrivi e finiscono in traduzioni-ignora.json */
function frasi(js) {
  const out = new Set(), re = /\/\*[\s\S]*?\*\/|"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g; let m;
  while ((m = re.exec(js))) {
    let x = m[1] ?? m[2] ?? m[3]; if (x == null || x.length > 3000) continue; const modello = m[3] != null;
    x = x.replace(/\\n/g, '\n').replace(/\\(["'`])/g, '$1').replace(/&nbsp;/g, '\u00a0'); if (modello) x = x.replace(/\$\{[^{}]*\}/g, '\n');
    for (const y of x.split(/<[^>]*>|\n/)) { const k = y.trim(); if (/\p{L}{3,}/u.test(k) && !/[{}<>=$|#\\_]|;(?! \p{L})|\$|^[.-]|^\d(?!° \p{L}|.* \p{L}{3,})|^[a-z-]+$|^[a-z][A-Za-z]+$|^M-?\d|\w\(|--|px|pointer-events|^\p{L}+(?: [a-z]+)?\d$|^card q$/u.test(k) && !(/^[a-z .:-]+$/.test(k) && /[-.:]/.test(k))) out.add(k); }
  }
  return out;
}

/* tutti i testi italiani di una lezione, divisi per tipo; `gia` dice quali lingue li hanno già nei vecchi file */
export function testi(l) {
  const voci = new Map();
  const add = (tipo, x, gia = [], righe = false) => {
    if (!umano(x)) return;
    for (const k of (righe ? x.split(/\n+|<[^>]+>/) : [x]).map(y => y.trim())) {
      if (!umano(k)) continue; const v = voci.get(k); if (v) { gia.forEach(g => v.gia.add(g)); continue; } voci.set(k, {tipo, gia: new Set(gia)});
    }
  };
  const dett = (v, salta = () => false) => { if (typeof v === 'string') add('dettagli', v, [], true); else if (v && typeof v === 'object') for (const k in v) if (!salta(k)) dett(v[k], salta); };
  const L = LESSON(l);
  if (L) {
    const c = contesto([]); c.LESSON = L; if (existsSync(base(l) + 'tr.js')) vm.runInContext(leggi(base(l) + 'tr.js'), c);
    for (const x of L.chapters) add('capitoli', x.t.it, LINGUE.filter(g => x.t[g]));
    const usati = new Set(L.slides.flatMap(s => [s.g, s.g2]));
    for (const [k, g] of Object.entries(L.groups)) if (usati.has(k) && g.it) g.it.forEach(x => add('testi', x, LINGUE.filter(q => g[q])));
    for (const i of Object.values(L.img)) { add('didascalie', i.t); add('didascalie', i.r); add('dettagli', i.d, [], true); (i.p || []).forEach(p => dett(p.slice(2))); if (i.ov) dett(i.ov.label); }
    for (const s of L.slides) { ['big', 'small', 'chap'].forEach(k => add('didascalie', s[k], [], true)); add('didascalie', s.ytc); for (const f of s.leaves || []) { if (f.cap) [].concat(f.cap).forEach(x => add('didascalie', x, [], true)); ['story', 'q', 'qs'].forEach(k => add('dettagli', f[k], [], true)); } }
    ['glossary', 'timeline', 'genesi', 'motti'].forEach(k => dett(L[k]));
    const mappe = [L.map, ...Object.values(L.maps || {})].filter(Boolean);
    for (const m of mappe) { (m.p || []).forEach(p => dett(p)); (m.lab || []).forEach(p => dett(p)); }
    dett(L.places);
  } else {
    const altri = existsSync(base(l) + 'data.js') ? [...leggi(base(l) + 'data.js').matchAll(/^(?:const|let) ([A-Za-z_$]\w*)\s*=/gm)].map(m => m[1]).filter(k => k !== 'S' && k !== 'CH') : []; // linee del tempo, glossari, carte di ripasso
    const c = contesto([[base(l) + 'data.js', altri.map(k => `;this.${k}=${k}`).join('') + ';this.S=typeof S==="undefined"?[]:S;this.CH=typeof CH==="undefined"?[]:CH;'], [base(l) + 'tr.js', ';this.TR=typeof TR==="undefined"?{}:TR;'], [base(l) + 'tdict.js', ';this.TD=typeof TDICT==="undefined"?{}:TDICT;'], [base(l) + 'testi.js', ';this.TE=typeof TESTI==="undefined"?window.TESTI||[]:TESTI;'], [base(l) + 'en.js', ';this.ENX=typeof EN==="undefined"?window.EN||{}:EN;']]);
    const TR = c.TR || {}, TD = c.TD || {}, EN = c.ENX || {};
    const d = x => [...LINGUE.filter(g => TD[g] && TD[g][x] != null), ...(EN[x] ? ['en'] : [])];
    c.CH.forEach(x => add('capitoli', x, d(x)));
    c.S.forEach((s, n) => {
      const g = LINGUE.filter(q => TR[q] && (Array.isArray(TR[q]) ? TR[q][n] : TR[q][n] || TR[q][s.h])), te = c.TE?.[n];
      add('testi', s.h, [...g, ...d(s.h)]); const p = l === 'egitto' ? s.tt || s.p : l === 'arte-greca' ? s.tx || s.p : s.p; add('testi', p, [...g, ...d(p)]);
      if (te) { add('testi', te.h, [...g, 'en']); add('testi', te.p, [...g, 'en']); }
      ['kick', 'mv', 'sub', 'gcap', 'chip', 'k'].forEach(k => [].concat(s[k] || []).forEach(x => add('didascalie', x, d(x), true)));
      const media = m => {
        if (!m || typeof m !== 'object') return;
        if (typeof m.c === 'string') add('didascalie', m.c, d(m.c));
        for (const k in m) { if (['c', 'f', 'w', 'id', 'src', 'href', 'url', 'u', 'th', 'fw', 'img', 'cls', 'on', 'v', 'op', 'ar', 'k'].includes(k)) continue; const v = m[k]; if (k === 'thumbs' || k === 'a' || k === 'b') [].concat(v).forEach(media); else if (typeof v === 'string') add('dettagli', v, d(v), true); else dett(v, q => ['cls', 'img', 'f', 'th', 'src'].includes(q)); }
      };
      [...(s.m || []), ...(s.o || [])].forEach(media); (s.strip || []).forEach(x => add('didascalie', x.n, d(x.n)));
    });
    for (const k in c) if (!['S', 'CH', 'TR', 'TD', 'TE', 'ENX', 'EN', 'TDICT', 'TESTI', 'console', 'window', 'DOMANDE'].includes(k) && typeof c[k] === 'object') dett(c[k], q => ['id', 'col', 'cls', 'img', 'f', 'src'].includes(q)); // punti delle mappe, viaggi
  }
  if (existsSync(base(l) + 'domande.js')) { const c = contesto([[base(l) + 'domande.js']]); for (const r of c.DOMANDE || []) (r?.[1]?.it || []).forEach(q => add('domande', q, LINGUE.filter(g => r[1][g]?.length))); }
  for (const f of ['widgets-lezione.js', 'widgets-scena.js', 'widgets.js', 'app.js']) if (existsSync(base(l) + f)) for (const x of frasi(leggi(base(l) + f))) add('attività', x);
  // modelli Blender con il visore edificio-3d.js: testi dei comandi e descrizione di ogni edificio
  if (readdirSync(base(l)).some(f => /-3d\.js$/.test(f))) {
    const v = leggi(base('arte-paleocristiana') + 'edificio-3d.js'); for (const m of v.matchAll(/data-it="([^"$]+)"|(?:'(?:x|y|z|punto|fw|bw|lf|rt)',|\b(?:est|spa|int|pia):)'([A-Z][^']{3,})'|nodo\('lt','([^']+)'\)/g)) add('attività', m[1] ?? m[2] ?? m[3]);
    for (const f of readdirSync(base(l)).filter(f => /-3d\.js$/.test(f) && f !== 'edificio-3d.js')) {
      const c = contesto([[base(l) + f, '']]), E = c.EDIFICIO; if (!E) continue;
      [E.titolo, E.sotto, ...(E.versioni || []).flatMap(x => [x.n, x.s]), ...E.piani.map(x => x.n), ...Object.keys(E.punti), ...Object.values(E.etichette).flat().map(x => x[0]), ...E.misure.flat(), ...E.note, ...Object.values(E.nomi || {}), ...(E.giorni || []).map(x => x.n), ...(E.testi || [])].forEach(x => /\p{L}{3}/u.test(x) && add('attività', x));
    }
  }
  for (const x of COMPOSTE[l] || []) if (!voci.has(x)) voci.set(x, {tipo: 'attività', gia: new Set()});
  if (existsSync(base(l) + 'tdict.js')) { const TD = contesto([[base(l) + 'tdict.js', ';this.TD=typeof TDICT==="undefined"?{}:TDICT;']]).TD || {}; for (const [it, v] of voci) LINGUE.forEach(g => { if (TD[g]?.[it] != null) v.gia.add(g); }); } // il dizionario interno vale per ogni testo della lezione
  return [...voci].map(([it, v], n) => ({n: n + 1, it, ...v}));
}
const file = (l, g) => `${base(l)}lingue/${g}.json`;
const diz = (l, g) => existsSync(file(l, g)) ? JSON.parse(leggi(file(l, g))) : {};

const [cmd, lez, lin, src] = process.argv.slice(2);
if (cmd === '--elenco') {
  const D = diz(lez, lin); for (const v of testi(lez)) if (!IGNORA.has(v.it) && !v.gia.has(lin) && !(v.it in D)) console.log(`${v.n}|${v.it.replace(/\n/g, '\\n')}`);
} else if (cmd === '--scrivi') {
  const D = diz(lez, lin), T = testi(lez), nuove = new Map(); let righe = 0;
  for (const r of leggi(src).split(/\r?\n/)) { if (!r.trim()) continue; const m = /^(\d+)\|(.+)$/.exec(r); if (!m || !T[m[1] - 1]) { console.error('Riga non valida: ' + r.slice(0, 80)); process.exit(1); } if (nuove.has(+m[1])) { console.error('Numero ripetuto: ' + m[1]); process.exit(1); } nuove.set(+m[1], m[2].replace(/\\n/g, '\n').trim()); righe++; }
  for (const v of T) if (nuove.get(v.n) === '-') { IGNORA.add(v.it); nuove.delete(v.n); }
  writeFileSync(FILE_IGNORA, JSON.stringify([...IGNORA].sort(), null, 0).replace(/","/g, '",\n"') + '\n');
  const fine = {}; for (const v of T) { if (IGNORA.has(v.it)) continue; const x = nuove.get(v.n) ?? D[v.it]; if (x != null) fine[v.it] = x; }
  mkdirSync(base(lez) + 'lingue', {recursive: true}); writeFileSync(file(lez, lin), JSON.stringify(fine, null, 0).replace(/","/g, '",\n"') + '\n');
  const p = base(lez) + 'index.html', h = leggi(p), usate = LINGUE.filter(g => existsSync(file(lez, g))).join(',');
  writeFileSync(p, h.replace(/(lingue\.js[^>]*data-lingue=")[^"]*"/, `$1${usate}"`));
  console.log(`${righe} traduzioni aggiunte, ${Object.keys(fine).length} in ${file(lez, lin)}`);
} else {
  const errori = [], TIPI = ['testi', 'didascalie', 'domande', 'dettagli', 'capitoli', 'attività'];
  for (const l of lezioni) {
    const T = testi(l).filter(v => !IGNORA.has(v.it)), chiavi = new Set(T.map(v => v.it)), righe = [];
    const usate = (/lingue\.js[^>]*data-lingue="([^"]*)"/.exec(leggi(base(l) + 'index.html')) || [, null])[1];
    const ci = LINGUE.filter(g => existsSync(file(l, g))).join(',');
    if (usate !== ci) errori.push(`${l}: data-lingue="${usate}" ma i file presenti sono «${ci}»`);
    for (const g of LINGUE) {
      const D = diz(l, g);
      for (const [k, v] of Object.entries(D)) {
        if (!chiavi.has(k)) errori.push(`${l}/${g}: chiave non più presente nella lezione: «${k.slice(0, 60)}»`);
        if (typeof v !== 'string' || !v.trim()) errori.push(`${l}/${g}: traduzione vuota per «${k.slice(0, 60)}»`);
        else if ((k.match(/\n/g) || []).length !== (v.match(/\n/g) || []).length) errori.push(`${l}/${g}: a capo diversi in «${k.slice(0, 60)}»`);
        else if (/<[a-z]/i.test(v) && !/<[a-z]/i.test(k)) errori.push(`${l}/${g}: codice inatteso in «${k.slice(0, 60)}»`);
      }
      righe.push(g + ' ' + TIPI.map(t => { const X = T.filter(v => v.tipo === t); return X.length ? Math.floor(100 * X.filter(v => v.gia.has(g) || v.it in D).length / X.length) : '–'; }).join('/'));
    }
    console.log(l.padEnd(20) + righe.join('  '));
  }
  console.log('Percentuali: ' + TIPI.join('/'));
  if (errori.length) { console.error(errori.join('\n')); process.exit(1); }
  console.log('Traduzioni coerenti.');
}

// Registro delle immagini di tutte le presentazioni: dati/immagini/<lezione>.json, uno per lezione.
// node verifiche/immagini.mjs             controlla che ogni immagine di ogni slide sia nel registro
// node verifiche/immagini.mjs --aggiorna  aggiunge le immagini nuove, toglie quelle non più usate, conserva le fonti già scritte
// node verifiche/immagini.mjs --importa file.json   unisce { "lezione/file": {stato, titolo, url, autore, licenza, …} } senza toccare le voci scritte a mano
// --aggiorna scrive anche dati/archivio.json, l'elenco unico (proporzioni, slide, crediti) della griglia di /fonti/; il controllo dice se è vecchio.
// Stati: «documentata» (scritta a mano, con fonte letta), «commons» (immagine uguale trovata su Wikimedia Commons con un
// confronto automatico: non prova da dove venga il file della lezione), «dichiarata» (autore indicato nella didascalia), «non-documentata».
import {readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync} from 'node:fs';
const DIR = 'dati/immagini/', read = p => JSON.parse(readFileSync(p, 'utf8'));
const indice = read('dati/indice.json');
const ora = new Date(), oggi = new Date(ora - ora.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const STATI = ['documentata', 'commons', 'dichiarata', 'non-documentata'];
const FONTE = ['titolo', 'url', 'autore', 'licenza', 'licenzaUrl', 'nota', 'verificata'];
const percorso = l => DIR + l + '.json';
const attese = l => {
  const m = new Map();
  indice[l].forEach((s, n) => (s.pics || []).forEach(([f, c]) => {
    const v = m.get(f) || {slide: [], didascalia: ''};
    if (!v.slide.includes(n + 1)) v.slide.push(n + 1);
    if (!v.didascalia && c) v.didascalia = c.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    m.set(f, v);
  }));
  return m;
};
const scrivi = (l, im) => writeFileSync(percorso(l), `{"lezione": ${JSON.stringify(l)}, "aggiornato": "${oggi}", "immagini": {\n` +
  Object.entries(im).map(([f, v]) => JSON.stringify(f) + ': ' + JSON.stringify(v)).join(',\n') + '\n}}\n');
const [modo, extra] = process.argv.slice(2);

if (modo === '--aggiorna' || modo === '--importa') {
  mkdirSync(DIR, {recursive: true});
  const nuovi = modo === '--importa' ? read(extra) : {};
  for (const l in indice) {
    const vecchio = existsSync(percorso(l)) ? read(percorso(l)).immagini : {}, im = {};
    for (const [f, a] of attese(l)) {
      const v = {slide: a.slide}; if (a.didascalia) v.didascalia = a.didascalia;
      const autore = /\b(?:foto|fotografia) di (?!oggi|scena|gruppo|met|fine|inizio|un[ao']?\b)([A-ZÀ-Ý][\p{L}’'. -]+)/u.exec(a.didascalia)?.[1]?.replace(/[. ]+$/, '');
      let p = vecchio[f]; const n = nuovi[l + '/' + f];
      if (n && (!p || p.stato !== 'documentata')) p = n;
      if (!p || p.stato === 'non-documentata' || p.stato === 'dichiarata') p = autore ? {stato: 'dichiarata', autore} : {stato: 'non-documentata'};
      v.stato = p.stato; for (const k of FONTE) if (p[k]) v[k] = p[k];
      im[f] = v;
    }
    if (existsSync(percorso(l)) && JSON.stringify(vecchio) === JSON.stringify(im)) continue;
    scrivi(l, im);
  }
}

// Archivio delle immagini (/fonti/): per lezione, una riga per immagine con i campi di CAMPI_AR. I segnaposto n_L_ non entrano.
const misure = p => {
  const b = readFileSync(p);
  if (b.toString('latin1', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const t = b.toString('latin1', 12, 16);
  if (t === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, (n >>> 14 & 0x3fff) + 1]; }
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw Error(p + ': formato non riconosciuto');
};
const CAMPI_AR = ['file', 'miniatura', 'proporzione', 'slide', 'nome', 'stato', 'autore', 'licenza', 'url', 'licenzaUrl', 'titolo', 'nota', 'verificata'];
function archivio() {
  const opere = read('dati/fonti.json').opere.flatMap(o => o.immagini || []), righe = [];
  for (const l in indice) {
    const im = read(percorso(l)).immagini, base = `lezioni/${l}/`;
    righe.push(JSON.stringify(l) + ': [\n' + Object.entries(im).filter(([f]) => !/\/n_L_/.test(f)).map(([f, v]) => {
      const scritta = v.stato === 'non-documentata' && opere.find(i => i.file === base + f && i.stato !== 'non-documentata'); // crediti già letti in fonti.json
      const c = scritta ? {stato: scritta.stato, autore: scritta.autore, licenza: scritta.licenza, url: scritta.url, titolo: scritta.provenienza, nota: scritta.nota, verificata: scritta.verificata} : v;
      const mini = f.replace('img/', 'img/th/').replace(/\.\w+$/, '.webp'), [w, h] = misure(base + f);
      // la miniatura vale solo se mostra l'immagine intera
      let th = 0; if (existsSync(base + mini)) { const [a, b] = misure(base + mini); if (Math.abs(a / b / (w / h) - 1) < .03) th = 1; }
      const r = [f, th, +(w / h).toFixed(3), v.slide, v.didascalia || indice[l][v.slide[0] - 1].h.replace(/<[^>]+>/g, ''), c.stato, ...CAMPI_AR.slice(6).map(k => c[k] || 0)];
      while (r[r.length - 1] === 0) r.pop();
      return JSON.stringify(r);
    }).join(',\n') + '\n]');
  }
  return `{"campi": ${JSON.stringify(CAMPI_AR)}, "lezioni": {\n${righe.join(',\n')}\n}}\n`;
}
const AR = 'dati/archivio.json';
if (modo === '--aggiorna' || modo === '--importa') { const t = archivio(); if (!existsSync(AR) || readFileSync(AR, 'utf8') !== t) writeFileSync(AR, t); }

const errori = [], conta = {}; let tot = 0;
for (const l in indice) {
  if (!existsSync(percorso(l))) { errori.push(`${l}: manca il registro (--aggiorna)`); continue; }
  const im = read(percorso(l)).immagini, a = attese(l);
  for (const [f, v] of a) if (!im[f]) errori.push(`${l}: ${f} non è nel registro (--aggiorna)`); else if (im[f].slide.join() !== v.slide.join() || (im[f].didascalia || '') !== v.didascalia) errori.push(`${l}: ${f}, slide o didascalia cambiate (--aggiorna)`);
  for (const [f, v] of Object.entries(im)) {
    const d = `${l}: ${f}`; tot++; conta[v.stato] = (conta[v.stato] || 0) + 1;
    if (!a.has(f)) errori.push(`${d} non è più nelle slide (--aggiorna)`);
    if (!STATI.includes(v.stato)) errori.push(`${d}: stato «${v.stato}» sconosciuto`);
    if (['documentata', 'commons'].includes(v.stato)) {
      if (!/^https:\/\//.test(v.url || '') || !v.licenza || !/^\d{4}-\d\d-\d\d$/.test(v.verificata || '') || v.verificata > oggi) errori.push(`${d}: servono collegamento https, licenza e data di verifica`);
      if (v.stato === 'commons' && !v.url.startsWith('https://commons.wikimedia.org/wiki/File:')) errori.push(`${d}: il collegamento non è una pagina di Commons`);
    } else if (v.url || v.licenza || v.verificata) errori.push(`${d}: con collegamento o licenza lo stato va aggiornato`);
    if (v.stato === 'dichiarata' && !v.autore) errori.push(`${d}: «dichiarata» richiede l'autore`);
  }
}
for (const f of existsSync(DIR) ? readdirSync(DIR) : []) if (!indice[f.replace('.json', '')]) errori.push(`${DIR}${f}: lezione inesistente`);
if (!errori.length && (!existsSync(AR) || readFileSync(AR, 'utf8') !== archivio())) errori.push(AR + ' è da rifare (--aggiorna)');
if (errori.length) { console.error(errori.slice(0, 30).join('\n') + (errori.length > 30 ? `\n… altri ${errori.length - 30}` : '')); process.exit(1); }
console.log(`${tot} immagini nel registro: ${STATI.map(s => (conta[s] || 0) + ' ' + s).join(', ')}. Registro delle immagini verificato.`);

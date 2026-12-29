// Indice della ricerca del sito: dati/ricerca.json (si scarica solo quando si cerca).
// Unisce testi delle slide, schede dell'Atlante, laboratori e voci (dati/voci.js + Atlante),
// e per ogni voce distingue le slide in cui è il soggetto principale da quelle in cui è solo citata.
//   node verifiche/ricerca.mjs             controlla che l'indice sia aggiornato
//   node verifiche/ricerca.mjs --aggiorna  lo ricostruisce
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const aggiorna = process.argv.includes('--aggiorna');
const ctx = {window: {}};
vm.createContext(ctx);
for (const f of ['dati/lezioni.js', 'dati/voci.js', 'laboratori/laboratori.js', 'dati/domande.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx);
const {LEZIONI, VOCI, LABORATORI, GRANDI_DOMANDE} = ctx.window;
const indice = JSON.parse(readFileSync(join(root, 'dati/indice.json'), 'utf8'));
const catalogo = JSON.parse(readFileSync(join(root, 'dati/catalogo.json'), 'utf8'));
// stessa normalizzazione di /ricerca.js
const norm = s => ' ' + String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';

// ---------- slide ----------
const lez = LEZIONI.map(l => l.id).filter(id => indice[id]);
const capitoli = lez.map(() => []);
const S = [];
const thumb = (id, f) => {
  if (!f || !f.startsWith('img/')) return '';
  const t = 'img/th/' + f.slice(4).replace(/\.\w+$/, '.webp');
  return existsSync(join(root, 'lezioni', id, t)) ? t.slice(7) : '';   // salvato senza "img/th/"
};
lez.forEach((id, li) => {
  for (const e of indice[id]) {
    let ci = capitoli[li].indexOf(e.ch);
    if (ci < 0) { capitoli[li].push(e.ch); ci = capitoli[li].length - 1; }
    const pics = e.pics || [];
    const testo = [e.p, ...pics.map(p => p[1]), ...(e.q || [])].filter(Boolean).join(' · ');
    const im = pics.map(p => thumb(id, p[0])).find(Boolean) || '';
    S.push([li, e.n, e.h || '', ci, testo, im]);
  }
});

// ---------- Atlante ----------
const A = catalogo.map(c => [c.id, c.titolo, c.tipo, c.autoreCultura || '', c.luogo || '', c.thumb || '',
  [c.nota, c.tecnica, c.materiali, c.conservazione].filter(Boolean).join(' · ')]);

// ---------- laboratori ----------
const X = LABORATORI.filter(l => l && l.id).map(l => [l.id, l.titolo, l.classe || '', l.operazione || '', l.lezione || '', l.slide || 0,
  l.anteprima || '', [l.opera, l.consegna || l.descrizione, (l.materiali || []).join(', '), l.modalita, l.sito].filter(Boolean).join(' · ')]);

// ---------- grandi domande (solo i percorsi completi) ----------
const G = GRANDI_DOMANDE.filter(d => d.stato === 'completo').map(d => {
  const im = d.tappe.map(t => { const f = indice[t.lez]?.[t.n - 1]?.pics?.[t.j || 0]?.[0], th = f && thumb(t.lez, f); return th ? `lezioni/${t.lez}/img/th/${th}` : ''; }).find(Boolean) || '';
  return [d.id, d.domanda, d.tappe.length, im, [d.soglia, ...d.tappe.map(t => t.frase)].join(' · ')];
});

// ---------- voci ----------
const CIV = new Set(['Sumeri', 'Babilonesi', 'Assiri', 'Persiani', 'Civiltà etrusca']);
const MOV = new Set(['Arte accademica (Salon)', 'Realismo e Macchiaioli', 'Impressionismo', 'Postimpressionismo', 'Simbolismo', 'Fauves', 'Die Brücke',
  'Cubismo', 'Futurismo', 'Astrattismo', 'Dada', 'Espressionismo astratto', 'Pop Art', 'Arte povera', 'Street Art']);
const voci = VOCI.map(v => ({t: v.t, n: v.n, v: [...(v.v || [])], no: v.no || [], scheda: ''}));
const trova = n => voci.find(v => [v.n, ...v.v].some(x => norm(x) === norm(n)));
for (const c of catalogo) {
  if (!['artista', 'opera', 'periodo'].includes(c.tipo)) continue;
  const t = c.tipo === 'periodo' ? (CIV.has(c.titolo) ? 'civilta' : MOV.has(c.titolo) ? 'movimento' : 'periodo') : c.tipo;
  const v = trova(c.titolo);
  if (v) { if (!v.scheda) v.scheda = c.id; } else voci.push({t, n: c.titolo, v: [], no: [], scheda: c.id});
}
// parole (in forma normalizzata) di una voce; quelle in "no" valgono solo con l'iniziale maiuscola
const termini = v => [...new Set([v.n, ...v.v].filter(x => !v.no.includes(x)).map(norm))].filter(x => x.trim().length > 1);
const maiuscole = v => v.no.map(x => new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u'));
const testiN = S.map(s => ({h: norm(s[2]) + norm(capitoli[s[0]][s[3]]), t: norm(s[4]), raw: s[2] + ' ' + capitoli[s[0]][s[3]], rawt: s[4]}));
const E = [];
for (const v of voci) {
  const ts = termini(v), rs = maiuscole(v), sog = [], cit = [];
  testiN.forEach((x, i) => {
    if (ts.some(t => x.h.includes(t)) || rs.some(r => r.test(x.raw))) sog.push(i);
    else if (ts.some(t => x.t.includes(t))) cit.push(i);   // le varianti "no" contano solo nei titoli
  });
  if (!sog.length && !cit.length && !v.scheda) continue;   // voce non presente nel sito
  E.push([v.t, v.n, v.v, v.scheda, sog, cit]);
}

const dati = {versione: 1, lezioni: lez, capitoli, slide: S, atlante: A, laboratori: X, domande: G, voci: E};
const json = JSON.stringify(dati);
const file = join(root, 'dati/ricerca.json');
const vecchio = existsSync(file) ? readFileSync(file, 'utf8') : '';
const conta = t => E.filter(e => e[0] === t).length;
const riepilogo = `${S.length} slide, ${A.length} schede dell'Atlante, ${X.length} laboratori, ${G.length} grandi domande, ${E.length} voci ` +
  `(artisti ${conta('artista')}, opere ${conta('opera')}, movimenti ${conta('movimento')}, periodi ${conta('periodo')}, civiltà ${conta('civilta')}, luoghi ${conta('luogo')}, tecniche ${conta('tecnica')}). ` +
  `${Math.round(json.length / 1024)} KB.`;
if (aggiorna) {
  if (vecchio !== json) writeFileSync(file, json);
  console.log('dati/ricerca.json aggiornato: ' + riepilogo);
  const assenti = VOCI.filter(v => !E.some(e => e[1] === v.n)).map(v => v.n);
  if (assenti.length) console.log('Voci non trovate nel sito (ignorate): ' + assenti.join(', '));
} else if (vecchio !== json) {
  console.error('dati/ricerca.json non è aggiornato: esegui  node verifiche/ricerca.mjs --aggiorna');
  process.exit(1);
} else console.log('Indice della ricerca aggiornato: ' + riepilogo);

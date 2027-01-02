// «Persone come noi», rubrica delle Grandi domande: le pagine di come-noi/ e l’elenco dati/come-noi.js si scrivono da dati/come-noi.json.
// node verifiche/come-noi.mjs              controlla dati, immagini, slide e pagine
// node verifiche/come-noi.mjs --aggiorna   riscrive le pagine; poi node verifiche/versioni.mjs --aggiorna
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1').replace(/%20/g, ' '));
const c = {}; c.window = c; vm.createContext(c);
vm.runInContext(readFileSync('dati/lezioni.js', 'utf8'), c);
const {rubriche, unita} = JSON.parse(readFileSync('dati/come-noi.json', 'utf8')), indice = JSON.parse(readFileSync('dati/indice.json', 'utf8'));
const errori = [], scrivi = process.argv.includes('--aggiorna');
const senza = s => s.replace(/\?v=[0-9a-f]+/g, '').replace(/\r\n/g, '\n');
const attr = s => s.replace(/"/g, '&quot;');
const lezione = id => c.LEZIONI.find(l => l.id === id);

/* misure di un webp, lette dal file */
function misure(f) {
  const b = readFileSync(f), t = b.toString('latin1', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
function immagine(i) {
  const l = lezione(i.lez), s = l && (indice[i.lez] || []).find(x => x.n === i.n);
  if (!s) { errori.push(`${i.lez} ${i.n}: slide inesistente`); return null; }
  const f = l.cartella + i.src;
  if (!existsSync(f)) { errori.push(`${f}: immagine mancante`); return null; }
  return {src: '/' + f, m: misure(f), url: c.INDIRIZZO_SLIDE(l, i.n), num: c.numSlide(i.lez, i.n)};
}
function figura(i) {
  const g = immagine(i); if (!g) return '';
  return `<figure><a href="${g.url}"><img src="${g.src}" width="${g.m[0]}" height="${g.m[1]}" loading="lazy" alt="${attr(i.alt)}"></a><figcaption><span>${i.cap}</span><a href="${g.url}">Apri la slide ${g.num}</a></figcaption></figure>`;
}
const testo = (r, coda = '') => `<div class="cn-t">${r.map(x => x[0] === '*' ? `<p class="d">${x.slice(1)}</p>` : `<p>${x}</p>`).join('')}${coda}</div>`;
const sezione = (n, h, corpo, cl = '') => `<section class="cn-sez${cl}"><h2><i>${n}</i><span>${h}</span></h2>${corpo}</section>`;
function parte(p, k) {
  const t = testo(p.testo), f = p.img.map(figura).join('');
  if (p.img.length === 2) return sezione(k + 1, rubriche[k], f + t, ' cn-due');
  if (p.img.length === 1) { const g = immagine(p.img[0]), lato = g && g.m[0] / g.m[1] < 1.5; return sezione(k + 1, rubriche[k], lato ? `<div class="cn-lato">${f}${t}</div>` : f + t); }
  return sezione(k + 1, rubriche[k], t);
}
function pagina(u, k) {
  const L = u.lab, lab = `/come-noi/${L.id}.html`, prima = unita[k - 1], dopo = unita[k + 1];
  const lez = [...new Set(u.parti.flatMap(p => p.img.map(i => i.lez)))].map(id => lezione(id).titolo).join(', ');
  return `<nav class="cn-su"><a href="/domande/#come-noi">← Persone come noi</a></nav>
<header class="cn-testa"><small>${u.epoca} · ${u.opera}</small><h1>${u.domanda}</h1>
<p class="cn-cmd solo-docente"><a href="${lab}">Parti dal laboratorio, senza mostrare l’opera</a></p></header>
${u.parti.map(parte).join('\n')}
${sezione(5, rubriche[4], `<p>${u.rimane}</p>`, ' cn-grande')}
${sezione(6, 'Laboratorio Kora: ' + L.titolo[0].toLowerCase() + L.titolo.slice(1), testo(L.consegna, `<p class="cn-cmd"><a class="primo" href="${lab}">Proietta la consegna</a></p>`) + `<details class="cn-doc solo-docente"><summary>Per il docente</summary><p><strong>Materiali:</strong> ${L.materiali}<br><strong>Tempo:</strong> ${L.tempo}.</p><ul>${L.note.map(n => `<li>${n}</li>`).join('')}</ul><p><strong>Domanda conclusiva:</strong> ${L.fine}</p></details>`)}
<nav class="cn-nav" aria-label="Altri articoli">${prima ? `<a href="/come-noi/${prima.id}.html"><small>Precedente</small>${prima.domanda}</a>` : '<span></span>'}${dopo ? `<a href="/come-noi/${dopo.id}.html"><small>Successivo</small>${dopo.domanda}</a>` : '<span></span>'}</nav>
<p class="cn-fonti">Fonti: testi delle slide (${lez})${u.fonti.map(f => ` · <a href="${attr(f[1])}" target="_blank" rel="noopener">${f[0]}</a>`).join('')}</p>`;
}
const consegna = u => `<div class="cn-lab"><div id="cnConsegna"><h1>${u.lab.titolo}</h1>${testo(u.lab.consegna)}
<button type="button" class="primo" id="cnFine">Lavoro finito</button></div>
<div id="cnDomanda" tabindex="-1" hidden><p class="fine">${u.lab.fine}</p><p class="cn-cmd"><a class="primo" href="/come-noi/${u.id}.html">Ora guarda l’opera</a></p></div></div>`;
const elenco = () => '/* Scritto da verifiche/come-noi.mjs: non modificare a mano. Elenco per /domande/#come-noi. */\nwindow.COME_NOI = ' + JSON.stringify(unita.map(u => { const g = immagine(u.copertina); return {id: u.id, domanda: u.domanda, opera: u.opera, img: g ? g.src : ''}; }), null, 1) + ';\n';

/* ogni pagina tiene la cornice della prima e cambia titolo e contenuto */
const base = readFileSync(`come-noi/${unita[0].id}.html`, 'utf8');
function salva(nome, titolo, corpo) {
  const f = `come-noi/${nome}.html`;
  const s = base.replace(/<title>.*?<\/title>/, () => `<title>${titolo} · Lezioni di arte</title>`).replace(/<main[\s\S]*?<\/main>/, () => `<main class="wrap pp" tabindex="-1">\n${corpo}\n</main>`);
  if (scrivi) writeFileSync(f, s);
  else if (!existsSync(f) || senza(readFileSync(f, 'utf8')) !== senza(s)) errori.push(`${f}: non corrisponde ai dati, esegui --aggiorna`);
}
const nomi = new Set();
for (const u of unita) for (const n of [u.id, u.lab.id]) { if (nomi.has(n)) errori.push(`${n}: nome ripetuto`); nomi.add(n); }
const js = elenco(), JS = 'dati/come-noi.js';
if (scrivi) writeFileSync(JS, js);
else if (!existsSync(JS) || readFileSync(JS, 'utf8') !== js) errori.push(`${JS}: non corrisponde ai dati, esegui --aggiorna`);
unita.forEach((u, k) => { salva(u.id, u.domanda, pagina(u, k)); salva(u.lab.id, u.lab.titolo, consegna(u)); });
if (errori.length) { console.error(errori.join('\n')); process.exit(1); }
console.log(`Persone come noi: ${unita.length} articoli e ${unita.length} laboratori${scrivi ? ' scritti' : ' a posto'}.`);

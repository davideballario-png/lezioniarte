{
/* tavola riassuntiva dell'architettura romana */
const ARCHSUM = [{"n": "Strade e acque", "t": "L’arco porta strade e acqua in tutto l’impero", "it": [{"f": "s101_1.webp", "n": "Via Appia Antica", "d": "dal 312 a.C.", "l": "Roma - Brindisi", "k": "Strati di pietre sempre più piccole sotto il lastricato.", "g": "Come si costruisce una strada"}, {"f": "s103_1.webp", "n": "Ponte di Augusto e Tiberio", "d": "14-21 d.C.", "l": "Rimini", "k": "Più archi in fila per scavalcare il fiume.", "g": "Ponti"}, {"f": "s105_1.webp", "n": "Acquedotto di Segovia", "d": "I-II sec. d.C.", "l": "Spagna", "k": "Archi sovrapposti alti fino a 28 metri; il canale scende in leggera pendenza.", "g": "Gli acquedotti"}, {"f": "s106_1.webp", "n": "Cisterne e Cloaca Maxima", "d": "IV a.C. - I d.C.", "l": "Fermo, Roma", "k": "Cisterne coperte da volte a botte; la fogna più antica ancora in funzione.", "g": "Cisterne e fogne"}]}, {"n": "La città", "t": "Ordine e funzionalità", "it": [{"f": "s083_1.webp", "n": "Augusta Taurinorum", "d": "I sec. a.C.", "l": "Torino", "k": "Cardo e decumano, foro all’incrocio, isolati a scacchiera.", "g": "La Torino romana"}, {"f": "s084_1.webp", "n": "Porte Palatine", "d": "I sec. a.C.", "l": "Torino", "k": "Porta nord della città: due torri a sedici lati, quattro passaggi.", "g": "Le Porte Palatine"}]}, {"n": "Spettacoli e svago", "t": "Edifici enormi costruiti fuori terra, su archi e volte", "it": [{"f": "s111_1.webp", "n": "Teatro di Mérida", "d": "I sec. a.C.", "l": "Spagna", "k": "Semicircolare; la scaenae frons è una scenografia fissa di colonne.", "g": "Il teatro"}, {"f": "s113_1.webp", "n": "Colosseo (Anfiteatro Flavio)", "d": "70-80 d.C.", "l": "Roma", "k": "Ellittico, 70.000 spettatori; archi incorniciati da tre ordini.", "g": "L’anfiteatro"}, {"f": "s117_1.webp", "n": "Circo Massimo", "d": "dal VI sec. a.C.", "l": "Roma", "k": "Pista lunghissima per le corse dei carri, con la spina al centro.", "g": "Corse di carri"}, {"f": "s108_1.webp", "n": "Terme", "d": "I-IV sec. d.C.", "l": "Bath e tutto l’impero", "k": "Calidarium, tepidarium, frigidarium; pavimenti scaldati dall’ipocausto.", "g": "Le terme"}]}, {"n": "Templi ed edifici pubblici", "t": "Spazi coperti sempre più grandi", "it": [{"f": "s119_1.webp", "n": "Pantheon", "d": "112-124 d.C.", "l": "Roma", "k": "Cupola di calcestruzzo larga 43,44 m, con l’oculo; dentro sta una sfera.", "g": "Il Pantheon"}, {"f": "s124_1.webp", "n": "Basilica", "d": "II sec. a.C. - IV d.C.", "l": "Nel foro", "k": "Sala a navate per processi e affari: il modello delle prime chiese.", "g": "La basilica"}]}, {"n": "Monumenti celebrativi", "t": "Raccontano le vittorie degli imperatori", "it": [{"f": "s094_1.webp", "n": "Arco di Tito", "d": "81 d.C. circa", "l": "Roma", "k": "Arco di trionfo per la conquista di Gerusalemme.", "g": "L’Arco di Tito"}, {"f": "s136_1.webp", "n": "Colonna Traiana", "d": "113 d.C.", "l": "Roma", "k": "Colonna onoraria con un fregio a spirale lungo 220 metri.", "g": "La Colonna Traiana"}, {"f": "s180_1.webp", "n": "Colonna di Marco Aurelio", "d": "180-193 d.C.", "l": "Roma", "k": "Rilievi profondi e drammatici sulle guerre contro i Germani.", "g": "La Colonna di Marco Aurelio"}, {"f": "s174_1.webp", "n": "Arco di Costantino", "d": "315 d.C.", "l": "Roma", "k": "Arco a tre fornici con sculture riusate da monumenti più antichi.", "g": "L’Arco di Costantino"}]}];
W.archsum = f => {
  f.innerHTML = `<div class="asum">${ARCHSUM.map(g => `<section><h4>${g.n}</h4><div class="acol">${g.it.map(x => `<article><button class="ath" data-f="${x.f}" data-n="${x.n}" data-d="${x.d}" data-l="${x.l}" data-i="${x.k}" aria-label="Ingrandisci: ${x.n}"><img src="${I(x.f)}" alt="" loading="lazy"><span><b>${x.n}</b>${x.d}</span></button><button class="ago" data-go="${x.g}" title="Vai alla slide" aria-label="Vai alla slide: ${x.n}">→</button></article>`).join('')}</div></section>`).join('')}</div>`;
  f.addEventListener('click', e => {
    const g = e.target.closest('.ago'); if (g) { const i = S.findIndex(x => x.h === g.dataset.go); if (i >= 0) goSlide(i); return; }
    const t = e.target.closest('.ath'); if (t) { window.zoomM && zoomM({ f: t.dataset.f, c: [t.dataset.n, t.dataset.d, t.dataset.l].map(x => window.TT ? TT(x) : x).join(', ') + '.', i: t.dataset.i }); }
  });
  return {};
};
/* ordine delle slide secondo il libro (Unità 4, pp. 74-95): nessuna slide tolta, cambia solo la sequenza */
{ const ORD = ["Roma: le origini", "Enea fugge da Troia", "I sette colli", "Gli dèi di Roma", "Il Senato di Roma", "I popoli dell’Italia antica", "I Taurini", "Costruire come i Romani", "Vitruvio", "Il capitello corinzio", "Come si costruisce un arco", "L’Arco di Tito", "Le murature romane", "Archi e volte", "Strade, ponti e acque", "L’impero più grande", "Tutte le strade portano a Roma", "Come si costruisce una strada", "Ponti", "Gli acquedotti", "Cisterne e fogne", "Augusta Taurinorum", "Il castrum", "Come nasce una città romana", "Città a scacchiera", "Torino vista dall’alto", "La Torino romana", "Le Porte Palatine", "Una porta dentro un palazzo", "Torino nel tempo", "Terme e spettacoli", "Il teatro", "L’anfiteatro", "Gladiatori", "Corse di carri", "Le terme", "Pantheon e basiliche", "Il Pantheon", "La cupola del Pantheon", "Una sfera perfetta", "La basilica", "Il ritratto romano", "Il ritratto verista", "Ideale e carattere", "Un volto per tutti", "Facce da monete", "Colonne istoriate", "La Colonna Traiana", "Una storia a spirale", "Augusto, il primo imperatore", "La Colonna di Marco Aurelio", "Rilievi a confronto", "Il miracolo della pioggia", "Pittura e mosaico", "I quattro stili", "Due pitture a confronto", "La Villa dei Misteri", "Il mosaico", "Il mosaico di Alessandro", "Un impero sul Mediterraneo", "Il mito di Alessandro", "Due imperi a confronto", "Volubilis, in Marocco", "Tesori di Volubilis", "Alessandria d’Egitto", "Iside, una dea egizia a Roma", "I ritratti del Fayum", "Costantino", "Il colosso di Costantino", "Statue giganti", "Il colosso rinasce", "Tre imperatori, tre volti", "Con questo segno vincerai", "L’Arco di Costantino"];
  const a = S.findIndex(x => x.h === ORD[0]), n = ORD.length, idx = ORD.map(t => S.findIndex((x, i) => i >= a && i < a + n && x.h === t));
  if (a >= 0 && idx.every(i => i >= 0) && new Set(idx).size === n) {
    const N = S.length; S.splice(a, n, ...idx.map(i => S[i]));
    for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === N) TR[l].splice(a, n, ...idx.map(i => TR[l][i]));
    const aug = S.find(x => x.h === "Augusto, il primo imperatore"); if (aug) aug.ch = 14;
    CH[14] = "Colonne e statue imperiali";
    const co = [4, 6, 7, 5, 8, 9, 10, 14, 11, 12, 13], old = CH.slice(), map = {};
    co.forEach((c, k) => { CH[4 + k] = old[c]; map[c] = 4 + k; });
    S.forEach(x => { if (x.ch in map) x.ch = map[x.ch]; });
    const BP = {"Roma: le origini": "p. 74", "I sette colli": "p. 74", "Il Senato di Roma": "p. 74", "Costruire come i Romani": "p. 74", "Il capitello corinzio": "p. 75", "Come si costruisce un arco": "p. 77", "L’Arco di Tito": "p. 77", "Le murature romane": "p. 78", "Archi e volte": "p. 79", "Strade, ponti e acque": "pp. 80-81", "L’impero più grande": "pp. 74, 80", "Tutte le strade portano a Roma": "p. 80", "Come si costruisce una strada": "p. 80", "Ponti": "p. 80", "Gli acquedotti": "p. 81", "Cisterne e fogne": "p. 81", "Augusta Taurinorum": "p. 82", "Come nasce una città romana": "p. 82", "Città a scacchiera": "p. 82", "La Torino romana": "pp. 82-83", "Terme e spettacoli": "pp. 84-85", "Il teatro": "p. 84", "L’anfiteatro": "p. 85", "Gladiatori": "p. 85", "Pantheon e basiliche": "p. 86", "Il Pantheon": "p. 86", "La cupola del Pantheon": "p. 86", "Una sfera perfetta": "p. 86", "Il ritratto romano": "pp. 75, 87", "Il ritratto verista": "p. 87", "Ideale e carattere": "pp. 75, 87", "Un volto per tutti": "p. 87", "Facce da monete": "p. 87", "Colonne istoriate": "pp. 88-91", "La Colonna Traiana": "p. 88", "Una storia a spirale": "pp. 88-89", "Augusto, il primo imperatore": "p. 90", "La Colonna di Marco Aurelio": "p. 91 (statua equestre)", "Pittura e mosaico": "p. 92", "I quattro stili": "pp. 92-93", "Due pitture a confronto": "p. 75", "La Villa dei Misteri": "pp. 94-95"};
    S.slice(a, a + n).forEach(x => { x.bp = BP[x.h] || ''; });
    const kb = S.findIndex(x => x.h === "La basilica");
    if (kb >= 0) { const N2 = S.length; S.splice(kb + 1, 0, { ch: S[kb].ch, h: "L’architettura romana in una tavola", bp: "p. 76", p: "Riassumiamo tutte le opere di architettura romana della lezione, divise per funzione: strade e acque, città, spettacoli, templi ed edifici pubblici, monumenti celebrativi. Le unisce un’idea: l’arco, da cui nascono volte e cupole, insieme al calcestruzzo, la pietra artificiale inventata dai Romani. Tocca una foto per ingrandirla e leggere la descrizione, o la freccia per tornare all’opera.", m: [{ w: "archsum", fill: 1, th: "s119_1.webp" }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === N2) TR[l].splice(kb + 1, 0, null);
      if (window.RANGE && kb + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
    const kf = S.findIndex(x => x.h === "I ritratti del Fayum");
    if (kf >= 0) { const N4 = S.length; S.splice(kf + 1, 0, { ch: S[kf].ch, h: "Tutankhamon e il Fayum", bp: "", lay: [[0, 1, 2]], p: "Confronta due sepolture egizie lontane più di mille anni. Tutankhamon, faraone morto nel 1323 a.C. circa, fu sepolto dentro tre sarcofagi a forma di corpo, uno dentro l’altro, coperti d’oro: con le braccia incrociate tiene lo scettro e il flagello ed è raffigurato come il dio Osiride. In epoca romana, nel Fayum, la mummia di Artemidoro è ancora avvolta in un involucro con dèi egizi dipinti in oro, ma al posto del volto c’è un ritratto dipinto alla maniera greco-romana, e il suo nome è scritto in greco. L’Egitto antico e Roma si incontrano sulla stessa mummia.",
  m: [{ f: "tut_sarcofago.webp", nocrop: 1, c: "Sarcofago di Tutankhamon, 1323 a.C. circa.", i: "Il faraone, con le braccia incrociate, tiene lo scettro e il flagello, simboli del potere: è raffigurato come il dio Osiride." },
  { f: "fayum_artemidoro.webp", nocrop: 1, c: "Mummia di Artemidoro con ritratto, 100-120 d.C. circa, dal Fayum, Londra, British Museum.", i: "L’involucro è decorato con dèi egizi in oro; il volto è un ritratto dipinto alla maniera greco-romana. Sul petto il nome in greco: «Artemidoro, addio»." },
  { f: "s162_2.webp", nocrop: 1, c: "Mummia con ritratto, epoca romana, Egitto.", i: "Il ritratto dipinto è inserito tra le bende, all’altezza del volto." }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === N4) TR[l].splice(kf + 1, 0, null);
      if (window.RANGE && kf + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
    const kv = S.findIndex(x => x.h === "Tutankhamon e il Fayum");
    if (kv >= 0) { const NN = S.length; S.splice(kv + 1, 0, { ch: S[kv].ch, h: "Due volti per l’eternità", bp: "", lay: [[0, 1]], p: "Ora guarda i volti. La maschera di Tutankhamon, d’oro con pietre dure e pasta vitrea, mostra un volto ideale: giovane, calmo, perfetto, sempre uguale. Non è un ritratto: è l’immagine di un dio. I ritratti del Fayum, dipinti su tavolette di legno con colori mescolati alla cera calda (encausto), mostrano invece persone vere: capelli ricci, barba, occhi grandi che ci guardano, ognuno diverso dall’altro. Dall’ideale al reale: è lo stesso passaggio che abbiamo visto nel ritratto romano.",
  m: [{ f: "tut_maschera.webp", nocrop: 1, c: "Maschera funeraria di Tutankhamon, oro, pietre dure e pasta vitrea, 1323 a.C. circa.", i: "Pesa più di dieci chili. Sulla fronte il cobra e l’avvoltoio, simboli dell’Alto e del Basso Egitto; sul mento la barba posticcia degli dèi." },
  { f: "fayum_uomo2.webp", nocrop: 1, c: "Ritratto del Fayum, giovane uomo, I-III secolo d.C., encausto su legno.", i: "Si vedono le venature della tavola di legno e le pennellate dense di colore e cera." }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === NN) TR[l].splice(kv + 1, 0, null);
      if (window.RANGE && kv + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
    const ks = S.findIndex(x => x.h === "Pittura e mosaico");
    if (ks >= 0) { const NN = S.length; S.splice(ks + 1, 0, { ch: S[ks].ch, h: "Gli stili sulle pareti", bp: "pp. 92-93", lay: [[0, 1], [2, 3]], p: "La pittura di Pompei si divide in quattro stili. Il primo (II-I secolo a.C.) non ha immagini: lo stucco dipinto imita lastre di marmo colorato, in modo economico. Il secondo, “dell’architettura in prospettiva”, apre la parete con finte colonne, finti marmi e paesaggi, come nella villa di Publio Fannio Sinistore a Boscoreale. Il terzo, “ornamentale”, ha un fondo di un solo colore, spesso rosso o nero, con candelabri sottili e un piccolo quadro al centro. Il quarto, “dell’illusionismo prospettico”, il più ricco, aggiunge figure in stucco e scene fantastiche. Il rosso dei Romani è così famoso da chiamarsi “rosso pompeiano”. Riesci a riconoscere lo stile di ogni parete?",
  m: [{ f: "primo_stile.webp", c: "Primo stile: finti blocchi di marmo in stucco dipinto, Ercolano.", i: "Le lastre colorate sono finte: è stucco modellato e dipinto." },
  { f: "secondo_stile.webp", c: "Secondo stile: finte colonne corinzie e finti marmi, I secolo a.C.", i: "Le colonne sembrano staccarsi dal muro: è tutta pittura." },
  { f: "boscoreale_ii.webp", c: "Secondo stile: affresco dalla Villa di Publio Fannio Sinistore a Boscoreale, 50-40 a.C., New York, Metropolitan Museum of Art.", i: "La parete sembra aprirsi su un santuario e su edifici lontani." },
  { f: "frontone_iii.webp", c: "Terzo stile: tablino della Casa di Marco Lucrezio Frontone, Pompei, I secolo d.C.", i: "Fondo rosso e nero, candelabri sottilissimi e, al centro, un piccolo quadro." }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === NN) TR[l].splice(ks + 1, 0, null);
      if (window.RANGE && ks + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
    const kg = S.findIndex(x => x.h === "Due volti per l’eternità");
    if (kg >= 0) { const NN = S.length; S.splice(kg + 1, 0, { ch: S[kg].ch, h: "I volti del Fayum", bp: "", lay: [[0, 1, 2, 3]], p: "Donne, ragazzi, uomini: nei ritratti del Fayum ogni volto è diverso dagli altri. Guarda le acconciature, con riccioli e trecce raccolte; i gioielli, orecchini d’oro e collane di perle; le tuniche bianche con le strisce viola. Il ragazzo porta il ciuffo laterale dei bambini egizi. Tutti hanno occhi grandi, che ci guardano dritto: dopo duemila anni sembrano ancora vivi. Forse alcuni ritratti venivano dipinti quando la persona era ancora in vita.",
  m: [{ f: "fayum_donna1.webp", nocrop: 1, c: "Ritratto del Fayum, donna con orecchini e collana, I-III secolo d.C., encausto su legno.", i: "I riccioli sono resi con piccoli tocchi di colore; al collo una collana d’oro e di perle." },
  { f: "fayum_donna2.webp", nocrop: 1, c: "Ritratto del Fayum, donna con le trecce raccolte, I-III secolo d.C., encausto su legno.", i: "Le sopracciglia folte e gli occhi grandissimi danno al volto uno sguardo intenso." },
  { f: "fayum_ragazzo.webp", nocrop: 1, c: "Ritratto del Fayum, ragazzo con il ciuffo laterale, I-III secolo d.C., encausto su legno.", i: "Il ciuffo di capelli che scende sul lato della testa era tipico dei ragazzi in Egitto." },
  { f: "fayum_ragazza.webp", nocrop: 1, c: "Ritratto del Fayum, ragazza, I-III secolo d.C., encausto su legno.", i: "La tunica bianca ha due strisce viola, come si usava in tutto l’impero romano." }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === NN) TR[l].splice(kg + 1, 0, null);
      if (window.RANGE && kg + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
    const kq = S.findIndex(x => x.h === "I quattro stili");
    if (kq >= 0) { const NN = S.length; S.splice(kq, 1);
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === NN) TR[l].splice(kq, 1);
      if (window.RANGE && kq <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] - 1]; }
    const kp = S.findIndex(x => x.h === "Pittura e mosaico");
    if (kp >= 0) { const N3 = S.length; S.splice(kp + 1, 0, { ch: S[kp].ch, h: "Pompei ed Ercolano", lay: [[0, 1], [2, 3]], bp: "pp. 92, 94", p: "Il 24 ottobre del 79 d.C., poco dopo pranzo, il Vesuvio, che tutti credevano una montagna innocua, esplose con un boato. Una colonna di gas e cenere salì nel cielo a forma di enorme pino e su Pompei piovvero per ore pomici e lapilli. Di notte la gente tornò a casa, ma alle 8 del mattino nubi di cenere e vapori roventi scesero dal vulcano: Ercolano fu sepolta da più di 15 metri di materiale vulcanico, Pompei da sei metri di lapilli. Morirono oltre duemila persone. Plinio il Giovane, da Miseno, raccontò l’eruzione in due lettere. Proprio la cenere ha conservato le due città, con i loro affreschi e mosaici: per questo conosciamo così bene la pittura romana.",
  m: [{ w: "hmap", id: "vesuvio", r: 1.7, th: "s138_1.webp" },
  { f: "pompei_eruzione.webp", c: "L’eruzione del 79 d.C. in due momenti, illustrazione.", i: "A sinistra la colonna a forma di pino e la pioggia di pomici portata dal vento verso Pompei; a destra le nubi ardenti che scendono dal vulcano e travolgono Ercolano e Pompei." },
  { f: "pompei_fuga.webp", c: "Gli abitanti di Pompei fuggono sotto la pioggia di pomici, illustrazione moderna.", i: "Per ore pomici e lapilli cadono sulla città: i tetti crollano sotto il peso, la gente si ripara la testa e cerca di scappare." },
  { f: "vesuvio_dipinto.webp", c: "L’eruzione del Vesuvio, dipinto.", i: "Fuoco, fumo e cenere sopra il golfo: i pittori hanno immaginato molte volte la notte del 79 d.C." }] });
      for (const l in TR) if (Array.isArray(TR[l]) && TR[l].length === N3) TR[l].splice(kp + 1, 0, null);
      if (window.RANGE && kp + 1 <= window.RANGE[1]) window.RANGE = [window.RANGE[0], window.RANGE[1] + 1]; }
  } }
/* una parte sola della lezione: window.RANGE = [prima, ultima] (indici delle slide) */
if (window.RANGE) { const [ra, rb] = window.RANGE; S.splice(rb + 1); S.splice(0, ra); for (const l in TR) if (Array.isArray(TR[l])) TR[l] = TR[l].slice(ra, rb + 1); }
const $ = s => document.querySelector(s);
const deck = $('#deck'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ratio = m => m.r || R[m.f] || 1.5;
const H1 = t => t.toUpperCase().split(' ').map((w, k) => `<span class="wd">${[...w].map((c, j) => `<span style="--i:${k * 4 + j}">${c}</span>`).join('')}</span>`).join(' ');
const TT = x => { let L = 'it'; try { L = lang; } catch (e) {} if (x == null || L === 'it') return x; const d = TDICT[L]; if (!d) return x; const k = String(x).trim(); return d[k] != null ? d[k] : x; }; window.TT = x => TT(x);
const capHTML = c => { if (!c) return ''; c = TT(c); const m = /(, |\. |: )/.exec(c); return m ? `<b>${esc(c.slice(0, m.index + 1))}</b> ${esc(c.slice(m.index + 2))}` : `<b>${esc(c)}</b>`; };

/* ---------- costruzione delle slide ---------- */
function fig(m, i, k) {
  if (m.w) return `<figure class="m w" data-s="${i}" data-k="${k}" style="--d:${k}"></figure>`;
  const alt = m.fw ? `<img class="dk" src="${I(m.fw)}" alt="" decoding="async">` : '';
  const xm = m.x ? '<svg class="xm" viewBox="0 0 100 100" aria-hidden="true"><line x1="6" y1="8" x2="94" y2="92" pathLength="1"/><line x1="94" y1="8" x2="6" y2="92" pathLength="1"/></svg>' : '';
  return `<figure class="m zo${m.pa ? ' paper' : ''}${m.fw ? ' hasdk' : ''}" data-s="${i}" data-k="${k}" style="--d:${k}"><img src="${I(m.f)}" alt="${esc(m.c)}" ${i > 2 ? 'loading="lazy"' : ''} decoding="async">${alt}${xm}</figure>`;
}
/* ---------- immagini: si scaricano solo quelle della slide corrente e delle vicine ---------- */
const _ih = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
const lazyOn = () => Object.defineProperty(Element.prototype, 'innerHTML', { configurable: true, enumerable: _ih.enumerable, get: _ih.get,
  set(v) { _ih.set.call(this, String(v).replace(/(<img\b[^>]*?)\ssrc=/g, '$1 data-src=')); } });
const warmImg = im => { im.loading = 'eager'; im.src = im.dataset.src; im.removeAttribute('data-src'); };
const lazyOff = () => { Object.defineProperty(Element.prototype, 'innerHTML', _ih);
  document.querySelectorAll('img[data-src]').forEach(im => { if (!im.closest('.slide')) warmImg(im); }); };
const warm = n => [n, n + 1, n - 1, n + 2].forEach(j => secs[j] && secs[j].querySelectorAll('img[data-src]').forEach(warmImg));
lazyOn(); setTimeout(lazyOff);
deck.innerHTML = S.map((s, i) => {
  if (s.sec) return `<section class="slide cover sec" id="s${i}"><img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}" loading="lazy"><div class="veil"></div>
   <div class="ct"><p class="kick">Capitolo ${s.ch + 1}</p><h1>${H1(s.h)}</h1><p>${s.p}</p>
   <button class="chip" data-open="0">${esc(s.m[0].c)}</button></div></section>`;
  if (s.cover) return `<section class="slide cover${s.strip ? ' hasstrip' : ''}" id="s${i}">${s.strip ? `<div class="cstrip">${s.strip.map((x, k) => `<figure style="--k:${k}"><img src="${I(x.f)}" alt="" decoding="async"><figcaption><b>${x.d}</b>${x.n}</figcaption></figure>`).join('')}</div>` : `<img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}">`}<div class="veil"></div>
   <div class="ct"><h1>${H1(s.h)}</h1><p>${s.p}</p>
   <button class="chip" data-open="0">${esc(s.chip || s.m[0].c)}</button></div></section>`;
  return `<section class="slide" id="s${i}"><div class="media">${s.m.map((m, k) => fig(m, i, k)).join('')}</div><ul class="caps"></ul></section>`;
}).join('');
const secs = [...deck.children];
const cellOf = f => { if (f.parentNode.classList.contains('cell')) return f.parentNode;
  const c = document.createElement('div'); c.className = 'cell'; f.replaceWith(c); c.append(f);
  const p = document.createElement('p'); p.className = 'fc'; c.append(p); return c; };

/* widget */
/* i widget 3D usano three.js (~670 KB): si scarica solo quando la slide è vicina */
const NEED3D = { volte: 1 };
const load3 = () => load3.p || (load3.p = new Promise(r => { const s = document.createElement('script'); s.src = 'vendor/three.min.js'; s.onload = s.onerror = r; document.head.append(s); }));
const lazyW = (f, m) => { let a = null, want = false;
  const make = () => { if (a) return; a = W[m.w](f, m) || {}; if (want) { a.resize && a.resize(); a.enter && a.enter(); } };
  return { enter() { want = true; if (a) { a.enter && a.enter(); } else load3().then(make); }, leave() { want = false; a && a.leave && a.leave(); }, resize() { a && a.resize && a.resize(); } };
};
const apis = {};
secs.forEach((sec, i) => sec.querySelectorAll('.m.w').forEach(f => {
  const m = S[i].m[+f.dataset.k];
  apis[i + '-' + f.dataset.k] = NEED3D[m.w] ? lazyW(f, m) : W[m.w] ? W[m.w](f, m) : {};
}));
const wcall = (i, fn) => S[i].m.forEach((m, k) => { const a = apis[i + '-' + k]; a && a[fn] && a[fn](); });
lazyOff();

/* ---------- impaginazione: tutte le immagini alla stessa altezza per riga ---------- */
function fit(rs, Wd, Ht, g, wt, ch = 0) {
  const n = rs.length; let best = null;
  for (let k = 1; k <= n; k++) {
    const rows = []; let a = 0;
    for (let r = 0; r < k; r++) { const c = Math.ceil((n - a) / (k - r)); rows.push(rs.slice(a, a + c).map((x, j) => a + j)); a += c; }
    const hs = rows.map(row => (Wd - g * (row.length - 1)) / row.reduce((t, j) => t + rs[j], 0));
    const tot = hs.reduce((t, h) => t + h, 0), s = Math.min(1, (Ht - g * (k - 1) - ch * k) / tot);
    const area = rows.reduce((t, row, ri) => t + row.reduce((u, j) => u + (hs[ri] * s) ** 2 * rs[j] * (wt ? wt[j] : 1), 0), 0) * (1 - .04 * (k - 1));
    if (!best || area > best.area) best = { area, rows, h: hs.map(h => h * s * .97), s, tot, av: Ht - g * (k - 1) - ch * k };
  }
  return best;
}
/* testo (tasto T): si inserisce nell'impaginazione, a lato o in una fascia, scegliendo lo spazio migliore */
function placeText(i, bg) {
  const sec = secs[i], tp = $('#tp'), tx = $('#tx'), s = S[i], ct = sec.querySelector('.ct');
  const clr = () => ['top', 'right', 'bottom', 'left', 'width', 'height', 'maxHeight'].forEach(k => tp.style[k] = '');
  ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].forEach(k => sec.style[k] = '');
  clr(); tp.className = ''; if (ct) ct.style.right = '';
  if (!document.body.classList.contains('tpo') || innerWidth < 700) return null;
  fillT(i);
  const W = innerWidth, H = innerHeight, px = Math.max(W * .035, 22), pt = 54, pb = 50, gp = 26;
  /* copertine: riquadro alto quanto il testo, a destra; il titolo si stringe a sinistra */
  if (s.cover || s.sec) {
    const ws = Math.max(300, Math.min(420, W * .28));
    tp.className = 'side e-r over'; tp.style.right = px + 'px'; tp.style.top = pt + 'px'; tp.style.width = ws + 'px'; tp.style.maxHeight = (H - pt - pb - 6) + 'px';
    if (ct) ct.style.right = (px + ws + gp) + 'px';
    return { o: 'r', fl: px / W, fr: (px + ws + gp) / W };
  }
  const ms = s.m.filter(m => !m.bg), rs = ms.map(ratio), fill = ms.some(m => m.fill), wt = ms.map(m => m.w ? 2.5 : 1);
  const W0 = W - 2 * px, H0 = H - pt - pb - 34, g = 18;
  const area = (w, h) => w < 50 || h < 50 ? 0 : !ms.length ? 1 : fill ? Math.min(w, h * 1.7) * Math.min(h, w / 1.7) : fit(rs, w, h, g, wt, 30).area;
  const fits = () => tx.scrollHeight <= tx.clientHeight + 1;
  /* colonna laterale: la più stretta in cui il testo sta tutto */
  tp.className = 'side e-r'; tp.style.top = pt + 'px'; tp.style.bottom = (pb + 6) + 'px'; tp.style.right = px + 'px';
  let ws = 260;
  for (const w of [300, 340, 380, 420, 460, 500, 540, 580]) { if (w > Math.max(320, W * .42)) break; ws = w; tp.style.width = w + 'px'; if (fits()) break; }
  /* fascia orizzontale: l'altezza che serve al testo */
  clr(); tp.className = 'band e-b'; tp.style.left = tp.style.right = px + 'px'; tp.style.bottom = (pb + 4) + 'px'; tp.style.height = '120px';
  const hb = Math.max(130, Math.ceil(120 - tx.clientHeight + tx.scrollHeight + 6)), bandOk = !bg && hb <= H * .5;
  clr();
  /* si sceglie la disposizione che lascia più spazio alle immagini, cioè meno vuoto */
  const sideA = area(W0 - ws - gp, H0), bandA = bandOk ? area(W0, H0 - hb - gp) : -1;
  const o = bg ? 'l' : bandA > sideA * 1.02 ? (i % 2 ? 't' : 'b') : (i % 2 ? 'l' : 'r');
  const edge = o === 'r' ? 'right' : o === 'l' ? 'left' : o === 'b' ? 'bottom' : 'top';
  tp.className = (o === 'r' || o === 'l' ? 'side ' : 'band ') + 'e-' + o;
  if (o === 'r' || o === 'l') {
    sec.style['padding' + (o === 'r' ? 'Right' : 'Left')] = (px + ws + gp) + 'px';
    tp.style[edge] = px + 'px'; tp.style.top = pt + 'px'; tp.style.bottom = (pb + 6) + 'px'; tp.style.width = ws + 'px';
  } else {
    sec.style['padding' + (o === 'b' ? 'Bottom' : 'Top')] = ((o === 'b' ? pb : pt) + hb + gp) + 'px';
    tp.style[edge] = (o === 'b' ? pb + 4 : pt) + 'px'; tp.style.left = tp.style.right = px + 'px'; tp.style.height = hb + 'px';
  }
  const fr = o === 'r' ? (px + ws + gp) / W : px / W, fl = o === 'l' ? (px + ws + gp) / W : px / W;
  return { o, fl, fr };
}
function lay(i) {
  const sec = secs[i], s = S[i]; if (s.cover || s.sec) { placeText(i, false); return; }
  const media = sec.querySelector('.media'), fk = k => sec.querySelector(`.m[data-k="${k}"]`);
  const g = Math.max(14, Math.min(28, innerWidth * .016)), narrow = innerWidth < 600;
  /* modello 3D come sfondo della slide */
  const bgk = s.m.findIndex(m => m.bg), others = s.m.length > 1;
  sec.classList.toggle('bgs', bgk >= 0); sec.classList.toggle('hasbg', bgk >= 0 && others);
  const mode = placeText(i, bgk >= 0);
  if (bgk >= 0) {
    const bf = fk(bgk); if (bf.parentNode !== sec) sec.prepend(bf); bf.classList.add('bgw');
    const fl = mode ? mode.fl : 0, fr = mode ? mode.fr : 0;
    const x0 = others && !narrow ? fl + .44 * (1 - fl - fr) : fl, x1 = 1 - fr;
    bf.dataset.cx = (x0 + x1) / 2; bf.dataset.rw = x1 - x0;
    bf.dataset.cy = others && narrow ? .7 : .47; bf.dataset.rh = others && narrow ? .6 : .86;
  }
  const idx = s.m.map((_, k) => k).filter(k => k !== bgk);
  const figs = idx.map(fk), cells = figs.map(cellOf), rs = idx.map(k => ratio(s.m[k]));
  const fill = idx.some(k => s.m[k].fill), wi = idx.map((k, j) => s.m[k].w ? j : -1).filter(j => j >= 0);
  idx.forEach((k, j) => { const c = cells[j].querySelector('.fc'), h = capHTML(s.m[k].c); if (c.innerHTML !== h) c.innerHTML = h; });
  /* telefono con più immagini: numeri sulle immagini e didascalie in elenco sotto */
  const list = narrow && idx.length > 1;
  sec.classList.toggle('listcaps', list);
  let nn = 0; figs.forEach((f, j) => { let t = f.querySelector('.num'); if (list && !s.m[idx[j]].w) { if (!t) { t = document.createElement('span'); t.className = 'num'; f.append(t); } t.textContent = ++nn; } else if (t) t.remove(); });
  let rows = [], hs = [], ch = list ? 0 : 34, rr = rs, colw = null;
  const crop = j => !s.m[idx[j]].w && !s.m[idx[j]].pa && !s.m[idx[j]].nocrop;
  if (list) caps(i, [], bgk >= 0);
  const place = () => {
    rows.forEach((row, ri) => row.forEach(j => {
      const wide = !colw && (fill || (narrow && wi.includes(j))), w = colw ? colw[ri] : wide ? media.clientWidth : hs[ri] * rr[j], hh = colw ? colw[ri] / rr[j] : hs[ri];
      figs[j].classList.toggle('crop', !wide && Math.abs(rr[j] / rs[j] - 1) > .01);
      figs[j].style.height = hh + 'px'; figs[j].style.width = w + 'px'; cells[j].style.width = w + 'px';
    }));
    media.classList.toggle('cols', !!colw); const key = (colw ? 'c' : 'r') + rows.map(r => r.join(',')).join('|');
    if (media.dataset.key !== key) {
      media.dataset.key = key;
      media.replaceChildren(...rows.map(row => { const d = document.createElement('div'); d.className = colw ? 'mrow mcol' : 'mrow'; d.append(...row.map(j => cells[j])); return d; }));
    }
  };
  for (let pass = 0; pass < 3; pass++) {
    const Wd = media.clientWidth, Ht = media.clientHeight;
    if (!narrow && !fill && wi.length && figs.length > 1) {
      /* i widget non hanno una forma fissa: si prova la proporzione che lascia meno spazio vuoto */
      const wts = idx.map(k => s.m[k].w ? (s.m[k].id ? 3.5 : 2.5) : s.m[k].sm ? .3 : 1), mx = wi.some(j => s.m[idx[j]].id) ? 2.6 : 1.9; let bc = 1.25, ba = -1;
      for (let c = .75; c <= mx; c += .1) { wi.forEach(j => rs[j] = c); const b = fit(rs, Wd, Ht, g, wts, ch); if (b.area > ba) { ba = b.area; bc = c; } }
      wi.forEach(j => rs[j] = bc);
    }
    if (!figs.length) { rows = []; }
    else if (fill) { rows = [[0]]; hs = [Ht - ch]; }
    else if (narrow && wi.length) {
      const im = rs.map((_, j) => j).filter(j => !wi.includes(j));
      const ih = im.length ? Math.min((Wd - g * (im.length - 1)) / im.reduce((t, j) => t + rs[j], 0), (Ht - g) * .32) : 0;
      rows = im.length ? [im, wi] : [wi]; hs = im.length ? [ih, Ht - ih - g - 2 * ch] : [Ht - ch];
    }
    else if (s.cols && !narrow) { /* colonne: immagini impilate */ rows = s.cols; rr = rs;
      colw = rows.map(c => (Ht - g * (c.length - 1) - ch * c.length) / c.reduce((t, j) => t + 1 / rs[j], 0));
      const tw = colw.reduce((x, y) => x + y, 0) + g * (rows.length - 1), k = Math.min(1, Wd / tw); colw = colw.map(w => w * k); hs = colw; }
    else if (s.lay && !narrow) { /* disposizione fissa per righe */ rows = s.lay; rr = rs;
      const hh = rows.map(r => (Wd - g * (r.length - 1)) / r.reduce((t, j) => t + rs[j], 0)), tot = hh.reduce((x, y) => x + y, 0) + g * (rows.length - 1) + ch * rows.length;
      const k = Math.min(1, Ht / tot); hs = hh.map(h => h * k); }
    else { const wts = idx.map(k => s.m[k].w ? (s.m[k].id ? 3.5 : 2.5) : s.m[k].sm ? .3 : 1); let b = fit(rs, Wd, Ht, g, wts, ch); rr = rs;
      /* meno spazio vuoto: le foto si possono ritagliare fino al 10% */
      const cf = b.s < .999 ? Math.min(1.1, 1 / b.s) : Math.max(.9, b.tot / b.av);
      if (Math.abs(cf - 1) > .01 && rs.some((_, j) => crop(j))) { rr = rs.map((r, j) => crop(j) ? r * cf : r); b = fit(rr, Wd, Ht, g, wts, ch); }
      rows = b.rows; hs = b.h; }
    caps(i, rows, bgk >= 0);
    place();
    if (list) break;
    const m = Math.max(0, ...cells.map(c => c.querySelector('.fc').offsetHeight)) + 6;
    if (Math.abs(m - ch) < 2) break; ch = m;
  }
  sec.querySelectorAll('.xm').forEach(x => {
    const fw = parseFloat(x.parentNode.style.width), fh = parseFloat(x.parentNode.style.height); if (!fw || !fh) return;
    x.setAttribute('viewBox', `0 0 ${fw} ${fh}`); const p = Math.min(fw, fh) * .08, l = x.querySelectorAll('line');
    [[p, p, fw - p, fh - p], [fw - p, p, p, fh - p]].forEach((c, j) => ['x1', 'y1', 'x2', 'y2'].forEach((k, q) => l[j].setAttribute(k, c[q])));
  });
  wcall(i, 'resize');
}
/* didascalie: "a sinistra / a destra" oppure numeri sulle immagini */
function caps(i, rows, bg) {
  const s = S[i], sec = secs[i], ul = sec.querySelector('.caps');
  const k = s.m.findIndex(m => m.bg), others = s.m.filter(m => !m.bg);
  const html = sec.classList.contains('listcaps') ? others.filter(m => !m.w).map((m, j) => `<li><i>${j + 1}</i><span>${capHTML(m.c)}</span></li>`).join('') + (bg ? `<li>${capHTML(s.m[k].c)}</li>` : '')
    : bg ? `<li>${capHTML(s.m[k].c)}</li>` : '';
  if (ul.innerHTML !== html) ul.innerHTML = html;
}
const st = document.createElement('style');
st.textContent = '.m.crop img{object-fit:cover}.num{position:absolute;left:6px;top:6px;min-width:24px;height:24px;border-radius:12px;background:var(--och);color:#fff;font:700 13px/24px var(--fut);text-align:center;padding:0 6px;pointer-events:none}';
document.head.append(st);

/* ---------- navigazione: dissolvenza rapida al bianco ---------- */
let cur = -1, busy = false, queued = null;
const fade = $('#fade');
function show(n) {
  warm(n);
  [n, n + 1, n + 2].forEach(j => S[j] && S[j].m && S[j].m.some(x => NEED3D[x.w]) && load3());
  const a = secs[cur], b = secs[n];
  if (cur >= 0) wcall(cur, 'leave');
  if (a) a.classList.remove('on', 'in');
  b.classList.add('on'); b.classList.remove('in'); lay(n); void b.offsetWidth; b.classList.add('in');
  cur = n;
  document.body.classList.toggle('dk', !!(S[n].cover || S[n].sec));
  $('#prog').style.width = (n / (S.length - 1) * 100) + '%';
  $('#cnt').textContent = (n + 1) + ' / ' + S.length;
  { const b = S[n].bp, e = $('#bp'); e.textContent = b ? TT('Libro') + ', ' + b : TT('Non c’è sul libro'); e.className = b ? '' : 'no';
    const pg = []; (b.replace(/\(.*\)/, '').match(/\d+(-\d+)?/g) || []).forEach(r => { const [x, y] = r.split('-').map(Number); for (let p = x; p <= (y || x); p++) pg.push(p); });
    $('#bth').innerHTML = pg.filter(p => IMG['libro_p' + String(p).padStart(3, '0') + '.webp']).map(p => `<button data-pg="${p}" aria-label="Pagina ${p} del libro" title="Pagina ${p} del libro"><img src="${I('libro_p' + String(p).padStart(3, '0') + '.webp')}" alt=""></button>`).join(''); }
  $('#prev').disabled = n === 0;
  $('#nextlab').textContent = n === S.length - 1 ? 'Fine' : n === 0 ? 'Inizia' : 'Avanti';
  try { history.replaceState(null, '', '#slide-' + (n + 1)); } catch (e) {}
  renderT();
  setTimeout(() => cur === n && wcall(n, 'enter'), rm ? 0 : 300);
}
function go(n) {
  n = Math.max(0, Math.min(S.length - 1, n)); if (n === cur) return;
  if (cur < 0 || rm) { show(n); return; }
  if (busy) { queued = n; return; }
  busy = true;
  fade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 80, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
    show(queued != null ? queued : n); queued = null;
    fade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130, easing: 'ease-out', fill: 'forwards' }).onfinish = () => {
      busy = false; if (queued != null) { const q = queued; queued = null; go(q); }
    };
  };
}
const tgt = () => queued != null ? queued : cur;
const next = () => go(tgt() + 1), prev = () => go(tgt() - 1);
window.goSlide = go;
/* ---------- pulsante T: il testo della slide in 7 lingue ---------- */
const LANGS = [['it', 'Italiano'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['es', 'Español'], ['wo', 'Wolof']];
const RTL = { ar: 1, ary: 1 };
let lang = 'it'; try { lang = localStorage.getItem('lez-lang') || 'it'; } catch (e) {}
$('#tl').innerHTML = LANGS.map(([k, n]) => `<button data-l="${k}" lang="${k}">${n}</button>`).join('');
function fillT(i) {
  const s = S[i], t = lang !== 'it' ? [TT(s.h), TT(s.p)] : [s.h, s.p];
  const box = $('#tx'); box.lang = lang; box.dir = RTL[lang] ? 'rtl' : 'ltr';
  box.innerHTML = `<div class="hd"><p class="kick">${TT(CH[s.ch])} · ${i + 1}</p><h2>${t[0]}</h2></div><p>${t[1]}</p>`
    + (s.o ? `<div class="orig"><p class="kick">${TT(s.o.length > 1 ? 'Le carte originali' : 'La carta originale')}</p><div>${s.o.map((m, j) => `<button data-o="${j}" aria-label="${esc(m.c)}"><img src="${I(m.f)}" alt="" loading="lazy"></button>`).join('')}</div></div>` : '');
  $('#tl').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
}
function renderT() { if ($('#tp').hidden || cur < 0) return; fillT(cur); }
$('#tb').onclick = () => { const p = $('#tp'); p.hidden = !p.hidden; $('#tb').setAttribute('aria-pressed', !p.hidden); document.body.classList.toggle('tpo', !p.hidden); if (cur >= 0) lay(cur); renderT(); };
$('#tl').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('lez-lang', lang); } catch (x) {} renderT(); });
$('#tx').addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-o]'); if (b) openZoom(cur, -1, null, S[cur].o[+b.dataset.o]); });
window.zoomM = m => openZoom(cur, -1, null, m);
/* tema chiaro / scuro */
if ($('#thb')) $('#thb').onclick = e => { e.stopPropagation(); const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('lez-theme', r.dataset.theme); } catch (x) {} };

$('#next').onclick = next; $('#prev').onclick = prev;

let swiped = false, p0 = null;
deck.addEventListener('pointerdown', e => { p0 = e.target.closest('.w,button,input') ? null : { x: e.clientX, y: e.clientY }; });
deck.addEventListener('pointerup', e => {
  if (!p0) return; const dx = e.clientX - p0.x, dy = e.clientY - p0.y; p0 = null;
  if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.3) { swiped = true; dy < 0 ? next() : prev(); }
  else if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) { swiped = true; dx < 0 ? next() : prev(); }
});
deck.addEventListener('click', e => {
  if (swiped) { swiped = false; return; }
  const o = e.target.closest('[data-open]'); if (o) { openZoom(cur, +o.dataset.open); return; }
  const f = e.target.closest('.m.zo'); if (f) { openZoom(+f.dataset.s, +f.dataset.k); return; }
  if (e.target.closest('.w,button,a,input')) return;
  e.clientY < innerHeight / 2 ? prev() : next();
});
addEventListener('keydown', e => {
  if (!$('#zoom').hidden) { if (e.key === 'Escape') closeZoom(); return; }
  if (!$('#idx').hidden) { if (e.key === 'Escape') $('#idx').hidden = true; return; }
  if (e.key === 'Escape' && !$('#tp').hidden) { $('#tb').click(); return; }
  if ((e.key === 't' || e.key === 'T') && !(e.target.closest && e.target.closest('input'))) { $('#tb').click(); return; }
  if (e.target.closest && e.target.closest('input')) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { lay(cur); if (!$('#zoom').hidden) sizeZoom(); }, 80); });
addEventListener('hashchange', () => { const m = /^#slide-(\d+)$/.exec(location.hash); if (m) go(+m[1] - 1); });

/* ---------- zoom con punti da toccare ---------- */
const zim = $('#zim'), zin = $('#zin'), zimg = $('#zimg');
let zm = null, zr = 1.5;
function sizeZoom() {
  const st = $('#zst'), W = st.clientWidth, H = st.clientHeight;
  const w = Math.min(W, H * zr), h = w / zr; zim.style.width = w + 'px'; zim.style.height = h + 'px';
}
function openZoom(si, k, h, mm) {
  const m = mm || S[si].m[k]; zm = m; zr = ratio(m);
  zimg.src = I(m.fw || m.f); zimg.alt = m.c;
  zim.classList.toggle('paper', !!m.pa); unmag();
  $('#zcap').textContent = TT(m.c); $('#ztxt').textContent = TT(m.i) || '';
  $('#zlink').innerHTML = m.u ? `<a href="${esc(m.u)}" target="_blank" rel="noopener" class="chip">${esc(m.ul || 'Apri il link')} ↗</a>` : '';
  zin.querySelectorAll('.hs,.bub').forEach(x => x.remove());
  (m.hs || []).forEach((p, j) => { const b = document.createElement('button'); b.className = 'hs'; b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.textContent = j + 1; b.setAttribute('aria-label', p[2]); b.onclick = ev => { ev.stopPropagation(); pick(j); }; zin.append(b); });
  $('#zl').innerHTML = (m.hs || []).map((p, j) => `<li><button data-j="${j}"><i>${j + 1}</i>${esc(TT(p[2]))}</button></li>`).join('');
  $('#zoom').hidden = false; sizeZoom();
  const src = (mm || S[si].cover || S[si].sec) ? null : secs[si].querySelector(`.m[data-k="${k}"]`);
  if (src && !rm) {
    const a = src.getBoundingClientRect(), b = zim.getBoundingClientRect();
    zim.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  $('#zoom').animate([{ backgroundColor: 'rgba(16,12,9,0)' }, { backgroundColor: 'rgba(16,12,9,.94)' }], { duration: 300 });
  $('#zx').focus({ preventScroll: true });
  if (h != null) pick(h);
}
function pick(j) {
  unmag();
  const p = zm.hs[j];
  zin.querySelectorAll('.hs').forEach((b, q) => b.classList.toggle('on', q === j));
  $('#zl').querySelectorAll('button').forEach((b, q) => b.classList.toggle('on', q === j));
  zin.querySelector('.bub')?.remove();
  const d = document.createElement('div'); d.className = 'bub'; d.innerHTML = `<b>${esc(TT(p[2]))}</b>${esc(TT(p[3]))}`;
  const below = p[1] < 30;
  d.style.top = below ? `calc(${p[1]}% + 24px)` : ''; d.style.bottom = below ? '' : `calc(${100 - p[1]}% + 24px)`;
  if (p[0] < 30) d.style.left = Math.max(1, p[0] - 4) + '%'; else if (p[0] > 70) d.style.right = Math.max(1, 96 - p[0]) + '%'; else { d.style.left = p[0] + '%'; d.style.transform = 'translateX(-50%)'; }
  zin.append(d);
}
function unmag() { zin.classList.remove('mag'); zin.style.transform = ''; $('#zoom').classList.remove('mg'); }
zin.addEventListener('click', e => {
  if (e.target.closest('.hs')) return;
  zin.querySelector('.bub')?.remove(); zin.querySelectorAll('.on').forEach(b => b.classList.remove('on'));
  if (zin.classList.contains('mag')) { unmag(); return; }
  const r = zim.getBoundingClientRect();
  zin.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  zin.style.transform = 'scale(' + (zm && /^libro_/.test(zm.f) ? 3 : 2.4) + ')'; zin.classList.add('mag'); $('#zoom').classList.add('mg');
});
zin.addEventListener('pointermove', e => {
  if (!zin.classList.contains('mag') || e.pointerType !== 'mouse') return;
  const r = zim.getBoundingClientRect();
  zin.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
});
$('#zl').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.j); });
function closeZoom() { $('#zoom').hidden = true; unmag(); }
$('#zx').onclick = closeZoom;
$('#zoom').addEventListener('click', e => { if (e.target.id === 'zoom' || e.target.id === 'zst') closeZoom(); });

/* ---------- indice ---------- */
const thImg = src => { const t = /^img\/[^?#'"]+\.\w+$/.test(src) && !/^img\/th\//.test(src) ? 'img/th/' + src.slice(4).replace(/\.\w+$/, '.webp') : '';
  return t ? `<img src="${t}" data-o="${src}" onerror="this.onerror=null;this.src=this.dataset.o" alt="" loading="lazy">` : `<img src="${src}" alt="" loading="lazy">`; };
$('#idxin').innerHTML = CH.map((c, ci) => !S.some(s => s.ch === ci) ? '' : `<h3>${c}</h3><div class="ig">${S.map((s, i) => s.ch !== ci ? '' : (() => {
  const im = s.m.find(m => m.f || m.th) || {}; const src = I(im.f || im.th);
  return `<button data-go="${i}">${thImg(src)}<em class="ixn">${i + 1}</em><span>${s.h}</span></button>`;
})()).join('')}</div>`).join('');
$('#idxb').onclick = e => { e.stopPropagation(); const x = $('#idx'); x.hidden = !x.hidden; $('#idxb').textContent = x.hidden ? 'Indice' : 'Chiudi'; };
$('#idx').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { $('#idx').hidden = true; $('#idxb').textContent = 'Indice'; go(+b.dataset.go); } });


/* ---------- cambio lingua: tutte le scritte ---------- */
const TXO = new WeakMap(), ELO = new WeakMap(), ELT = new WeakMap();
const PFX = /^(\s*(?:\d+\.\s+|·\s*|\(\s*)?)([\s\S]*?)(\s*\)?\s*)$/;
function trStr(v) {
  const d = TDICT[lang]; if (!d) return null;
  const k = v.trim(); if (!k) return null;
  if (d[k] != null) return v.replace(k, d[k]);
  const m = PFX.exec(v); if (m && m[2] && d[m[2]] != null) return m[1] + d[m[2]] + m[3];
  const y = /^(\s*)(\d+)\s*(a\.C\.|d\.C\.)(\s*)$/.exec(v);
  if (y) { const bc = y[3] === 'a.C.', n = y[2];
    const f = { es: n + (bc ? ' a. C.' : ' d. C.'), zh: '公元' + (bc ? '前' : '') + n + '年', ar: n + (bc ? ' ق.م' : ' م'), ary: n + (bc ? ' ق.م' : ' م'),
      bn: (bc ? 'খ্রিস্টপূর্ব ' : '') + n + (bc ? '' : ' খ্রিস্টাব্দ'), wo: n + (bc ? ' balaa J.-C.' : ' ginnaaw J.-C.') }[lang];
    if (f) return y[1] + f + y[4]; }
  return null;
}
const SKIP = 'script,style,#tl,#tx,.fc,.caps,.cover .ct,#zcap,#ztxt,#zl,.bub,#bp,#cnt';
const INL = /^(B|I|EM|STRONG|SMALL|BR|SPAN)$/;
function trEl(el) {
  if (!el.children.length || [...el.children].some(c => !INL.test(c.tagName) || c.children.length)) return false;
  const cur = el.innerHTML; if (ELT.get(el) === cur) return true;
  const orig = cur; const t = lang === 'it' ? null : trStr(orig);
  if (t == null) return false;
  ELO.set(el, orig); el.innerHTML = t; ELT.set(el, el.innerHTML); return true;
}
function trNode(root) {
  if (root.nodeType === 3) { trText(root); return; }
  if (root.nodeType !== 1 || root.closest(SKIP)) return;
  const els = [root, ...root.querySelectorAll('*')];
  for (const el of els) { if (el.closest(SKIP)) continue; if (trEl(el)) continue;
    for (const n of el.childNodes) if (n.nodeType === 3) trText(n); }
}
function trText(n) {
  if (!n.parentNode || n.parentNode.closest(SKIP)) return;
  const shown = n.nodeValue, orig = (n.__t !== undefined && shown === n.__t) ? n.__o : shown;
  const t = lang === 'it' ? orig : (trStr(orig) ?? orig);
  if (t !== shown) n.nodeValue = t;
  n.__o = orig; n.__t = t;
}
function untranslate() {
  document.querySelectorAll('*').forEach(el => { if (ELO.has(el) && ELT.get(el) === el.innerHTML) { el.innerHTML = ELO.get(el); ELO.delete(el); ELT.delete(el); } });
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) if (n.__t !== undefined && n.nodeValue === n.__t) { n.nodeValue = n.__o; n.__t = undefined; }
}
let trBusy = false;
const trObs = new MutationObserver(ms => { if (lang === 'it' || trBusy) return; trBusy = true;
  try { for (const m of ms) { if (m.type === 'characterData') trText(m.target); else m.addedNodes.forEach(trNode); } } finally { trObs.takeRecords(); trBusy = false; } });
trObs.observe(document.body, { childList: true, subtree: true, characterData: true });
function relangCovers() {
  S.forEach((s, i) => { if (!(s.cover || s.sec)) return; const ct = secs[i].querySelector('.ct'); if (!ct) return;
    const kick = s.sec ? `<p class="kick">${esc(TT('Capitolo'))} ${s.ch + 1}</p>` : '';
    ct.innerHTML = `${kick}<h1>${H1(TT(s.h))}</h1><p>${TT(s.p)}</p><button class="chip" data-open="0">${esc(TT(s.chip || s.m[0].c))}</button>`; });
}
function applyLang() {
  trBusy = true;
  try { untranslate(); if (lang !== 'it') trNode(document.body); relangCovers();
    document.documentElement.lang = lang === 'ary' ? 'ar' : lang;
    if (cur >= 0) { lay(cur); show(cur); } if (lang !== 'it') trNode(document.body); }
  finally { trObs.takeRecords(); trBusy = false; }
}
$('#tl').addEventListener('click', e => { if (e.target.closest('[data-l]')) applyLang(); });

$('#bth').addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (!b) return; e.stopPropagation(); const p = +b.dataset.pg, n = 'libro_p' + String(p).padStart(3, '0') + '.webp';
  openZoom(cur, -1, null, { f: n, r: (window.BOOKR || {})[n], c: TT('Libro, pagina') + ' ' + p + '.', i: 'Tocca la pagina per ingrandirla: si allarga a tutto schermo e puoi leggerla muovendo il puntatore.' }); });
const m0 = /^#slide-(\d+)$/.exec(location.hash);
go(m0 ? +m0[1] - 1 : 0);
if (lang !== 'it') applyLang();
}

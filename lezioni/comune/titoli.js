/* Titoli a due voci: la prima parte in maiuscolo largo (ArcWide), il seguito in corsivo (Instrument Serif).
   GROTTA «di Chauvet», VIANDANTE «sul mare di nebbia». Il corsivo comincia dopo i due punti o dalla prima
   preposizione o congiunzione che non apre il titolo. Vale solo per i titoli che il CSS scrive in maiuscolo.
   Nelle copertine scritte tutte maiuscole nei dati («I SUMERI») rimette le minuscole: lì il titolo è tutto in corsivo. */
(function () {
  if (window.Titoli) return;
  var d = document, el = d.documentElement, fatti = new Map(), fermo = false;
  var PONTI = {
    it: 'di del dello della dei degli delle a al allo alla ai agli alle in nel nello nella nei negli nelle con per su sul sullo sulla sui sugli sulle tra fra da dal dallo dalla dai dagli dalle senza che e ed o verso secondo dopo prima contro sotto sopra come',
    en: 'of in on at to from with without for by and or between under over after before into through as that',
    fr: 'de du des à au aux en dans sur sous avec sans pour par et ou entre vers chez comme que',
    es: 'de del a al en con sin por para sobre entre y e o desde hasta hacia como que',
    wo: 'ci ak bu yu gu mu ngir'
  };
  var APOSTROFI = /^(?:d|dell|all|nell|sull|dall|coll|ch|com)['’]/i, INS = {};
  Object.keys(PONTI).forEach(function (l) { INS[l] = {}; PONTI[l].split(' ').forEach(function (p) { INS[l][p] = 1; }); });

  function lingua(h) { var x = h.closest('[lang]'); return ((x && x.lang) || 'it').slice(0, 2); }
  function taglio(t, l) {
    var P = INS[l]; if (!P) return -1;
    var due = /[:;](?=\s+\S)|[^\s.]{4}\.(?=\s+\S)/.exec(t), re = /\s+(\S+)/g, m, c = due ? due.index + due[0].length : -1; re.lastIndex = (/^\s*\S+/.exec(t) || [''])[0].length;
    while ((m = re.exec(t))) {
      if (c >= 0 && m.index >= c) break;
      if (re.lastIndex >= t.trimEnd().length && !APOSTROFI.test(m[1])) break;
      if (P[m[1].toLowerCase()] || ((l === 'it' || l === 'fr') && APOSTROFI.test(m[1]))) { c = m.index; break; }
    }
    return c;
  }
  function dividi(h) {
    var f = fatti.get(h);
    if (f) {
      if (f.n.parentNode === h && f.em.parentNode === h && f.n.data === f.testa && h.childNodes.length === 2) return;
      if (f.em.parentNode === h) f.em.remove();
      fatti.delete(h);
    }
    if (h.childNodes.length !== 1 || h.firstChild.nodeType !== 3 || getComputedStyle(h).textTransform !== 'uppercase') return;
    var n = h.firstChild, t = n.data, c = taglio(t, lingua(h)); if (c < 1) return;
    while (/\s/.test(t.charAt(c))) c++;
    var em = d.createElement('em'); em.className = 'due'; em.textContent = t.slice(c); n.data = t.slice(0, c); h.append(em);
    fatti.set(h, { n: n, em: em, testa: n.data, tutto: t });
  }
  /* Prima di cambiare lingua i titoli tornano interi: lingue.js cerca la frase italiana completa. */
  function ricomponi() {
    fatti.forEach(function (f, h) { if (f.em.parentNode === h && f.n.data === f.testa) { f.em.remove(); f.n.data = f.tutto; } });
    fatti.clear();
  }
  var PICCOLE = /^(?:il|lo|la|i|gli|le|e|ed|di|del|dello|della|dei|degli|delle|da|in|nel|nella|a|al|alla|and|the|of|et|les?|y|el|los|las|de|du|des)$/i;
  function copertina(x) {
    var n = x.firstChild; if (x.childNodes.length !== 1 || n.nodeType !== 3) return;
    var t = n.data; if (t !== t.toUpperCase() || t === t.toLowerCase()) return;
    var primo = x.classList.contains('b');
    n.data = t.toLowerCase().replace(/[^\s'’\-]+/g, function (w, i) { return (i || !primo) && PICCOLE.test(w) || /^(?:l|d|dell|nell|all)$/.test(w) && i ? w : w.charAt(0).toUpperCase() + w.slice(1); });
  }
  var DOVE = '#tp h2,.interna main h1,.interna main h2,.logo b,.txt>h2,.lt-testo3d h2';
  function passa() {
    if (fermo) return;
    fatti.forEach(function (f, h) { if (!h.isConnected) fatti.delete(h); });
    d.querySelectorAll(DOVE).forEach(dividi);
    d.querySelectorAll('#stage .cover .ttl .b,#stage .cover .ttl .s').forEach(copertina);
  }
  function cambio(e) {
    if (!e.target.closest || !e.target.closest('[data-l],[data-ql],[data-lang],.langs,select')) return;
    fermo = true; ricomponi(); setTimeout(function () { fermo = false; passa(); }, 0);
  }
  addEventListener('click', cambio, true); addEventListener('change', cambio, true);
  window.Titoli = { passa: passa, ricomponi: ricomponi };
  function avvia() { passa(); new MutationObserver(passa).observe(d.body, { childList: true, subtree: true, characterData: true }); }
  if (d.body) avvia(); else d.addEventListener('DOMContentLoaded', avvia);
})();

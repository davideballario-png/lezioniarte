/* Lingue delle presentazioni: una sola regola per tutti i motori.
   - 9 lingue: it, en, fr, es, bn, ary, ar, zh, wo. La lingua scelta vale per tutte le lezioni.
   - Ogni lezione può avere lingue/<lingua>.json (dichiarati in data-lingue): { "testo italiano": "traduzione" }. La chiave è il testo italiano
     esatto della lezione: se il testo cambia, la vecchia traduzione non compare più e torna l'italiano.
   - Il pannello T e le domande chiedono la traduzione con Lingue.t(); didascalie, dettagli e glossari sono tradotti
     direttamente nella pagina. Ciò che non è tradotto resta in italiano: mai testi inventati o misti nella stessa frase.
   - Copertura e chiavi: node verifiche/traduzioni.mjs. Va caricato prima di domande.js e del motore. */
(function () {
  'use strict';
  var d = document;
  var ELENCO = [['it', 'Italiano'], ['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['wo', 'Wolof']];
  var RTL = {ar: 1, ary: 1}, CHIAVI = ['lez-lang', 'prei-lang', 'egi-lang'];
  /* en e fr compaiono solo nelle lezioni che hanno già il file: <script src="…/lingue.js" data-lingue="en,fr,bn"> */
  var FILE = ((d.currentScript && d.currentScript.dataset.lingue) || '').split(',').filter(Boolean);
  ELENCO = ELENCO.filter(function (x) { return (x[0] !== 'en' && x[0] !== 'fr') || FILE.indexOf(x[0]) >= 0; });
  var ok = function (l) { return ELENCO.some(function (x) { return x[0] === l; }); };
  var lang = 'it', dati = {it: {}}, attesa = {};
  try { for (var i = 0; i < CHIAVI.length; i++) { var v = localStorage.getItem(CHIAVI[i]); if (ok(v)) { lang = v; break; } } } catch (e) {}
  var salva = function () { try { CHIAVI.forEach(function (k) { localStorage.setItem(k, lang); }); } catch (e) {} };
  if (lang !== 'it') salva();

  /* parole dell'interfaccia uguali in tutte le lezioni e formule ricorrenti (pagine del libro, date), per inglese e francese */
  var COMUNI = {
    en: {Libro: 'Book', Storia: 'History', Opere: 'Works', Popoli: 'Peoples', 'Sul libro non c’è': 'Not in the book', 'Apri in una nuova scheda ↗': 'Open in a new tab ↗', 'Prova tu': 'Try it yourself', Risposta: 'Answer', Domanda: 'Question', Capitolo: 'Chapter', 'opera o evento': 'work or event', '→ viaggi \u00a0 ✝ dove morì (secondo la tradizione)': '→ journeys \u00a0 ✝ where he died (according to tradition)', 'Vai alla slide →': 'Go to the slide →'},
    fr: {Libro: 'Livre', Storia: 'Histoire', Opere: 'Œuvres', Popoli: 'Peuples', 'Sul libro non c’è': 'Pas dans le livre', 'Apri in una nuova scheda ↗': 'Ouvrir dans un nouvel onglet ↗', 'Prova tu': 'À toi d’essayer', 'Caravaggio (1571-1610)': 'Le Caravage (1571-1610)', 'Bernini (1598-1680)': 'Le Bernin (1598-1680)', Risposta: 'Réponse', Domanda: 'Question', Capitolo: 'Chapitre', 'opera o evento': 'œuvre ou événement', '→ viaggi \u00a0 ✝ dove morì (secondo la tradizione)': '→ voyages \u00a0 ✝ où il mourut (selon la tradition)', 'Vai alla slide →': 'Aller à la diapositive →'}
  };
  var ac = {en: ' BC', fr: ' av. J.-C.'}, libro = {en: 'Book, p. ', fr: 'Livre, p. '};
  function regola(k, l) {
    var C = COMUNI[l], m; if (!C) return null;
    if (Object.prototype.hasOwnProperty.call(C, k)) return C[k];
    if ((m = /^→ (.+)$/.exec(k)) && (m = cerca(m[1], l)) != null) return '→ ' + m;
    if ((m = /^(?:Libro, )?pag\. ([\d–, -]+)$/.exec(k))) return (k[0] === 'L' ? libro[l] : 'p. ') + m[1];
    if ((m = /^(Capitolo|Domanda) (\d+)$/.exec(k))) return C[m[1]] + ' ' + m[2];
    if (/^\d+ a\.C\.( [–—-] \d+ a\.C\.)?$/.test(k)) return k.replace(/ a\.C\./g, ac[l]);
    if ((m = /^Caricamento… (\d+%)$/.exec(k))) return (l === 'en' ? 'Loading… ' : 'Chargement… ') + m[1];
    if ((m = /^Modello 3D: (.+)$/.exec(k))) return (l === 'en' ? '3D model: ' : 'Modèle 3D : ') + m[1];
    if ((m = /^(.+?) (\d+) a\.C\. – (\d+) a\.C\.$/.exec(k)) && cerca(m[1], l) != null) return cerca(m[1], l) + ' ' + m[2] + ac[l] + ' – ' + m[3] + ac[l];
    return null;
  }
  /* le formule valgono solo dove la lezione è tradotta in quella lingua */
  function cerca(x, l) { var D = dati[l], k = String(x).trim(); if (!D) return null; return Object.prototype.hasOwnProperty.call(D, k) ? D[k] : regola(k, l); }
  var t = function (x, l) { if (x == null) return x; var r = cerca(x, l || lang); return r == null ? x : r; };
  var ha = function (x, l) { return x != null && cerca(x, l || lang) != null; };

  /* testi già nella pagina: si ricorda l'italiano di ogni nodo per poterlo ripristinare */
  var FUORI = '#tl,#tp,#qp,#qb,.langs,script,style,textarea,input,#fontiFoglio,#fontiTasto,[data-nolingue]';
  var nodi = new Map(), blocchi = new Map(), occupato = false;
  function segna(p) { if (!(p instanceof SVGElement) && !blocchi.has(p)) { blocchi.set(p, [p.getAttribute('lang'), p.getAttribute('dir')]); p.lang = lang; if (RTL[lang]) p.dir = 'rtl'; } }
  /* didascalie divise in due, <b>Autore,</b> resto: si traduce la frase intera e si divide allo stesso modo */
  function divisa(b) {
    var r = b.nextSibling, n = b.firstChild; if (!n || n.nodeType !== 3 || b.childNodes.length !== 1 || !r || r.nodeType !== 3 || nodi.has(n) || nodi.has(r)) return false;
    var k = (n.data + r.data).trim(); if (!r.data.trim() || !ha(k)) return false;
    var x = t(k), m = /[,:.](?=[ \n])|[،，、：。]/.exec(x), i = m ? m.index + 1 : x.length;
    nodi.set(n, n.data); nodi.set(r, r.data); n.data = x.slice(0, i); r.data = x.slice(i); segna(b.parentElement); return true;
  }
  /* i grandi titoli delle copertine sono scritti lettera per lettera: si ricompongono, si traducono e si ridividono.
     Arabo e bengalese restano a parole intere, perché le lettere si legano tra loro. */
  var titoli = new Map(), maiuscole = {};
  function titolo(h) {
    if (titoli.has(h) || !h.querySelector('span[style*="--i"]')) return;
    var c = [].slice.call(h.childNodes), cls = h.children[0].className, sep = cls === 'ln' ? '\n' : cls ? ' ' : '', M = maiuscole[lang];
    if (!M) { M = maiuscole[lang] = {}; for (var k in dati[lang]) M[k.toUpperCase()] = dati[lang][k]; }
    var it = [].map.call(h.children, function (x) { return x.textContent; }).join(sep).replace(/\u00a0/g, ' ').trim(), tr = M[it]; if (tr == null) return;
    var intere = lang === 'bn' || RTL[lang], j = 0, lunga = function (x) { return Math.max.apply(null, x.split(cls === 'ln' ? '\n' : /\s+/).map(function (w) { return w.length; })); };
    titoli.set(h, [c, h.getAttribute('lang'), h.getAttribute('dir')]);
    var r = Math.min(1, lunga(it) / lunga(tr)), pezzo = function (x) { var s = d.createElement('span'); s.style.setProperty('--i', j++); s.textContent = x === ' ' ? '\u00a0' : x; return s; };
    h.textContent = ''; h.lang = lang; if (RTL[lang]) h.dir = 'rtl';
    (cls === 'ln' ? tr.split('\n') : tr.replace(/\n/g, ' ').replace(/ ([?!:;»])/g, '\u00a0$1').split(' ')).forEach(function (w, i) {
      var p = d.createElement('span'); p.className = cls || 'cw'; if (!cls) p.style.display = 'inline-block'; if (r < 1) p.style.fontSize = r.toFixed(3) + 'em';
      (intere ? [w] : Array.from(w.toUpperCase())).forEach(function (x) { p.appendChild(pezzo(x)); });
      if (i && cls !== 'ln' && cls !== 'cw') h.appendChild(d.createTextNode(cls ? ' ' : '\u00a0 ')); h.appendChild(p);
    });
  }
  function nodo(n) {
    if (n.nodeType === 3) {
      if (nodi.has(n) || !n.parentElement || n.parentElement.closest(FUORI)) return;
      var b = n.parentElement.tagName === 'B' ? n.parentElement : n.previousSibling;
      if (b && b.tagName === 'B' && divisa(b)) return;
      var it = n.data, k = it.trim(); if (!k || !ha(k)) return;
      nodi.set(n, it); n.data = it.replace(k, function () { return t(k); });
      segna(n.parentElement);
      return;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) return;
    if (n.nodeType === 1 && n.closest(FUORI)) return;
    if (n.tagName === 'H1') titolo(n); else n.querySelectorAll('h1').forEach(titolo);
    var w = d.createTreeWalker(n, 4), L = [], x; while ((x = w.nextNode())) L.push(x); L.forEach(nodo);
  }
  function ripristina() {
    nodi.forEach(function (it, n) { n.data = it; }); nodi.clear();
    titoli.forEach(function (a, h) { h.replaceChildren.apply(h, a[0]); ['lang', 'dir'].forEach(function (k, i) { if (a[i + 1] == null) h.removeAttribute(k); else h.setAttribute(k, a[i + 1]); }); }); titoli.clear();
    blocchi.forEach(function (a, p) { ['lang', 'dir'].forEach(function (k, i) { if (a[i] == null) p.removeAttribute(k); else p.setAttribute(k, a[i]); }); }); blocchi.clear();
  }
  function pagina() { if (!d.body) return; occupato = true; try { ripristina(); if (lang !== 'it' && dati[lang]) nodo(d.body); } finally { oss.takeRecords(); occupato = false; } }
  var oss = new MutationObserver(function (ms) {
    if (occupato || lang === 'it' || !dati[lang]) return; occupato = true;
    try {
      ms.forEach(function (m) {
        if (m.type === 'characterData') { nodi.delete(m.target); nodo(m.target); } else m.addedNodes.forEach(nodo);
      });
      if (nodi.size > 3000) nodi.forEach(function (it, n) { if (!n.isConnected) nodi.delete(n); });
      if (blocchi.size > 3000) blocchi.forEach(function (a, p) { if (!p.isConnected) blocchi.delete(p); });
    } finally { oss.takeRecords(); occupato = false; }
  });

  /* il file della lingua si scarica solo quando serve; se non c'è, la lezione resta com'è */
  function carica(l) {
    if (dati[l]) return Promise.resolve();
    if (FILE.indexOf(l) < 0) { dati[l] = {}; return Promise.resolve(); }
    return attesa[l] = attesa[l] || fetch('lingue/' + l + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        if (l === 'fr') for (var k in j) j[k] = j[k].replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); /* la punteggiatura francese non va a capo da sola */
        dati[l] = j;
      }, function () { delete attesa[l]; });
  }
  function applica() {
    var l = lang; pagina();
    carica(l).then(function () { if (l !== lang) return; pagina(); d.dispatchEvent(new CustomEvent('lingue', {detail: l})); });
  }
  function scegli(l) { if (!ok(l) || l === lang) return; lang = l; salva(); applica(); }

  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#tl [data-l],#tp [data-l],#qp [data-ql]'); if (b) scegli(b.dataset.l || b.dataset.ql); }, true);
  function avvio() { oss.observe(d.body, {childList: true, subtree: true, characterData: true}); if (lang !== 'it') applica(); }
  window.Lingue = {elenco: ELENCO, RTL: RTL, t: t, ha: ha, scegli: scegli, carica: carica, get lingua() { return lang; }};
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', avvio); else avvio();
})();

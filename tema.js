/* Tasto tema chiaro / scuro dell'intestazione comune (#thb), uguale in home, classi e sezioni.
   Salva la scelta in lez-theme, la stessa chiave delle lezioni. Caricare in fondo al <body>. */
(function () {
  var b = document.getElementById('thb');
  if (!b) return;
  b.addEventListener('click', function () {
    var el = document.documentElement;
    var cur = el.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var t = cur === 'dark' ? 'light' : 'dark';
    el.dataset.theme = t;
    try { localStorage.setItem('lez-theme', t); } catch (e) {}
  });
})();

/* Titoli a due voci: maiuscolo largo e corsivo (lezioni/comune/titoli.js). */
if (!window.Titoli) { const s = document.createElement('script'); s.src = '/lezioni/comune/titoli.js?v=4eafce82'; document.head.append(s); }

/* Pagine dei modelli 3D: prendono il tema della lezione che le apre. Aperte da sole mettono lo sfondo della scheda. */
(function () {
  var h = document.documentElement, p = null;
  try { if (parent !== window && parent.document) p = parent.document; } catch (e) {}
  h.classList.toggle('sola', !p);
  /* con il testo della lezione aperto a sinistra il modello si sposta a destra: quota della larghezza; avvisa quando il testo si apre o si chiude */
  var testo = p && p.getElementById('tp');
  window.Scheda3D = {
    testo: function () { return !!(testo && testo.offsetWidth && innerWidth > 900); },
    segui: function (fn) { if (!testo || !parent.ResizeObserver) return; var r = new parent.ResizeObserver(function () { h.classList.toggle('con-testo', window.Scheda3D.testo()); fn(); }); r.observe(testo); addEventListener('pagehide', function () { r.disconnect(); }); }
  };
  var buio = matchMedia('(prefers-color-scheme:dark)');
  function tema() {
    var t = p ? p.documentElement.dataset.theme : '';
    t = t === 'dark' || t === 'light' ? t : buio.matches ? 'dark' : 'light';
    if (h.dataset.theme !== t) h.dataset.theme = t;
  }
  tema();
  if (buio.addEventListener) buio.addEventListener('change', tema);
  if (p) { var o = new parent.MutationObserver(tema); o.observe(p.documentElement, {attributes: true, attributeFilter: ['data-theme']}); addEventListener('pagehide', function () { o.disconnect(); }); }
})();

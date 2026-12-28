/* Pagine impaginate come una slide intera (planisfero della scrittura, che fine hanno fatto, alfabeto, lettere in viaggio, attaccate o staccate, frase di forme, Gioco reale di Ur):
   seguono il tema della lezione e le passano i tasti che non usano, così telecomando e tastiera cambiano slide. */
(function () {
  'use strict';
  var su = null; try { if (window.parent !== window) { window.parent.document.body; su = window.parent; } } catch (e) {}
  if (!su) return;
  var html = su.document.documentElement, buio = matchMedia('(prefers-color-scheme: dark)');
  window.temaLezione = function () { var t = html.dataset.theme; return (t ? t === 'dark' : buio.matches) ? 'scuro' : 'chiaro'; };
  new MutationObserver(function () { dispatchEvent(new Event('tema')); }).observe(html, {attributes: true, attributeFilter: ['data-theme']});
  /* le frecce restano alle pagine che le usano (alfabeto, lettere, attaccate, forme) e ai cursori; altrove cambiano slide */
  var libere = /app-(planisfero|fine|gioco-ur)/.test(location.pathname);
  addEventListener('keydown', function (e) {
    var L = su.LEZ; if (!L || e.ctrlKey || e.altKey || e.metaKey) return;
    var k = e.key, frecce = libere && !(e.target && e.target.type === 'range');
    if (k === 'PageDown' || frecce && k === 'ArrowRight') { e.preventDefault(); L.next(); }
    else if (k === 'PageUp' || frecce && k === 'ArrowLeft') { e.preventDefault(); L.prev(); }
    else if (k === 't' || k === 'T') su.document.dispatchEvent(new su.KeyboardEvent('keydown', {key: k, bubbles: true}));
  });
})();

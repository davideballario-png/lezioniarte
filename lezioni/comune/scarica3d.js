/* Scarica un modello 3D mostrando quanto manca. Se la rete si ferma per 20 secondi riprova una volta da solo,
   poi lascia un avviso con il tasto «Riprova»: la scritta di caricamento non resta mai senza fine.
   Scarica3D(indirizzo, scritta, usa): «scritta» è l'elemento .mload, «usa» riceve i dati del file. Restituisce la funzione che annulla. */
(function () {
  var FERMO = 20000;
  function tr(x) { try { return window.Lingue && Lingue.t(x) || x; } catch (e) { return x; } }
  async function prendi(url, avanza, segnale) {
    var c = new AbortController(), t, via = function () { c.abort(); }, sveglia = function () { clearTimeout(t); t = setTimeout(via, FERMO); };
    segnale.addEventListener('abort', via); sveglia();
    try {
      var r = await fetch(url, {signal: c.signal}); if (!r.ok) throw new Error(url + ' ' + r.status);
      var tot = r.headers.get('content-encoding') ? 0 : +r.headers.get('content-length') || 0, n = 0, pezzi = [], l = r.body.getReader(), p;
      while (!(p = await l.read()).done) { sveglia(); pezzi.push(p.value); n += p.value.length; avanza(n, tot); }
      return await new Blob(pezzi).arrayBuffer();
    } finally { clearTimeout(t); segnale.removeEventListener('abort', via); }
  }
  window.Scarica3D = function (url, scritta, usa) {
    var stop = new AbortController(), scrivi = function (x) { if (!stop.signal.aborted && scritta) scritta.textContent = x; };
    var avanza = function (n, tot) { scrivi(tr('Caricamento…') + ' ' + (tot ? Math.min(99, Math.round(n / tot * 100)) + '%' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB')); };
    (async function () {
      var dati;
      scrivi(tr('Caricamento…'));
      for (var giro = 0; giro < 2 && !dati; giro++) { try { dati = await prendi(url, avanza, stop.signal); } catch (e) { if (stop.signal.aborted) return; } }
      if (stop.signal.aborted) return;
      if (dati) return usa(dati);
      if (!scritta) return;
      scritta.innerHTML = '<span class="m3no" role="alert"><span></span><button type="button"></button></span>';
      scritta.querySelector('span span').textContent = tr('Il modello non si è caricato. Controlla la connessione.');
      var b = scritta.querySelector('button'); b.textContent = tr('Riprova');
      b.onclick = function (e) { e.stopPropagation(); scritta.textContent = ''; var altro = window.Scarica3D(url, scritta, usa); stop.signal.addEventListener('abort', altro); };
    })();
    return function () { stop.abort(); };
  };
  var st = document.createElement('style');
  st.textContent = '.m3no{display:flex;flex-direction:column;align-items:center;gap:14px;padding:0 20px;text-align:center;text-wrap:balance}.m3no button{pointer-events:auto;min-height:44px;padding:0 22px;border:0;border-radius:0;background:#1d4ed8;color:#fff;font:600 17px var(--fut,sans-serif);cursor:pointer}';
  document.head.appendChild(st);
})();

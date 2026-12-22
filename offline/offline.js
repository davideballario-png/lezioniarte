/* Lezioni senza connessione: salva, aggiorna ed elimina le lezioni sul dispositivo.
   Elenchi dei file: dati/offline/<lezione>.json (rigenerati da node verifiche/offline.mjs --aggiorna).
   Ogni lezione va nella cache «la-lez-<id>»; il riepilogo (versione, data, byte) sta nella stessa cache
   all'indirizzo fittizio /offline/salvata/<id>.json. Questa pagina e i suoi file vanno in «la-base».
   Il service worker /sw.js usa queste copie solo quando la rete manca o è troppo lenta. */
(() => {
  const main = document.querySelector('.ol'), lista = document.getElementById('lista');
  const stato = document.getElementById('stato'), spazio = document.getElementById('spazio');
  const BASE = 'la-base', CACHE = id => 'la-lez-' + id, META = id => '/offline/salvata/' + id + '.json';
  const PARALLELI = 4;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const mb = b => (b / 1e6).toLocaleString('it-IT', {maximumFractionDigits: b < 1e7 ? 1 : 0}) + ' MB';
  const data = t => new Date(t).toLocaleDateString('it-IT', {day: 'numeric', month: 'long', year: 'numeric'});

  if (!('caches' in window) || !('serviceWorker' in navigator)) {
    lista.innerHTML = '<p class="ol-avviso">Questo browser non permette di salvare le lezioni (serve una connessione sicura https e un browser aggiornato).</p>';
    return;
  }
  navigator.serviceWorker.register('/sw.js').catch(() => {});
  // questa pagina compare al posto di una pagina non salvata quando la connessione non risponde
  const ripiego = !/^\/offline\/(index\.html)?$/.test(location.pathname);
  if (ripiego) {
    const p = document.createElement('p'); p.className = 'ol-avviso'; p.setAttribute('role', 'alert');
    p.innerHTML = `La pagina <b>${esc(decodeURIComponent(location.pathname))}</b> non si apre: la connessione non risponde e la pagina non è salvata su questo dispositivo. Puoi aprire le lezioni <b>salvate</b> qui sotto.`;
    main.querySelector('.ol-intro').before(p);
  }

  const linea = () => {
    const on = navigator.onLine !== false && !ripiego;
    stato.textContent = on ? 'Connessione presente' : 'La connessione non risponde: si aprono solo le lezioni salvate';
    stato.classList.toggle('off', !on);
    lista.querySelectorAll('[data-azione="salva"],[data-azione="aggiorna"],[data-azione="riprendi"]').forEach(b => { b.disabled = !on || lavori.has(b.closest('[data-id]').dataset.id); });
  };
  addEventListener('online', linea); addEventListener('offline', linea);

  async function mostraSpazio() {
    if (!navigator.storage?.estimate) return;
    try {
      const {usage, quota} = await navigator.storage.estimate();
      const fisso = navigator.storage.persisted ? await navigator.storage.persisted() : false;
      spazio.textContent = `Spazio usato dal sito su questo dispositivo: ${mb(usage || 0)} su ${mb(quota || 0)} disponibili.` + (fisso ? ' Il browser non cancellerà le lezioni salvate.' : '');
    } catch (e) {}
  }

  // questa pagina deve aprirsi anche senza rete: si salva da sola, con i suoi file
  async function salvaBase(elenchi) {
    try {
      const c = await caches.open(BASE);
      const file = ['/offline/', '/dati/offline/indice.json', ...elenchi.map(l => '/dati/offline/' + l.lezione + '.json'),
        ...[...document.querySelectorAll('link[rel="stylesheet"][href], script[src], link[rel="icon"]')].map(x => x.getAttribute('href') || x.getAttribute('src'))]
        .filter(u => u && !/^(https?:|data:|\/\/)/.test(u)).map(u => { const x = new URL(u, location.href); return x.pathname + x.search; });
      await Promise.all([...new Set(file)].map(async u => { const r = await fetch(u, {cache: 'no-cache'}); if (r.ok) await c.put(u, await pulita(r)); }));
    } catch (e) {}
  }
  // una risposta arrivata dopo un reindirizzamento non si può usare per aprire una pagina: si ricopia
  async function pulita(r) {
    if (!r.redirected) return r;
    return new Response(await r.blob(), {status: r.status, statusText: r.statusText, headers: r.headers});
  }

  async function letta(id) {
    try { const r = await (await caches.open(CACHE(id))).match(META(id)); return r ? await r.json() : null; } catch (e) { return null; }
  }

  const lavori = new Map();   // id -> {annulla}

  async function salva(l, riprendi) {
    const id = l.lezione, voce = lista.querySelector(`[data-id="${id}"]`);
    const tutti = [...l.file, ...l.comuni], totale = tutti.reduce((s, f) => s + f.b, 0);
    const lavoro = {annullato: false, pieno: false}; lavori.set(id, lavoro);
    const prima = await letta(id);
    // si saltano i file già presenti solo se appartengono a un primo salvataggio interrotto di questa stessa versione:
    // dopo un aggiornamento interrotto la copia mescola file vecchi e nuovi, quindi si riscaricano tutti
    const salta = riprendi && prima?.parziale === l.versione;
    if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
    const c = await caches.open(CACHE(id));
    let fatti = 0, errori = 0, i = 0;
    const barra = voce.querySelector('progress'), testo = voce.querySelector('.ol-prog');
    barra.hidden = false; barra.max = totale; barra.value = 0;
    disegna(voce, l);
    const avanza = () => { barra.value = fatti; testo.textContent = `Salvataggio… ${Math.floor(fatti / totale * 100)}% (${mb(fatti)} di ${mb(totale)})`; };
    avanza();
    async function uno(f) {
      if (salta && await c.match(f.u)) { fatti += f.b; avanza(); return; }
      for (let tentativo = 0; tentativo < 3 && !lavoro.annullato; tentativo++) {
        try {
          const r = await fetch(f.u, {cache: 'no-cache'});
          if (!r.ok) throw new Error(r.status);
          await c.put(f.u, await pulita(r));
          fatti += f.b; avanza(); return;
        } catch (e) {
          if (e.name === 'QuotaExceededError') { lavoro.annullato = lavoro.pieno = true; return; }
          await new Promise(ok => setTimeout(ok, 800 * (tentativo + 1))); }
      }
      if (!lavoro.annullato) errori++;
    }
    await Promise.all(Array.from({length: PARALLELI}, async () => { while (i < tutti.length && !lavoro.annullato) await uno(tutti[i++]); }));
    // via i file che non fanno più parte della lezione
    if (!lavoro.annullato && !errori) {
      const validi = new Set(tutti.map(f => new URL(f.u, location.href).href).concat(new URL(META(id), location.href).href));
      for (const k of await c.keys()) if (!validi.has(k.url)) await c.delete(k);
      await c.put(META(id), new Response(JSON.stringify({versione: l.versione, data: Date.now(), byte: totale, completa: true}), {headers: {'Content-Type': 'application/json'}}));
    } else {
      // errori, interruzione o spazio finito: resta traccia, così si può riprendere o eliminare
      const pulito = !prima || salta;
      await c.put(META(id), new Response(JSON.stringify({...(prima || {}), versione: prima?.versione || '', incompleta: true, parziale: pulito ? l.versione : ''}), {headers: {'Content-Type': 'application/json'}}));
    }
    lavori.delete(id);
    barra.hidden = true;
    testo.textContent = lavoro.pieno ? 'Spazio insufficiente su questo dispositivo: elimina un’altra lezione e premi «Riprendi».' : lavoro.annullato ? 'Salvataggio interrotto.' : errori ? `${errori} file non scaricati: controlla la connessione e premi «Riprendi».` : 'Salvata: si apre anche senza connessione.';
    await disegna(voce, l, true);
    mostraSpazio();
  }

  async function elimina(l) {
    const voce = lista.querySelector(`[data-id="${l.lezione}"]`);
    if (!confirm(`Eliminare «${l.titolo}» da questo dispositivo? Con la connessione la lezione resta sempre disponibile.`)) return;
    await caches.delete(CACHE(l.lezione));
    voce.querySelector('.ol-prog').textContent = 'Eliminata da questo dispositivo.';
    await disegna(voce, l, true);
    mostraSpazio();
  }

  // stato e pulsanti di una lezione
  async function disegna(voce, l, tieniMessaggio) {
    const m = await letta(l.lezione), inCorso = lavori.has(l.lezione), on = navigator.onLine !== false && !ripiego;
    let st, cls, tasti = '';
    if (inCorso) { st = 'Salvataggio in corso'; cls = 'corso'; tasti = '<button type="button" data-azione="annulla">Interrompi</button>'; }
    else if (!m) { st = 'Non salvata'; cls = 'no'; tasti = `<button type="button" class="pri" data-azione="salva">Salva (${mb(l.byte)})</button>`; }
    else if (m.incompleta) { st = 'Salvataggio non completato'; cls = 'parz'; tasti = '<button type="button" class="pri" data-azione="riprendi">Riprendi</button><button type="button" data-azione="elimina">Elimina</button>'; }
    else if (m.versione !== l.versione) { st = `Salvata il ${data(m.data)} · c'è una versione più recente`; cls = 'vecchia'; tasti = '<button type="button" class="pri" data-azione="aggiorna">Aggiorna</button><button type="button" data-azione="elimina">Elimina</button>'; }
    else { st = `Salvata il ${data(m.data)} · ${mb(m.byte)}`; cls = 'si'; tasti = '<button type="button" data-azione="elimina">Elimina</button>'; }
    voce.dataset.stato = cls;
    voce.querySelector('.ol-st').textContent = st;
    voce.querySelector('.ol-tasti').innerHTML = tasti;
    if (!tieniMessaggio && !inCorso) voce.querySelector('.ol-prog').textContent = '';
    voce.querySelectorAll('[data-azione="salva"],[data-azione="aggiorna"],[data-azione="riprendi"]').forEach(b => { b.disabled = !on; });
  }

  lista.addEventListener('click', e => {
    const b = e.target.closest('[data-azione]'); if (!b) return;
    const id = b.closest('[data-id]').dataset.id, l = ELENCHI.find(x => x.lezione === id);
    const a = b.dataset.azione;
    if (a === 'salva' || a === 'aggiorna') salva(l, false);
    else if (a === 'riprendi') salva(l, true);
    else if (a === 'annulla') { const w = lavori.get(id); if (w) w.annullato = true; }
    else if (a === 'elimina') elimina(l);
  });

  let ELENCHI = [];
  async function avvia() {
    let ids;
    try { ids = await (await fetch('/dati/offline/indice.json', {cache: 'no-cache'})).json(); }
    catch (e) { const r = await caches.match('/dati/offline/indice.json'); ids = r ? await r.json() : []; }
    ELENCHI = (await Promise.all(ids.map(async id => {
      const u = '/dati/offline/' + id + '.json';
      try { return await (await fetch(u, {cache: 'no-cache'})).json(); }
      catch (e) { const r = await caches.match(u); return r ? r.json() : null; }
    }))).filter(Boolean);
    if (!ELENCHI.length) { lista.innerHTML = '<p class="ol-avviso">Non riesco a leggere l’elenco delle lezioni. Riapri questa pagina con la connessione.</p>'; return; }
    const LEZ = window.LEZIONI || [], CL = window.CLASSI || [];
    const info = id => LEZ.find(x => x.id === id) || {};
    const gruppi = CL.length ? CL.map(c => ({c, l: ELENCHI.filter(x => info(x.lezione).classe === c.id)})).filter(g => g.l.length) : [{c: {nome: 'Lezioni'}, l: ELENCHI}];
    lista.innerHTML = gruppi.map(g => `<section class="ol-classe"><h2>${esc(g.c.n ? g.c.n + ' · ' + g.c.nome : g.c.nome)}</h2><ul class="ol-lista">${g.l.map(l => {
      const x = info(l.lezione);
      return `<li class="ol-lez" data-id="${esc(l.lezione)}">
        <a class="ol-pic" href="/${esc(x.cartella || 'lezioni/' + l.lezione + '/')}" tabindex="-1" aria-hidden="true">${x.copertina ? `<img src="/${esc(x.copertina)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</a>
        <div class="ol-tx"><h3><a href="/${esc(x.cartella || 'lezioni/' + l.lezione + '/')}">${esc(x.titolo || l.titolo)}</a></h3>
        <p class="ol-st"></p><p class="ol-dim">${mb(l.byte)}${l.video.n ? ` · ${l.video.n} video solo con la connessione` : ''}</p>
        <progress hidden></progress><p class="ol-prog" aria-live="polite"></p><div class="ol-tasti"></div></div></li>`;
    }).join('')}</ul></section>`).join('');
    await Promise.all(ELENCHI.map(l => disegna(lista.querySelector(`[data-id="${l.lezione}"]`), l)));
    linea(); mostraSpazio();
    if (navigator.onLine !== false) salvaBase(ELENCHI);
  }
  avvia().catch(e => { console.error(e); lista.textContent = 'Errore nel caricamento dell’elenco.'; });
})();

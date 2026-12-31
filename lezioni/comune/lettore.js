/* Lettore comune. I due formati di dati conservano i propri componenti multimediali. */
// Indirizzo con cui si è aperta la lezione: i lettori lo riscrivono subito (museo.js propone allora di riprendere).
window.HASH_INIZIALE = location.hash;
window.Lettore = (() => {
  'use strict';
  // La vista LIM (lim.css) vale fin dal primo disegno: senza questa classe l'area delle slide
  // compariva in alto e poi scendeva sotto la barra quando lim.js finiva di caricarsi.
  document.documentElement.classList.add('lim');
  function create({surface, fade, count, current, show, resize, passo}) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, failed, pending, timer;
    let effects = [];
    function dissolve(out) {
      effects.forEach(a => a.cancel());
      effects = [];
      const targets = [surface, document.getElementById('tp'), document.getElementById('qp')];
      for (const el of targets) {
        if (!el) continue;
        effects.push(el.animate([{opacity:out?1:0},{opacity:out?0:1}],
          {duration:out?170:190,easing:'ease-in-out',fill:out?'forwards':'none'}));
      }
    }
    function go(index, instant = false) {
      if (!Number.isInteger(index)) return;
      if (document.fullscreenElement?.classList.contains('fs-host') || document.querySelector?.('.fs-alternativa')) return;
      const n = Math.max(0, Math.min(count - 1, index));
      const from = current();
      if (n === (pending ?? from) && !instant && failed === undefined) return;
      if (from >= 0 && !instant && !reduced.matches && surface.animate) {
        if (pending === undefined) {
          dissolve(true);
          timer = setTimeout(() => {
            const target = pending;
            pending = undefined;
            if (target !== current()) render(target);
            dissolve(false);
          }, 500);
        }
        pending = n;
        // I comandi seguono la destinazione anche durante la pausa tra le slide.
        const back = document.getElementById('uprev') || document.getElementById('prev');
        const forward = document.getElementById('unext') || document.getElementById('next');
        if (back) back.disabled = n === 0;
        if (forward) forward.disabled = n === count - 1;
        return;
      }
      if (pending !== undefined) {
        clearTimeout(timer);
        pending = undefined;
      }
      effects.forEach(a => a.cancel());
      effects = [];
      render(n);
    }
    function render(n) {
      failed = undefined;
      surface.querySelector?.(':scope > .lt-avviso')?.remove();
      // Un errore in una slide non deve bloccare la lezione: si segnala e si può andare avanti.
      try { show(n); } catch (e) {
        failed = n;
        console.error('Slide ' + (n + 1), e);
        if (surface.append) avviso(surface, 'Slide ' + (n + 1) + ' non disponibile. Puoi proseguire con le frecce.');
      }
    }
    // «passo» (facoltativo) permette a una lezione di saltare le sue deviazioni: slide di partenza e verso → slide di arrivo.
    const muovi = verso => { const i = pending ?? failed ?? current(); go(passo ? passo(i, verso) : i + verso); };
    const next = () => muovi(1);
    const prev = () => muovi(-1);
    /* Un riquadro (iframe) che va da solo a schermo intero cambia le misure della finestra: ridisegnare la slide
       lo toglierebbe dalla pagina e lo richiuderebbe. All'uscita si ricompone solo se la finestra è davvero cambiata. */
    let riquadro = '', misure = '', uscita = 0;
    const finestra = () => innerWidth + 'x' + innerHeight;
    function schedule() {
      if (document.fullscreenElement?.tagName === 'IFRAME') { riquadro = riquadro || misure || '-'; return; }
      if (riquadro) {
        clearTimeout(uscita);
        uscita = setTimeout(() => { const uguale = riquadro === finestra(); riquadro = ''; if (!uguale) schedule(); }, 400);
        return;
      }
      misure = finestra();
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (current() < 0 || document.fullscreenElement?.closest('.fs-host') ||
            document.querySelector?.('.lt-modello.fs-alternativa')) return;
        resize();
      });
    }
    addEventListener('resize', schedule);
    document.addEventListener('fullscreenchange', schedule);
    // I caratteri arrivano dopo il primo disegno (anche cambiando lingua): una sola nuova composizione.
    document.fonts?.addEventListener?.('loadingdone', schedule);
    gestures(surface, next, prev);
    return {go, next, prev};
  }

  function gestures(surface, next, prev) {
    const excluded = '.w,.wdg,.fs-host,button,input,textarea,select,a,iframe,video,audio,canvas,[contenteditable],[role=button],#tp,#qp';
    let start, blockClick = false, press = null, dragged = false;
    function cancel() {
      if (start) blockClick = true;
      start = null;
    }
    addEventListener('blur', cancel);
    addEventListener('pointercancel', cancel, true);
    addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) { cancel(); return; }
      blockClick = false; dragged = false;
      press = {id:e.pointerId, x:e.clientX, y:e.clientY};
      start = surface.contains(e.target) && !e.target.closest(excluded)
        ? {id:e.pointerId, x:e.clientX, y:e.clientY, distance:0} : null;
    }, true);
    addEventListener('pointermove', e => {
      if (start?.id === e.pointerId)
        start.distance = Math.max(start.distance, Math.hypot(e.clientX-start.x, e.clientY-start.y));
    }, true);
    addEventListener('pointerup', e => {
      // Un trascinamento (mappa, riepilogo, linea del tempo) non vale come tocco su un tasto.
      if (press?.id === e.pointerId) dragged = Math.hypot(e.clientX-press.x, e.clientY-press.y) > 24;
      press = null;
      if (!start || start.id !== e.pointerId) return;
      const dx = e.clientX-start.x, dy = e.clientY-start.y;
      const distance = Math.max(start.distance, Math.hypot(dx, dy));
      start = null;
      if (distance < 12) return;
      blockClick = true;
      if (!surface.contains(e.target) || e.target.closest(excluded)) return;
      const major = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(major) >= 60 && Math.abs(major) > 1.3 * Math.min(Math.abs(dx), Math.abs(dy)))
        major < 0 ? next() : prev();
    }, true);
    surface.addEventListener('click', e => {
      if (e.detail && (blockClick || dragged && e.target?.closest?.('button,[data-go],a')))
        { e.preventDefault(); e.stopImmediatePropagation(); }
      dragged = false;
    }, true);
  }

  function layout(page, section, ratio, draw, active) {
    if (!active) return draw();
    const items = page.m || [];
    const tile = !page.leaves && !page.rows && !page.cols && !page.lay && !page.mid && !page.bleed &&
      items.every(m => !m.w && !m.x && !m.bg && !m.fill && !m.sc);
    // un'attività accanto alle immagini conta come una figura larga: altrimenti resta schiacciata in una colonna
    const ratios = page.leaves ? page.leaves.map(l => l.ar).concat(page.widget && page.leaves.length ? 1.3 : []) : items.map(m => m.w ? (m.r || 1.45) : ratio(m));
    document.body?.classList.remove('lim-titolo');
    window.componiSlide?.(ratios, tile);
    draw();
    window.copertinaLIM?.(page,section);
    const cover = page.cover || page.sec ? section : null;
    const title = cover?.querySelector?.('.ct h1');
    if (title) {
      if (title.dataset.original === undefined) title.dataset.original = title.style.fontSize;
      title.style.fontSize = title.dataset.original;
      const ct = title.parentElement;
      const limit = Math.max(40,cover.clientHeight * .86 - (ct.offsetHeight - title.offsetHeight));
      const scale = Math.min(1, limit / Math.max(1,title.scrollHeight), title.clientWidth / Math.max(1,title.scrollWidth));
      if (scale < 1) title.style.fontSize = Math.floor(parseFloat(getComputedStyle(title).fontSize)*scale)+'px';
    }
    const host = section.querySelector?.('[data-modello],.wdg.m3w');
    if (host) {
      host.classList.add('lt-modello');
      host.lezione3D = page;
    }
    const expand = document.querySelector?.('#limViews [data-command=model]');
    if (expand) expand.hidden = !host;
    if (page.widget === 'map') espandi(section.querySelector('.wdg'));
    window.allineaSlide?.(section);
  }

  // Griglie a righe e composizioni con gruppi annidati.
  function fitRows(rs, Wd, Ht, g, wt, ch = 0) {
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

  function measure(n, ctx){
    if(typeof n==="number"){ var lf=ctx.leaves[n]; return {a:1/lf.ar, b:lf.c}; }
    var ms=n.c.map(function(c){return measure(c,ctx)}), g=ctx.g, k=ms.length;
    if(n.d==="row"){ var s1=0,s2=0; ms.forEach(function(m){s1+=1/m.a; s2+=m.b/m.a}); var a=1/s1; return {a:a, b:(s2-g*(k-1))*a}; }
    var A=0,B=0; ms.forEach(function(m){A+=m.a; B+=m.b}); return {a:A, b:B+g*(k-1)};
  }
  function place(n, x, y, W, ctx, out){
    if(typeof n==="number"){ var lf=ctx.leaves[n]; var h=W/lf.ar; out[n]={x:x,y:y,w:W,h:h,c:lf.c}; return; }
    var g=ctx.g;
    if(n.d==="row"){ var m=measure(n,ctx), H=m.a*W+m.b; n.c.forEach(function(c){ var mc=measure(c,ctx), w=(H-mc.b)/mc.a; place(c,x,y,w,ctx,out); x+=w+g; }); }
    else { n.c.forEach(function(c){ var mc=measure(c,ctx), h=mc.a*W+mc.b; place(c,x,y,W,ctx,out); y+=h+g; }); }
  }
  function fit(tree, leaves, box, g){
    var ctx={leaves:leaves,g:g}, m=measure(tree,ctx);
    var W=box.w, H=m.a*W+m.b;
    if(H>box.h){ W=(box.h-m.b)/m.a; H=box.h; }
    if(W<10) W=10;
    var out=[]; place(tree, box.x+(box.w-W)/2, box.y+(box.h-H)/2, W, ctx, out);
    return {out:out, w:W, h:m.a*W+m.b};
  }

  /* Immagini e video mancanti: al posto dello spazio vuoto un avviso discreto. */
  function segnaMancante(e) {
    const el = e.target;
    if (el.tagName === 'IMG') {
      if (el.onerror || !el.getAttribute('src') || el.closest('#zoom,.lb,#tp,#qp')) return;
      const box = el.parentNode;
      if (!box || box === document.body) return;
      el.classList.add('lt-manca');
      if (!box.querySelector(':scope > .lt-manca-t')) {
        const t = document.createElement('span'); t.className = 'lt-manca-t'; t.textContent = 'Immagine non disponibile';
        box.append(t);
      }
    } else if (el.tagName === 'VIDEO' || el.tagName === 'SOURCE') {
      const v = el.closest('video');
      if (v && v.parentNode) avviso(v.parentNode, 'Video non disponibile. Controlla la connessione o prosegui con la slide successiva.');
    }
  }
  addEventListener('error', segnaMancante, true);
  addEventListener('load', e => {
    const el = e.target;
    if (el.classList?.contains('lt-manca')) { el.classList.remove('lt-manca'); el.parentNode?.querySelector(':scope > .lt-manca-t')?.remove(); }
  }, true);

  /* Contenuti pesanti (iframe, modelli 3D): partono solo se la slide resta visibile per un attimo.
     Sfogliando in fretta non si avviano caricamenti che verrebbero subito interrotti. */
  function dopo(el, fn, ms = 350) {
    setTimeout(() => { if (el.isConnected && (el.offsetParent !== null || el.getClientRects().length > 0)) fn(); }, ms);
  }
  function esterno(url) {
    try { return new URL(url, location.href).origin !== location.origin; } catch (e) { return false; }
  }
  function avviso(box, testo) {
    if (!box || box.querySelector('.lt-avviso')) return;
    const p = document.createElement('p');
    p.className = 'lt-avviso'; p.setAttribute('role', 'status'); p.textContent = testo;
    box.append(p);
  }
  function iframe(fr, url, ms) {
    dopo(fr, () => {
      if (esterno(url) && navigator.onLine === false) {
        avviso(fr.parentNode, 'Contenuto non disponibile senza connessione.');
        return;
      }
      fr.addEventListener?.('error', () => avviso(fr.parentNode, 'Impossibile aprire il contenuto.'), {once:true});
      fr.src = url;
    }, ms);
  }
  /* Immagini delle lezioni con tutte le slide nella pagina (app.js).
     Si caricano la slide corrente (priorità alta) e le vicine; le immagini delle slide lontane
     vengono rilasciate e ricaricate quando ci si avvicina, così una lezione di 200 slide non tiene
     in memoria centinaia di fotografie. Si toccano solo le immagini fisse delle slide,
     mai quelle dei widget, che possono cambiare da sole. */
  let attesa;
  function vicine(slides, n, src, altre = []) {
    clearTimeout(attesa);
    if (navigator.connection?.saveData) return;
    attesa = setTimeout(() => {
      const urls = new Set();
      for (const page of [slides[n+1], slides[n-1], ...altre.map(i => slides[i])]) {
        if (page?.cover) urls.add(src(page.cover));
        for (const leaf of page?.leaves || []) {
          if (leaf.t === 'img') for (const item of leaf.cl.m) urls.add(src(item.k));
        }
      }
      for (const url of Array.from(urls).slice(0, 6)) {
        if (!url || url.startsWith('data:')) continue;
        const img = new Image();
        img.fetchPriority = 'low';
        img.decoding = 'async';
        img.src = url;
      }
    }, 350);
  }

  // Il caricamento differito riguarda solo le immagini della presentazione.
  function differisci(markup) {
    return markup.replace(/(<img\b[^>]*?)\ssrc=/gi, '$1 data-src=');
  }

  function espandi(box) {
    if (!box || box.querySelector('.wmx,.lt-espandi,.fs,.frfs')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lt-espandi';
    button.title = 'Ingrandisci la mappa';
    button.setAttribute('aria-label', button.title);
    button.textContent = '⤢';
    button.onclick = event => {
      event.stopPropagation();
      window.apriMedia(box);
    };
    box.append(button);
  }

  /* Modelli 3D e pagine 3D.
     - Se il dispositivo non ha WebGL, o il modello non si carica (anche senza rete), al suo posto compare
       una fotografia della stessa slide o di una slide vicina dello stesso capitolo, con «Riprova».
     - Lasciata la slide, dopo RILASCIO ms il modello viene smontato: contesto WebGL perso, iframe chiusi,
       memoria restituita. Tornando sulla slide si ricostruisce. Così una lezione con molti modelli
       non accumula contesti grafici (sui pannelli Android il limite è basso).
     - Uscendo dalla pagina (anche verso la cache del browser) si rilascia tutto. */
  const MODELLI = ['model','m3d','galla3d','volte','solstice','francois','spietro3d','sofia3d'];
  const RILASCIO = 10000;
  const ATTESA = 20000;   // un modello fermo su «Carico…» senza progressi per 20 s lascia il posto alla foto
  const GUASTO = /non riesco a caricare|non (è )?disponibile|non riesce a mostrare/i;
  let webglOk;
  function webgl() {
    if (webglOk === undefined) {
      try {
        const g = document.createElement('canvas');
        const c = g.getContext('webgl2') || g.getContext('webgl');
        webglOk = !!c;
        c?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch (e) { webglOk = false; }
    }
    return webglOk;
  }
  function spegni(f) {
    f.querySelectorAll('canvas').forEach(c => {
      for (const tipo of ['webgl2','webgl']) {
        try { const g = c.getContext(tipo); if (g) { g.getExtension('WEBGL_lose_context')?.loseContext(); break; } } catch (e) {}
      }
    });
    f.querySelectorAll('iframe').forEach(fr => { try { fr.src = 'about:blank'; } catch (e) {} fr.remove(); });
  }

  function widgets(secs, slides, build) {
    const mounted = new Map();
    let attiva = -1;
    const foto = (i, item, f) => {
      if (item.poster || item.f) return {src: item.poster || item.f, alt: item.c || slides[i].h || ''};
      const ch = slides[i].ch;
      for (const j of [i, i - 1, i + 1, i - 2, i + 2]) {
        if (!secs[j] || (j !== i && slides[j]?.ch !== ch)) continue;
        for (const im of secs[j].querySelectorAll('img')) {
          if (f.contains(im) || im.closest('.m.w,.wdg')) continue;
          const src = im.getAttribute('src') || im.dataset.src;
          if (src && !src.startsWith('data:')) return {src, alt: im.alt || slides[j].h || ''};
        }
      }
      return null;
    };
    function ripiego(e, motivo) {
      const f = e.f;
      if (f.querySelector(':scope > .lt-ripiego')) return;
      const p = foto(e.i, e.item, f);
      const box = document.createElement('div');
      box.className = 'lt-ripiego';
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', 'Fotografia al posto del modello 3D');
      if (p) {
        const im = document.createElement('img');
        im.src = p.src; im.alt = p.alt; im.decoding = 'async';
        box.append(im);
      }
      const t = document.createElement('p');
      t.setAttribute('role', 'status');
      t.textContent = motivo + (p ? ' Ecco una fotografia.' : '');
      if (webgl()) {
        const b = document.createElement('button');
        b.type = 'button'; b.textContent = 'Riprova';
        b.onclick = ev => { ev.stopPropagation(); box.remove(); smonta(e); if (attiva === e.i) entra(e); };
        t.append(' ', b);
      }
      box.append(t);
      f.append(box);
      /* modello come sfondo della slide: la foto sta nello spazio che la lezione riserva al modello
         (data-cx, cy, rw, rh), non sotto le altre immagini; a schermo intero occupa tutto */
      e.posa = () => {
        const d = f.dataset;
        if (!box.isConnected) return;
        const rw = Math.min(+d.rw, +d.gw || 1);   // gw (se c'è): lo spazio libero fra le immagini, senza l'allargamento pensato per il modello trasparente
        if (d.cx && d.rw && !f.matches('.fs-host,.fs-alternativa')) Object.assign(box.style, {left: (d.cx - rw / 2) * 100 + '%', top: ((d.cy || .5) - (d.rh || 1) / 2) * 100 + '%', width: rw * 100 + '%', height: (d.rh || 1) * 100 + '%', right: 'auto', bottom: 'auto'});
        else box.removeAttribute('style');
      };
      e.posa();
    }
    function costruisci(e) {
      e.api = build(e.f, e.item);
      e.vuoto = false;
      if (e.modello) {
        e.osserva?.disconnect();
        e.osserva = new MutationObserver(() => {
          e.mosso = Date.now();
          if (!e.vuoto && GUASTO.test(e.f.textContent.replace(/Immagine non disponibile/g, '')) && !e.f.querySelector(':scope > .lt-ripiego')) ripiego(e, 'Il modello 3D non si è caricato.');
        });
        e.osserva.observe(e.f, {childList:true, subtree:true, characterData:true});
      }
    }
    function smonta(e) {
      clearTimeout(e.timer);
      clearInterval(e.sveglia);
      if (e.vuoto) return;
      try { e.api?.leave?.(); } catch (x) {}
      try { e.api?.dispose?.(); } catch (x) {}
      e.osserva?.disconnect();
      spegni(e.f);
      e.f.replaceChildren();
      e.api = null; e.vuoto = true;
    }
    function controllaRete(e) {
      if (navigator.onLine !== false) return;
      setTimeout(() => {
        for (const fr of e.f.querySelectorAll('iframe')) {
          const url = fr.getAttribute('src'); if (!url || url === 'about:blank') continue;
          const manca = () => { if (attiva === e.i) { spegni(e.f); ripiego(e, 'Senza connessione il modello 3D non si può aprire.'); } };
          if (esterno(url) || !window.caches) { manca(); continue; }
          caches.match(new URL(url, location.href).href, {ignoreSearch:true}).then(r => { if (!r) manca(); }, manca);
        }
      }, 400);
    }
    /* rete lenta o interrotta a metà: il visore resta su «Carico…» per sempre. Se il testo non cambia
       (niente percentuale) per ATTESA ms, compare la foto con «Riprova». Le pagine in iframe hanno il loro avviso. */
    function sorveglia(e) {
      clearInterval(e.sveglia);
      e.mosso = Date.now();
      e.sveglia = setInterval(() => {
        const fermo = attiva !== e.i || e.vuoto || e.f.querySelector(':scope > .lt-ripiego, iframe') || !/carico|caricamento/i.test(e.f.innerText || '');
        if (fermo) clearInterval(e.sveglia);
        else if (Date.now() - e.mosso > ATTESA) { clearInterval(e.sveglia); ripiego(e, 'Il modello 3D non si carica.'); }
      }, 2000);
    }
    function entra(e) {
      clearTimeout(e.timer);
      if (e.modello && !webgl()) { ripiego(e, 'Questo dispositivo non mostra i modelli 3D.'); return; }
      if (e.vuoto) costruisci(e);
      e.api?.enter?.();
      if (e.modello) { controllaRete(e); sorveglia(e); }
    }
    // una pagina 3D in un iframe segnala che il modello non si è caricato
    addEventListener('message', ev => {
      if (ev.origin !== location.origin || ev.data?.lezioniArte !== 'modello-errore') return;
      for (const lista of mounted.values()) for (const e of lista) {
        if ([...e.f.querySelectorAll('iframe')].some(fr => fr.contentWindow === ev.source)) ripiego(e, 'Il modello 3D non si è caricato.');
      }
    });
    addEventListener('pagehide', () => { for (const lista of mounted.values()) for (const e of lista) if (e.modello) smonta(e); });
    addEventListener('pageshow', ev => {
      if (!ev.persisted || attiva < 0) return;
      for (const e of mounted.get(attiva) || []) if (e.modello) entra(e);
    });

    return (i, action) => {
      if (action === 'init' && !mounted.has(i)) {
        const entries = [];
        for (const f of secs[i].querySelectorAll('.m.w')) {
          const item = slides[i].m[+f.dataset.k];
          const e = {i, f, item, api: null, vuoto: true, modello: false};
          try {
            e.modello = !item.pending && (MODELLI.includes(item.w) || /sketchfab\.com|matterport\.com/.test(item.src || item.url || ''));
            costruisci(e);
            if (e.modello || f.dataset.modello) {
              e.modello = true;
              f.dataset.modello = f.dataset.modello || item.w;
              f.ridimensiona3D = () => { e.api?.resize?.(); e.posa?.(); };
            }
            if (['mappa','hmap','worldmap','luoghi'].includes(item.w) && !f.classList.contains('mpw')) espandi(f);
          } catch (error) {
            console.error('Widget', i + 1, error);
            if (e.modello) ripiego(e, 'Il modello 3D non si è caricato.');
            else avviso(f, 'Contenuto interattivo non disponibile.');
          }
          entries.push(e);
        }
        mounted.set(i, entries);
      }
      if (action === 'init') return;
      if (action === 'enter') attiva = i;
      else if (action === 'leave' && attiva === i) attiva = -1;
      for (const e of mounted.get(i) || []) {
        try {
          if (action === 'enter') entra(e);
          else if (!e.vuoto) e.api?.[action]?.();
          if (action === 'resize') e.posa?.();
          if (action === 'leave') {
            e.f.querySelectorAll('video,audio').forEach(v => v.pause());
            if (e.modello) { clearTimeout(e.timer); e.timer = setTimeout(() => { if (attiva !== e.i) smonta(e); }, RILASCIO); }
          }
        } catch (error) {
          console.error('Widget', i + 1, error);
          if (e.modello) ripiego(e, 'Il modello 3D non si è caricato.');
          else avviso(e.f, 'Contenuto interattivo non disponibile.');
        }
      }
    };
  }

  const FISSE = '.m.zo > img, img.bgi, .lim-art, .cstrip img';
  function immagini(secs, raggio = 4) {
    const caricate = new Set();
    function carica(im, alta) {
      if (!im.dataset.src) return;
      try { im.fetchPriority = alta ? 'high' : 'low'; } catch (e) {}
      im.loading = 'eager'; im.decoding = 'async';
      im.src = im.dataset.src; im.removeAttribute('data-src');
    }
    return (n, altre = []) => {   // altre: arrivi delle frecce che saltano una deviazione
      (navigator.connection?.saveData ? [n, n + 1, n - 1] : [n, n + 1, n - 1, n + 2]).concat(altre).forEach(j => {
        if (!secs[j]) return;
        secs[j].querySelectorAll('img[data-src]').forEach(im => carica(im, j === n));
        if (j === n) secs[j].querySelectorAll(FISSE).forEach(im => { im.fetchPriority = 'high'; });
        caricate.add(j);
      });
      caricate.forEach(j => {
        if (Math.abs(j - n) <= raggio || altre.includes(j)) return;
        caricate.delete(j);
        secs[j].querySelectorAll(FISSE).forEach(im => {
          const s = im.getAttribute('src');
          if (s && !s.startsWith('data:')) { im.dataset.src = s; im.removeAttribute('src'); }
        });
      });
    };
  }
  return {create, layout, fitRows, measure, fit, dopo, iframe, avviso, immagini, differisci, widgets, vicine};
})();

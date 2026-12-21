/* Lettore comune. I due formati di dati conservano i propri componenti multimediali. */
window.Lettore = (() => {
  'use strict';
  // La vista LIM (lim.css) vale fin dal primo disegno: senza questa classe l'area delle slide
  // compariva in alto e poi scendeva sotto la barra quando lim.js finiva di caricarsi.
  document.documentElement.classList.add('lim');
  function create({surface, fade, count, current, show, resize}) {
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
    const next = () => go((pending ?? failed ?? current()) + 1);
    const prev = () => go((pending ?? failed ?? current()) - 1);
    function schedule() {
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
    const ratios = page.leaves ? page.leaves.map(l => l.ar) : items.map(m => m.w ? (m.r || 1.45) : ratio(m));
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
  function vicine(slides, n, src) {
    clearTimeout(attesa);
    if (navigator.connection?.saveData) return;
    attesa = setTimeout(() => {
      const urls = new Set();
      for (const page of [slides[n+1], slides[n-1]]) {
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
    button.textContent = '?';
    button.onclick = event => {
      event.stopPropagation();
      window.apriMedia(box);
    };
    box.append(button);
  }

  function widgets(secs, slides, build) {
    const mounted = new Map();
    return (i, action) => {
      if (action === 'init' && !mounted.has(i)) {
        const entries = [];
        for (const f of secs[i].querySelectorAll('.m.w')) {
          try {
            const item = slides[i].m[+f.dataset.k];
            const api = build(f, item);
            entries.push([f, api]);
            if (!item.pending && (['model','m3d','galla3d','volte','solstice'].includes(item.w) ||
                /sketchfab\.com|matterport\.com/.test(item.src || item.url || ''))) {
              f.dataset.modello = item.w;
              f.ridimensiona3D = () => api?.resize?.();
            }
            if (['mappa','hmap','worldmap','luoghi'].includes(item.w) && !f.classList.contains('mpw')) espandi(f);
          } catch (error) {
            console.error('Widget', i + 1, error);
            avviso(f, 'Contenuto interattivo non disponibile.');
          }
        }
        mounted.set(i, entries);
      }
      if (action === 'init') return;
      for (const [f, api] of mounted.get(i) || []) {
        try {
          api?.[action]?.();
          if (action === 'leave') f.querySelectorAll('video,audio').forEach(v => v.pause());
        } catch (error) {
          console.error('Widget', i + 1, error);
          avviso(f, 'Contenuto interattivo non disponibile.');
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
    return n => {
      (navigator.connection?.saveData ? [n, n + 1, n - 1] : [n, n + 1, n - 1, n + 2]).forEach(j => {
        if (!secs[j]) return;
        secs[j].querySelectorAll('img[data-src]').forEach(im => carica(im, j === n));
        if (j === n) secs[j].querySelectorAll(FISSE).forEach(im => { im.fetchPriority = 'high'; });
        caricate.add(j);
      });
      caricate.forEach(j => {
        if (Math.abs(j - n) <= raggio) return;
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

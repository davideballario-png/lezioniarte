/* Visita da museo, comune a tutte le presentazioni (motore app.js con #deck e motore LESSON con #stage).
   - «Solo opera» (tasto O o cornice nella barra destra): nasconde ogni comando, didascalie e testo.
     Un tocco mostra per qualche secondo «Esci da Solo opera»; Esc o O escono.
   - Comandi che si ritirano: dopo qualche secondo senza tocchi i comandi svaniscono e tornano al primo
     tocco, movimento del mouse o tasto. Restano visibili con indice, ingrandimento, video, iframe e modelli 3D.
   - Ingrandimento fluido: rotella, due dita, trascinamento, tasti + − 0 e frecce; «Ripristina» torna all'intero.
     Il tocco singolo continua a ingrandire e a richiudere il dettaglio come prima.
   - Tastiera: Inizio/Fine, numero + Invio, I indice, F schermo intero, O solo opera, Backspace torna indietro.
   - Posizione: nome del capitolo accanto al contatore, tacche dei capitoli sulla barra di avanzamento,
     slide corrente evidenziata nell'indice e intervallo di slide di ogni capitolo.
   - Ritorno: «Torna alla slide N» dopo un salto, «Riprendi dalla slide N» all'apertura senza indirizzo
     di slide. Il punto è salvato per lezione e, se la lezione è aperta per una classe, per quella classe.
   - Lezione personalizzata: con ?percorso= carica percorso.js, che segue la sequenza preparata in /prepara/. */
(() => {
  'use strict';
  const d = document, html = d.documentElement, $ = id => d.getElementById(id);
  const lezione = (location.pathname.match(/\/lezioni\/([a-z-]+)\//) || [])[1];
  if (!lezione || window.Museo) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ferma = el => { for (const t of ['click','pointerdown','pointerup','touchstart','touchend','mousedown','mouseup']) el.addEventListener(t, e => e.stopPropagation()); };

  function motore() {
    const L = window.LESSON, A = window.LEZ;
    if (L && A && L.slides && $('ucnt')) {
      const S = L.slides;
      return {classico:true, n:S.length, numero:i => A.numero ? A.numero(i + 1) : String(i + 1), quota:i => A.quota ? A.quota(i) : i / (S.length - 1) * 100, cur:() => A.cur(), go:i => A.go(i), ch:i => S[i]?.ch,
        capitolo:i => { const c = L.chapters?.[S[i]?.ch]; return c ? String(c.t?.it ?? c.t ?? '') : ''; },
        contatore:$('ucnt'), indice:$('uidx'), indiceIn:$('uidxin'),
        zoomAperto:() => !!$('zoom')?.classList.contains('on'), indiceAperto:() => !$('uidx').hidden};
    }
    // S e CH sono dichiarati con const in data.js: visibili per nome, non come proprietà di window.
    const DS = typeof S !== 'undefined' ? S : null, DC = typeof CH !== 'undefined' ? CH : null;
    const cnt = $('cnt');
    if (!Array.isArray(DS) || !DC || !window.goSlide || !cnt || !$('idx')) return null;
    const N = window.NUMERI_SLIDE;   // solo nelle lezioni con deviazioni (preistoria/app.js)
    return {classico:false, n:DS.length, numero:i => N ? N.numero(i + 1) : String(i + 1), quota:i => N ? N.quota(i) : i / (DS.length - 1) * 100, go:i => window.goSlide(i), ch:i => DS[i]?.ch,
      cur:() => Math.max(0, (parseInt(cnt.textContent, 10) || 1) - 1),
      capitolo:i => String(DC[DS[i]?.ch] ?? ''), contatore:cnt, indice:$('idx'), indiceIn:$('idxin'),
      zoomAperto:() => !!$('zoom') && !$('zoom').hidden, indiceAperto:() => !$('idx').hidden};
  }

  function avvia(M) {
    window.Museo = {};
    /* ---------- avviso discreto in alto al centro, sopra la fascia dei comandi ---------- */
    const box = d.createElement('div');
    box.id = 'museoAvviso'; box.hidden = true; box.setAttribute('role','status');
    const azione = d.createElement('button'); azione.type = 'button'; azione.className = 'museo-azione';
    const chiudi = d.createElement('button'); chiudi.type = 'button'; chiudi.className = 'museo-chiudi';
    chiudi.setAttribute('aria-label','Chiudi avviso'); chiudi.textContent = '×';
    box.append(azione, chiudi); ferma(box); d.body.append(box);
    let tempoAvviso, fare = null;
    function avviso(testo, fn, ms = 8000) {
      azione.textContent = testo; fare = fn; box.hidden = false;
      clearTimeout(tempoAvviso); tempoAvviso = setTimeout(nascondiAvviso, ms);
    }
    function nascondiAvviso() { box.hidden = true; fare = null; }
    azione.addEventListener('click', () => { const fn = fare; nascondiAvviso(); fn?.(); });
    chiudi.addEventListener('click', nascondiAvviso);

    /* ---------- capitoli e posizione ---------- */
    const inizi = [];
    for (let i = 0; i < M.n; i++) if (i === 0 || M.ch(i) !== M.ch(i - 1)) inizi.push(i);
    const cap = d.createElement('span'); cap.id = 'museoCap';
    M.contatore.before(cap);
    if (M.n > 1 && inizi.length > 1) {
      const tacche = d.createElement('div'); tacche.id = 'museoTacche'; tacche.setAttribute('aria-hidden','true');
      for (const i of inizi.slice(1)) { const t = d.createElement('i'); t.style.left = M.quota(i) + '%'; tacche.append(t); }
      d.body.append(tacche);
    }
    const trova = scritto => { const c = scritto.replace(/^0+/, ''); for (let i = 0; i < M.n; i++) if (M.numero(i) === c) return i; return -1; };
    const etichetta = i => 'slide ' + M.numero(i) + (M.capitolo(i) ? ' · ' + M.capitolo(i) : '');

    /* ---------- punto raggiunto: per lezione e, se c'è, per classe (docente e studenti separati) ---------- */
    const ARTE = window.ARTE;
    let gruppo = '', studente = false;
    try { studente = !!ARTE && ARTE.inVisita(); gruppo = !ARTE ? '' : studente ? ARTE.gruppoVisita() : ARTE.daIndirizzo().gruppo; } catch (e) {}
    const chiave = 'arte-vista' + (gruppo ? (studente ? '-studente-' : '-') + gruppo : '');
    const versione = window.VERSIONE_SLIDE || 1;
    const leggi = () => { try { return JSON.parse(localStorage.getItem(chiave)) || {}; } catch (e) { return {}; } };
    let salva;
    function memorizza(i) {
      clearTimeout(salva);
      salva = setTimeout(() => {
        try { const t = leggi(); t[lezione] = {n:i + 1, r:versione}; localStorage.setItem(chiave, JSON.stringify(t)); } catch (e) {}
      }, 300);
    }

    /* ---------- cambi di slide ---------- */
    // Solo i salti voluti (indice, numero, Inizio/Fine, collegamenti) propongono di tornare indietro:
    // le frecce premute in fretta arrivano al lettore come un unico salto.
    let ultima = M.cur(), precedente = null, ritorno = false, salto = false;
    const vai = i => { salto = true; M.go(i); };
    M.indice.addEventListener('click', e => { if (e.target.closest?.('[data-go]')) salto = true; }, true);
    addEventListener('hashchange', () => { salto = !window.RICHIAMO_IN_CORSO; });  // i richiami hanno già il loro tasto per tornare
    function aggiorna() {
      const i = M.cur();
      cap.textContent = M.capitolo(i);
      cap.title = M.capitolo(i);
      M.contatore.title = 'Slide ' + (M.contatore.dataset.n || M.contatore.textContent).replace(' / ', ' di ') + (M.capitolo(i) ? ', capitolo «' + M.capitolo(i) + '»' : '');
      if (i === ultima) return;
      if (salto && Math.abs(i - ultima) > 1) {
        precedente = ultima;
        if (!ritorno && !solo) avviso('↩ Torna alla ' + etichetta(precedente), () => torna());
      } else if (!box.hidden && fare && azione.textContent.startsWith('↩')) nascondiAvviso();
      ritorno = false; salto = false;
      ultima = i;
      memorizza(i);
      if (indiceVisto) segnaIndice(false);
    }
    function torna() { if (precedente == null) return; ritorno = true; M.go(precedente); }
    new MutationObserver(aggiorna).observe(M.contatore, {childList:true, characterData:true, subtree:true});
    addEventListener('pagehide', () => { clearTimeout(salva); try { const t = leggi(); t[lezione] = {n:M.cur() + 1, r:versione}; localStorage.setItem(chiave, JSON.stringify(t)); } catch (e) {} });
    aggiorna();
    // All'apertura senza numero di slide si propone il punto lasciato l'ultima volta.
    const inizio = window.HASH_INIZIALE ?? location.hash;
    const percorso = /[?&]percorso=/.test(location.search);  // lezione personalizzata: niente «Riprendi»
    if (!percorso && !/^#(?:slide-)?[1-9]\d*$/.test(inizio)) {
      const v = leggi()[lezione];
      if (v && v.r === versione && v.n > 1 && v.n <= M.n && v.n - 1 !== M.cur())
        setTimeout(() => avviso('Riprendi dalla ' + etichetta(v.n - 1), () => { ritorno = true; M.go(v.n - 1); }, 12000), 600);
    } else memorizza(M.cur());

    /* ---------- indice: slide corrente, intervalli dei capitoli, tasti ---------- */
    let indiceVisto = false;
    function segnaIndice(scorri) {
      const c = M.cur();
      M.indiceIn?.querySelectorAll('[data-go]').forEach(b => {
        const qui = +b.dataset.go === c;
        b.classList.toggle('museo-qui', qui);
        if (qui) b.setAttribute('aria-current','true'); else b.removeAttribute('aria-current');
      });
      if (scorri) M.indiceIn?.querySelector('.museo-qui')?.scrollIntoView({block:'center'});
    }
    function preparaIndice() {
      if (!M.indiceIn) return;
      M.indiceIn.querySelectorAll('h3:not([data-museo])').forEach(h => {
        h.dataset.museo = '1';
        const g = h.nextElementSibling, nn = g ? [...g.querySelectorAll('[data-go]')].map(b => +b.dataset.go + 1) : [];
        if (!nn.length) return;
        const s = d.createElement('small'); s.className = 'museo-int';
        s.textContent = nn.length === 1 ? 'slide ' + M.numero(nn[0] - 1) : 'slide ' + M.numero(Math.min(...nn) - 1) + '–' + M.numero(Math.max(...nn) - 1);
        h.append(s);
      });
      M.indiceIn.querySelectorAll('img:not([decoding])').forEach(im => { im.decoding = 'async'; });
      if (!M.indice.querySelector('.museo-tasti')) {
        const p = d.createElement('p'); p.className = 'museo-tasti';
        p.textContent = 'Tastiera: ← → sfoglia · Inizio e Fine · numero + Invio per andare a una slide · Backspace torna alla slide di prima · ' +
          'T testo · I indice · O solo opera · F schermo intero · nell’ingrandimento + − 0 e frecce';
        M.indice.append(p);
      }
    }
    new MutationObserver(() => {
      if (!M.indiceAperto()) { indiceVisto = false; return; }
      indiceVisto = true; preparaIndice(); segnaIndice(!M.classico);
    }).observe(M.indice, {attributes:true, attributeFilter:['hidden']});

    /* ---------- Solo opera ---------- */
    let solo = false, testoPrima = false;
    const views = $('limViews');
    let tastoSolo = null;
    if (views) {
      tastoSolo = d.createElement('button');
      tastoSolo.type = 'button'; tastoSolo.dataset.command = 'solo';
      tastoSolo.title = 'Solo opera (O)'; tastoSolo.setAttribute('aria-label', tastoSolo.title); tastoSolo.setAttribute('aria-pressed','false');
      tastoSolo.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4h18v16H3zM7 8h10v8H7z"/></svg>';
      tastoSolo.addEventListener('click', () => impostaSolo(!solo));
      const cubo = views.querySelector('[data-command=model]');
      views.insertBefore(tastoSolo, cubo || null);
    }
    const testo = () => d.querySelector('#limViews [data-command=text]');
    function impostaSolo(on) {
      if (on === solo) return;
      solo = on;
      if (on) {
        testoPrima = testo()?.getAttribute('aria-pressed') === 'true';
        if (testoPrima) testo().click();
        nascondiAvviso();
      }
      html.classList.toggle('museo-solo', on);
      html.classList.remove('museo-quiete');
      tastoSolo?.setAttribute('aria-pressed', String(on));
      if (!on) {
        nascondiAvviso();
        if (testoPrima && testo()?.getAttribute('aria-pressed') !== 'true') testo()?.click();
        sveglia();
      } else avviso('Esci da Solo opera', () => impostaSolo(false), 3000);
    }
    window.Museo.solo = impostaSolo;
    // In Solo opera un tocco senza trascinamento mostra per poco il modo di uscire.
    let tocco = null;
    addEventListener('pointerdown', e => { tocco = solo ? {x:e.clientX, y:e.clientY} : null; }, true);
    addEventListener('pointerup', e => {
      if (!solo || !tocco || box.contains(e.target)) return;
      if (Math.hypot(e.clientX - tocco.x, e.clientY - tocco.y) < 12) avviso('Esci da Solo opera', () => impostaSolo(false), 4000);
      tocco = null;
    }, true);

    /* ---------- comandi che si ritirano durante l'osservazione ---------- */
    const CONTROLLI = '#limViews,#limHome,.homel,.right:has(#idxb),.u-right,#lib,#book,#provatu,#labb,.fsk';
    let quieteT;
    const interattiva = () => !!d.querySelector('#deck .slide.on :is(iframe,video,.lt-modello), #stage :is(iframe,video,.lt-modello), .fs-host, .fs-alternativa');
    function quiete() {
      const f = d.activeElement;
      if (solo || M.zoomAperto() || M.indiceAperto() || interattiva() || !box.hidden ||
          (f && f !== d.body && f.closest?.(CONTROLLI) && f.matches(':focus-visible')) ||
          d.querySelector(':is(' + CONTROLLI + '):hover')) { quieteT = setTimeout(quiete, 4000); return; }
      html.classList.add('museo-quiete');
    }
    function sveglia() {
      html.classList.remove('museo-quiete');
      clearTimeout(quieteT); quieteT = setTimeout(quiete, 4500);
    }
    let mx = -1, my = -1;
    addEventListener('pointerdown', sveglia, true);
    addEventListener('keydown', sveglia, true);
    addEventListener('wheel', sveglia, {capture:true, passive:true});
    addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) < 6) return;
      mx = e.clientX; my = e.clientY; sveglia();
    }, true);
    sveglia();

    /* ---------- ingrandimento fluido ---------- */
    const zoom = $('zoom');
    const MAX = 6;
    let st = {z:1, tx:0, ty:0};
    const parti = () => M.classico ? {box:zoom?.querySelector('.zi'), layer:zoom?.querySelector('.zw')} : {box:$('zim'), layer:$('zin')};
    const stato = () => M.classico ? (window.zState && window.zState.layout ? window.zState : null) : st;
    function geo(p) {
      const W = p.box.clientWidth, H = p.box.clientHeight;
      if (!M.classico) return {bx:0, by:0, bw:W, bh:H, W, H};
      const s = window.zState;
      return {bx:s.bx, by:s.by, bw:s.bw, bh:s.bh, W, H};
    }
    function limita(s, g) {
      if (!(s.z > 1.001)) { s.z = 1; s.tx = 0; s.ty = 0; return; }
      s.z = Math.min(MAX, s.z);
      const sw = g.bw * s.z, sh = g.bh * s.z;
      const [lx, hx] = sw > g.W ? [g.W - sw - g.bx, -g.bx] : [(g.W - sw) / 2 - g.bx, (g.W - sw) / 2 - g.bx];
      const [ly, hy] = sh > g.H ? [g.H - sh - g.by, -g.by] : [(g.H - sh) / 2 - g.by, (g.H - sh) / 2 - g.by];
      s.tx = Math.min(hx, Math.max(lx, s.tx)); s.ty = Math.min(hy, Math.max(ly, s.ty));
    }
    const ripristina = d.createElement('button');
    ripristina.type = 'button'; ripristina.id = 'museoRipristina'; ripristina.hidden = true;
    ripristina.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>Ripristina';
    ripristina.title = 'Torna all’immagine intera (0)';
    ferma(ripristina); d.body.append(ripristina);
    let scrivo = false;
    function applica(p, s, anima) {
      if (!p.layer) return;
      scrivo = true;
      p.layer.style.transition = anima && !reduced.matches ? '' : 'none';
      if (M.classico) {
        p.layer.style.transform = 'translate(' + s.tx + 'px,' + s.ty + 'px) scale(' + s.z + ')';
        p.layer.querySelectorAll('.pt').forEach(x => { x.style.transform = 'scale(' + (1 / s.z) + ')'; });
      } else if (s.z === 1) {
        p.layer.style.transform = ''; p.layer.style.transformOrigin = '';
        p.layer.classList.remove('mag'); zoom.classList.remove('mg');
      } else {
        p.layer.style.transformOrigin = '0 0';
        p.layer.style.transform = 'translate(' + s.tx + 'px,' + s.ty + 'px) scale(' + s.z + ')';
        p.layer.classList.add('mag'); zoom.classList.add('mg');
      }
      scrivo = false;
      ripristina.hidden = !(s.z > 1.001);
    }
    function intorno(p, s, cx, cy, z) {
      const r = p.box.getBoundingClientRect(), k = r.width / (p.box.clientWidth || 1) || 1, g = geo(p);
      const lx = (cx - r.left) / k, ly = (cy - r.top) / k;
      z = Math.max(1, Math.min(MAX, z));
      const u = (lx - g.bx - s.tx) / s.z, v = (ly - g.by - s.ty) / s.z;
      s.tx = lx - g.bx - u * z; s.ty = ly - g.by - v * z; s.z = z;
      limita(s, g);
    }
    function centro(p) { const r = p.box.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
    function azzera() { const p = parti(), s = stato(); if (!p.box || !s) return; s.z = 1; s.tx = 0; s.ty = 0; applica(p, s, true); }
    ripristina.addEventListener('click', azzera);
    if (zoom) {
      // Apertura, chiusura e scelta di un punto numerato: il lettore riporta l'immagine intera.
      new MutationObserver(() => {
        if (!M.zoomAperto()) { ripristina.hidden = true; st = {z:1, tx:0, ty:0}; return; }
        const h = zoom.querySelector('.zhint,.hint');
        if (h && !h.dataset.museo) { h.dataset.museo = '1'; h.textContent = 'Tocca o pizzica per ingrandire, trascina per spostare.'; }
        const s = stato(); ripristina.hidden = !(s && s.z > 1.001);
      }).observe(zoom, {attributes:true, attributeFilter:['hidden','class'], childList:true});
      if (!M.classico && $('zin')) {
        const zin = $('zin');
        new MutationObserver(() => {
          if (scrivo) return;
          const t = zin.style.transform;
          if (!t) { st = {z:1, tx:0, ty:0}; ripristina.hidden = true; return; }
          // Tocco singolo del lettore: scala attorno al punto toccato, convertita in spostamento.
          const m = /^scale\(([\d.]+)\)$/.exec(t), o = /^([\d.]+)% ([\d.]+)%$/.exec(zin.style.transformOrigin);
          if (!m) return;
          const z = +m[1], W = $('zim').clientWidth, H = $('zim').clientHeight;
          const ox = o ? +o[1] / 100 * W : W / 2, oy = o ? +o[2] / 100 * H : H / 2;
          st = {z, tx:ox * (1 - z), ty:oy * (1 - z)};
          limita(st, geo(parti())); applica(parti(), st, true);
        }).observe(zin, {attributes:true, attributeFilter:['style']});
      }
      const punti = new Map();
      let gesto = null, mosso = false;
      const dentro = e => { const p = parti(); return M.zoomAperto() && p.box && p.box.contains(e.target) ? p : null; };
      d.addEventListener('pointerdown', e => {
        const p = dentro(e), s = p && stato(); if (!s) return;
        punti.set(e.pointerId, {x:e.clientX, y:e.clientY});
        if (punti.size === 1) mosso = false;
        if (punti.size === 2) {
          const [a, b] = [...punti.values()];
          gesto = {tipo:'pizzico', d0:Math.hypot(a.x - b.x, a.y - b.y) || 1, z0:s.z, tx0:s.tx, ty0:s.ty, mx:(a.x + b.x) / 2, my:(a.y + b.y) / 2};
          mosso = true; e.stopPropagation();
        } else if (punti.size === 1 && !M.classico && !e.target.closest('.hs')) {
          gesto = {tipo:'sposta', x:e.clientX, y:e.clientY, tx0:s.tx, ty0:s.ty, via:false};
        }
      }, true);
      d.addEventListener('pointermove', e => {
        const p = parti();
        if (!punti.has(e.pointerId)) { if (!M.classico && p.box && p.box.contains(e.target)) e.stopPropagation(); return; }
        punti.set(e.pointerId, {x:e.clientX, y:e.clientY});
        const s = stato(); if (!s || !p.box) return;
        if (gesto?.tipo === 'pizzico' && punti.size >= 2) {
          e.stopPropagation();
          const [a, b] = [...punti.values()];
          const z = Math.max(1, Math.min(MAX, gesto.z0 * Math.hypot(a.x - b.x, a.y - b.y) / gesto.d0));
          s.z = gesto.z0; s.tx = gesto.tx0; s.ty = gesto.ty0;
          intorno(p, s, gesto.mx, gesto.my, z);
          const k = p.box.getBoundingClientRect().width / (p.box.clientWidth || 1) || 1;
          s.tx += ((a.x + b.x) / 2 - gesto.mx) / k; s.ty += ((a.y + b.y) / 2 - gesto.my) / k;
          limita(s, geo(p)); applica(p, s, false);
        } else if (gesto?.tipo === 'sposta') {
          if (!M.classico) e.stopPropagation();
          const dx = e.clientX - gesto.x, dy = e.clientY - gesto.y;
          if (!gesto.via && Math.hypot(dx, dy) > 6 && s.z > 1.001) { gesto.via = true; mosso = true; }
          if (!gesto.via) return;
          const k = p.box.getBoundingClientRect().width / (p.box.clientWidth || 1) || 1;
          s.tx = gesto.tx0 + dx / k; s.ty = gesto.ty0 + dy / k;
          limita(s, geo(p)); applica(p, s, false);
        }
      }, true);
      const su = e => {
        if (!punti.has(e.pointerId)) return;
        punti.delete(e.pointerId);
        if (gesto?.tipo === 'pizzico') {
          e.stopPropagation();
          if (!punti.size) { gesto = null; const p = parti(); if (p.layer) p.layer.style.transition = ''; }
        } else if (!punti.size) gesto = null;
      };
      d.addEventListener('pointerup', su, true);
      d.addEventListener('pointercancel', su, true);
      // Dopo un trascinamento o un pizzico il clic finale non deve ingrandire o richiudere.
      d.addEventListener('click', e => {
        if (mosso && dentro(e)) { e.stopImmediatePropagation(); e.preventDefault(); }
        mosso = false;
      }, true);
      d.addEventListener('wheel', e => {
        const p = dentro(e), s = p && stato(); if (!s) return;
        e.preventDefault(); e.stopPropagation();
        const passo = e.deltaMode === 1 ? .06 : e.deltaMode === 2 ? .5 : .0016;
        intorno(p, s, e.clientX, e.clientY, s.z * Math.exp(-e.deltaY * passo));
        applica(p, s, false);
      }, {capture:true, passive:false});
    }

    /* ---------- tastiera ---------- */
    let cifre = '', cifreT;
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target?.closest?.('input,textarea,select,[contenteditable]')) return;
      const k = e.key;
      if (M.zoomAperto()) {
        const p = parti(), s = stato(); if (!p.box || !s) return;
        const [cx, cy] = centro(p);
        if (k === '+' || k === '=') intorno(p, s, cx, cy, s.z * 1.5);
        else if (k === '-' || k === '_') intorno(p, s, cx, cy, s.z / 1.5);
        else if (k === '0') { s.z = 1; limita(s, geo(p)); }
        else if (s.z > 1.001 && k.startsWith('Arrow')) {
          const passo = 80;
          s.tx += k === 'ArrowLeft' ? passo : k === 'ArrowRight' ? -passo : 0;
          s.ty += k === 'ArrowUp' ? passo : k === 'ArrowDown' ? -passo : 0;
          limita(s, geo(p));
        } else return;
        e.preventDefault(); applica(p, s, true);
        return;
      }
      if (M.indiceAperto()) {
        if ((k === 'i' || k === 'I') && !M.classico) { e.preventDefault(); $('idxb')?.click(); }
        return;
      }
      if (/^[0-9]$/.test(k) || (cifre && /^[.,]$/.test(k))) {
        cifre = (cifre + k.replace(',', '.')).slice(-5); clearTimeout(cifreT);
        cifreT = setTimeout(() => { cifre = ''; if (azione.textContent.startsWith('Vai')) nascondiAvviso(); }, 2500);
        const i = trova(cifre);
        if (i >= 0) avviso('Vai alla slide ' + cifre + ' (Invio)', () => { cifre = ''; vai(i); }, 2500);
        return;
      }
      if (k === 'Enter' && cifre) {
        const i = trova(cifre); cifre = ''; e.preventDefault();
        if (i >= 0) { nascondiAvviso(); vai(i); }
        return;
      }
      if (k === 'o' || k === 'O') { e.preventDefault(); impostaSolo(!solo); }
      else if (k === 'Escape' && solo) { impostaSolo(false); }
      else if (k === 'i' || k === 'I') { e.preventDefault(); $('idxb')?.click(); }
      else if (k === 'f' || k === 'F') { e.preventDefault(); (d.querySelector('#limViews [data-command=full]') || $('fsb'))?.click(); }
      else if (k === 'Backspace' && precedente != null) { e.preventDefault(); torna(); }
      else if (k === 'Home' || k === 'End') { if (M.classico) salto = true; else { e.preventDefault(); vai(k === 'Home' ? 0 : M.n - 1); } }
    });

    /* ---------- lezione personalizzata (/prepara/): percorso.js solo quando serve ---------- */
    window.Museo.M = M; window.Museo.avviso = avviso;
    if (percorso) { const s = d.createElement('script'); s.src = '/lezioni/comune/percorso.js?v=f8896fcd'; d.head.append(s); }
    if (/[?&](?:guida|galleria)=/.test(location.search)) { const s = d.createElement('script'); s.src = '/lezioni/comune/guida.js?v=cd90ad3d'; d.head.append(s); }  // guida dal vivo, ritorno alla galleria
    /* ---------- doppio schermo: la finestra «Regia» (/regia/) chiama sul canale, solo allora si carica regia.js ---------- */
    if (window.BroadcastChannel && !(ARTE && ARTE.studente())) { const c = new BroadcastChannel('arte-regia'); c.onmessage = e => { if (e.data?.t !== 'ciao') return; c.close(); const s = d.createElement('script'); s.src = '/lezioni/comune/regia.js?v=454550d7'; d.head.append(s); }; }
    /* ---------- interfaccia delle slide: menu AM / Kora accanto all'indice; kora.js solo con Kora ---------- */
    if (ARTE?.interfaccia && !ARTE.inVisita()) {
      const quale = ARTE.interfaccia(), im = d.createElement('div');
      im.id = 'interfacciaMenu';
      im.innerHTML = '<button type="button" aria-haspopup="true" aria-expanded="false" title="Cambia interfaccia" aria-label="Interfaccia: ' + (quale === 'kora' ? 'Kora' : 'AM') + '. Cambia"><span translate="no">' + (quale === 'kora' ? 'Kora' : 'AM') + '</span><svg aria-hidden="true" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4"/></svg></button>' +
        '<div hidden><button type="button" data-i="am" aria-pressed="' + (quale === 'am') + '"><b translate="no">AM</b><span>Il sito di sempre</span></button><button type="button" data-i="kora" aria-pressed="' + (quale === 'kora') + '"><b translate="no">Kora</b><span>Prima si fa, poi si guarda</span></button></div>';
      const tasto = im.firstChild, voci = im.lastChild, apri = si => { voci.hidden = !si; tasto.setAttribute('aria-expanded', String(si)); };
      ferma(im); $('idxb').before(im);
      tasto.onclick = () => apri(voci.hidden);
      voci.onclick = e => {
        const i = e.target.closest('button')?.dataset.i; if (!i) return;
        if (i === quale) { apri(false); return; }
        ARTE.impostaInterfaccia(i);
        try { if (i === 'kora') sessionStorage.setItem('arte-kora-apri', '1'); } catch (x) {}  // si comincia dal percorso della tappa
        location.reload();
      };
      addEventListener('pointerdown', e => { if (!voci.hidden && !im.contains(e.target)) apri(false); }, true);
      addEventListener('keydown', e => { if (e.key === 'Escape' && !voci.hidden) { e.stopImmediatePropagation(); apri(false); tasto.focus(); } }, true);
      if (quale === 'kora') { const s = d.createElement('script'); s.src = '/lezioni/comune/kora.js?v=a967979f'; d.head.append(s); }
    }
    /* ---------- fonti e crediti (/dati/fonti.json): tasto «Fonti» solo nelle slide di opere documentate ---------- */
    { const s = d.createElement('script'); s.src = '/lezioni/comune/titoli.js?v=4eafce82'; d.head.append(s); }  // titoli a due voci
    const sf = d.createElement('script'); sf.src = '/fonti/fonti.js?v=031f10b1';
    sf.onload = () => window.Fonti?.lezione(M, lezione); d.head.append(sf);
  }

  let tentativi = 0;
  function prova() {
    const M = motore();
    if (M) return avvia(M);
    if (++tentativi < 40) setTimeout(prova, 100);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', prova); else prova();
})();

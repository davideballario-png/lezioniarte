/* Confronta opere: strumento di analisi visiva dello Studio (#confronto).
   Indirizzo condivisibile: #confronto/<lezioneA>/<slideA>/<immagineA>/<lezioneB>/<slideB>/<immagineB>?vista=oriz|vert|sovr|cursore&sinc=1&scala=1
   (il vecchio #confronto/<lezione>/<slide>/<immagine> continua a funzionare).
   - Scelta delle opere con miniature e ricerca; affiancamento orizzontale o verticale, sovrapposizione con
     trasparenza, cursore scorrevole; scambio delle opere; zoom e spostamento indipendenti o sincronizzati.
   - Scala reale relativa solo per opere con «dimensioni» e «scala» (foto verificata dell'opera intera) in /dati/catalogo.json.
   - Annotazioni su un livello separato (canvas): mano libera, linea, freccia, cerchio, punto; colore, spessore,
     gomma, annulla e ripristina, nascondi. I segni sono salvati nelle coordinate dell'opera, quindi seguono
     zoom, spostamento e scambio. Le immagini originali non vengono mai modificate.
   - Esportazione PNG del confronto annotato; le immagini di altri siti che non lo consentono restano escluse
     con un avviso. */
window.Confronto = (() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, ' ').toLowerCase();
  const ico = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const I = {
    oriz:'M3 5h8v14H3zM13 5h8v14h-8z', vert:'M4 3h16v8H4zM4 13h16v8H4z', sovr:'M3 7h12v12H3zM9 3h12v12', cursore:'M3 5h18v14H3zM12 2v20M9 12l-2 0M15 12h2',
    scambia:'M4 8h14l-4-4M20 16H6l4 4', sposta:'M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3',
    penna:'M4 20c3-1 4-4 7-7l6-6a2 2 0 0 1 3 3l-6 6c-3 3-6 4-10 4z', linea:'M5 19 19 5', freccia:'M5 19 19 5M10 5h9v9',
    cerchio:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0', punto:'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0', gomma:'M8 20h12M5 15l8-8 5 5-6 6H8zM9 11l5 5',
    annulla:'M9 7 4 12l5 5M4 12h10a6 6 0 0 1 0 12', rifai:'M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12',
    zoom:'M10 4a6 6 0 1 1 0 12 6 6 0 1 1 0-12zM20 20l-5.5-5.5', schermo:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
    occhio:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
  };
  I.annulla = 'M9 6 4 11l5 5M4 11h11a5 5 0 0 1 0 10h-3'; I.rifai = 'M15 6l5 5-5 5M20 11H9a5 5 0 0 0 0 10h3';
  const COLORI = [['#e0301e','rosso'],['#ffd23f','giallo'],['#2f7de1','blu'],['#27a35a','verde'],['#ffffff','bianco'],['#111111','nero']];
  const SPESSORI = [[3,'sottile'],[6,'medio'],[12,'spesso']];
  const MAX = 8;
  let catalogo = null, tasti = null;

  // Solo le opere del catalogo con «dimensioni» documentate e «scala»: l'immagine verificata che mostra l'opera
  // intera e la porzione verticale della foto occupata dall'opera (alto: [inizio, fine] da 0 a 1).
  function altezze() {
    if (!catalogo) catalogo = fetch('/dati/catalogo.json?v=95f40390').then(r => r.ok ? r.json() : []).catch(() => []).then(lista => {
      const m = new Map();
      for (const c of lista) {
        if (!c.scala || !c.dimensioni) continue;
        // «Altezza 517 cm», «Altezza 1,20 m», «77 × 53 cm» (altezza × larghezza)
        const t = String(c.dimensioni).replace(',', '.');
        const x = /altezza\s*([\d.]+)\s*(cm|m)\b/i.exec(t) || /^\s*([\d.]+)\s*[×x]\s*[\d.]+\s*(cm|m)\b/i.exec(t);
        const cm = x ? +x[1] * (x[2].toLowerCase() === 'm' ? 100 : 1) : 0;
        const [a0, a1] = Array.isArray(c.scala.alto) ? c.scala.alto : [0, 1];
        if (cm > 0 && a1 > a0) m.set(c.scala.lezione + '|' + c.scala.file, {cm, a0, a1, testo:c.dimensioni, titolo:c.titolo});
      }
      return m;
    });
    return catalogo;
  }

  function apri(o) {
    const {main, db, lessons, jump} = o;
    const titoloLez = k => (lessons.find(l => l.id === k) || {}).titolo || k;
    // Elenco delle immagini di una lezione (una volta sola ogni file).
    const cache = {};
    function immagini(k) {
      if (cache[k]) return cache[k];
      const visti = new Set(), out = [];
      for (const x of db[k] || []) x.pics.forEach((p, j) => {
        if (visti.has(p[0])) return; visti.add(p[0]);
        out.push({k, n:x.n, j, f:p[0], c:p[1] || x.h, h:x.h, t:norm((p[1] || '') + ' ' + x.h + ' ' + (x.ch || ''))});
      });
      return cache[k] = out;
    }
    function opera(k, n, j) {
      if (!db[k]) return null;
      const x = db[k].find(y => y.n === n), p = x && x.pics[j];
      if (p) return {k, n, j, f:p[0], c:p[1] || x.h, h:x.h};
      return immagini(k)[0] || null;
    }
    const miniatura = it => '/lezioni/' + it.k + '/' + (/^img\/(?!th\/)[^?#]+\.\w+$/.test(it.f) ? 'img/th/' + it.f.slice(4).replace(/\.\w+$/, '.webp') : it.f);
    const originale = it => '/lezioni/' + it.k + '/' + it.f;

    const valida = x => x && opera(x.k, x.n, x.j);
    const prima = valida(o.a) || immagini(lessons[0].id)[0];
    const S = {
      opere:[prima, valida(o.b) || immagini(prima.k)[1] || prima], vista:['oriz','vert','sovr','cursore'].includes(o.vista) ? o.vista : 'oriz', sinc:!!o.sinc, scala:!!o.scala, didascalie:true, alfa:.5, taglio:.5,
      zoom:[{z:1, tx:0, ty:0}, {z:1, tx:0, ty:0}], strumento:'sposta', colore:COLORI[0][0], spessore:6,
      segni:[], storia:[], rifare:[], visibili:true, alt:[null, null]
    };
    const bt = (cls, label, icon, extra = '') => `<button type="button" class="${cls}" ${extra} aria-label="${esc(label)}" title="${esc(label)}">${icon ? ico(icon) : ''}<span>${esc(label)}</span></button>`;
    const bi = (cls, label, icon, extra = '') => `<button type="button" class="${cls} cf-ico" ${extra} aria-label="${esc(label)}" title="${esc(label)}">${ico(icon)}</button>`;
    main.innerHTML = `<h1 class="cf-tit">Confronta due opere</h1>
<div class="cf" data-vista="${S.vista}">
 <div class="cf-barra" role="toolbar" aria-label="Disposizione e confronto">
  <div class="cf-gruppo" role="group" aria-label="Disposizione">
   ${bt('cf-v','Affianca','M3 5h8v14H3zM13 5h8v14h-8z','data-v="oriz"')}${bt('cf-v','Sopra e sotto',I.vert,'data-v="vert"')}${bt('cf-v','Sovrapponi',I.sovr,'data-v="sovr"')}${bt('cf-v','Cursore',I.cursore,'data-v="cursore"')}
   <label class="cf-alfa">Trasparenza <input type="range" min="0" max="1" step=".01" value=".5" aria-label="Trasparenza dell’opera B"></label>
  </div>
  <div class="cf-gruppo" role="group" aria-label="Opere">
   ${bt('cf-scambia','Scambia',I.scambia)}${bt('cf-sinc','Zoom insieme',I.zoom,'aria-pressed="false"')}${bt('cf-azzera','Ripristina zoom','M4 4v6h6M5 15a8 8 0 1 0 2-9L4 10')}${bt('cf-scala','Scala reale','M4 20h16M6 20V9M10 20V4M14 20v-7M18 20v-4','aria-pressed="false"')}
  </div>
  <div class="cf-gruppo" role="group" aria-label="Condividi">
   ${bt('cf-blind','Nascondi didascalie','')}${bt('cf-fs','Schermo intero',I.schermo)}${bt('cf-link',o.studente ? 'Copia link' : 'Condividi','M8 12h8M10 8H7a4 4 0 0 0 0 8h3M14 8h3a4 4 0 0 1 0 8h-3')}${bt('cf-png','PNG','M12 4v11M7 10l5 5 5-5M4 20h16')}
  </div>
 </div>
 <div class="cf-barra cf-disegno" role="toolbar" aria-label="Annotazioni">
  <div class="cf-gruppo" role="group" aria-label="Strumenti">
   ${bi('cf-t','Sposta e ingrandisci',I.sposta,'data-t="sposta"')}${bi('cf-t','Mano libera',I.penna,'data-t="penna"')}${bi('cf-t','Linea',I.linea,'data-t="linea"')}${bi('cf-t','Freccia',I.freccia,'data-t="freccia"')}${bi('cf-t','Cerchio',I.cerchio,'data-t="cerchio"')}${bi('cf-t','Punto',I.punto,'data-t="punto"')}${bi('cf-t','Gomma',I.gomma,'data-t="gomma"')}
  </div>
  <div class="cf-gruppo" role="group" aria-label="Colore">${COLORI.map(([c, n]) => `<button type="button" class="cf-c" data-c="${c}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('')}</div>
  <div class="cf-gruppo" role="group" aria-label="Spessore">${SPESSORI.map(([w, n]) => `<button type="button" class="cf-w" data-w="${w}" style="--w:${w}px" aria-label="Tratto ${n}" title="Tratto ${n}"><i></i></button>`).join('')}</div>
  <div class="cf-gruppo" role="group" aria-label="Modifica">
   ${bi('cf-annulla','Annulla (Ctrl+Z)',I.annulla)}${bi('cf-rifai','Ripristina (Ctrl+Y)',I.rifai)}${bi('cf-occhio','Nascondi le annotazioni',I.occhio,'aria-pressed="false"')}${bt('cf-svuota','Cancella tutto','')}
  </div>
 </div>
 <div class="cf-palco">
  <div class="cf-quadro" data-i="0"><div class="cf-strato"><img alt="" draggable="false"></div></div>
  <div class="cf-quadro" data-i="1"><div class="cf-strato"><img alt="" draggable="false"></div></div>
  <canvas class="cf-segni" aria-hidden="true"></canvas>
  <div class="cf-maniglia" role="slider" tabindex="0" aria-label="Cursore del confronto" aria-valuemin="0" aria-valuemax="100"><i></i></div>
 </div>
 <div class="cf-didascalie"><div class="cf-dida" data-i="0"></div><div class="cf-dida" data-i="1"></div></div>
 <p class="cf-nota" role="status"></p>
</div>
<p>Segui le linee del corpo o dell’architettura. Dove cade la luce? Quale particolare suggerisce movimento?</p>`;
    const cf = main.querySelector('.cf'), palco = cf.querySelector('.cf-palco'), tela = cf.querySelector('.cf-segni');
    const quadri = [...cf.querySelectorAll('.cf-quadro')], strati = quadri.map(q => q.firstElementChild), imgs = strati.map(s => s.firstElementChild);
    const maniglia = cf.querySelector('.cf-maniglia'), nota = cf.querySelector('.cf-nota'), alfa = cf.querySelector('.cf-alfa input');
    const q = s => cf.querySelector(s), qa = s => [...cf.querySelectorAll(s)];
    let notaT;
    function avvisa(t, ms = 6000) { nota.textContent = t; clearTimeout(notaT); if (ms) notaT = setTimeout(() => { nota.textContent = ''; }, ms); }

    /* ---------- indirizzo ---------- */
    function indirizzo() {
      const [a, b] = S.opere, p = [];
      if (S.vista !== 'oriz') p.push('vista=' + S.vista);
      if (S.sinc) p.push('sinc=1');
      if (S.scala) p.push('scala=1');
      return '#confronto/' + [a.k, a.n, a.j, b.k, b.n, b.j].join('/') + (p.length ? '?' + p.join('&') : '');
    }
    const aggiornaIndirizzo = () => { try { history.replaceState(null, '', location.pathname + location.search + indirizzo()); } catch (e) {} };

    /* ---------- opere e didascalie ---------- */
    const sovrapposte = () => S.vista === 'sovr' || S.vista === 'cursore';
    const zi = i => sovrapposte() ? 0 : i;
    let fits = [{x:0, y:0, w:1, h:1}, {x:0, y:0, w:1, h:1}];
    function carica(i) {
      const it = S.opere[i];
      imgs[i].alt = it.c;
      imgs[i].onload = () => { layout(); };
      imgs[i].src = originale(it);
      didascalia(i);
    }
    function didascalia(i) {
      const it = S.opere[i], box = qa('.cf-dida')[i];
      box.innerHTML = `<b class="cf-lettera">${i ? 'B' : 'A'}</b><img src="${esc(miniatura(it))}" alt="" onerror="this.onerror=null;this.src='${esc(originale(it))}'">
<span class="cf-testo"><span class="cf-cap">${esc(it.c)}</span> <a href="${esc(jump(it.k, it.n))}">${esc(titoloLez(it.k))}, slide ${numSlide(it.k, it.n)}</a></span>
<button type="button" class="cf-cambia">Cambia opera</button>`;
      box.querySelector('.cf-cambia').onclick = () => scegli(i);
    }

    /* ---------- disposizione ---------- */
    function dimensioniScala() {
      const a = S.alt[0], b = S.alt[1];
      return S.scala && a && b ? [a, b] : null;
    }
    function layout() {
      cf.dataset.vista = S.vista;
      qa('.cf-v').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === S.vista)));
      const reali = dimensioniScala(), pad = 10;
      const box = quadri.map(qd => ({W:qd.clientWidth, H:qd.clientHeight}));
      const r = imgs.map(im => im.naturalWidth && im.naturalHeight ? im.naturalWidth / im.naturalHeight : 1);
      if (reali) {
        // Stessa scala per entrambe: centimetri → pixel; le opere poggiano sulla stessa linea di base.
        // L'altezza della foto è quella dell'opera divisa per la parte di foto che l'opera occupa.
        const foto = reali.map(d => d.cm / (d.a1 - d.a0));
        let k = Infinity;
        for (let i = 0; i < 2; i++) k = Math.min(k, (box[i].H - 2 * pad) / foto[i], (box[i].W - 2 * pad) / (foto[i] * r[i]));
        fits = [0, 1].map(i => { const h = foto[i] * k, w = h * r[i]; return {x:(box[i].W - w) / 2, y:box[i].H - pad - h * reali[i].a1, w, h}; });
      } else {
        fits = [0, 1].map(i => {
          const W = box[i].W - 2 * pad, H = box[i].H - 2 * pad;
          let w = W, h = w / r[i]; if (h > H) { h = H; w = h * r[i]; }
          return {x:(box[i].W - w) / 2, y:(box[i].H - h) / 2, w:Math.max(1, w), h:Math.max(1, h)};
        });
      }
      fits.forEach((f, i) => Object.assign(imgs[i].style, {left:f.x + 'px', top:f.y + 'px', width:f.w + 'px', height:f.h + 'px'}));
      [0, 1].forEach(i => limita(zi(i)));
      applica();
      const dpr = Math.min(2, devicePixelRatio || 1);
      tela.width = Math.round(palco.clientWidth * dpr); tela.height = Math.round(palco.clientHeight * dpr);
      disegna();
    }
    function limita(i) {
      const s = S.zoom[i], qd = quadri[i], W = qd.clientWidth, H = qd.clientHeight;
      if (!(s.z > 1.001)) { s.z = 1; s.tx = 0; s.ty = 0; return; }
      s.z = Math.min(MAX, s.z);
      const f = sovrapposte() ? unione() : fits[i];
      const w = f.w * s.z, h = f.h * s.z, x0 = f.x * s.z, y0 = f.y * s.z;
      const [lx, hx] = w > W ? [W - w - x0, -x0] : [(W - w) / 2 - x0, (W - w) / 2 - x0];
      const [ly, hy] = h > H ? [H - h - y0, -y0] : [(H - h) / 2 - y0, (H - h) / 2 - y0];
      s.tx = Math.min(hx, Math.max(lx, s.tx)); s.ty = Math.min(hy, Math.max(ly, s.ty));
    }
    function unione() {
      const x = Math.min(fits[0].x, fits[1].x), y = Math.min(fits[0].y, fits[1].y);
      return {x, y, w:Math.max(fits[0].x + fits[0].w, fits[1].x + fits[1].w) - x, h:Math.max(fits[0].y + fits[0].h, fits[1].y + fits[1].h) - y};
    }
    function applica(anima) {
      [0, 1].forEach(i => {
        const s = S.zoom[zi(i)];
        strati[i].style.transition = anima ? 'transform .2s ease-out' : 'none';
        strati[i].style.transform = s.z === 1 ? '' : 'translate(' + s.tx + 'px,' + s.ty + 'px) scale(' + s.z + ')';
      });
      quadri[1].style.opacity = S.vista === 'sovr' ? S.alfa : '';
      quadri[1].style.clipPath = S.vista === 'cursore' ? 'inset(0 0 0 ' + (S.taglio * 100) + '%)' : '';
      maniglia.style.left = (S.taglio * 100) + '%';
      maniglia.setAttribute('aria-valuenow', String(Math.round(S.taglio * 100)));
      q('.cf-azzera').disabled = !S.zoom.some(s => s.z > 1.001);
      disegna();
    }
    function sincronizza(da) {
      if (!S.sinc || sovrapposte()) return;
      const a = S.zoom[da], o = S.zoom[1 - da], A = quadri[da], B = quadri[1 - da];
      o.z = a.z; o.tx = a.tx * B.clientWidth / (A.clientWidth || 1); o.ty = a.ty * B.clientHeight / (A.clientHeight || 1);
      limita(1 - da);
    }
    // Zoom attorno a un punto dello schermo, per il quadro i.
    function intorno(i, cx, cy, z) {
      const j = zi(i), s = S.zoom[j], r = quadri[i].getBoundingClientRect();
      z = Math.max(1, Math.min(MAX, z));
      const lx = cx - r.left, ly = cy - r.top, u = (lx - s.tx) / s.z, v = (ly - s.ty) / s.z;
      s.tx = lx - u * z; s.ty = ly - v * z; s.z = z;
      limita(j); sincronizza(j);
    }

    /* ---------- annotazioni ---------- */
    const ctx = tela.getContext('2d');
    // Da schermo a coordinate dell'opera (0..1 del riquadro dell'immagine a zoom 1) e viceversa.
    function quadroIn(x, y) {
      if (sovrapposte()) return 0;
      for (let i = 0; i < 2; i++) { const r = quadri[i].getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return i; }
      return -1;
    }
    function versoOpera(i, x, y) {
      const r = quadri[i].getBoundingClientRect(), s = S.zoom[zi(i)], f = fits[i];
      return [((x - r.left - s.tx) / s.z - f.x) / f.w, ((y - r.top - s.ty) / s.z - f.y) / f.h];
    }
    function versoTela(i, u, v, base) {
      const r = quadri[i].getBoundingClientRect(), s = S.zoom[zi(i)], f = fits[i];
      return [r.left - base.left + s.tx + (f.x + u * f.w) * s.z, r.top - base.top + s.ty + (f.y + v * f.h) * s.z];
    }
    function traccia(c, segno, base) {
      const pts = segno.pts.map(([u, v]) => versoTela(segno.p, u, v, base));
      const qr = quadri[segno.p].getBoundingClientRect();
      c.save();
      c.beginPath(); c.rect(qr.left - base.left, qr.top - base.top, qr.width, qr.height); c.clip();
      c.strokeStyle = c.fillStyle = segno.c; c.lineWidth = segno.w; c.lineCap = 'round'; c.lineJoin = 'round';
      c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 2;
      c.beginPath();
      if (segno.t === 'punto') { c.arc(pts[0][0], pts[0][1], Math.max(4, segno.w * 1.3), 0, 2 * Math.PI); c.fill(); }
      else if (segno.t === 'cerchio') { const [a, b] = pts; c.arc(a[0], a[1], Math.hypot(b[0] - a[0], b[1] - a[1]), 0, 2 * Math.PI); c.stroke(); }
      else if (segno.t === 'penna') {
        c.moveTo(pts[0][0], pts[0][1]);
        if (pts.length === 1) c.lineTo(pts[0][0] + .01, pts[0][1]);
        else if (pts.length < 3) pts.slice(1).forEach(p => c.lineTo(p[0], p[1]));
        else {
          for (let k = 1; k < pts.length - 1; k++) c.quadraticCurveTo(pts[k][0], pts[k][1], (pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2);
          c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
        }
        c.stroke();
      } else {
        const [a, b] = pts; c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
        if (segno.t === 'freccia') {
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = 10 + segno.w * 2.2;
          c.beginPath(); c.moveTo(b[0], b[1]);
          c.lineTo(b[0] - L * Math.cos(ang - .45), b[1] - L * Math.sin(ang - .45));
          c.lineTo(b[0] - L * Math.cos(ang + .45), b[1] - L * Math.sin(ang + .45)); c.closePath(); c.fill();
        }
      }
      c.restore();
      return pts;
    }
    let bozza = null, cornice = 0;
    function disegna() {
      if (cornice) return;
      cornice = requestAnimationFrame(() => {
        cornice = 0;
        const dpr = tela.width / (palco.clientWidth || 1), base = palco.getBoundingClientRect();
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, tela.width, tela.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const s of S.segni) traccia(ctx, s, base);
        if (bozza) traccia(ctx, bozza, base);
      });
    }
    function esegui(op) { S.storia.push(op); S.rifare = []; rifletti(op, false); }
    function rifletti(op, indietro) {
      if (op.tipo === 'metti') indietro ? S.segni.splice(S.segni.indexOf(op.s), 1) : S.segni.push(op.s);
      else if (op.tipo === 'togli') indietro ? S.segni.splice(op.i, 0, op.s) : S.segni.splice(S.segni.indexOf(op.s), 1);
      else if (op.tipo === 'svuota') S.segni = indietro ? op.lista.slice() : [];
      statoModifica(); disegna();
    }
    function annulla() { const op = S.storia.pop(); if (!op) return; S.rifare.push(op); rifletti(op, true); }
    function rifai() { const op = S.rifare.pop(); if (!op) return; S.storia.push(op); rifletti(op, false); }
    function statoModifica() {
      q('.cf-annulla').disabled = !S.storia.length; q('.cf-rifai').disabled = !S.rifare.length;
      q('.cf-svuota').disabled = !S.segni.length;
    }
    function gomma(x, y) {
      const base = palco.getBoundingClientRect(), px = x - base.left, py = y - base.top;
      for (let k = S.segni.length - 1; k >= 0; k--) {
        const s = S.segni[k], pts = s.pts.map(([u, v]) => versoTela(s.p, u, v, base)), tol = s.w / 2 + 14;
        let colpito = false;
        if (s.t === 'punto') colpito = Math.hypot(pts[0][0] - px, pts[0][1] - py) < tol + s.w;
        else if (s.t === 'cerchio') colpito = Math.abs(Math.hypot(pts[0][0] - px, pts[0][1] - py) - Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1])) < tol;
        else for (let m = 0; m < pts.length && !colpito; m++) {
          const a = pts[m], b = pts[Math.min(m + 1, pts.length - 1)], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
          const t = l2 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2)) : 0;
          colpito = Math.hypot(a[0] + t * dx - px, a[1] + t * dy - py) < tol;
        }
        if (colpito) { esegui({tipo:'togli', s, i:k}); return; }
      }
    }

    /* ---------- gesti sul palco ---------- */
    const punti = new Map();
    let gesto = null;
    palco.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      punti.set(e.pointerId, {x:e.clientX, y:e.clientY});
      try { palco.setPointerCapture(e.pointerId); } catch (x) {}
      if (punti.size === 2) {
        // Due dita: sempre zoom, anche mentre si disegna (il segno appena iniziato si annulla).
        bozza = null;
        const [a, b] = [...punti.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, i = quadroIn(mx, my);
        if (i < 0) { gesto = null; return; }
        const s = S.zoom[zi(i)];
        gesto = {tipo:'pizzico', i, d0:Math.hypot(a.x - b.x, a.y - b.y) || 1, z0:s.z, tx0:s.tx, ty0:s.ty, mx, my};
        disegna(); return;
      }
      if (punti.size > 2) return;
      if (S.vista === 'cursore' && e.target.closest('.cf-maniglia')) { gesto = {tipo:'taglio'}; return; }
      const i = quadroIn(e.clientX, e.clientY);
      if (i < 0) { gesto = null; return; }
      const t = S.strumento;
      if (t === 'sposta') { const s = S.zoom[zi(i)]; gesto = {tipo:'sposta', i, x:e.clientX, y:e.clientY, tx0:s.tx, ty0:s.ty}; }
      else if (t === 'gomma') { gesto = {tipo:'gomma'}; gomma(e.clientX, e.clientY); }
      else {
        if (!S.visibili) visibili(true);
        const p = versoOpera(i, e.clientX, e.clientY);
        bozza = {t, c:S.colore, w:S.spessore, p:i, pts:t === 'penna' || t === 'punto' ? [p] : [p, p]};
        gesto = {tipo:'disegno'};
        if (t === 'punto') { esegui({tipo:'metti', s:bozza}); bozza = null; gesto = null; }
        disegna();
      }
      e.preventDefault();
    });
    palco.addEventListener('pointermove', e => {
      if (!punti.has(e.pointerId)) return;
      punti.set(e.pointerId, {x:e.clientX, y:e.clientY});
      if (!gesto) return;
      if (gesto.tipo === 'pizzico' && punti.size >= 2) {
        const [a, b] = [...punti.values()], j = zi(gesto.i), s = S.zoom[j];
        s.z = gesto.z0; s.tx = gesto.tx0; s.ty = gesto.ty0;
        intorno(gesto.i, gesto.mx, gesto.my, gesto.z0 * Math.hypot(a.x - b.x, a.y - b.y) / gesto.d0);
        s.tx += (a.x + b.x) / 2 - gesto.mx; s.ty += (a.y + b.y) / 2 - gesto.my;
        limita(j); sincronizza(j); applica();
      } else if (gesto.tipo === 'sposta') {
        const j = zi(gesto.i), s = S.zoom[j];
        s.tx = gesto.tx0 + e.clientX - gesto.x; s.ty = gesto.ty0 + e.clientY - gesto.y;
        limita(j); sincronizza(j); applica();
      } else if (gesto.tipo === 'taglio') {
        const r = palco.getBoundingClientRect();
        S.taglio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); applica();
      } else if (gesto.tipo === 'gomma') gomma(e.clientX, e.clientY);
      else if (gesto.tipo === 'disegno' && bozza) {
        const eventi = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        for (const ev of eventi.length ? eventi : [e]) {
          const p = versoOpera(bozza.p, ev.clientX, ev.clientY);
          if (bozza.t === 'penna') {
            const u = bozza.pts[bozza.pts.length - 1], f = fits[bozza.p], z = S.zoom[zi(bozza.p)].z;
            if (Math.hypot((p[0] - u[0]) * f.w * z, (p[1] - u[1]) * f.h * z) >= 2) bozza.pts.push(p);
          } else bozza.pts[1] = p;
        }
        disegna();
      }
    });
    const fine = e => {
      if (!punti.has(e.pointerId)) return;
      punti.delete(e.pointerId);
      if (gesto?.tipo === 'pizzico') { if (punti.size < 2) gesto = null; return; }
      if (gesto?.tipo === 'disegno' && bozza && e.type === 'pointerup') {
        const corto = bozza.t !== 'penna' && Math.hypot(...bozza.pts[1].map((v, k) => (v - bozza.pts[0][k]) * (k ? fits[bozza.p].h : fits[bozza.p].w))) < 4;
        if (!corto) esegui({tipo:'metti', s:bozza});
      }
      bozza = null; gesto = null; disegna();
    };
    palco.addEventListener('pointerup', fine);
    palco.addEventListener('pointercancel', fine);
    palco.addEventListener('wheel', e => {
      const i = quadroIn(e.clientX, e.clientY); if (i < 0) return;
      e.preventDefault();
      const passo = e.deltaMode === 1 ? .06 : e.deltaMode === 2 ? .5 : .0016;
      intorno(i, e.clientX, e.clientY, S.zoom[zi(i)].z * Math.exp(-e.deltaY * passo)); applica();
    }, {passive:false});
    maniglia.addEventListener('keydown', e => {
      const d = e.key === 'ArrowLeft' ? -.05 : e.key === 'ArrowRight' ? .05 : 0;
      if (d) { e.preventDefault(); S.taglio = Math.max(0, Math.min(1, S.taglio + d)); applica(); }
    });

    /* ---------- comandi ---------- */
    function strumento(t) {
      S.strumento = t; cf.dataset.strumento = t;
      qa('.cf-t').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
    }
    function visibili(v) {
      S.visibili = v; tela.style.visibility = v ? '' : 'hidden';
      const b = q('.cf-occhio'); b.setAttribute('aria-pressed', String(!v));
      b.title = v ? 'Nascondi le annotazioni' : 'Mostra le annotazioni'; b.setAttribute('aria-label', b.title);
    }
    function scegliColore(c) { S.colore = c; qa('.cf-c').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === c))); }
    function scegliSpessore(w) { S.spessore = w; qa('.cf-w').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.w === w))); }
    qa('.cf-v').forEach(b => b.onclick = () => {
      const prima = sovrapposte();
      S.vista = b.dataset.v;
      if (prima !== sovrapposte()) { S.zoom = [{z:1, tx:0, ty:0}, {z:1, tx:0, ty:0}]; }
      layout(); aggiornaIndirizzo();
    });
    alfa.oninput = () => { S.alfa = +alfa.value; applica(); };
    q('.cf-scambia').onclick = () => {
      S.opere.reverse(); S.zoom.reverse(); S.alt.reverse();
      for (const s of S.segni) s.p = 1 - s.p;
      [0, 1].forEach(carica); aggiornaIndirizzo();
    };
    q('.cf-sinc').onclick = () => {
      S.sinc = !S.sinc; q('.cf-sinc').setAttribute('aria-pressed', String(S.sinc));
      if (S.sinc) { sincronizza(0); applica(); }
      aggiornaIndirizzo();
    };
    q('.cf-azzera').onclick = () => { S.zoom = [{z:1, tx:0, ty:0}, {z:1, tx:0, ty:0}]; applica(true); };
    q('.cf-scala').onclick = () => {
      if (!(S.alt[0] && S.alt[1])) return;
      S.scala = !S.scala; statoScala(); layout(); aggiornaIndirizzo();
    };
    function statoScala() {
      const b = q('.cf-scala'), ok = !!(S.alt[0] && S.alt[1]);
      if (!ok) S.scala = false;
      b.disabled = !ok; b.setAttribute('aria-pressed', String(S.scala));
      b.title = ok ? 'Scala reale relativa (altezze documentate: ' + S.alt[0].testo + ' e ' + S.alt[1].testo + ')'
        : 'Scala reale: disponibile solo per opere con dimensioni documentate e una foto che le mostra intere (oggi David di Michelangelo e Venere di Hohle Fels)';
      if (S.scala) avvisa('Scala reale relativa, con le dimensioni documentate nell’Atlante: A ' + S.alt[0].testo.toLowerCase() + ', B ' + S.alt[1].testo.toLowerCase() + '. Le opere poggiano sulla stessa linea.', 0);
      else if (nota.textContent.startsWith('Scala reale')) avvisa('', 1);
    }
    function aggiornaAltezze() {
      altezze().then(m => {
        S.alt = S.opere.map(o => m.get(o.k + '|' + o.f) || null);
        statoScala(); layout();
      });
    }
    q('.cf-blind').onclick = e => {
      const nascosto = cf.classList.toggle('blind');
      const b = e.currentTarget; b.querySelector('span').textContent = nascosto ? 'Mostra didascalie' : 'Nascondi didascalie';
      b.title = b.querySelector('span').textContent; b.setAttribute('aria-label', b.title);
    };
    const fs = q('.cf-fs');
    fs.hidden = !cf.requestFullscreen && !cf.webkitRequestFullscreen;
    fs.onclick = () => {
      const dentro = document.fullscreenElement || document.webkitFullscreenElement;
      const p = dentro ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (cf.requestFullscreen || cf.webkitRequestFullscreen).call(cf);
      if (p && p.catch) p.catch(() => {});
    };
    q('.cf-link').onclick = () => {
      aggiornaIndirizzo();
      const [a, b] = S.opere, titolo = 'Confronto · ' + a.c + ' / ' + b.c;
      if (!o.studente && o.condividi) return o.condividi(titolo, [{etichetta:'Confronto di queste due opere', percorso:'/studio/', hash:indirizzo()}]);
      const url = location.href;
      const ok = () => avvisa('Collegamento copiato.'), no = () => { window.prompt('Copia il collegamento:', url); };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(ok, no); else no();
    };
    q('.cf-png').onclick = esporta;
    qa('.cf-t').forEach(b => b.onclick = () => strumento(b.dataset.t));
    qa('.cf-c').forEach(b => b.onclick = () => scegliColore(b.dataset.c));
    qa('.cf-w').forEach(b => b.onclick = () => scegliSpessore(+b.dataset.w));
    q('.cf-annulla').onclick = annulla; q('.cf-rifai').onclick = rifai;
    q('.cf-occhio').onclick = () => visibili(!S.visibili);
    q('.cf-svuota').onclick = () => { if (S.segni.length) esegui({tipo:'svuota', lista:S.segni.slice()}); };
    if (tasti) removeEventListener('keydown', tasti);
    tasti = e => {
      if (!cf.isConnected) { removeEventListener('keydown', tasti); tasti = null; return; }
      if (e.target.closest?.('input,textarea,select')) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); e.shiftKey ? rifai() : annulla(); }
      else if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); rifai(); }
      else if (k === 'escape' && scelta) chiudiScelta();
    };
    addEventListener('keydown', tasti);

    /* ---------- scelta delle opere con miniature ---------- */
    let scelta = null;
    function chiudiScelta() { scelta?.remove(); scelta = null; }
    function scegli(i) {
      chiudiScelta();
      const corrente = S.opere[i];
      scelta = document.createElement('div');
      scelta.className = 'cf-scelta'; scelta.setAttribute('role', 'dialog'); scelta.setAttribute('aria-modal', 'true');
      scelta.setAttribute('aria-label', 'Scegli l’opera ' + (i ? 'B' : 'A'));
      scelta.innerHTML = `<div class="cf-scelta-in"><div class="cf-scelta-testa"><b>Opera ${i ? 'B' : 'A'}</b>
<select aria-label="Lezione"><option value="">Tutte le lezioni</option>${lessons.map(l => `<option value="${l.id}" ${l.id === corrente.k ? 'selected' : ''}>${esc(l.titolo)}</option>`).join('')}</select>
<input type="search" placeholder="Cerca un’opera, un artista, un luogo" aria-label="Cerca un’opera">
<button type="button" class="cf-chiudi" aria-label="Chiudi">×</button></div><p class="cf-conta" role="status"></p><div class="cf-griglia"></div></div>`;
      cf.append(scelta);
      const sel = scelta.querySelector('select'), cerca = scelta.querySelector('input'), griglia = scelta.querySelector('.cf-griglia'), conta = scelta.querySelector('.cf-conta');
      const vedi = new IntersectionObserver(voci => voci.forEach(v => {
        if (!v.isIntersecting) return;
        const im = v.target; im.src = im.dataset.src; vedi.unobserve(im);
      }), {root:griglia, rootMargin:'240px 0px'});
      function elenca() {
        const parole = norm(cerca.value).split(/\s+/).filter(Boolean);
        const fonte = sel.value ? immagini(sel.value) : lessons.flatMap(l => immagini(l.id));
        const tutti = parole.length ? fonte.filter(it => parole.every(p => it.t.includes(p) || norm(titoloLez(it.k)).includes(p))) : fonte;
        const lista = tutti.slice(0, 240);
        vedi.disconnect();
        griglia.innerHTML = lista.map((it, n) => `<button type="button" data-n="${n}" ${it.k === corrente.k && it.f === corrente.f ? 'aria-current="true"' : ''}>
<img data-src="${esc(miniatura(it))}" data-o="${esc(originale(it))}" alt="" onerror="this.onerror=null;this.src=this.dataset.o"><span>${esc(it.c)}</span><small>${esc(titoloLez(it.k))} · ${numSlide(it.k, it.n)}</small></button>`).join('');
        conta.textContent = tutti.length ? (tutti.length > lista.length ? 'Prime ' + lista.length + ' di ' + tutti.length + ' immagini: scrivi qualche parola per restringere.' : tutti.length + (tutti.length === 1 ? ' immagine' : ' immagini')) : 'Nessuna immagine trovata.';
        griglia.querySelectorAll('img').forEach(im => vedi.observe(im));
        griglia.onclick = e => {
          const b = e.target.closest('[data-n]'); if (!b) return;
          const it = lista[+b.dataset.n];
          S.opere[i] = {k:it.k, n:it.n, j:it.j, f:it.f, c:it.c, h:it.h};
          S.zoom[i] = {z:1, tx:0, ty:0};
          chiudiScelta(); carica(i); aggiornaAltezze(); aggiornaIndirizzo();
          q('.cf-dida[data-i="' + i + '"] .cf-cambia')?.focus();
        };
        griglia.querySelector('[aria-current]')?.scrollIntoView({block:'center'});
      }
      let attesa;
      sel.onchange = elenca;
      cerca.oninput = () => { clearTimeout(attesa); attesa = setTimeout(elenca, 160); };
      scelta.querySelector('.cf-chiudi').onclick = chiudiScelta;
      scelta.addEventListener('click', e => { if (e.target === scelta) chiudiScelta(); });
      elenca();
      cerca.focus({preventScroll:true});
    }

    /* ---------- esportazione PNG ---------- */
    function caricabile(img) {
      return new Promise(ok => {
        let origine = '';
        try { origine = new URL(img.currentSrc || img.src, location.href).origin; } catch (e) {}
        if (!img.complete || !img.naturalWidth) return ok(null);
        if (origine === location.origin) return ok(img);
        // Immagine di un altro sito: utilizzabile solo se il sito lo permette (CORS).
        const c = new Image(); c.crossOrigin = 'anonymous';
        c.onload = () => ok(c); c.onerror = () => ok(null); c.src = img.currentSrc || img.src;
      });
    }
    async function esporta() {
      const b = palco.getBoundingClientRect(), k = Math.min(2, Math.max(1, devicePixelRatio || 1));
      const testo = S.opere.map((it, i) => (i ? 'B · ' : 'A · ') + it.c + ' (' + titoloLez(it.k) + ', slide ' + numSlide(it.k, it.n) + ')');
      const piede = cf.classList.contains('blind') ? 0 : 64;
      const out = document.createElement('canvas');
      out.width = Math.round(b.width * k); out.height = Math.round((b.height + piede) * k);
      const c = out.getContext('2d'); c.scale(k, k);
      const stile = getComputedStyle(palco);
      c.fillStyle = stile.backgroundColor && stile.backgroundColor !== 'rgba(0, 0, 0, 0)' ? stile.backgroundColor : '#181614';
      c.fillRect(0, 0, b.width, b.height + piede);
      const sorgenti = await Promise.all(imgs.map(caricabile));
      const escluse = [];
      [0, 1].forEach(i => {
        const r = quadri[i].getBoundingClientRect(), s = S.zoom[zi(i)], f = fits[i];
        c.save();
        c.beginPath();
        if (S.vista === 'cursore' && i === 1) { const x = r.left - b.left + r.width * S.taglio; c.rect(x, r.top - b.top, r.width - (x - (r.left - b.left)), r.height); }
        else c.rect(r.left - b.left, r.top - b.top, r.width, r.height);
        c.clip();
        if (S.vista === 'sovr' && i === 1) c.globalAlpha = S.alfa;
        c.translate(r.left - b.left + s.tx, r.top - b.top + s.ty); c.scale(s.z, s.z);
        if (sorgenti[i]) c.drawImage(sorgenti[i], f.x, f.y, f.w, f.h);
        else {
          escluse.push(i ? 'B' : 'A');
          c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(f.x, f.y, f.w, f.h);
          c.fillStyle = '#ccc'; c.font = '600 15px Archivo, system-ui, sans-serif'; c.textAlign = 'center';
          c.fillText('Immagine non esportabile', f.x + f.w / 2, f.y + f.h / 2);
        }
        c.restore();
      });
      if (S.vista === 'cursore') { c.fillStyle = '#fff'; c.fillRect(b.width * S.taglio - 1, 0, 2, b.height); }
      if (S.visibili) for (const s of S.segni) traccia(c, s, b);
      if (piede) {
        c.fillStyle = '#f0e7d9';
        c.font = '500 15px Archivo, system-ui, sans-serif'; c.textAlign = 'left';
        const taglia = (t, w) => { if (c.measureText(t).width <= w) return t; while (t.length > 3 && c.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…'; };
        c.fillText(taglia(testo[0], b.width - 24), 12, b.height + 24);
        c.fillText(taglia(testo[1], b.width - 24), 12, b.height + 48);
      }
      const nome = 'confronto-' + S.opere.map(o => o.k + '-' + o.n).join('-') + '.png';
      const scarica = url => { const a = document.createElement('a'); a.href = url; a.download = nome; document.body.append(a); a.click(); a.remove(); };
      try {
        const blob = await new Promise((ok, no) => { try { out.toBlob(x => x ? ok(x) : no(Error('vuoto')), 'image/png'); } catch (e) { no(e); } });
        const url = URL.createObjectURL(blob); scarica(url); setTimeout(() => URL.revokeObjectURL(url), 4000);
        avvisa(escluse.length ? 'PNG salvato. L’opera ' + escluse.join(' e ') + ' viene da un sito esterno che non ne consente la copia: al suo posto c’è un riquadro.' : 'PNG salvato: ' + nome);
      } catch (e) {
        avvisa('Esportazione non riuscita: il browser non consente di salvare questa immagine.');
      }
    }

    /* ---------- avvio ---------- */
    strumento('sposta'); scegliColore(S.colore); scegliSpessore(S.spessore); visibili(true); statoModifica();
    alfa.value = S.alfa;
    q('.cf-sinc').setAttribute('aria-pressed', String(S.sinc));
    [0, 1].forEach(carica);
    aggiornaAltezze();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { if (cf.isConnected) layout(); }).observe(palco);
    else addEventListener('resize', () => { if (cf.isConnected) layout(); });
    document.addEventListener('fullscreenchange', () => { if (cf.isConnected) setTimeout(layout, 50); });
    layout(); aggiornaIndirizzo();
    return {opera};
  }
  return {apri};
})();


{
const $ = s => document.querySelector(s);
const deck = $('#deck'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ratio = m => m.r || R[m.f] || 1.5;
const capHTML = c => { if (!c) return ''; const m =/(, |\. |: )/.exec(c); return m ? `<b>${esc(c.slice(0, m.index + 1))}</b> ${esc(c.slice(m.index + 2))}` : `<b>${esc(c)}</b>`; };

/* ---------- costruzione delle slide ---------- */
function fig(m, i, k) {
  if (m.w) return `<figure class="m w" data-s="${i}" data-k="${k}" style="--d:${k}"></figure>`;
  const alt = m.fw ? `<img class="dk" src="${I(m.fw)}" alt="" decoding="async">` : '';
  const xm = m.x ? '<svg class="xm" viewBox="0 0 100 100" aria-hidden="true"><line x1="6" y1="8" x2="94" y2="92" pathLength="1"/><line x1="94" y1="8" x2="6" y2="92" pathLength="1"/></svg>' : '';
  return `<figure class="m zo${m.pa ? ' paper' : ''}${m.fw ? ' hasdk' : ''}" data-s="${i}" data-k="${k}" style="--d:${k}"><img src="${I(m.f)}" alt="${esc(m.c)}" ${i > 2 ? 'loading="lazy"' : ''} decoding="async">${alt}${xm}</figure>`;
}
/* ---------- immagini: si scaricano solo quelle della slide corrente e delle vicine ---------- */
deck.innerHTML = Lettore.differisci(S.map((s, i) => {
  if (s.sec) return `<section class="slide cover sec" id="s${i}"><img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}" loading="lazy"><div class="veil"></div>
   <div class="ct"><p class="kick">${esc(s.kick || 'Capitolo ' + (s.ch + 1))}</p><h1 style="font-size:min(12.5vw,${(86 / (Math.max(...s.h.split(' ').map(w => w.length)) * .7)).toFixed(2)}vw,210px)">${(() => { let j = 0; return s.h.toUpperCase().split(' ').map(w => `<span class="cw">${[...w].map(c => `<span style="--i:${j++}">${c}</span>`).join('')}</span>`).join(''); })()}</h1><p>${s.p}</p>
   <button class="chip" data-open="0">${esc(s.m[0].c)}</button></div></section>`;
  if (s.cover) return `<section class="slide cover" id="s${i}"><img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}" style="object-position:${s.op || '50% 50%'}"><div class="veil"></div>
   <div class="ct"><h1 style="font-size:min(12.5vw,${(86 / (Math.max(...s.h.split(' ').map(w => w.length)) * .7)).toFixed(2)}vw,210px)">${(() => { let j = 0; return s.h.toUpperCase().split(' ').map(w => `<span class="cw">${[...w].map(c => `<span style="--i:${j++}">${c}</span>`).join('')}</span>`).join(''); })()}</h1>
   <button class="chip" data-open="0">${esc(s.chip || 'Che cosa sono queste mani?')}</button></div></section>`;
  return `<section class="slide" id="s${i}"><div class="media">${s.m.map((m, k) => fig(m, i, k)).join('')}</div><ul class="caps"></ul></section>`;
}).join(''));
const secs = [...deck.children];

/* ---------- deviazioni (window.DEVIAZIONI in data.js, le stesse di dati/lezioni.js) ----------
   Dalla slide «da» si prosegue dopo «al»: le slide in mezzo si aprono dal tasto giallo, dall'indice o con un collegamento.
   #cnt contiene sempre la posizione vera, che altri file leggono; il numero da mostrare (2.1, 2.2…) sta in data-n. */
const DEVIAZIONI = window.DEVIAZIONI || [], DEV = /[?&]percorso=/.test(location.search) ? [] : DEVIAZIONI;
const numero = n => {
  const v = DEVIAZIONI.find(x => n >= x.dal && n <= x.al), base = k => k - DEVIAZIONI.reduce((t, x) => t + (x.al < k ? x.al - x.dal + 1 : 0), 0);
  return v ? base(v.da) + '.' + (n - v.dal + 1) : String(base(n));
};
const quota = i => (parseInt(numero(i + 1), 10) - 1) / (numero(S.length) - 1) * 100;
const passo = (i, verso) => { let j = i + verso; DEV.forEach(v => { if (verso > 0 && i === v.da - 1) j = v.al; else if (verso < 0 && i === v.al) j = v.da - 1; }); return j; };
let segnaDevia = () => {};
if (DEVIAZIONI.length) {
  window.NUMERI_SLIDE = {numero, quota};
  if (!window.numSlide) window.numSlide = (id, n) => location.pathname.includes('/' + id + '/') ? numero(+n) : String(n);
  const css = document.createElement('style');
  css.textContent = '#cnt{font-size:0!important}#cnt::after{content:attr(data-n);font-size:14px}@media(max-width:600px){#cnt::after{font-size:12px}}' +
    'html #limViews #devia{position:absolute;top:calc(100% + 8px);right:0;width:38px;height:38px;min-height:0;border-radius:50%;background:#efb93a;background-clip:padding-box;border:3px solid transparent;color:#221a14!important;opacity:1}' +
    'html #limViews #devia[hidden]{display:none}html #limViews #devia svg{width:18px;height:18px}';
  document.head.append(css);
}
if (DEV.length) {
  let uscita = 0;
  const b = document.createElement('button'); b.id = 'devia'; b.type = 'button'; b.hidden = true;
  b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 21V3M4 5h12l4 3.5-4 3.5H4z"/></svg>';
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(t => b.addEventListener(t, e => e.stopPropagation(), {passive: true}));
  b.addEventListener('click', e => { e.stopPropagation(); b.blur(); go(uscita); });
  segnaDevia = i => {
    const bivio = DEV.find(v => i === v.da - 1), dentro = DEV.find(v => i >= v.dal - 1 && i < v.al);
    b.hidden = !bivio && !dentro;
    if (bivio) { uscita = bivio.dal - 1; b.title = 'Apri la deviazione: ' + bivio.t + ', slide ' + numero(bivio.dal) + '–' + numero(bivio.al); }
    if (dentro) { uscita = dentro.al; b.title = 'Torna alla lezione: slide ' + numero(dentro.al + 1); }
    b.setAttribute('aria-label', b.title);
    if (!b.parentNode) { const barra = $('#limViews'); if (barra) barra.append(b); else setTimeout(() => segnaDevia(cur), 200); }
  };
}
const cellOf = f => { if (f.parentNode.classList.contains('cell')) return f.parentNode;
  const c = document.createElement('div'); c.className = 'cell'; f.replaceWith(c); c.append(f);
  const p = document.createElement('p'); p.className = 'fc'; c.append(p); return c; };

/* widget */
const warm = Lettore.immagini(secs);
const wcall = Lettore.widgets(secs, S, (f, m) => W[m.w]?.(f, m));
let ingresso;


/* ---------- impaginazione: tutte le immagini alla stessa altezza per riga ---------- */
const fit = Lettore.fitRows;
function fitBg(sec, bf) {
  const R0 = sec.getBoundingClientRect(); if (!R0.height) return;
  const x0 = (+bf.dataset.cx - bf.dataset.rw / 2) * R0.width + R0.left, x1 = (+bf.dataset.cx + +bf.dataset.rw / 2) * R0.width + R0.left;
  const ob = [...bf.querySelectorAll('.wnote,.wbtns')].filter(x => x.offsetHeight && x.textContent.trim()).map(x => x.getBoundingClientRect()).filter(r => r.right > x0 && r.left < x1);
  const top = 54, bot = (ob.length ? Math.min(...ob.map(r => r.top)) : R0.bottom - 50) - R0.top - 6;
  if (bot - top > 80) { bf.dataset.cy = (top + bot) / 2 / R0.height; bf.dataset.rh = (bot - top) / R0.height; }
}
function lay(i) {
  Lettore.layout(S[i], secs[i], ratio, () => disponiMedia(i), i === cur);
}
function disponiMedia(i) {
  const sec = secs[i], s = S[i]; if (s.cover || s.sec) return;
  const media = sec.querySelector('.media'), fk = k => sec.querySelector(`.m[data-k="${k}"]`);
  sec.classList.toggle('nocap', !!s.nocap); sec.classList.toggle('bleed', !!s.bleed); sec.classList.toggle('gcap', !!s.gcap);
  const g = Math.max(14, Math.min(28, innerWidth * .016)), narrow = innerWidth < 600;
  /* modello 3D come sfondo della slide */
  const bgk = s.m.findIndex(m => m.bg), others = s.m.length > 1;
  sec.classList.toggle('bgs', bgk >= 0); sec.classList.toggle('hasbg', bgk >= 0 && others); sec.classList.toggle('midbg', !!s.mid && !narrow);
  if (bgk >= 0) {
    const bf = fk(bgk); if (bf.parentNode !== sec) sec.prepend(bf); bf.classList.add('bgw');
    const fl = 0, fr = 0;
    const x0 = others && !narrow ? fl + .44 * (1 - fl - fr) : fl, x1 = 1 - fr;
    bf.dataset.cx = (x0 + x1) / 2; bf.dataset.rw = x1 - x0;
    bf.dataset.cy = others && narrow ? .76 : .47; bf.dataset.rh = others && narrow ? .48 : .86;
  }
  const idx = s.m.map((_, k) => k).filter(k => k !== bgk);
  const figs = idx.map(fk), cells = figs.map(cellOf), rs = idx.map(k => ratio(s.m[k]));
  const fill = idx.some(k => s.m[k].fill), wi = idx.map((k, j) => s.m[k].w ? j : -1).filter(j => j >= 0);
  idx.forEach((k, j) => { const c = cells[j].querySelector('.fc'), h = capHTML(s.m[k].c); if (c.innerHTML !== h) c.innerHTML = h; });
  /* telefono con più immagini: numeri sulle immagini e didascalie in elenco sotto */
  const list = narrow && idx.length > 1;
  sec.classList.toggle('listcaps', list);
  figs.forEach((f, j) => { let t = f.querySelector('.num'); if (list) { if (!t) { t = document.createElement('span'); t.className = 'num'; f.append(t); } t.textContent = j + 1; } else if (t) t.remove(); });
  if (!list && sec.querySelector('.caps')?.childElementCount && bgk < 0) caps(i, [], false);
  if (window.impaginaTavola?.(media, cells, figs, rs, s)) return;
  let rows = [], hs = [], ch = list ? 0 : 34, colW = 0;
  const lead = !!s.lead && !narrow && !fill && figs.length > 1, L0 = lead ? [0] : wi;
  const col = lead || (s.col && !narrow && !fill && wi.length === 1 && figs.length > 1);
  if (list) caps(i, [], bgk >= 0);
  const place = () => {
    rows.forEach((row, ri) => row.forEach(j => {
      const wide = fill || (narrow && wi.includes(j)); let w = col && ri === 0 ? media.clientWidth - colW - g : wide ? media.clientWidth : hs[ri] * rs[j], hh = hs[ri];
      if (lead && ri === 0) { w = Math.min(w, hs[0] * rs[j]); hh = w / rs[j]; }
      figs[j].style.height = hh + 'px'; figs[j].style.width = w + 'px'; cells[j].style.width = w + 'px';
    }));
    const key = (col ? 'c' : '') + rows.map(r => r.join(',')).join('|');
    if (media.dataset.key !== key) {
      media.dataset.key = key;
      if (col) { const d = document.createElement('div'), c = document.createElement('div'); d.className = 'mrow'; c.className = 'mcol'; c.style.gap = g + 'px';
        c.append(...rows[1].map(j => cells[j])); d.append(cells[rows[0][0]], c); media.replaceChildren(d); }
      else media.replaceChildren(...rows.map(row => { const d = document.createElement('div'); d.className = 'mrow'; d.append(...row.map(j => cells[j])); return d; }));
    }
  };
  /* Venere al centro: immagini in due colonne ai lati, il modello 3D in mezzo */
  if (s.mid && !narrow && bgk >= 0) {
    for (let pass = 0; pass < 2; pass++) {
      const Wd = media.clientWidth, Ht = media.clientHeight, Wmax = Wd * (s.mw || .27);
      const side = rws => { const n = rws.length, inv = rws.reduce((t, r) => t + 1 / r.reduce((a, j) => a + rs[j], 0), 0), gx = rws.reduce((t, r) => t + g * (r.length - 1) / r.reduce((a, j) => a + rs[j], 0), 0);
        const W = Math.min(Wmax, (Ht - (s.gcap ? 46 : 0) - n * ch - (n - 1) * g + gx) / inv);
        rws.forEach(r => { const h = (W - g * (r.length - 1)) / r.reduce((a, j) => a + rs[j], 0); r.forEach(j => { figs[j].style.height = h + 'px'; figs[j].style.width = h * rs[j] + 'px'; cells[j].style.width = h * rs[j] + 'px'; }); });
        return W; };
      const WL = side(s.mid[0]), WR = side(s.mid[1]);
      if (media.dataset.key !== 'mid') {
        media.dataset.key = 'mid';
        const mk = (c, kids) => { const d = document.createElement('div'); d.className = c; d.append(...kids); return d; };
        const colOf = rws => { const c = mk('mcol', rws.map(r => mk('mrow', r.map(j => cells[j])))); c.style.gap = g + 'px'; return c; };
        const sp = mk('mspace', []);
        const cA = colOf(s.mid[0]), cB = colOf(s.mid[1]);
        if (s.gcap) [cA, cB].forEach((c, q) => { const p = document.createElement('p'); p.className = 'fc gc'; p.innerHTML = capHTML(s.gcap[q]); c.append(p); });
        media.replaceChildren(mk('mrow mmid', [cA, sp, cB]));
      }
      /* una didascalia lunga non deve allargare la colonna e togliere spazio al modello */
      if (s.gcap) [WL, WR].forEach((w, q) => { media.querySelectorAll('.mcol')[q].style.width = w + 'px'; });
      const row = media.querySelector('.mmid'); row.style.width = '100%'; if (s.mgap) { row.style.justifyContent = 'center'; const spx = media.querySelector('.mspace'); spx.style.flex = 'none'; spx.style.width = Wd * s.mgap + 'px'; } else row.style.justifyContent = 'space-between';
      caps(i, [], true);
      const m = Math.max(0, ...cells.map(c => c.querySelector('.fc').offsetHeight)) + 6;
      if (Math.abs(m - ch) < 2) break; ch = m;
    }
    const bf = fk(bgk), sp = media.querySelector('.mspace'), R0 = sec.getBoundingClientRect();
    const L = media.querySelector('.mmid').firstChild.getBoundingClientRect(), Rr = media.querySelector('.mmid').lastChild.getBoundingClientRect();
    bf.dataset.cx = ((L.right + Rr.left) / 2 - R0.left) / R0.width; bf.dataset.rw = (Rr.left - L.right) / R0.width * (s.mrw || 1); bf.dataset.gw = (Rr.left - L.right) / R0.width; /* gw: spazio libero vero, per la foto di ripiego */
    bf.dataset.cy = .42; bf.dataset.rh = .78; fitBg(sec, bf);
    wcall(i, 'resize'); return;
  }
  if (s.rows && !narrow && bgk < 0) {
    const sc = idx.map(k => s.m[k].sc || 1), rh = s.rh || s.rows.map(() => 1), n = s.rows.length;
    for (let pass = 0; pass < 3; pass++) {
      const Wd = media.clientWidth, Ht = media.clientHeight; let u = Infinity;
      let ur = s.rows.map(() => 1);
      if (s.just) { ur = s.rows.map(row => (Wd - g * (row.length - 1)) / row.reduce((t, j) => t + rs[j] * sc[j], 0));
        const tot = s.rows.reduce((t, row, ri) => t + ur[ri] * Math.max(...row.map(j => sc[j])), 0), k = Math.min(1, (Ht - n * ch - (n - 1) * g) / tot) * .97;
        ur = ur.map(x => x * k); u = 1; }
      else {
      s.rows.forEach((row, ri) => { const sw = row.reduce((t, j) => t + rs[j] * sc[j], 0); u = Math.min(u, (Wd - g * (row.length - 1)) / (sw * rh[ri])); });
      const tot = s.rows.reduce((t, row, ri) => t + rh[ri] * Math.max(...row.map(j => sc[j])), 0);
      u = Math.min(u, (Ht - n * ch - (n - 1) * g) / tot) * .96; }
      s.rows.forEach((row, ri) => row.forEach(j => { const h = u * (s.just ? ur[ri] : rh[ri]) * sc[j], w = h * rs[j]; figs[j].style.height = h + 'px'; figs[j].style.width = w + 'px'; cells[j].style.width = w + 'px'; }));
      const key = 'R' + s.rows.map(r => r.join(',')).join('|');
      if (media.dataset.key !== key) { media.dataset.key = key; media.replaceChildren(...s.rows.map(row => { const d = document.createElement('div'); d.className = 'mrow'; if (s.ra) d.style.alignItems = s.ra; d.append(...row.map(j => cells[j])); return d; })); }
      caps(i, s.rows, false);
      const m = Math.max(0, ...cells.map(c => c.querySelector('.fc').offsetHeight)) + 6;
      if (Math.abs(m - ch) < 2) break; ch = m;
    }
    wcall(i, 'resize'); return;
  }
  for (let pass = 0; pass < 3; pass++) {
    const Wd = media.clientWidth, Ht = media.clientHeight;
    if (col) { const im = rs.map((_, j) => j).filter(j => j !== L0[0]), n = im.length; let hI = (Ht - n * ch - (n - 1) * g) / n;
      colW = Math.max(...im.map(j => hI * rs[j])); const LW = s.lw || .42; if (lead && colW > Wd * LW) { hI *= Wd * LW / colW; colW = Wd * LW; } rows = [L0, im]; hs = [Ht - ch, hI]; }
    else if (!narrow && !fill && wi.length === 1 && figs.length > 1 && figs.length <= 3) {
      const imgR = rs.reduce((t, r, j) => j === wi[0] ? t : t + r, 0);
      rs[wi[0]] = Math.max(.75, Math.min(1.8, (Wd - g * (figs.length - 1)) / (Ht - ch) - imgR));
    }
    if (col) {}
    else if (!figs.length) { rows = []; }
    else if (fill) { rows = [[0]]; hs = [Ht - ch]; }
    else if (narrow && wi.length) {
      const im = rs.map((_, j) => j).filter(j => !wi.includes(j));
      const ih = im.length ? Math.min((Wd - g * (im.length - 1)) / im.reduce((t, j) => t + rs[j], 0), (Ht - g) * (s.col ? .2 : .32)) : 0;
      rows = im.length ? [im, wi] : [wi]; hs = im.length ? [ih, Ht - ih - g - 2 * ch] : [Ht - ch];
      /* più riquadri sul telefono: uno sotto l'altro, perché ognuno occupa tutta la larghezza */
      if (wi.length > 1) {
        const tot = hs.pop() - g * (wi.length - 1), peso = wi.map(j => tot < 400 && s.m[idx[j]].w === 'worldmap' ? .45 : 1), somma = peso.reduce((t, x) => t + x, 0);
        rows.pop(); wi.forEach((j, q) => { const h = tot * peso[q] / somma; rows.push([j]); hs.push(h); figs[j].classList.toggle('basso', h < 230); });
      }
    }
    else { const b = fit(rs, Wd, Ht, g, idx.map(k => s.m[k].w ? 2.5 : 1), ch); rows = b.rows; hs = b.h; }
    caps(i, rows, bgk >= 0);
    place();
    if (list) break;
    const m = Math.max(0, ...cells.map(c => c.querySelector('.fc').offsetHeight)) + 6;
    if (Math.abs(m - ch) < 2) break; ch = m;
  }
  sec.querySelectorAll('.xm').forEach(x => {
    const fw = parseFloat(x.parentNode.style.width), fh = parseFloat(x.parentNode.style.height); if (!fw || !fh) return;
    x.setAttribute('viewBox', `0 0 ${fw} ${fh}`); const p = Math.min(fw, fh) * .08, l = x.querySelectorAll('line');
    [[p, p, fw - p, fh - p], [fw - p, p, p, fh - p]].forEach((c, j) => ['x1', 'y1', 'x2', 'y2'].forEach((k, q) => l[j].setAttribute(k, c[q])));
  });
  /* telefono: modello 3D nello spazio libero tra le immagini (con i pulsanti sotto) e le didascalie */
  if (bgk >= 0 && narrow && others) {
    const bf = fk(bgk), R0 = sec.getBoundingClientRect(), cp = sec.querySelector('.caps'), bt = bf.querySelector('.wbtns');
    const imB = Math.max(media.getBoundingClientRect().top, ...[...media.querySelectorAll('.cell')].map(c => c.getBoundingClientRect().bottom)) - R0.top + 8;
    if (bt) bt.style.top = imB + 'px';
    const top = imB + (bt ? bt.offsetHeight + 8 : 0), bot = (cp && cp.offsetHeight ? cp.getBoundingClientRect().top - R0.top : R0.height - 50) - 6;
    if (bot - top > 60) { bf.dataset.cy = (top + bot) / 2 / R0.height; bf.dataset.rh = (bot - top) / R0.height; }
  } else if (bgk >= 0 && !narrow) fitBg(sec, fk(bgk));
  wcall(i, 'resize');
}
/* didascalie: "a sinistra / a destra" oppure numeri sulle immagini */
function caps(i, rows, bg) {
  const s = S[i], sec = secs[i], ul = sec.querySelector('.caps');
  const k = s.m.findIndex(m => m.bg), others = s.m.filter(m => !m.bg);
  const html = sec.classList.contains('listcaps') ? others.map((m, j) => m.c ? `<li><i>${j + 1}</i><span>${capHTML(m.c)}</span></li>` : '').join('') + (bg && s.m[k].c ? `<li>${capHTML(s.m[k].c)}</li>` : '')
    : bg && s.m[k].c ? `<li>${capHTML(s.m[k].c)}</li>` : '';
  if (ul.innerHTML !== html) ul.innerHTML = html;
}
const st = document.createElement('style');
st.textContent = '.num{position:absolute;left:6px;top:6px;min-width:24px;height:24px;border-radius:12px;background:var(--och);color:#fff;font:700 13px/24px var(--fut);text-align:center;padding:0 6px;pointer-events:none}';
document.head.append(st);

/* ---------- navigazione: dissolvenza rapida al bianco ---------- */
let cur = -1;
const fade = $('#fade');
function show(n) {
  clearTimeout(ingresso);
  warm(n, DEV.length ? [passo(n, 1), passo(n, -1)] : []);
  const a = secs[cur], b = secs[n];
  if (cur >= 0) wcall(cur, 'leave');
  if (a) a.classList.remove('on', 'in');
  cur = n;
  b.classList.add('on', 'in');
  wcall(n, 'init');
  renderT();
  lay(n);
  document.body.classList.toggle('dk', !!(S[n].cover || S[n].sec));
  $('#prog').style.width = quota(n) + '%';
  const sosta = DEVIAZIONI.find(v => n >= v.dal - 1 && n < v.al);
  $('#cnt').dataset.n = numero(n + 1) + ' / ' + numero(sosta ? sosta.al : S.length);
  $('#cnt').textContent = (n + 1) + ' / ' + S.length;
  segnaDevia(n);
  $('#prev').disabled = n === 0;
  $('#nextlab').textContent = n === S.length - 1 ? 'Fine' : n === 0 ? 'Inizia' : 'Avanti';
  try { history.replaceState(null, '', '#slide-' + (n + 1)); } catch (e) {}
  renderLib(n);
  ingresso = setTimeout(() => cur === n && wcall(n, 'enter'), 180);
}
const {go, next, prev} = Lettore.create({
  surface: deck, fade, count: S.length, current: () => cur, show, passo,
  resize() { lay(cur); if (!$('#zoom').hidden) sizeZoom(); }
});
window.goSlide = go; window.openZoomM = (m, src, h) => openZoomM(m, src, h);
/* ---------- pagina del libro di testo ---------- */
const imgSrc = n => I(n);
const bookFile = p => `libro/p${String(p).padStart(2, '0')}.webp`;
function renderLib(n) {
  const L = S[n].lib, el = $('#lib');
  el.classList.toggle('none', !L);
  el.innerHTML = L ? `<span class="lt">Libro</span>` + L.map(p => typeof IMGS !== 'undefined' && !IMGS[bookFile(p)] ? `<span class="pp">p. ${p}</span>` : `<button data-bp="${p}" aria-label="p. ${p} · apri la pagina del libro"><img src="${imgSrc(bookFile(p))}" alt=""><b>p. ${p}</b></button>`).join('')
    : S[n].lib === 0 ? '' : `<span class="no">Sul libro non c’è</span>`;   // lib: 0 = pagina non indicata
}
$('#lib').addEventListener('click', e => {
  const b = e.target.closest('[data-bp]'); if (!b) return; e.stopPropagation();
  const p = +b.dataset.bp;
  openZoomM({ f: bookFile(p), c: `Libro di testo, pagina ${p}`, i: `Questa slide corrisponde alla pagina ${p} del libro. Tocca la pagina per ingrandire e leggere.` }, b.querySelector('img'));
});
/* ---------- pulsante T: il testo della slide in 7 lingue ---------- */
const LANGS = Lingue.elenco;
const RTL = { ar: 1, ary: 1 };
let lang = Lingue.lingua;
$('#tl').innerHTML = LANGS.map(([k, n]) => `<button data-l="${k}" lang="${k}">${n}</button>`).join('');
/* le traduzioni (tr.js) si scaricano solo quando si apre il pannello T */
const loadTR = () => { if (loadTR.on) return; loadTR.on = 1; const s = document.createElement('script'); s.src = 'tr.js'; s.onerror = () => { loadTR.on = 0; Lettore.avviso($('#tp'), 'Traduzione non disponibile. Riprova cambiando lingua.'); }; s.onload = () => { window.TR_OK = 1; renderT(); if (cur >= 0) lay(cur); }; document.head.append(s); };
function renderT() {
  if ($('#tp').hidden || cur < 0) return;
  if (lang !== 'it' && lang !== 'en' && lang !== 'fr') loadTR();
  const s = S[cur], t = (lang !== 'it' && window.TR_OK && TR[lang] && TR[lang][s.h]) || [Lingue.t(s.h), Lingue.t(s.p)], tr = t[0] !== s.h || Lingue.ha(s.h);
  const box = $('#tx'); box.lang = tr ? lang : 'it'; box.dir = tr && RTL[lang] ? 'rtl' : 'ltr'; // testo non tradotto: resta italiano, da sinistra
  box.innerHTML = `<div class="hd"><p class="kick">${Lingue.t(CH[s.ch])} · ${numero(cur + 1)}</p><h2>${t[0]}</h2></div><p>${t[1]}</p>`;
  $('#tl').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
}
$('#tb').onclick = () => { const p = $('#tp'); p.hidden = !p.hidden; $('#tb').setAttribute('aria-pressed', !p.hidden); document.body.classList.toggle('tpo', !p.hidden); renderT(); if (cur >= 0) lay(cur); };
$('#tl').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('prei-lang', lang); } catch (x) {} renderT(); if (cur >= 0) lay(cur); });
document.addEventListener('lingue', () => { renderT(); if (cur >= 0) lay(cur); });
$('#tx').addEventListener('click', e => e.stopPropagation());

$('#next').onclick = next; $('#prev').onclick = prev;

deck.addEventListener('click', e => {
  if (e.target.closest(".w,iframe,video,canvas") && !e.target.closest("[data-open]")) return;
  const o = e.target.closest('[data-open]'); if (o) { openZoom(cur, +o.dataset.open); return; }
  const f = e.target.closest('.m.zo'); if (f) { openZoom(+f.dataset.s, +f.dataset.k); return; }
  if (e.target.closest('.w,button,a,input')) return;
  if (e.pointerType === 'mouse') e.clientY > innerHeight / 2 ? next() : prev();
});
addEventListener('keydown', e => {
  if (!$('#zoom').hidden) { if (e.key === 'Escape') closeZoom(); return; }
  if (!$('#idx').hidden) { if (e.key === 'Escape') $('#idxb').click(); return; }
  if (e.key === 'Escape' && !$('#tp').hidden) { $('#tb').click(); return; }
  if ((e.key === 't' || e.key === 'T') && !(e.target.closest && e.target.closest('input'))) { $('#tb').click(); return; }
  if (e.target.closest && e.target.closest('input')) return;
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});
addEventListener('hashchange', () => { const m = /^#slide-(\d+)$/.exec(location.hash); if (m) go(+m[1] - 1); });

/* ---------- zoom con punti da toccare ---------- */
const zim = $('#zim'), zin = $('#zin'), zimg = $('#zimg');
let zm = null, zr = 1.5;
function sizeZoom() {
  const st = $('#zst'), W = st.clientWidth, H = st.clientHeight;
  const w = Math.min(W, H * zr), h = w / zr; zim.style.width = w + 'px'; zim.style.height = h + 'px';
}
function openZoom(si, k, h) {
  const src = (S[si].cover || S[si].sec) ? null : secs[si].querySelector(`.m[data-k="${k}"]`);
  openZoomM(S[si].m[k], src, h);
}
function openZoomM(m, src, h) {
  zm = m; zr = ratio(m);
  zimg.src = I(m.fw || m.f); zimg.alt = m.c;
  zim.classList.toggle('paper', !!m.pa); unmag();
  $('#zcap').textContent = m.c; $('#ztxt').textContent = m.i || '';
  zin.querySelectorAll('.hs,.bub').forEach(x => x.remove());
  (m.hs || []).forEach((p, j) => { const b = document.createElement('button'); b.className = 'hs'; b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.textContent = j + 1; b.setAttribute('aria-label', p[2]); b.onclick = ev => { ev.stopPropagation(); pick(j); }; zin.append(b); });
  $('#zl').innerHTML = (m.hs || []).map((p, j) => `<li><button data-j="${j}"><i>${j + 1}</i>${esc(p[2])}</button></li>`).join('');
  $('#zoom').hidden = false; sizeZoom();
  if (src && !rm) {
    const a = src.getBoundingClientRect(), b = zim.getBoundingClientRect();
    zim.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  $('#zoom').animate([{ backgroundColor: 'rgba(16,12,9,0)' }, { backgroundColor: 'rgba(16,12,9,.94)' }], { duration: 300 });
  $('#zx').focus({ preventScroll: true });
  if (h != null) pick(h);
}
function pick(j) {
  unmag();
  const p = zm.hs[j];
  zin.querySelectorAll('.hs').forEach((b, q) => b.classList.toggle('on', q === j));
  $('#zl').querySelectorAll('button').forEach((b, q) => b.classList.toggle('on', q === j));
  zin.querySelector('.bub')?.remove();
  const d = document.createElement('div'); d.className = 'bub'; d.innerHTML = `<b>${esc(p[2])}</b>${esc(p[3])}`;
  const below = p[1] < 30;
  d.style.top = below ? `calc(${p[1]}% + 24px)` : ''; d.style.bottom = below ? '' : `calc(${100 - p[1]}% + 24px)`;
  if (p[0] < 30) d.style.left = Math.max(1, p[0] - 4) + '%'; else if (p[0] > 70) d.style.right = Math.max(1, 96 - p[0]) + '%'; else { d.style.left = p[0] + '%'; d.style.transform = 'translateX(-50%)'; }
  zin.append(d);
}
function unmag() { zin.classList.remove('mag'); zin.style.transform = ''; }
zin.addEventListener('click', e => {
  if (e.target.closest('.hs')) return;
  zin.querySelector('.bub')?.remove(); zin.querySelectorAll('.on').forEach(b => b.classList.remove('on'));
  if (zin.classList.contains('mag')) { unmag(); return; }
  const r = zim.getBoundingClientRect();
  zin.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  zin.style.transform = 'scale(2.4)'; zin.classList.add('mag');
});
zin.addEventListener('pointermove', e => {
  if (!zin.classList.contains('mag') || e.pointerType !== 'mouse') return;
  const r = zim.getBoundingClientRect();
  zin.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
});
$('#zl').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.j); });
function closeZoom() { $('#zoom').hidden = true; unmag(); }
$('#zx').onclick = closeZoom;
$('#zoom').addEventListener('click', e => { if (e.target.id === 'zoom' || e.target.id === 'zst') closeZoom(); });

/* ---------- indice ---------- */
const thImg = src => { const t = /^img\/[^?#'"]+\.\w+$/.test(src) && !/^img\/th\//.test(src) ? 'img/th/' + src.slice(4).replace(/\.\w+$/, '.webp') : '';
  return t ? `<img src="${t}" data-o="${src}" onerror="this.onerror=null;this.src=this.dataset.o" alt="" loading="lazy">` : `<img src="${src}" alt="" loading="lazy">`; };
function preparaIndice() {
  if ($('#idxin').childElementCount) return;
  const scheda = (s, i) => {
  /* slide senza immagini: miniatura di riserva della Preistoria; nelle lezioni che usano questo file
     (Barocco, Ottocento, Novecento) non esiste, quindi riquadro vuoto invece di un'immagine rotta */
  const im = s.m.find(m => m.f) || {}, f = s.th || (s.cover || s.sec ? s.m[0].f : im.f);
  const src = f ? I(f) : (typeof IMGS !== 'undefined' && IMGS['image18.gif']) || 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  return `<button data-go="${i}">${thImg(src)}<em class="ixn">${numero(i + 1)}</em><span>${s.h}</span></button>`;
  };
  /* una deviazione sta tutta nel capitolo da cui parte: un riquadro giallo apre le sue schede, anche se ha più capitoli */
  const dentro = i => DEV.find(v => i >= v.dal - 1 && i < v.al), capo = v => S[v.da - 1].ch;
  $('#idxin').innerHTML = CH.map((c, ci) => {
    const mie = S.map((s, i) => s.ch !== ci || dentro(i) ? '' : scheda(s, i) + DEV.map((v, n) => v.da !== i + 1 ? '' :
      `<button type="button" class="ixdev" data-dev="${n}" aria-expanded="false" aria-controls="ixdev${n}"><span>${esc(v.t)}<small>slide ${numero(v.dal)}–${numero(v.al)}</small></span></button>`).join('')).join('');
    return !mie ? '' : `<h3>${c}</h3><div class="ig">${mie}</div>` + DEV.map((v, n) => capo(v) !== ci ? '' :
      `<div class="ig dev" id="ixdev${n}" hidden>${S.map((s, i) => dentro(i) === v ? scheda(s, i) : '').join('')}</div>`).join('');
  }).join('');
}
/* ---------- Laboratorio: tasto Lab, scheda dell'attività e scheda dei risultati ---------- */
const APPS_HTML = {};
(() => {
  const btn = document.createElement('button'); btn.id = 'labb'; btn.textContent = 'Prova tu'; btn.hidden = true; btn.setAttribute('aria-label', 'Prova tu: apri il laboratorio');
  document.body.append(btn);
  const sheet = (cls) => { const d = document.createElement('div'); d.className = 'labz ' + cls; d.hidden = true;
    d.innerHTML = '<div class="labh"><button class="labk" aria-label="Indietro">←</button><b class="labt"></b><span class="labsp"></span><button class="labr btn f">Risultati</button><button class="labx" aria-label="Chiudi">✕</button></div><div class="labc"></div>';
    document.body.append(d); return d; };
  const A = sheet('lab1'), B = sheet('lab2');
  A.querySelector('.labk').hidden = true; B.querySelector('.labr').hidden = true;
  const empty = t => `<div class="labe"><b>${t}</b><p>Questa scheda è ancora vuota.</p></div>`;
  const fill = (d, title, src, emptyText) => {
    d.querySelector('.labt').textContent = title;
    const c = d.querySelector('.labc');
    if (src) { if (c.dataset.src !== src) {
        const fr = document.createElement('iframe'); fr.title = title; fr.allow = 'fullscreen; clipboard-write';
        if (src.startsWith('app:')) { fr.src = 'app-' + src.slice(4) + '.html'; }
        else fr.src = src;
        c.replaceChildren(fr); c.dataset.src = src; } }
    else { c.innerHTML = empty(emptyText); c.dataset.src = ''; }
  };
  let curLab = null;
  const open = () => { if (!curLab) return; fill(A, curLab.t || 'Laboratorio', curLab.src, 'Laboratorio'); A.hidden = false; };
  const openRes = () => { if (!curLab) return;
    const r = curLab.res || '';
    if (r.startsWith('gal:')) { B.querySelector('.labt').textContent = 'Risultati · ' + (curLab.t || 'Laboratorio'); gallery(B.querySelector('.labc'), r.slice(4)); }
    else fill(B, 'Risultati · ' + (curLab.t || 'Laboratorio'), r, 'Risultati');
    B.hidden = false; };
  /* galleria dei lavori: schede per esercizio, miniature, foto grande */
  let LB = null, list = [], li = 0, zl = 1;
  function gallery(c, key) {
    if (c.dataset.src === 'gal:' + key) return; c.dataset.src = 'gal:' + key;
    const G = RES.G[key] || [];
    c.innerHTML = `<div class="gal"><div class="galtabs">${G.map((g, i) => `<button class="btn" data-g="${i}" aria-pressed="${i === 0}">${g.t} <small>${g.items.length}</small></button>`).join('')}</div><div class="galg"></div></div>`;
    const grid = c.querySelector('.galg');
    const show = gi => { const g = G[gi]; const rr = g.items.map(it => it[2]).sort((x, y) => x - y), ar = rr[rr.length >> 1] || 1.33; grid.style.setProperty('--ar', ar); const fix = key === 'sasso'; grid.classList.toggle('galx', fix); grid.style.gridTemplateColumns = fix ? 'repeat(3,minmax(0,1fr))' : `repeat(auto-fill,minmax(${Math.round(Math.max(140, Math.min(460, ar * 150)))}px,1fr))`; c.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.g === gi));
      grid.innerHTML = g.items.map((it, k) => `<button class="galc" data-k="${k}"><img style="${fix ? 'aspect-ratio:' + it[2] : ''}" src="${RES.D['t' + it[1]]}" alt="Lavoro della classe ${it[0]}" loading="lazy"><span>${it[0]}</span></button>`).join('');
      grid.scrollTop = 0; grid.onclick = e => { const b = e.target.closest('.galc'); if (b) openLB(g, +b.dataset.k); }; };
    c.querySelector('.galtabs').onclick = e => { const b = e.target.closest('[data-g]'); if (b) show(+b.dataset.g); };
    if (G.length < 2) c.querySelector('.galtabs').hidden = true;
    show(0);
  }
  function openLB(g, k) {
    if (!LB) {
      LB = document.createElement('div'); LB.className = 'lbz'; LB.hidden = true;
      LB.innerHTML = '<div class="lbs"><img alt=""></div><button class="lbx" aria-label="Chiudi">✕</button><button class="lbp" aria-label="Precedente">‹</button><button class="lbn" aria-label="Successivo">›</button><div class="lbb"><span class="lbc"></span><button class="lbm" aria-label="Riduci">−</button><button class="lbq" aria-label="Ingrandisci">+</button></div>';
      document.body.append(LB);
      LB.querySelector('.lbx').onclick = closeLB; LB.querySelector('.lbp').onclick = () => go(-1); LB.querySelector('.lbn').onclick = () => go(1);
      LB.querySelector('.lbq').onclick = () => zoom(Math.min(4, zl + 1)); LB.querySelector('.lbm').onclick = () => zoom(Math.max(1, zl - 1));
      LB.querySelector('img').onclick = () => zoom(zl === 1 ? 2 : 1);
      let x0 = null; const sc = LB.querySelector('.lbs');
      sc.addEventListener('pointerdown', e => { x0 = zl === 1 ? e.clientX : null; });
      sc.addEventListener('pointerup', e => { if (x0 != null && Math.abs(e.clientX - x0) > 60) go(e.clientX < x0 ? 1 : -1); x0 = null; });
    }
    list = g.items; li = k; LB.hidden = false; load();
  }
  function closeLB() { if (LB) LB.hidden = true; }
  function go(d) { li = (li + d + list.length) % list.length; load(); }
  function load() { const it = list[li], im = LB.querySelector('img'); zl = 1; im.style.cssText = ''; im.src = RES.D['r' + it[1]]; LB.querySelector('.lbs').classList.remove('zm');
    LB.querySelector('.lbc').textContent = `Classe ${it[0]} · ${li + 1} / ${list.length}`; }
  function zoom(z) { const sc = LB.querySelector('.lbs'), im = LB.querySelector('img'); const r = list[li][2];
    zl = z; if (z === 1) { im.style.cssText = ''; sc.classList.remove('zm'); return; }
    const W = sc.clientWidth, H = sc.clientHeight, fw = Math.min(W, H * r) * z;
    sc.classList.add('zm'); im.style.width = fw + 'px'; im.style.height = fw / r + 'px';
    requestAnimationFrame(() => { sc.scrollLeft = (sc.scrollWidth - W) / 2; sc.scrollTop = (sc.scrollHeight - H) / 2; }); }
  const close = d => { d.hidden = true; };
  btn.onclick = open;
  A.querySelector('.labx').onclick = () => close(A);
  A.querySelector('.labr').onclick = openRes;
  B.querySelector('.labx').onclick = () => { close(B); close(A); };
  B.querySelector('.labk').onclick = () => close(B);
  addEventListener('keydown', e => { if (LB && !LB.hidden) { if (e.key === 'Escape') closeLB(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); e.stopImmediatePropagation(); return; } if (!A.hidden || !B.hidden) { if (e.key === 'Escape') { if (!B.hidden) close(B); else close(A); } e.stopImmediatePropagation(); } }, true);
  const sync = () => { const n = parseInt(($('#cnt') || {}).textContent, 10); const s = S[n - 1]; curLab = s && s.lab || null; btn.hidden = !curLab; };
  new MutationObserver(sync).observe($('#cnt'), { childList: true, characterData: true, subtree: true }); sync();
})();

/* ---------- tema chiaro / scuro ---------- */
const THEMES = [['', 'Automatico'], ['light', 'Chiaro'], ['dark', 'Scuro']];
let theme = ''; try { theme = localStorage.getItem('prei-theme') || ''; } catch (e) {}
function setTheme(t) {
  theme = t; const r = document.documentElement;
  if (t) r.dataset.theme = t; else delete r.dataset.theme;
  try { localStorage.setItem('prei-theme', t); } catch (e) {}
  document.querySelectorAll('#themes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
}
$('#idx').insertAdjacentHTML('afterbegin', `<div class="themes"><span>Tema</span><div id="themes">${THEMES.map(([k, n]) => `<button data-t="${k}">${n}</button>`).join('')}</div></div>`);
$('#themes').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { e.stopPropagation(); setTheme(b.dataset.t); } });
if (theme) setTheme(theme); else document.querySelectorAll('#themes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === ''));
$('#idxb').onclick = e => { e.stopPropagation(); const x = $('#idx'); if (x.hidden) preparaIndice(); x.hidden = !x.hidden; $('#idxb').textContent = x.hidden ? 'Indice' : 'Chiudi'; };
$('#idx').addEventListener('click', e => { const v = e.target.closest('[data-dev]'); if (v) { const su = v.getAttribute('aria-expanded') !== 'true'; v.setAttribute('aria-expanded', String(su)); $('#ixdev' + v.dataset.dev).hidden = !su; return; }
  const b = e.target.closest('[data-go]'); if (b) { $('#idx').hidden = true; $('#idxb').textContent = 'Indice'; go(+b.dataset.go); } });

const m0 = /^#slide-(\d+)$/.exec(location.hash);
go(m0 ? +m0[1] - 1 : 0);
}


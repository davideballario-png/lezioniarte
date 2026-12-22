
{
const $ = s => document.querySelector(s);
const I = f => (window.IMGDATA && IMGDATA[f]) || f || '';
const deck = $('#deck'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ratio = m => m.r || R[m.f] || 1.5;
const capHTML = c => { if (!c || !c.trim()) return ''; const m = /(, |\. |: )/.exec(c); return m ? `<b>${esc(c.slice(0, m.index + 1))}</b> ${esc(c.slice(m.index + 2))}` : `<b>${esc(c)}</b>`; };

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
   <div class="ct"><p class="kick">Capitolo ${s.ch + 1}</p><h1>${[...s.h.toUpperCase()].map((c, j) => `<span style="--i:${j}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</h1><p>${s.p}</p>
   ${s.m[0].c ? `<button class="chip" data-open="0">${esc(s.m[0].c)}</button>` : ''}</div></section>`;
  if (s.cover) return `<section class="slide cover" id="s${i}"><img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}"${s.pos ? ` style="object-position:${s.pos}"` : ''}><div class="veil"></div>
   <div class="ct"><h1${s.h.includes('\n') ? ' class="ml"' : ''}>${(() => { let j = 0; return s.h.toUpperCase().split('\n').map(l => `<span class="ln">${[...l].map(c => `<span style="--i:${j++}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</span>`).join(''); })()}</h1>
   ${s.chip ? `<button class="chip" data-open="0">${esc(s.chip)}</button>` : ''}</div></section>`;
  if (!s.m.length) return `<section class="slide tonly${s.big ? ' big' : ''}" id="s${i}"><div class="txt">${s.h ? `<h2>${esc(s.h)}</h2>` : ''}<p>${s.p || ''}</p></div></section>`;
  return `<section class="slide${s.dark ? ' dark' : ''}" id="s${i}"><div class="media">${s.m.map((m, k) => fig(m, i, k)).join('')}</div><ul class="caps"></ul></section>`;
}).join(''));
const secs = [...deck.children];
const cellOf = f => { if (f.parentNode.classList.contains('cell')) return f.parentNode;
  const c = document.createElement('div'); c.className = 'cell'; f.replaceWith(c); c.append(f);
  const p = document.createElement('p'); p.className = 'fc'; c.append(p); return c; };

/* widget */
const warm = Lettore.immagini(secs);
const wcall = Lettore.widgets(secs, S, (f, m) => W[m.w]?.(f, m));
let ingresso;


/* ---------- impaginazione: tutte le immagini alla stessa altezza per riga ---------- */
const fit = Lettore.fitRows;
function lay(i) {
  Lettore.layout(S[i], secs[i], ratio, () => disponiMedia(i), i === cur);
}
function disponiMedia(i) {
  const sec = secs[i], s = S[i]; if (s.cover || s.sec || !s.m.length) return;
  const media = sec.querySelector('.media'), fk = k => sec.querySelector(`.m[data-k="${k}"]`);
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
  const col = s.col && !narrow && !fill && wi.length === 1 && figs.length > 1;
  if (list) caps(i, [], bgk >= 0);
  const place = () => {
    rows.forEach((row, ri) => row.forEach(j => {
      const wide = fill || (narrow && wi.includes(j)), w = col && ri === 0 ? media.clientWidth - colW - g : wide ? media.clientWidth : hs[ri] * rs[j];
      figs[j].style.height = hs[ri] + 'px'; figs[j].style.width = w + 'px'; cells[j].style.width = w + 'px';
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
      const Wd = media.clientWidth, Ht = media.clientHeight, Wmax = Wd * .31;
      const side = rws => { const n = rws.length, inv = rws.reduce((t, r) => t + 1 / r.reduce((a, j) => a + rs[j], 0), 0), gx = rws.reduce((t, r) => t + g * (r.length - 1) / r.reduce((a, j) => a + rs[j], 0), 0);
        const W = Math.min(Wmax, (Ht - n * ch - (n - 1) * g + gx) / inv);
        rws.forEach(r => { const h = (W - g * (r.length - 1)) / r.reduce((a, j) => a + rs[j], 0); r.forEach(j => { figs[j].style.height = h + 'px'; figs[j].style.width = h * rs[j] + 'px'; cells[j].style.width = h * rs[j] + 'px'; }); });
        return W; };
      const WL = side(s.mid[0]), WR = side(s.mid[1]);
      if (media.dataset.key !== 'mid') {
        media.dataset.key = 'mid';
        const mk = (c, kids) => { const d = document.createElement('div'); d.className = c; d.append(...kids); return d; };
        const colOf = rws => { const c = mk('mcol', rws.map(r => mk('mrow', r.map(j => cells[j])))); c.style.gap = g + 'px'; return c; };
        const sp = mk('mspace', []);
        media.replaceChildren(mk('mrow mmid', [colOf(s.mid[0]), sp, colOf(s.mid[1])]));
      }
      const row = media.querySelector('.mmid'); row.style.justifyContent = 'space-between'; row.style.width = '100%';
      caps(i, [], true);
      const m = Math.max(0, ...cells.map(c => c.querySelector('.fc').offsetHeight)) + 6;
      if (Math.abs(m - ch) < 2) break; ch = m;
    }
    const bf = fk(bgk), sp = media.querySelector('.mspace'), R0 = sec.getBoundingClientRect();
    const L = media.querySelector('.mmid').firstChild.getBoundingClientRect(), Rr = media.querySelector('.mmid').lastChild.getBoundingClientRect();
    bf.dataset.cx = ((L.right + Rr.left) / 2 - R0.left) / R0.width; bf.dataset.rw = (Rr.left - L.right) / R0.width;
    bf.dataset.cy = .5; bf.dataset.rh = .9;
    wcall(i, 'resize'); return;
  }
  for (let pass = 0; pass < 3; pass++) {
    const Wd = media.clientWidth, Ht = media.clientHeight;
    if (col) { const im = rs.map((_, j) => j).filter(j => j !== wi[0]), n = im.length, hI = (Ht - n * ch - (n - 1) * g) / n;
      colW = Math.max(...im.map(j => hI * rs[j])); rows = [wi, im]; hs = [Ht - ch, hI]; }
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
    }
    else { const b = fit(rs, Wd, Ht, g, idx.map(k => s.m[k].w ? 2.5 : 1), ch); rows = b.rows; hs = b.h; } /* "tight" (97%) ora vale per tutte le slide */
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
  wcall(i, 'resize');
}
/* didascalie: "a sinistra / a destra" oppure numeri sulle immagini */
function caps(i, rows, bg) {
  const s = S[i], sec = secs[i], ul = sec.querySelector('.caps');
  const k = s.m.findIndex(m => m.bg), others = s.m.filter(m => !m.bg);
  const html = sec.classList.contains('listcaps') ? others.map((m, j) => `<li><i>${j + 1}</i><span>${capHTML(m.c)}</span></li>`).join('') + (bg ? `<li>${capHTML(s.m[k].c)}</li>` : '')
    : bg ? `<li>${capHTML(s.m[k].c)}</li>` : '';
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
  warm(n);
  const a = secs[cur], b = secs[n];
  if (cur >= 0) wcall(cur, 'leave');
  if (a) a.classList.remove('on', 'in');
  cur = n;
  b.classList.add('on', 'in');
  wcall(n, 'init');
  renderT();
  lay(n);
  document.body.classList.toggle('dk', !!(S[n].cover || S[n].sec || S[n].dark));
  $('#prog').style.width = (n / (S.length - 1) * 100) + '%';
  $('#cnt').textContent = (n + 1) + ' / ' + S.length;
  $('#prev').disabled = n === 0;
  $('#nextlab').textContent = n === S.length - 1 ? 'Fine' : n === 0 ? 'Inizia' : 'Avanti';
  try { history.replaceState(null, '', '#slide-' + (n + 1)); } catch (e) {}
  renderLib(n);
  ingresso = setTimeout(() => cur === n && wcall(n, 'enter'), 180);
}
const {go, next, prev} = Lettore.create({
  surface: deck, fade, count: S.length, current: () => cur, show,
  resize() { lay(cur); if (!$('#zoom').hidden) sizeZoom(); }
});
window.goSlide = go;
/* ---------- pagina del libro di testo ---------- */
const imgSrc = n => I(n);
const bookFile = p => `libro/p${String(p).padStart(2, '0')}.webp`;
function renderLib(n) {
  const L = S[n].lib, el = $('#lib');
  if (!S.some(x => x.lib)) { el.hidden = true; return; }
  el.classList.toggle('none', !L);
  el.innerHTML = L ? `<span class="lt">Libro</span>` + L.map(p => `<button data-bp="${p}" aria-label="p. ${p} · apri la pagina del libro"><img src="${imgSrc(bookFile(p))}" alt=""><b>p. ${p}</b></button>`).join('')
    : `<span class="no">Sul libro non c’è</span>`;
}
$('#lib').addEventListener('click', e => {
  const b = e.target.closest('[data-bp]'); if (!b) return; e.stopPropagation();
  const p = +b.dataset.bp;
  openZoomM({ f: bookFile(p), c: `Libro di testo, pagina ${p}`, i: `Questa slide corrisponde alla pagina ${p} del libro. Tocca la pagina per ingrandire e leggere.` }, b.querySelector('img'));
});
/* ---------- pulsante T: il testo della slide in 7 lingue ---------- */
const LANGS = [['it', 'Italiano'], ['en', 'English'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['es', 'Español'], ['wo', 'Wolof']];
const RTL = { ar: 1, ary: 1 };
let lang = 'it'; try { lang = localStorage.getItem('prei-lang') || 'it'; } catch (e) {}
if (!LANGS.some(l => l[0] === lang)) lang = 'it';
$('#tl').hidden = LANGS.length < 2;
$('#tl').innerHTML = LANGS.map(([k, n]) => `<button data-l="${k}" lang="${k}">${n}</button>`).join('');
/* le traduzioni (tr.js) si scaricano solo quando si apre il pannello T */
const loadTR = () => { if (loadTR.on) return; loadTR.on = 1; const s = document.createElement('script'); s.src = 'tr.js'; s.onerror = () => { loadTR.on = 0; Lettore.avviso($('#tp'), 'Traduzione non disponibile. Riprova cambiando lingua.'); }; s.onload = () => { window.TR_OK = 1; renderT(); if (cur >= 0) lay(cur); }; document.head.append(s); };
/* testi scritti per ogni slide (testi.js): usati solo se la slide è quella giusta */
const TX = i => { const t = window.TESTI && TESTI[i], s = S[i]; if (!t || !s) return null; const m = (s.m || [])[0] || {}; const k = m.f || m.w || (s.h || '') + '|' + (s.p || '').slice(0, 20); return t.k === k ? t : null; };
function renderT() {
  if ($('#tp').hidden || cur < 0) return;
  /* altre lingue (tr.js): titolo e testo già tradotti, didascalie comprese */
  if (lang !== 'it' && lang !== 'en') { loadTR(); const s = S[cur], t = window.TR_OK && TR[lang] && TR[lang][cur]; if (t) { const ch = (TR[lang]._ch || [])[s.ch] || CH[s.ch]; const box = $('#tx'); box.lang = lang; box.dir = RTL[lang] ? 'rtl' : 'ltr'; box.innerHTML = `<div class="hd"><p class="kick">${esc(ch)} · ${cur + 1}</p><h2>${esc(t[0])}</h2></div><div>${String(t[1]).split('\n').map(x => `<p>${esc(x)}</p>`).join('')}</div>`; $('#tl').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang)); return; } }
  /* italiano o inglese: titolo, testo e didascalie delle immagini della slide */
  const T = x => (lang === 'en' && window.EN && x && EN[x]) || x || '';
  const s = S[cur], caps = (s.m || []).map(m => m.c).filter(Boolean).map(T), X = TX(cur) || {}, en = lang === 'en';
  const box = $('#tx'); box.lang = lang; box.dir = 'ltr';
  const h = ((en ? X.eh : X.h) || T(s.h)).replace(/\n/g, ' '), mine = (en ? X.ep : X.p) || '', p = [mine, T(s.p)].filter(Boolean).join('\n\n');
  box.innerHTML = `<div class="hd"><p class="kick">${esc(T(CH[s.ch]))} · ${cur + 1}</p>${h ? `<h2>${esc(h)}</h2>` : ''}</div><div>${p ? p.split('\n\n').map(x => `<p>${esc(x)}</p>`).join('') : ''}${caps.length ? `<ul class="txc">${caps.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}${!p && !caps.length ? `<p class="txe">${lang === 'en' ? 'This slide has no text.' : 'Questa slide non ha testo.'}</p>` : ''}</div>`;
  $('#tl').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
}
$('#tb').onclick = () => { const p = $('#tp'); p.hidden = !p.hidden; $('#tb').setAttribute('aria-pressed', !p.hidden); document.body.classList.toggle('tpo', !p.hidden); renderT(); if (cur >= 0) lay(cur); };
$('#tl').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('prei-lang', lang); } catch (x) {} renderT(); if (cur >= 0) lay(cur); });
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
  $('#idxin').innerHTML = CH.map((c, ci) => !S.some(s => s.ch === ci) ? '' : `<h3>${c}</h3><div class="ig">${S.map((s, i) => s.ch !== ci ? '' : (() => {
  const im = s.m.find(m => m.f) || {};
  return `<button data-go="${i}">${im.f ? thImg(I(im.f)) : `<div class="noimg">${esc(s.p || '').slice(0, 60)}</div>`}<em class="ixn">${i + 1}</em><span>${esc((s.h || ((TX(i) || {}).h) || '').replace(/\n/g, ' ')) || '&nbsp;'}</span></button>`;
})()).join('')}</div>`).join('');
}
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
$('#idx').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { $('#idx').hidden = true; $('#idxb').textContent = 'Indice'; go(+b.dataset.go); } });

const m0 = /^#slide-(\d+)$/.exec(location.hash);
go(m0 ? +m0[1] - 1 : 0);
}


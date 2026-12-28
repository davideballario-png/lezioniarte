
{
const $ = s => document.querySelector(s);
const deck = $('#deck'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ratio = m => (m.rn && innerWidth < 600 ? m.rn : m.r) || R[m.f] || 1.5;
const paras = t => String(t || '').split(/\n+/).filter(x => x.trim()).map(x => `<p>${esc(x)}</p>`).join('');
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
  if (s.sec) return `<section class="slide cover sec" id="s${i}">${s.m[0] ? `<img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}"${s.pos ? ` style="object-position:${s.pos}!important"` : ''}>` : ''}<div class="veil"></div>
   <div class="ct"><p class="kick">${s.kick || 'Capitolo ' + (s.ch + 1)}</p><h1>${(() => { let j = 0; return s.h.toUpperCase().split(' ').map(w => `<span class="wd">${[...w].map(c => `<span style="--i:${j++}">${c}</span>`).join('')}</span>`).join(''); })()}</h1>${s.p ? `<p>${esc(s.p)}</p>` : ''}${s.m[0] ? `<button class="chip" data-open="0">${esc(s.m[0].c)}</button>` : ''}</div></section>`;
  if (s.cover) return `<section class="slide cover" id="s${i}"><img class="bgi" src="${I(s.m[0].f)}" alt="${esc(s.m[0].c)}"><div class="veil"></div>
   <div class="ct"><h1 style="font-size:min(12.5vw,${(86 / (Math.max(...s.h.split(' ').map(w => w.length)) * .7)).toFixed(2)}vw,210px)">${(() => { let j = 0; return s.h.toUpperCase().split(' ').map(w => `<span class="cw">${[...w].map(c => `<span style="--i:${j++}">${c}</span>`).join('')}</span>`).join(''); })()}</h1>
   <button class="chip" data-open="0">${esc(s.m[0].c)}</button></div></section>`;
  /* slide di solo testo: il testo sta sulla slide */
  if (!s.m.length) return `<section class="slide txs" id="s${i}"><div class="txt"><p class="kick">${esc(CH[s.ch])}</p><h2>${esc(s.h)}</h2>${paras(s.p)}</div></section>`;
  /* slide con immagini e testo: il testo sta a lato delle immagini */
  const tx = s.tx ? `<div class="txt"><h2>${esc(s.h)}</h2>${paras(s.p)}</div>` : '';
  return `<section class="slide${s.tx ? ' side' : ''}" id="s${i}"><div class="media">${s.m.map((m, k) => fig(m, i, k)).join('')}</div>${tx}<ul class="caps"></ul></section>`;
}).join(''));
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
/* illustrazioni delle slide di solo testo: le usa lim.js */
window.ILLUSTRAZIONI = Object.fromEntries(S.map((s, i) => [i + 1, s.art]).filter(x => x[1]));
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
  /* fianco: l'animazione da un lato, grande, e le immagini in una colonna accanto (righe = indici di m) */
  if (s.fianco && !narrow) {
    const w = wi[0]; let ca = s.fianco.map(() => 0);
    for (let pass = 0; pass < 3; pass++) {
      const Wd = media.clientWidth, Ht = media.clientHeight, inv = s.fianco.map(r => 1 / r.reduce((t, j) => t + rs[j], 0));
      const fissi = g * (s.fianco.length - 1) + ca.reduce((t, x) => t + x, 0) - s.fianco.reduce((t, r, q) => t + g * (r.length - 1) * inv[q], 0);
      const CW = Math.min(Wd * .52, (Ht - 2 - fissi) / inv.reduce((t, x) => t + x, 0)), W1 = Wd - CW - g * 1.5;
      let tot = fissi + s.fianco.reduce((t, r, q) => t + CW * inv[q], 0);
      s.fianco.forEach((r, q) => { const h = (CW - g * (r.length - 1)) * inv[q]; r.forEach(j => { figs[j].style.height = h + 'px'; figs[j].style.width = cells[j].style.width = h * rs[j] + 'px'; }); });
      figs[w].style.width = cells[w].style.width = W1 + 'px'; figs[w].style.height = Math.min(Ht - 2, Math.max(tot, W1 / 1.5)) + 'px';
      if (media.dataset.key !== 'fianco') {
        media.dataset.key = 'fianco';
        const d = document.createElement('div'), c = document.createElement('div'); d.className = 'mrow'; c.className = 'mcol'; c.style.gap = d.style.gap = g + 'px';
        c.append(...s.fianco.map(r => { const x = document.createElement('div'); x.className = 'mrow'; x.style.gap = g + 'px'; x.append(...r.map(j => cells[j])); return x; }));
        d.style.alignItems = 'center'; d.append(cells[w], c); media.replaceChildren(d);
      }
      caps(i, [], false);
      const m = s.fianco.map(r => Math.max(...r.map(j => cells[j].querySelector('.fc').offsetHeight)) + 2);
      if (m.every((x, q) => Math.abs(x - ca[q]) < 2)) break; ca = m;
    }
    wcall(i, 'resize'); return;
  }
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
  wcall(i, 'resize');
}
/* didascalie: "a sinistra / a destra" oppure numeri sulle immagini */
function caps(i, rows, bg) {
  const s = S[i], sec = secs[i], ul = sec.querySelector('.caps');
  const k = s.m.findIndex(m => m.bg), others = s.m.filter(m => !m.bg);
  const html = sec.classList.contains('listcaps') ? others.map((m, j) => m.c ? `<li><i>${j + 1}</i><span>${capHTML(m.c)}</span></li>` : '').join('') + (bg ? `<li>${capHTML(s.m[k].c)}</li>` : '')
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
  $('#cnt').textContent = (n + 1) + ' / ' + S.length;
  const sosta = DEVIAZIONI.find(v => n >= v.dal - 1 && n < v.al);
  $('#cnt').dataset.n = numero(n + 1) + ' / ' + numero(sosta ? sosta.al : S.length);
  segnaDevia(n);
  $('#prev').disabled = n === 0;
  $('#nextlab').textContent = n === S.length - 1 ? 'Fine' : n === 0 ? 'Inizia' : 'Avanti';
  try { history.replaceState(null, '', '#slide-' + (n + 1)); } catch (e) {}

  ingresso = setTimeout(() => cur === n && wcall(n, 'enter'), 180);
}
const {go, next, prev} = Lettore.create({
  surface: deck, fade, count: S.length, current: () => cur, show, passo,
  resize() { lay(cur); if (!$('#zoom').hidden) sizeZoom(); }
});
window.goSlide = go;
/* ---------- pulsante T: il testo della slide; le altre lingue sono in tr.js (scheda per scheda), caricato solo se serve ---------- */
const LANGS = Lingue.elenco;
const RTL = { ar: 1, ary: 1 };
let lang = Lingue.lingua;
if (!LANGS.some(l => l[0] === lang)) lang = 'it';
$('#tl').hidden = LANGS.length < 2;
$('#tl').innerHTML = LANGS.map(([k, n]) => `<button data-l="${k}" lang="${k}">${n}</button>`).join('');
/* le traduzioni (tr.js) si scaricano solo quando si apre il pannello T */
const loadTR = () => { if (loadTR.on) return; loadTR.on = 1; const s = document.createElement('script'); s.src = 'tr.js'; s.onerror = () => { loadTR.on = 0; Lettore.avviso($('#tp'), 'Traduzione non disponibile. Riprova cambiando lingua.'); }; s.onload = () => { window.TR_OK = 1; renderT(); if (cur >= 0) lay(cur); }; document.head.append(s); };
function renderT() {
  if ($('#tp').hidden || cur < 0) return;
  if (lang !== 'it' && lang !== 'en' && lang !== 'fr') loadTR();
  const s = S[cur], t = (lang !== 'it' && window.TR_OK && TR[lang] && (TR[lang][cur] || TR[lang][s.h])) || [Lingue.t(s.h), Lingue.t(s.tt || s.p)], tr = t[0] !== s.h || Lingue.ha(s.h);
  const box = $('#tx'); box.lang = tr ? lang : 'it'; box.dir = tr && RTL[lang] ? 'rtl' : 'ltr'; // testo non tradotto: resta italiano, da sinistra
  box.innerHTML = `<div class="hd"><p class="kick">${Lingue.t(CH[s.ch])} · ${numero(cur + 1)}</p><h2>${esc(t[0])}</h2></div>${paras(t[1]) || `<p>${esc(s.m.filter(m => m.c).map(m => Lingue.t(m.c)).join(' '))}</p>`}`;
  $('#tl').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
}
$('#tb').onclick = () => { const p = $('#tp'); p.hidden = !p.hidden; $('#tb').setAttribute('aria-pressed', !p.hidden); document.body.classList.toggle('tpo', !p.hidden); renderT(); if (cur >= 0) lay(cur); };
$('#tl').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('egi-lang', lang); } catch (x) {} renderT(); if (cur >= 0) lay(cur); });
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
    const im = (s.m || []).find(m => m.f);
    const th = s.th ? `<img src="${s.th}" alt="" loading="lazy">` : im ? thImg(I(im.f)) : s.art ? thImg(I(s.art[0])) : `<i class="ti">Testo</i>`;
    return `<button data-go="${i}">${th}<em class="ixn">${numero(i + 1)}</em><span>${esc(s.h)}</span></button>`;
  };
  /* la deviazione sta nel capitolo da cui parte: un riquadro giallo apre le sue schede */
  const dentro = i => DEV.find(v => i >= v.dal - 1 && i < v.al), capo = v => S[v.da - 1].ch;
  $('#idxin').innerHTML = CH.map((c, ci) => {
    const mie = S.map((s, i) => s.ch !== ci || dentro(i) ? '' : scheda(s, i) + DEV.map((v, n) => v.da !== i + 1 ? '' :
      `<button type="button" class="ixdev" data-dev="${n}" aria-expanded="false" aria-controls="ixdev${n}"><span>${esc(v.t)}<small>slide ${numero(v.dal)}–${numero(v.al)}</small></span></button>`).join('')).join('');
    return !mie ? '' : `<h3>${c}</h3><div class="ig">${mie}</div>` + DEV.map((v, n) => capo(v) !== ci ? '' :
      `<div class="ig dev" id="ixdev${n}" hidden>${S.map((s, i) => dentro(i) === v ? scheda(s, i) : '').join('')}</div>`).join('');
  }).join('');
}
/* ---------- tema chiaro / scuro ---------- */
const THEMES = [['', 'Automatico'], ['light', 'Chiaro'], ['dark', 'Scuro']];
let theme = ''; try { theme = localStorage.getItem('lez-theme') || ''; } catch (e) {}
function setTheme(t) {
  theme = t; const r = document.documentElement;
  if (t) r.dataset.theme = t; else delete r.dataset.theme;
  try { localStorage.setItem('lez-theme', t); } catch (e) {}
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


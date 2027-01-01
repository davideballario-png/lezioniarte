/* Viaggi nel tempo: «Dal presente al passato» e «Nello stesso tempo». Dati: dati/viaggi.js.
   Indirizzo: # indice, #passato/<id>/<passo>, #tempo/<id>. A tutto schermo si va avanti con →, spazio o scorrendo col dito.
   Passato: la classe tocca un dettaglio dell'immagine di oggi; il dettaglio resta in un angolo mentre si cercano opere più lontane.
   Legame o somiglianza e didascalia compaiono al secondo tocco, dopo che la classe ha guardato. */
(() => {
'use strict';
const main = document.querySelector('main'), P = window.VIAGGI_PASSATO, S = window.VIAGGI_STESSO, root = document.documentElement;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mini = f => f.replace(/^(\/(?:lezioni\/[^/]+\/img|img\/kora|img\/viaggi)\/)(?!th\/)/, '$1th/');
// alcune immagini non hanno la miniatura: si usa quella intera
addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && /\/img\/th\//.test(i.src)) i.src = i.src.replace('/th/', '/'); }, true);
const LEZ = window.LEZIONI || [], slide = s => s ? window.INDIRIZZO_SLIDE(LEZ.find(l => l.id === s[0]), s[1]) : '';
let vis = null, V = null, k = 0, fatti = 0, punti = {};

function indice() {
  document.title = 'Viaggi nel tempo · Lezioni di arte';
  main.innerHTML = `<h1 class="pp-h1">Viaggi nel tempo</h1>
  <section class="vi-sez"><h2>Dal presente al passato</h2><p class="pp-intro">Parti da un’immagine di oggi. Scegli un dettaglio e cercalo in opere sempre più lontane.</p>
  <ul class="vi-passato">${P.map(v => `<li><a href="#passato/${v.id}/0"><span>${v.passi.map(x => `<img src="${mini(x.im)}" alt="" loading="lazy">`).join('')}</span><b>${esc(v.nome)}</b></a></li>`).join('')}</ul></section>
  <section class="vi-sez"><h2>Nello stesso tempo</h2><p class="pp-intro">Scegli un’epoca. Trovi opere nate lontano, una accanto all’altra.</p>
  <ol class="vi-tempo">${S.map(v => `<li><a href="#tempo/${v.id}"><b>${esc(v.nome)}</b><span>${v.opere.map(x => `<img src="${mini(x.im)}" alt="" loading="lazy">`).join('')}</span><small>${v.opere.map(x => esc(x.area)).join(' · ')}</small></a></li>`).join('')}</ol></section>`;
}
/* ritaglio rotondo del dettaglio scelto: x e y sono frazioni dell'immagine */
const ritaglio = (o, p) => `<i class="vi-dett" style="background-image:url('${o.im}');background-size:${(100 / .22).toFixed(0)}% auto;--x:${p[0]};--y:${p[1]};--r:${p[2]}"></i>`;
function posiziona(el) {   // centra il punto scelto nel cerchio, qualunque sia la forma dell'immagine
  const w = el.clientWidth, x = +el.style.getPropertyValue('--x'), y = +el.style.getPropertyValue('--y'), r = +el.style.getPropertyValue('--r'), W = w / .22 * Math.min(1, r) , H = W / r;
  el.style.backgroundSize = `${W}px ${H}px`; el.style.backgroundPosition = `${w / 2 - x * W}px ${w / 2 - y * H}px`;
}
const didascalia = o => `<b>${esc(o.t)}</b> ${esc(o.d)}${o.s ? ` <a href="${esc(slide(o.s))}">Slide</a>` : ''}`;
const barra = (testo, dopo) => `<nav><a href="#">Esci</a><button type="button" data-v="-1" aria-label="Indietro"${k ? '' : ' disabled'}>←</button><span>${testo}</span><button type="button" data-v="1" aria-label="Avanti"${dopo ? '' : ' disabled'}>→</button></nav>`;
function apri() {
  if (!vis) { vis = document.createElement('section'); vis.className = 'vi-vis'; vis.setAttribute('role', 'dialog'); vis.setAttribute('aria-modal', 'true'); document.body.append(vis); root.classList.add('vi-aperta'); vis.addEventListener('click', tocco); }
}
function passato(v) {
  const n = v.passi.length, o = v.passi[k], scelto = punti[v.id]; document.title = v.nome + ' · Viaggi nel tempo'; vis.setAttribute('aria-label', v.nome);
  if (k === n) {
    vis.innerHTML = `<div class="vi-fine"><h2>${esc(v.q)}</h2><div class="vi-fila">${v.passi.map((x, i) => `<figure><img src="${x.im}" alt=""><figcaption>${i ? `<em class="${x.l}">${x.l === 'legame' ? 'Legame documentato' : 'Somiglianza'}</em>` : ''}${didascalia(x)}</figcaption></figure>`).join('')}</div></div>${barra('Tutto il viaggio', false)}`; return;
  }
  vis.innerHTML = `<div class="vi-una"><h2>${k ? scelto ? 'Dove lo ritrovi?' : 'Che cosa è rimasto? Che cosa è cambiato?' : 'Scegli un dettaglio e toccalo.'}</h2><div class="vi-im"><span><img src="${o.im}" alt="${esc(o.t)}"></span></div>
    ${k && scelto ? ritaglio(v.passi[0], scelto) : ''}<p class="vi-sotto" hidden>${o.l ? `<em class="${o.l}">${o.l === 'legame' ? 'Legame documentato' : 'Somiglianza'}</em> ${esc(o.p)}<br>` : ''}${didascalia(o)}</p></div>${barra(k ? `${k} di ${n - 1}` : 'Oggi', true)}`;
  vis.querySelectorAll('.vi-dett').forEach(posiziona);
  if (!k && scelto) segno(vis.querySelector('.vi-im span'), scelto);
}
function segno(sp, p) { let c = sp.querySelector('i'); if (!c) { c = document.createElement('i'); sp.append(c); } c.style.left = p[0] * 100 + '%'; c.style.top = p[1] * 100 + '%'; }
function tempo(v) {
  document.title = v.nome + ' · Viaggi nel tempo'; vis.setAttribute('aria-label', v.nome);
  const da = Math.min(...v.opere.map(o => o.da)), a = Math.max(...v.opere.map(o => o.a)), m = Math.max(6, (a - da) * .12), A = da - m, B = a + m, pos = x => (x - A) / (B - A) * 100, anno = x => x < 0 ? -x + ' a.C.' : x <= 300 ? x + ' d.C.' : x;
  vis.innerHTML = `<div class="vi-una vi-pari"><h2>${esc(v.q)}</h2><div class="vi-fila">${v.opere.map(o => `<figure><img src="${o.im}" alt="${esc(o.t)}"><figcaption class="via"><small>${esc(o.area)}</small><b>${esc(o.t)}</b><span>${esc(o.luogo)}, ${esc(o.d)}<br>${esc(o.m)}${o.s ? ` · <a href="${esc(slide(o.s))}">Slide</a>` : ''}</span></figcaption></figure>`).join('')}</div>
    <div class="vi-linea via" role="img" aria-label="${v.opere.map(o => esc(o.area + ': ' + o.d)).join('; ')}">${v.opere.map(o => `<p><b>${esc(o.area)}</b><span><i style="left:${pos(o.da)}%;width:max(8px,${pos(o.a) - pos(o.da)}%)"></i></span></p>`).join('')}<p class="anni"><b></b><span><small style="left:${pos(da)}%">${anno(da)}</small>${pos(a) - pos(da) > 14 ? `<small style="left:${pos(a)}%">${anno(a)}</small>` : ''}</span></p>
    <p class="nota">${esc(v.legame || 'Vicine nel tempo non vuol dire che chi le ha fatte si conoscesse.')}</p></div></div>${barra(esc(v.nome), true)}`;
  vis.querySelector('[data-v="-1"]').disabled = true;
}
function passo(d) {
  const [t, id] = location.hash.slice(1).split('/');
  if (t === 'tempo') { const X = [...vis.querySelectorAll('.via')], ora = d > 0 ? !vis.querySelector('figcaption.via') ? '.vi-linea' : 'figcaption' : ''; if (d > 0) { X.filter(x => x.matches(ora)).forEach(x => x.classList.remove('via')); fatti = Math.min(2, fatti + 1); } else { const q = fatti === 2 ? '.vi-linea' : 'figcaption'; vis.querySelectorAll(q).forEach(x => x.classList.add('via')); fatti = Math.max(0, fatti - 1); }
    vis.querySelector('[data-v="1"]').disabled = fatti === 2; vis.querySelector('[data-v="-1"]').disabled = fatti === 0; return; }
  const s = vis.querySelector('.vi-sotto'); if (d > 0 && s && s.hidden) { s.hidden = false; return; }
  const n = k + d; if (n >= 0 && n <= V.passi.length) location.replace(`#passato/${id}/${n}`);
}
function tocco(e) {
  const b = e.target.closest('[data-v]'); if (b) { passo(+b.dataset.v); return; }
  const im = e.target.closest('.vi-im img'); if (!im || Math.abs(dx) > 10) return;
  const r = im.getBoundingClientRect(), p = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, r.width / r.height];
  segno(im.parentNode, p); if (!k) punti[V.id] = p;
}
let x0 = null, dx = 0; addEventListener('pointerdown', e => { x0 = vis && e.isPrimary ? e.clientX : null; dx = 0; }); addEventListener('pointerup', e => { if (vis && x0 !== null) { dx = e.clientX - x0; if (Math.abs(dx) > 70) passo(dx < 0 ? 1 : -1); } x0 = null; });
addEventListener('keydown', e => { if (!vis || e.ctrlKey || e.altKey || e.metaKey) return; if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); passo(1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); passo(-1); } else if (e.key === 'Escape') location.hash = ''; });
addEventListener('resize', () => vis && vis.querySelectorAll('.vi-dett').forEach(posiziona));
function mostra() {
  const [t, id, n] = location.hash.slice(1).split('/'); V = t === 'passato' ? P.find(x => x.id === id) : t === 'tempo' ? S.find(x => x.id === id) : null;
  if (!V) { if (vis) { vis.remove(); vis = null; root.classList.remove('vi-aperta'); document.title = 'Viaggi nel tempo · Lezioni di arte'; } return; }
  apri(); fatti = 0; if (t === 'passato') { k = Math.min(Math.max(0, +n || 0), V.passi.length); passato(V); } else { k = 0; tempo(V); }
}
indice(); mostra(); addEventListener('hashchange', mostra);
})();

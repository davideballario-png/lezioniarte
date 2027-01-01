/* «Quanto è grande davvero?» Dati: dati/scala.js (altezze vere in metri), nomi da dati/modellini.js.
   Prima gli oggetti stanno nello stesso spazio; la classe stima l'altezza spostando il cursore accanto a una sagoma di 1,50 m;
   poi «In scala» li mostra con le altezze vere. La misura non compare prima. Indirizzo: #<oggetto>/<oggetto> */
(() => {
'use strict';
const main = document.querySelector('main'), S = window.SCALA, M = window.MODELLINI, UOMO = 1.5;
const nome = id => (M.find(m => m.id === id) || {}).n || id, di = id => S.find(s => s.id === id);
const metri = x => x < 1 ? Math.round(x * 100) + ' cm' : (x < 10 ? x.toFixed(1) : Math.round(x)).toString().replace('.', ',') + ' m';
/* cursore da 2 cm a 500 m, a passi proporzionali */
const daCursore = v => .02 * Math.pow(25000, v / 100), aCursore = x => Math.log(x / .02) / Math.log(25000) * 100;
let [a, b] = location.hash.slice(1).split('/'); a = di(a) ? a : 'willendorf'; b = di(b) && b !== a ? b : a === 'partenone' ? 'willendorf' : 'partenone';
let stato = 'spazio', stime = {};
main.innerHTML = `<div class="gs-testa"><h1 class="pp-h1">Quanto è grande davvero?</h1><a href="/galleria/">Galleria</a></div>
<div class="gs-scena" aria-live="polite"><div class="gs-terra"></div></div>
<div class="gs-comandi">${['a', 'b'].map(k => `<div data-o="${k}"><select aria-label="Oggetto">${S.map(s => `<option value="${s.id}">${nome(s.id)}</option>`).join('')}</select><label>La vostra stima <output></output><input type="range" min="0" max="100" step="0.25" value="${aCursore(1.5)}"></label></div>`).join('')}
<div class="gs-tasti"><button type="button" data-s="spazio">Stesso spazio</button><button type="button" data-s="stima">Stima</button><button type="button" data-s="scala">In scala</button></div></div><p class="gs-frase"></p>`;
const scena = main.querySelector('.gs-scena'), $ = s => main.querySelector(s);
const sagoma = '<svg viewBox="0 0 50 150" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="M25 0c7 0 11 5 11 12s-5 13-11 13-11-6-11-13S18 0 25 0zM17 29h16c8 0 11 5 12 12l4 36c.6 6-6 7-7 1l-5-28-1 36 3 58c.2 8-9 8-10 0l-4-48-4 48c-1 8-10 8-10 0l3-58-1-36-5 28c-1 6-7.600 5-7-1l4-36c1-7 4-12 12-12z"/></svg>';
scena.insertAdjacentHTML('beforeend', `<figure class="uomo"><span>${sagoma}</span><figcaption>1,50 m</figcaption></figure>` + ['a', 'b'].map(k => `<figure data-f="${k}"><img alt=""><figcaption></figcaption></figure>`).join(''));
const fig = {u: scena.querySelector('.uomo'), a: scena.querySelector('[data-f=a]'), b: scena.querySelector('[data-f=b]')};
function disegna() {
  const id = {a, b}, W = scena.clientWidth, H = scena.clientHeight - 76, x = {}, h = {}, prop = {u: 50 / 150};
  for (const k of ['a', 'b']) { const im = fig[k].querySelector('img'); prop[k] = im.naturalWidth ? im.naturalWidth / im.naturalHeight : 1; }
  if (stato === 'spazio') { h.a = h.b = 1; h.u = 0; } else { h.u = UOMO; for (const k of ['a', 'b']) h[k] = stato === 'scala' ? di(id[k]).h : stime[id[k]] || UOMO; }
  const vuoto = W * .05, largh = Object.keys(h).reduce((s, k) => s + h[k] * prop[k], 0), alt = Math.max(h.u, h.a, h.b);
  const k0 = Math.min((H - 8) / alt, (W - vuoto * 4) / largh);
  let q = Math.max(vuoto, (W - largh * k0 - vuoto * 2) / 2);
  for (const k of ['u', 'a', 'b']) {
    const f = fig[k], w = h[k] * prop[k] * k0, y = h[k] * k0; f.style.width = w + 'px'; f.style.left = q + 'px'; f.firstElementChild.style.height = y + 'px'; f.hidden = !h[k]; f.classList.toggle('minimo', y < 14 && y > 0);
    q += w + (h[k] ? Math.max(vuoto, w < 120 ? 120 - w : 0) : 0);
  }
  for (const k of ['a', 'b']) {
    const o = di(id[k]), s = stime[o.id], c = main.querySelector(`[data-o=${k}]`);
    fig[k].querySelector('figcaption').innerHTML = `<b>${nome(o.id)}</b>${stato === 'scala' ? `${o.mis}${o.nota ? `<small>${o.nota}</small>` : ''}${s ? `<small>Stima: ${metri(s)}</small>` : ''}` : stato === 'stima' ? metri(s || UOMO) + '?' : ''}`;
    c.querySelector('select').value = o.id; c.querySelector('output').textContent = s ? metri(s) : ''; c.querySelector('input').value = aCursore(s || UOMO); c.querySelector('label').hidden = stato !== 'stima';
  }
  main.querySelectorAll('[data-s]').forEach(t => t.setAttribute('aria-pressed', String(t.dataset.s === stato)));
  $('.gs-frase').textContent = {spazio: 'Quale dei due è più grande? Di quanto?', stima: 'Spostate i cursori finché l’altezza vi convince. La sagoma è alta 1,50 m.', scala: 'Prima occupavano lo stesso spazio sullo schermo. Come cambia la nostra impressione quando li vediamo in scala?'}[stato];
}
function metti() { for (const [k, id] of [['a', a], ['b', b]]) { const im = fig[k].querySelector('img'), src = '/img/galleria/scala/' + id + '.webp'; if (im.getAttribute('src') !== src) { im.src = src; im.alt = nome(id); im.onload = disegna; } } history.replaceState(null, '', '#' + a + '/' + b); disegna(); }
main.addEventListener('change', e => {
  const s = e.target.closest('select'); if (!s) return; const k = s.closest('[data-o]').dataset.o, altro = k === 'a' ? b : a;
  if (s.value === altro) { [a, b] = [b, a]; } else if (k === 'a') a = s.value; else b = s.value; if (stato === 'scala') stato = 'spazio'; metti();
});
main.addEventListener('input', e => { if (e.target.type !== 'range') return; stime[e.target.closest('[data-o]').dataset.o === 'a' ? a : b] = daCursore(+e.target.value); disegna(); });
main.addEventListener('click', e => { const t = e.target.closest('[data-s]'); if (t) { stato = t.dataset.s; disegna(); } });
new ResizeObserver(disegna).observe(scena); metti();
})();

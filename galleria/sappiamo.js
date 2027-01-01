/* «Che cosa sappiamo davvero?» Un cursore separa ciò che resta dalla ricostruzione; la legenda distingue resti, integrazioni documentate e ipotesi.
   Dati e fonti: dati/sappiamo.js. Immagini: img/galleria/ieri/, stessa inquadratura. Indirizzo: #<modello>. La legenda compare a richiesta: prima risponde la classe. */
(() => {
'use strict';
const main = document.querySelector('main'), S = window.SAPPIAMO, M = window.MODELLINI, di = id => M.find(m => m.id === id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let aperta = false;
main.innerHTML = `<div class="gs-testa"><h1 class="pp-h1">Che cosa sappiamo davvero?</h1><select aria-label="Edificio">${S.map(s => `<option value="${s.id}">${esc(di(s.id).n)}</option>`).join('')}</select><a href="/galleria/">Galleria</a></div>
<div class="gk"><div class="gk-foto"><img class="ieri" alt=""><img class="oggi" alt=""><b class="s1">Oggi</b><b class="s2">Ricostruzione</b><i></i><input type="range" min="0" max="100" value="50" step="0.5" aria-label="Sposta il confine tra i resti e la ricostruzione"></div><aside hidden></aside></div>
<div class="gk-sotto"><p class="gs-frase"></p><button type="button" class="primo">Mostra che cosa sappiamo</button></div>`;
const $ = s => main.querySelector(s), foto = $('.gk-foto'), r = $('input'), lato = $('aside');
const taglia = () => foto.style.setProperty('--p', r.value + '%');
function voci(t, c, v) { return v.length ? `<section class="${c}"><h2>${t}</h2><ul>${v.map(([x, f]) => `<li>${esc(x)}<small>${f ? 'Fonte: ' + esc(f) : 'Fonte da indicare'}</small></li>`).join('')}</ul></section>` : ''; }
function mostra() {
  const s = S.find(x => x.id === location.hash.slice(1)) || S[0], m = di(s.id); $('select').value = s.id; document.title = m.n + ': che cosa sappiamo · Galleria modellini';
  $('.oggi').src = `/img/galleria/ieri/${s.id}-oggi.webp`; $('.ieri').src = `/img/galleria/ieri/${s.id}-origine.webp`; $('.oggi').alt = m.n + ' oggi'; $('.ieri').alt = m.n + ', ricostruzione';
  $('.gs-frase').textContent = window.SAPPIAMO_DOMANDA;
  lato.innerHTML = voci('Resti visibili', 'resti', s.resti) + voci('Integrazioni documentate', 'doc', s.doc) + voci('Ipotesi', 'ipo', s.ipo) + `<p><a href="${MODELLINO.pagina(m).replace('?galleria', '')}" target="_blank" rel="noopener">Apri il modello</a> <a href="${MODELLINO.slide(m)}">Vai alla lezione</a></p>`;
  aperta = false; legenda(); r.value = 50; taglia();
}
function legenda() { lato.hidden = !aperta; $('.gk').classList.toggle('con', aperta); $('.primo').textContent = aperta ? 'Nascondi' : 'Mostra che cosa sappiamo'; }
$('.primo').onclick = () => { aperta = !aperta; legenda(); };
$('select').onchange = e => { location.hash = e.target.value; };
r.oninput = taglia; addEventListener('hashchange', mostra); mostra();
})();

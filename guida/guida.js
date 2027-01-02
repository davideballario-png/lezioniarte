/* Come funziona il sito: tre strade, ognuna con «Prova subito» sulla pagina vera (lezioni/comune/guida.js).
   Indirizzi: #preparo, #classe, #casa; #ritorno è la tappa in cui l'alunno è uscito e rientra nella lezione. */
(() => {
'use strict';
const main = document.querySelector('main');
const ic = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const COMANDI = [
  ['M15 5l-7 7 7 7', 'Indietro', 'Freccia sinistra'], ['M9 5l7 7-7 7', 'Avanti', 'Freccia destra'],
  ['M4 7V4h16v3M12 4v16M8 20h8', 'Testo', 'Immagini da sole o con la spiegazione · T'],
  ['M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.3 12 14M12 17v.1', 'Domande', 'Solo dove ci sono'],
  ['M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z', 'Tema', 'Sfondo chiaro o scuro'],
  ['M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6', 'Schermo intero', 'Riempie la LIM · F'],
  ['M3 4h18v16H3zM7 8h10v8H7z', 'Solo opera', 'Nasconde tutto il resto · O']];
const TONDI = [
  ['M4 20l1.2-4.6L16.3 4.3a2.1 2.1 0 0 1 3 3L8.3 18.5zM14.2 6.4l3 3', 'Prova tu', 'Apre il laboratorio della slide', '#e0662a'],
  ['M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10', 'Cubo', 'Modello 3D a tutto schermo', ''],
  ['M9 21V3M4 5h12l4 3.5-4 3.5H4z', 'Giallo', 'Una deviazione: slide in più, poi si torna', '#d9a514'],
  ['M9 6L4 11l5 5M4 11h10a6 6 0 0 1 6 6v2', 'Blu', 'Va alla slide citata e poi riporta indietro', '#2c66a8']];
const riga = ([p, n, t, c]) => `<li><i${c ? ` style="background:${c};color:#fff"` : ''}>${ic(p)}</i><b>${n}</b><span>${t}</span></li>`;
const STRADE = {
  preparo: {t: 'Preparo una lezione', s: 'Scelgo un percorso e il tempo', img: 'quattrocento', prova: '/prepara/?guida=preparo',
    corpo: `<ol class="gu-passi">
      <li><b>Scegli il percorso.</b> In «Prepara lezione» parti da una lezione del sito e tieni solo i capitoli che ti servono.</li>
      <li><b>Imposta il tempo.</b> Dieci, trenta o cinquanta minuti: il sito calcola quante slide ci stanno e lascia posto al laboratorio.</li>
      <li><b>Ritocca la sequenza.</b> Sposta, nascondi o aggiungi slide anche da altre lezioni. Per ogni slide puoi scrivere un appunto.</li>
      <li><b>Presenta.</b> La lezione si apre alla LIM con le tue slide. Le presentazioni originali non cambiano.</li></ol>
      <p class="gu-nota">Le tue lezioni restano su questo dispositivo: con «Esporta» le porti su un altro computer. Puoi partire anche da una delle domande di <a href="/domande/">Persone come noi</a>.</p>`},
  classe: {t: 'Insegno in classe', s: 'I comandi della LIM', img: 'arte-greca', prova: '/lezioni/arte-greca/?guida=classe#slide-1',
    corpo: `<div class="gu-due"><div><h3>La barra a destra, dall’alto</h3><ul class="gu-cmd">${COMANDI.map(riga).join('')}</ul></div>
      <div><h3>I tasti tondi, solo quando servono</h3><ul class="gu-cmd tondi">${TONDI.map(riga).join('')}</ul>
      <p class="gu-nota">La mano arancione in alto a sinistra porta sempre alla Home. Tocca un’immagine per ingrandirla. «Indice» apre capitoli e slide. Mappe e modelli 3D hanno ovunque gli stessi tre tasti: +, − e «Rimetti a posto».</p></div></div>`},
  casa: {t: 'Studio a casa', s: 'Leggo, cambio lingua, riprendo', img: 'preistoria', prova: '/lezioni/preistoria/?guida=casa#slide-1',
    corpo: `<ol class="gu-passi">
      <li><b>Apri la lezione.</b> Scegli la classe in basso e tocca il volto dell’argomento.</li>
      <li><b>Leggi.</b> Con la T compare il testo accanto alle immagini.</li>
      <li><b>Cambia lingua.</b> Sopra il testo c’è la striscia blu con le lingue. La scelta vale per tutte le lezioni.</li>
      <li><b>Fermati quando vuoi.</b> Quando riapri la lezione, «Riprendi» ti riporta alla slide in cui eri rimasto.</li></ol>
      <p class="gu-nota">Senza internet? In <a href="/offline/">Lezioni senza connessione</a> salvi una lezione sul dispositivo. Per ripassare c’è lo <a href="/studio/">Studio</a>.</p>`}
};
function mostra() {
  const h = location.hash.slice(1);
  if (h === 'ritorno') {
    main.innerHTML = `<section class="gu-ritorno"><h1>Sei uscito dalla lezione</h1><p>Il sito ricorda la slide in cui eri. Riapri Preistoria e guarda in alto.</p>
      <p><a class="gu-prova" href="/lezioni/preistoria/?guida=casa&amp;passo=5">Riapri Preistoria <span aria-hidden="true">→</span></a></p></section>`;
    return;
  }
  const k = STRADE[h] ? h : '', s = STRADE[k];
  const doc = !(window.ARTE && window.ARTE.studente());
  main.innerHTML = `<header class="gu-testa"><h1>Come funziona il sito</h1><p>Che cosa devi fare oggi?</p></header>
    <nav class="gu-tre${k ? ' scelta' : ''}" aria-label="Le tre strade">${Object.keys(STRADE).map(x => `<a href="#${x}" class="fotonome"${x === k ? ' aria-current="true"' : ''}><img src="${window.VOLTO(STRADE[x].img)}" alt=""><span><b>${STRADE[x].t}</b><small>${STRADE[x].s}</small></span></a>`).join('')}</nav>
    ${s ? `<section class="gu-corpo" tabindex="-1" aria-label="${s.t}">${s.corpo}
      ${k === 'preparo' && !doc ? '<p class="gu-nota">«Prepara lezione» si usa in modalità Docente.</p>' : `<p><a class="gu-prova" href="${s.prova}">Prova subito <span aria-hidden="true">→</span></a></p>`}</section>` : ''}`;
}
addEventListener('hashchange', () => { mostra(); const c = main.querySelector('.gu-corpo'); if (c) c.focus({preventScroll: true}); });
mostra();
})();

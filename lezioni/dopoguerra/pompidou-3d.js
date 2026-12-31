/* Centre Pompidou: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/pompidou.bin (Blender).
   Metri; x = lunghezza, z = piazza (la piazza con la scala mobile è a +z). Pezzi: 0 piazza, 1 struttura, 2 solai, 3 vetri, 4 scala mobile e ascensori, 5 aria, 6 acqua, 7 elettricità, 8 persone */
{
const fronte = {t: [0, 18, 0], y: .36, p: .13, d: 178}, retro = {t: [0, 20, 0], y: -.36, p: .15, d: 178};
/* si cammina nella piazza e intorno all’edificio */
const cammina = (x, z) => Math.abs(x) > 96 || z > 71 || z < -45 || (Math.abs(x) < 85 && z > -35.5 && z < 33.5) ? null : 1.7;
window.EDIFICIO = {
  file: 'pompidou', v: '57396e05', q: 300, titolo: 'Centre Pompidou', sotto: 'Parigi, 1971-1977',
  versione: 1, versioni: [
    {n: 'Tutto', s: 'Ogni colore ha un compito', vista: fronte},
    {n: 'Struttura', s: 'Bianco: colonne, travi e tiranti reggono l’edificio', via: [3, 4, 5, 6, 7], vista: {t: [0, 18, 0], y: .3, p: .15, d: 168}},
    {n: 'Aria', s: 'Azzurro: i condotti portano aria pulita, calda o fresca', via: [3, 4, 6, 7], vista: retro},
    {n: 'Acqua', s: 'Verde: i tubi dell’acqua', via: [3, 4, 5, 7], vista: retro},
    {n: 'Elettricità', s: 'Giallo: i cavi della corrente', via: [3, 4, 5, 6], vista: retro},
    {n: 'Persone', s: 'Rosso: scala mobile e ascensori', via: [5, 6, 7], vista: fronte}],
  modi: ['est', 'int'], nomi: {est: 'Tutto l’edificio', int: 'Dalla piazza'}, nomiSubito: true, viste: {est: {...fronte}}, corsa: {}, alto: 46, ombra: 112, mira: [0, 10, 0], muro: 99, suolo: -.55, scarto: .06, vicino: 1, terra: 1, basso: -.02,
  centro: [0, 0], pianta: 100, piani: [{n: '', y: 1}], lampade: [], grana: [1, 1, 0, 0], sole: [.42, .62, .66], passo: 9, cammina, aperto: () => 1,
  luce: {est: [1.05, .95, .78, 5], spa: [1, 1, .7, 4.6], int: [1, 1, .8, 5], fuori: .8, pia: [1, 1, .7, 0]},
  punti: {'Dalla piazza': [-34, 1.7, 68, .5, -.86, .26, 86], 'Sotto la scala mobile': [58, 1.7, 40, -.9, -.44, .42, 86], 'Il lato dei tubi': [-46, 1.7, -44, .86, .5, .5, 90]},
  etichette: {
    est: [['Scala mobile nel tubo di vetro', -8, 24, 33, [1, 6]], ['Struttura di acciaio', 74, 40, 30, [1, 2]], ['Condotti dell’aria', 0, 44, -33, [1, 3]], ['Tubi dell’acqua', -20, 24, -31, 4], ['Cavi elettrici', 20, 24, -31, 5], ['Ascensori', 51, 50, -33, [1, 6]], ['Colonne', -76.8, 10, 26, 2], ['Solai lunghi 166 m', 20, 28.6, 22, 2], ['Prese d’aria', 76, 6, 60, [1, 3]], ['Piazza', -30, .4, 56, 1]],
    int: [['Scala mobile', 20, 14, 33, [1, 6]], ['Ascensori', 51, 48, -33, [1, 6]]], p0: []},
  misure: [['Lunghezza', '166 m'], ['Altezza', '42 m sulla piazza'], ['Piani', '6 sopra la piazza, alti 7 m'], ['Larghezza delle sale', 'circa 48 m senza colonne']],
  note: ['Il modello è semplificato: i tubi veri sono molti di più e hanno percorsi diversi.', 'Premi i nomi dei colori per togliere gli altri impianti e vedere solo quello che ti interessa.', 'La scala mobile sale lungo la facciata verso la piazza. I tubi sono sul lato opposto: gira il modello per vederli.', 'Le persone sono alte 1,70 m.']
};
}

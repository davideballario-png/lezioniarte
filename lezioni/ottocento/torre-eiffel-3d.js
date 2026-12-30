/* Torre Eiffel: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/torre-eiffel.bin (Blender).
   Unità: 1 = 10 m. Pezzi: 0 basi, 1-2 piloni, 3 primo piano, 4 archi, 5 piloni, 6 secondo piano, 7 piloni che si uniscono, 8 colonna, 9 terzo piano, 10 bandiera 1889, 11 antenna di oggi, 12 palazzo e persone */
{
const PIEDI = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
/* si cammina a terra, tra i quattro piloni */
const cammina = (x, z) => Math.hypot(x, z) > 24 || PIEDI.some(([a, b]) => Math.abs(x - a * 5) < 1.6 && Math.abs(z - b * 5) < 1.6) || (x > 7.5 && x < 10.1 && z > 4.1 && z < 6.1) ? null : .17;
const tutto = {t: [0, 16.9, 0], y: .33, p: .04, d: 63};
window.EDIFICIO = {
  file: 'torre-eiffel', v: 'd4dafeff', titolo: 'Torre Eiffel', sotto: 'Parigi, 1887-1889',
  versione: 5, versioni: [
    {n: '1887', s: 'Dicembre 1887: crescono i quattro piloni', via: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], colori: 1, vista: {t: [0, 2.6, 0], y: .33, p: .16, d: 30}},
    {n: 'Aprile 1888', s: 'Il primo piano unisce i piloni a 57 metri', via: [4, 5, 6, 7, 8, 9, 10, 11], colori: 1, vista: {t: [0, 3.6, 0], y: .33, p: .12, d: 32}},
    {n: 'Agosto 1888', s: 'Si arriva al secondo piano, a 115 metri', via: [7, 8, 9, 10, 11], colori: 1, vista: {t: [0, 6, 0], y: .33, p: .08, d: 38}},
    {n: '1889', s: 'Marzo 1889: la torre è finita, 312 metri con la bandiera', via: [11], colori: 1, vista: tutto},
    {n: 'Oggi', s: '330 metri con l’antenna del 2022', via: [10], apri: 0, vista: tutto}],
  montato: true, pezzi: {1: .3, 2: .7, 3: 1.4, 4: 1, 5: 2.1, 6: 2.8, 7: 3.4, 8: 4.1, 9: 4.8, 10: 5.4, 11: 5.4},
  modi: ['est', 'int'], nomi: {est: 'Tutta la torre', int: 'Da sotto'}, nomiSubito: false, viste: {est: {...tutto}}, corsa: {}, alto: 34, ombra: 30, mira: [0, 10, 0], muro: 99, suolo: -.005, scarto: .02, vicino: .4, terra: .15, basso: -.05,
  centro: [0, 0], pianta: 20, piani: [{n: '', y: 1}], lampade: [], grana: [1, 1, 0, 0], sole: [.50, .56, .66], passo: 1.6, cammina, aperto: () => 1,
  luce: {est: [1.05, .95, .74, 5.4], spa: [1, 1, .7, 4.6], int: [1, 1, .8, 5], fuori: .8, pia: [1, 1, .7, 0]},
  punti: {'Al centro, guardando in alto': [.6, .17, .4, -.7, -.7, 1.3, 88], 'Sotto un arco': [8.6, .17, .3, -1, 0, .42, 84], 'Accanto a un pilone': [2.2, .17, 8.8, .5, -.86, .5, 84], 'Dal prato': [21, .17, 9, -.92, -.4, .56, 78]},
  etichette: {
    est: [['Terzo piano, 276 m', 1.4, 27.8, 0, [4, 5], 4.8], ['Secondo piano, 115 m', 2.6, 11.7, 0, [3, 4, 5], 2.8], ['Primo piano, 57 m', 4.2, 5.6, 0, [2, 3, 4, 5], 1.4], ['Archi', 0, 3.5, 5, [3, 4, 5], 1], ['Quattro piloni', -5.4, 2.2, 5.4, 0, .3], ['Basi di pietra', 5, .3, 6.2], ['Antenna', .5, 32.4, 0, 5, 5.4], ['Bandiera', .7, 31, 0, 4], ['Palazzo di sei piani', 8.8, 2.7, 5.1]],
    int: [['Primo piano, 57 m', 3.4, 5.4, 0, [2, 3, 4, 5]], ['Secondo piano, 115 m', 0, 11.4, 0, [3, 4, 5]], ['Arco', 0, 3.9, 4.4, [3, 4, 5]], ['Traliccio', -4.6, 2.6, 4.6], ['Basi di pietra', 5, .4, 3.7]], p0: []},
  misure: [['Altezza oggi', '330 m con l’antenna (324 m fino al 2022)'], ['Altezza nel 1889', '312 m con la bandiera'], ['Lato della base', '125 m'], ['Piani', '57, 115 e 276 m da terra'], ['Pezzi di ferro', 'oltre 18 000, preparati in fabbrica']],
  note: ['Il modello è semplificato: le travi vere sono molte di più e i piani sono più ricchi di dettagli.', 'Le fasi del cantiere seguono le fotografie dell’epoca. Le date indicano a che punto era la costruzione.', 'La torre è stata ridipinta molte volte: all’inizio era rossa, oggi è di un giallo-bruno. I colori del modello sono indicativi.', 'Il palazzo di sei piani e le persone, alte 1,70 m, servono a capire quanto è grande la torre.']
};
}

/* Cupola di San Pietro: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/cupola-san-pietro.bin (Blender).
   Metri; y = 0 alla base del tamburo, a circa 53 m da terra. Pezzi: 0 tamburo, 1 finestre, 2 colonne, 3 cornici, 4 base, 5 calotta interna, 6 costoloni dorati, 7 calotta esterna, 8 costoloni e finestrelle, 9 anello, 10 lanterna, 11 palla e croce, 12 persone */
{
const v = (t, p, d) => ({t: [0, t, 0], y: .31, p, d});
window.EDIFICIO = {
  file: 'cupola-san-pietro', v: '635011a8', titolo: 'La cupola di San Pietro', sotto: 'Michelangelo, dal 1547; finita da Giacomo della Porta nel 1590',
  versione: 3, versioni: [
    {n: '1564', s: 'Quando Michelangelo muore è costruito il tamburo', via: [5, 6, 7, 8, 9, 10, 11], vista: v(12, .4, 120)},
    {n: 'La calotta interna', s: 'Senza la calotta esterna si vede quella interna', via: [7, 8], vista: v(30, .3, 150)},
    {n: 'Oggi', s: 'Finita da Giacomo della Porta nel 1590', vista: v(34, .16, 160)}],
  viste: {est: v(34, .16, 160), z: {t: [0, 36, 0], y: .5, p: .05, d: 150}, x: {t: [0, 36, 0], y: 1.0, p: .05, d: 150}, y: {t: [0, 18, 0], y: .5, p: 1.05, d: 124}},
  corsa: {z: [-28, 28], x: [-28, 28], y: [1, 66]}, taglio: {y: 24.013, z: .013, x: .013}, alto: 80, ombra: 66, mira: [0, 30, 0], muro: 22, suolo: -3.6, scarto: .04, vicino: 1,
  modi: ['est', 'spa', 'int'], centro: [0, 0], pianta: 68, piani: [{n: '', y: 8}], lampade: [], grana: [.24, .6, 0, 0], sole: [.62, .6, .5], passo: 6,
  luce: {est: [1.05, .95, .7, 5], spa: [.7, 1.5, 1.0, 4.2], int: [.75, 1.6, 1.4, 4.6], pia: [.3, 2.4, 1.4, 0]},
  dentro: (x, z) => Math.hypot(x, z) < 20.5, aperto: (x, z, ver) => ver === 1 ? .8 : 0,
  punti: {'Guardando in alto': [-6, 1.7, 0, 1, 0, 1.2, 92], 'Dal ballatoio': [-19.6, 3, 0, 1, 0, .45, 90]},
  etichette: {
    est: [['Tamburo', 0, 9, 27], ['Coppie di colonne', 21, 9, 24], ['Costoloni', 12, 43, 17, [2, 3]], ['Finestrelle', -6, 38, 23, [2, 3]], ['Calotta esterna', 0, 47, 14, 3], ['Calotta interna', 0, 42, 14, 2], ['Lanterna', 0, 61, 5, [2, 3]], ['Palla e croce', 0, 75, 0, [2, 3]]],
    z: [['Calotta interna', -19, 34, 0, [2, 3]], ['Calotta esterna', 25, 36, 0, 3], ['Tamburo', -24, 9, 0], ['Lanterna', 0, 61, 0, [2, 3]], ['Coppie di colonne', 31, 9, 0]],
    x: [['Due calotte', 0, 36, 23, 3], ['Tamburo', 0, 9, 25], ['Lanterna', 0, 61, 0, [2, 3]]], y: [['Muro del tamburo', 24, 24, 0], ['Contrafforti', 0, 24, 27]],
    int: [['Finestre del tamburo', 21, 8, 0], ['Costoloni', 14, 38, 6, [2, 3]], ['Lanterna', 0, 52, 0, [2, 3]]], p0: []},
  misure: [['Diametro interno', '42,56 m (a Firenze 45,5 m)'], ['Altezza dal pavimento della chiesa', 'circa 136 m con la croce'], ['Calotte', '2, con uno spazio in mezzo'], ['Costoloni', '16 (a Firenze 8)']],
  note: ['Il modello comincia dal tamburo, a circa 53 metri da terra: la basilica sotto non c’è.', 'I mosaici dell’interno, gli stucchi e le iscrizioni non sono disegnati. Le parti piccole sono semplificate.', 'Giacomo della Porta costruì la cupola un po’ più alta e appuntita di come l’aveva pensata Michelangelo.', 'Le date indicano a che punto era il cantiere in modo approssimativo.', 'Le persone sono alte 1,70 m.']
};
}

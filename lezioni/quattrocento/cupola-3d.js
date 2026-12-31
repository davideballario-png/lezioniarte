/* Cupola di Brunelleschi: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/cupola.bin (Blender).
   Metri; y = 0 alla base del tamburo, a circa 39 m da terra. Pezzi: 0-2 tamburo, 3-6 prima fascia, 7-10 seconda, 11-14 terza, 15 anello, 16 lanterna, 17 palla, 18 persone */
{
const v = (t, p, d) => ({t: [0, t, 0], y: .31, p, d}), P1 = [3, 4, 5, 6], P2 = [7, 8, 9, 10], P3 = [11, 12, 13, 14];
window.EDIFICIO = {
  file: 'cupola', v: '2943dc3b', titolo: 'Cupola di Brunelleschi', sotto: 'Firenze, 1420-1436',
  versione: 5, versioni: [
    {n: '1420', s: 'Si parte dal tamburo, largo circa 45 m', via: [...P1, ...P2, ...P3, 15, 16, 17], vista: v(14, .42, 118)},
    {n: '1425', s: 'I due gusci crescono insieme, ad anelli', via: [...P2, ...P3, 15, 16, 17], vista: v(18, .42, 122)},
    {n: '1430', s: 'Niente impalcatura da terra: ogni anello si regge da solo', via: [...P3, 15, 16, 17], vista: v(22, .4, 128)},
    {n: '1436', s: 'La cupola è chiusa', via: [16, 17], vista: v(26, .24, 136)},
    {n: 'Oggi', s: 'Con la lanterna e la palla dorata, finite nel 1471', vista: v(34, .16, 152)}],
  viste: {est: v(34, .16, 152), z: {t: [0, 36, 0], y: .5, p: .05, d: 142}, x: {t: [0, 36, 0], y: 1.0, p: .05, d: 142}, y: {t: [0, 18, 0], y: .5, p: 1.05, d: 118}},
  corsa: {z: [-28, 28], x: [-28, 28], y: [1, 62]}, taglio: {y: 24.013, z: .013, x: .013}, alto: 74, ombra: 62, mira: [0, 28, 0], muro: 24, suolo: -1.62, scarto: .04, vicino: 1,
  modi: ['est', 'spa', 'int'], centro: [0, 0], pianta: 60, piani: [{n: '', y: 5}], lampade: [], grana: [.24, .6, 0, 0], sole: [.62, .6, .5], passo: 6,
  luce: {est: [1.05, .95, .7, 5], spa: [.7, 1.5, 1.0, 4.2], int: [.6, 1.6, 1.4, 4.6], pia: [.3, 2.4, 1.4, 0]},
  dentro: (x, z) => Math.hypot(x, z) < 21, aperto: (x, z, ver) => ver < 4 ? .8 : 0,
  punti: {'Guardando in alto': [-6, 1.7, 0, 1, 0, 1.25, 92], 'Dal ballatoio': [-20, 12, 0, 1, 0, .5, 90]},
  etichette: {
    est: [['Tamburo', 0, 7, 31], ['Occhio', 27.8, 6, 0], ['Costole di marmo bianco', 17, 44, 17.6, [3, 4, 5]], ['Tegole di terracotta', 10, 42, 23, [3, 4, 5]], ['Lanterna', 0, 58, 5, 5], ['Palla dorata', 0, 72.6, 0, 5], ['Guscio interno', -10, 27, 21, 2], ['Guscio esterno', 14, 27, 26, 2], ['Costole nascoste', 24, 27, 3, 2]],
    z: [['Guscio interno', -21, 32, 0], ['Guscio esterno', 26.5, 33, 0], ['Scala tra i due gusci', 23, 24, -2], ['Tamburo', -27, 8, 0], ['Lanterna', 0, 60, 0, 5], ['Anello di chiusura', 4, 50.4, 0, [4, 5]]],
    x: [['Due gusci', 0, 32, 24], ['Tamburo', 0, 8, 28], ['Lanterna', 0, 60, 0, 5]], y: [['Guscio interno', -22, 24, 0], ['Guscio esterno', 26, 24, 0], ['Costola d’angolo', 23, 24, 9.6]],
    int: [['Occhio', 24, 6, 0], ['Lanterna', 0, 50, 0, 5]], p0: []},
  misure: [['Larghezza interna', 'circa 45 m'], ['Altezza dal suolo', 'circa 116 m con la croce'], ['Gusci', '2, con uno spazio in mezzo'], ['Costole', '24: 8 agli angoli e 16 nascoste'], ['Mattoni', 'oltre 4 milioni, secondo le stime']],
  note: ['Il modello comincia dal tamburo, a circa 39 metri da terra: la chiesa sotto non c’è.', 'Il guscio interno porta il peso, quello esterno protegge dalla pioggia. Tra i due sale una scala: il percorso del modello è semplificato.', 'I mattoni veri sono disposti a spina di pesce: qui non si vedono.', 'Le date indicano a che punto poteva essere il cantiere. Il ballatoio di marmo su un solo lato e gli affreschi di Vasari non sono disegnati.', 'Le persone sono alte 1,70 m.']
};
}

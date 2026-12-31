/* Colosseo: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/colosseo.bin (Blender).
   Metri; x = asse maggiore, z negativo = nord (l’anello esterno ancora in piedi). Pezzo 14 = velario */
{
const el = (x, z, d) => (x / (94 - d)) ** 2 + (z / (78 - d)) ** 2;   // < 1: più dentro di d metri dalla facciata
/* si cammina intorno, nel corridoio al piano terra e nell’arena */
const cammina = (x, z, y, ver) => el(x, z, -11.5) > 1 ? null : el(x, z, -2.2) > 1 ? 1.7 : el(x, z, 52.6) < 1 ? (ver == 1 ? (x > 27 ? 1.5 : null) : 1.72) : el(x, z, 3) < 1 && el(x, z, 5) > 1 ? 1.7 : null;
const largo = {t: [0, 12, 0], y: .3, p: .42, d: 262};
window.EDIFICIO = {
  file: 'colosseo', v: 'd3556f37', q: 300, titolo: 'Colosseo', sotto: 'Roma, 72-80 d.C.',
  versione: 1, versioni: [
    {n: 'Oggi', s: 'Roma: una parte dell’anello esterno è crollata'},
    {n: 'In origine', s: 'Verso l’80 d.C.: ricostruzione', via: [15]},
    {n: 'Con il velario', s: 'La grande tenda contro il sole: ricostruzione', g: 2, via: []}],
  viste: {est: {...largo}, z: {t: [0, 16, 0], y: .5, p: .2, d: 205}, x: {t: [0, 16, 0], y: 1.0, p: .2, d: 185}, y: {t: [0, 2, 0], y: .5, p: 1.1, d: 250}},
  corsa: {z: [-76, 76], x: [-92, 92], y: [-6, 48]}, taglio: {y: 6.013, x: .013, z: .013}, alto: 50, ombra: 112, mira: [0, 8, 0], muro: 200, suolo: -7.15, scarto: .08, vicino: 2, terra: 1.4,
  centro: [0, 0], pianta: 122, piani: [{n: 'Piano terra', y: 6}], linee: ({dim}) => { dim([-94, 86], [94, 86], true); dim([102, -78], [102, 78], false); },
  lampade: [], grana: [.28, .7, 0, 0], sole: [.5, .72, .48], passo: 9, cammina, aperto: (x, z) => el(x, z, 0) > 1 || el(x, z, 50) < 1 ? 1 : .35,
  luce: {est: [1.05, .95, .66, 5], spa: [.85, 1.2, .8, 4.4], int: [.9, 1.1, .9, 4.8], fuori: .66, pia: [.4, 2.2, 1.3, 0]},
  punti: {'Davanti alla facciata': [34, 1.7, -84, -.62, .78, .34, 88], 'Dentro il corridoio': [0, 1.7, -74, 1, .04, .1, 84], 'Nell’arena': [36, 1.7, 0, -1, .04, .22, 90], 'Accanto allo sperone': [102, 1.7, -14, -.75, -.5, .3, 84]},
  etichette: {
    est: [['Anello esterno', -40, 44, -70], ['Secondo anello', 30, 20, 68, 1], ['Sotterranei', -8, -1, 0, 1], ['Sperone dell’Ottocento', 90, 22, -22, 1], ['Muri che reggevano le gradinate', -52, 18, 26, 1], ['Gradinate', -50, 18, 20, 2], ['Arena', 0, 1, 0, 2], ['Portico in alto', 60, 42, 40, 2], ['Pali per il velario', 0, 57, 79, [2, 3]], ['Velario', -34, 53, 50, 3], ['80 arcate per piano', 20, 6, 79, [2, 3]]],
    z: [['Arena', 0, 1.5, -4, [2, 3]], ['Sotterranei', 0, -3, -3, 1], ['Gradinate', -62, 19, -2, [2, 3]], ['Facciata, 48,5 m', 93, 40, -3, [2, 3]], ['Corridoi', 86, 14, -2], ['Velario', -60, 52, -3, 3]],
    x: [['Arena', 0, 1.5, 0, [2, 3]], ['Anello esterno', 0, 42, -76], ['Gradinate', 0, 19, 47, [2, 3]]], y: [['Arena', 0, 3, 0, [2, 3]], ['Corridoi ad anello', 0, 6, 74]],
    int: [['Gradinate', -60, 20, 0, [2, 3]], ['Sotterranei', 0, -1, 0, 1], ['Velario', 0, 52, 40, 3], ['Attico', 20, 42, -76], ['Arcata', 24, 7, -76]],
    p0: [['Arena', 0, 0, 0], ['Corridoio', 0, 0, 74], ['188 m', 'q', 0, 90], ['156 m', 'q', 106, 0]]},
  misure: [['Lunghezza', '188 m'], ['Larghezza', '156 m'], ['Altezza', 'circa 48,5 m'], ['Arcate', '80 per ogni piano'], ['Spettatori', 'circa 50 000']],
  note: ['Il modello è semplificato: scale, passaggi e decorazioni sono meno di quelli veri. Mancano le statue nelle arcate.', '«Oggi» mostra dove l’anello esterno è ancora in piedi e dove si vede il secondo anello. Le rotture dei muri interni sono indicative.', '«In origine» e «Con il velario» sono ricostruzioni. Non sappiamo con certezza come fosse montata la tenda.', 'I sotterranei sono stati costruiti poco dopo l’inaugurazione. Li copriva un pavimento di legno con la sabbia.', 'Le persone sono alte 1,70 m.']
};
}

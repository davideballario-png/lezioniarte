/* Piramide di Cheope: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Metri; x = sud (ingresso a nord, -x), z = ovest, y = alto. Solidi e luce: modelli/grande-piramide.bin (Blender) */
{
/* dove si cammina: [x0, quota0, x1, quota1, z minimo, z massimo, altezza degli occhi]. Nei corridoi bassi ci si china */
const C = .3, VIE = [
  [-101.5, 16.9, -7.8, -29.87, -C, C, .92], [-7.8, -29.87, 1.4, -29.87, -C, C, .8], [1.4, -30.3, 9, -30.3, -1.6, 11.6, 1.6],
  [-76.4, 4.4, -41.2, 21.71, -C, C, .92], [-41.2, 21.71, .7, 42.1, -C, C, 1.6], [.7, 43, 7.8, 43, -C, C, .85], [7.9, 43, 12.5, 43, -.95, 8.85, 1.6],
  [-41.2, 21.3, -2.5, 21.3, -C, C, .9], [-2.5, 21.2, 2.3, 21.2, -.2, 4.85, 1.6]];
let via = -1;
const cammina = (x, z, y) => { const q = VIE.map(([a, qa, b, qb, z0, z1, h]) => x < a || x > b || z < z0 || z > z1 ? null : qa + (qb - qa) * (x - a) / (b - a) + h);
  if (via >= 0 && q[via] != null && Math.abs(q[via] - y) < 1.5) return q[via];
  const i = q.findIndex(v => v != null && Math.abs(v - y) < 1.5); if (i < 0) return null; via = i; return q[i]; };
window.EDIFICIO = {
  file: 'grande-piramide', v: '347f5543', q: 180, titolo: 'Piramide di Cheope', sotto: 'Giza, circa 2585 a.C.',
  versioni: [{n: 'Oggi', s: 'Giza, circa 2585 a.C.'}, {n: 'In origine', s: 'Con il rivestimento di calcare: ricostruzione ipotetica'}],
  viste: {est: {t: [0, 48, 0], y: 1.24, p: .2, d: 400}, z: {t: [-14, 36, 0], y: -.5, p: .05, d: 235}, x: {t: [10, 48, 0], y: .96, p: .06, d: 250}, y: {t: [0, 20, 0], y: .8, p: .85, d: 330}},
  corsa: {z: [-60, 60], x: [-100, 100], y: [1, 140]}, taglio: {x: 10.2, y: 45.013}, girato: true, alto: 140, ombra: 175, mira: [0, 30, 0], suolo: -2.6,
  centro: [0, 0], pianta: 200, piani: [{n: 'Camera del faraone', y: 44.4}, {n: 'Camera della regina', y: 22.1}, {n: 'Base', y: .6}],
  linee: ({L, dim}) => { L([[-115, 0], [115, 0]]); L([[0, -115], [0, 115]]); dim([-115, 128], [115, 128], true); },
  lampade: [], grana: [1.5, 2.6, 0, 0], passo: 5, sole: [-.45, .62, .64], cammina,
  luce: {est: [1, 1, .74, 5.2], spa: [.7, 1.7, 1.1, 3.4], int: [.72, 1.05, 1.15, 0], pia: [.3, 2.2, 1.3, 1]},
  punti: {'Ingresso': [-100.6, 17.35, 0, 1, 0, -.42, 74], 'Corridoio discendente': [-70, 2.06, 0, 1, 0, -.42, 74], 'Corridoio ascendente': [-66, 10.4, 0, 1, 0, .5, 74], 'Grande galleria': [-36, 25.84, 0, 1, 0, .52, 74], 'Grande galleria dall’alto': [-1.2, 42.78, 0, -1, 0, -.42, 74], 'Camera del faraone': [8.5, 44.6, -.6, .32, .95, -.08, 78], 'Camera della regina': [-1.9, 22.8, .1, .35, .94, .12, 78], 'Camera sotterranea': [2, -28.7, -1.2, .4, .9, -.05, 78]},
  etichette: {
    est: [['Ingresso', -104, 24, 0], ['Rivestimento di calcare', 30, 90, 62, 2], ['Blocchi a gradoni', 30, 90, 62, 1], ['Punta dorata (ipotesi)', 0, 149, 0, 2]],
    z: [['Ingresso', -104, 22, 1], ['Corridoio discendente', -52, -8, 1], ['Corridoio ascendente', -60, 17, 1], ['Grande galleria', -20, 42, 1], ['Camera della regina', 0, 19.5, 2], ['Camera del faraone', 18, 46, 3], ['Lastre di copertura', 16, 60, 3], ['Camera sotterranea', 6, -34, 4], ['Condotto', 45, 78, .5], ['Condotto', -45, 78, .5]],
    x: [['Camera del faraone', 10, 41, 4], ['Lastre di copertura', 10, 66, 4]],
    y: [['Camera del faraone', 10, 45, 4], ['Grande galleria', -8, 45, 0]],
    int: [['Sarcofago', 9.9, 44.5, 7.5], ['Ingresso della camera', 7.7, 44.6, 0]],
    p0: [['Camera del faraone', 10.2, 0, 12], ['230 m', 'q', 0, 128]], p1: [['Camera della regina', 0, 0, 9], ['Verso la Grande galleria', -45, 0, -5], ['230 m', 'q', 0, 128]], p2: [['Corridoio discendente', -68, 0, -6], ['230 m', 'q', 0, 128]]
  },
  misure: [['Lato della base', 'circa 230 m'], ['Altezza in origine', '147 m'], ['Altezza oggi', 'circa 138 m'], ['Grande galleria', '47 m di lunghezza, più di 8 m di altezza'], ['Camera del faraone', '10,5 × 5,2 m, a 43 m di altezza'], ['Camera sotterranea', '30 m sotto terra']],
  note: ['Il modello usa le misure pubblicate della piramide. Forma e numero dei blocchi sono semplificati.', '«In origine» aggiunge il rivestimento di calcare chiaro. La punta dorata è un’ipotesi.', 'Le persone sono alte 1,70 m: servono a capire quanto è grande la piramide.', 'Nei corridoi bassi si cammina chinati, come nella realtà. Le luci sono aggiunte per vedere: dentro la piramide è buio.', 'La camera della regina si chiama così per tradizione, ma nessuna regina è stata sepolta qui.']
};
}

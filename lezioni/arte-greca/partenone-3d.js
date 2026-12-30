/* Partenone: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Metri; x = asse (facciata est a -x), y = alto dallo stilobate. Solidi e luce: modelli/partenone.bin (Blender) */
{
const A = Math.abs, vicino = (x, z, P, r) => P.some(([a, b]) => (x - a) ** 2 + (z - b) ** 2 < r * r);
const passi = (c, d, n) => [-c, ...[...Array(n)].map((_, k) => -c + d + 4.296 * k), c], XS = passi(33.75, 3.68, 15), ZS = passi(14.42, 3.68, 6);
const FUORI = [...XS.flatMap(x => [[x, -14.42], [x, 14.42]]), ...ZS.flatMap(z => [[-33.75, z], [33.75, z]])];
const PORTICI = [...Array(6)].flatMap((_, k) => [[-28.9, -10.42 + 4.168 * k], [28.9, -10.42 + 4.168 * k]]);
const SALA = [...[...Array(9)].flatMap((_, k) => [[-20.2 + 2.62 * k, -4.95], [-20.2 + 2.62 * k, 4.95]]), ...[-4.95, -2.475, 0, 2.475, 4.95].map(z => [3.38, z])], IONICHE = [[13.2, 3.2], [13.2, -3.2], [17.7, 3.2], [17.7, -3.2]];
/* dove si cammina: restituisce la quota degli occhi, oppure null davanti a muri, colonne, statua e vasca */
const cammina = (x, z, y, ver) => {
  const a = A(x), b = A(z); if (a > 58 || b > 40) return null;
  if (vicino(x, z, FUORI, 1.25) || vicino(x, z, PORTICI, 1.1)) return null;
  if (a < 26.5 && b > 9.4 && b < 11.2) return null;
  if (a > 21.9 && a < 24.4 && b > 1.75 && b < 11) return null;
  if (ver == 2) {
    if (x > 7.4 && x < 9 && b < 11) return null;
    if (vicino(x, z, SALA, .85) || vicino(x, z, IONICHE, .95)) return null;
    if (x > -3 && x < 1.8 && b < 4.4) return null;
    if (x > -15.5 && x < -4.1 && b < 3.4) return null;
  }
  const q = a < 30.2 && b < 11.5 ? .70 : a < 34.9 && b < 15.6 ? 0 : a > 36.1 || b > 16.8 ? -1.62 : -1.62 * Math.max((a - 34.9) / 1.2, (b - 15.6) / 1.2);
  return q + 1.7;
};
window.EDIFICIO = {
  file: 'partenone', v: '7fc1c384', titolo: 'Partenone', sotto: 'Atene, 447-432 a.C.',
  versioni: [{n: 'Oggi', s: 'Atene, 447-432 a.C.'}, {n: 'In origine', s: 'Con colori, tetto e statue: ricostruzione ipotetica'}],
  viste: {est: {t: [-2, 6, 0], y: 1.2, p: .16, d: 92}, z: {t: [0, 7, 0], y: .5, p: .1, d: 84}, x: {t: [0, 7, 0], y: 1.0, p: .08, d: 60}, y: {t: [0, 2, 0], y: .74, p: .9, d: 90}},
  corsa: {z: [-15.4, 15.4], x: [-34.6, 34.6], y: [.8, 18]}, taglio: {y: 4.013, x: -8.987}, alto: 20, ombra: 46, mira: [0, 6, 0], muro: 99, suolo: -1.64,
  centro: [0, 0], pianta: 78, piani: [{n: 'Colonne e sale', y: 4}],
  linee: ({L, dim}) => { L([[-38, 0], [38, 0]]); dim([-34.75, 20], [34.75, 20], true); dim([-39.5, -15.44], [-39.5, 15.44]); },
  lampade: [[-13, 8, 0, .2], [-13, 3.5, 0, .2], [-4.5, 2.4, 3.2, .2], [-4.5, 2.4, -3.2, .2], [15.4, 6, 0, .2]], grana: [.6, 1.5, 0, 0], passo: 6, sole: [-.50, .66, -.56], cammina,
  aperto: (x, z, ver) => ver == 1 ? 1 : Math.max((A(x) - 22.5) / 7, A(z) > 10.9 ? 1 : 0),
  luce: {est: [1.1, .85, .56, 5.2], spa: [.65, 1.5, 1.0, 3.6], int: [.75, 1.15, 1.2, 4.6], fuori: .56, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Davanti alla facciata est': [-50, .08, 9, .93, -.32, .2, 72], 'Sotto il colonnato': [-31.4, 1.7, -12.7, 1, 0, .1, 74], 'La sala di Atena': [-20.8, 2.4, 0, 1, 0, .16, 74], 'Ai piedi della statua': [-10.5, 2.4, -3.8, .86, .5, .42, 76], 'La sala a ovest': [21, 2.4, 0, -1, 0, .18, 78], 'Il fregio sotto il portico': [-2.2, .08, -19.4, .16, .98, .84, 58]},
  etichette: {
    est: [['Frontone', -35.6, 16, 0, 2], ['Triglifi e metope', -35, 12.4, -9], ['Architrave', -35, 11, 6], ['Colonne doriche', -22, 5.2, -15.6], ['Gradini', -20, -.9, -17.6], ['Tetto di tegole di marmo', 4, 16.4, -9, 2], ['Acroterio', -35, 20.6, 0, 2], ['Colonne spezzate', 0, 5, -15.6, 1], ['Resti della cella', 8, 5, -10.8, 1]],
    z: [['Atena Parthenos', -.6, 13, 0, 2], ['Naos: la sala di Atena', -14, 10, -4.9, 2], ['Sala a ovest', 15.4, 10.4, -3, 2], ['Vasca d’acqua', -10, 1.4, -1, 2], ['Pronao', -27.4, 6, -1, 2], ['Opistodomo', 27.4, 6, -1, 2], ['Fregio', 26, 12.4, -10, 2], ['Muri della cella', 18, 8, -10, 1]],
    x: [['Colonnato su due piani', -8, 9, 4.95, 2], ['Atena Parthenos', -2, 13.2, 0, 2], ['Muro della cella', -8, 7, 10.3], ['Peristasi', -8, 5, -12.7]],
    y: [['Naos', -14, 4, 0], ['Sala a ovest', 15.4, 4, 0], ['Peristasi', 0, 4, 12.7]],
    int: [['Atena Parthenos', -.8, 11, 0, 2], ['Vittoria', -2.6, 8.4, -1.7, 2], ['Scudo', -1, 4.4, 2.4, 2], ['Colonnato su due piani', -8, 7.6, -4.95, 2], ['Vasca d’acqua', -10, 1, 0, 2], ['Colonna ionica', 13.2, 8, 3.2, 2], ['Fregio delle Panatenee', 29.6, 12.4, 6, 2], ['Fregio delle Panatenee', -20, 12.4, -10.9, 2]],
    p0: [['Naos', -14, 0, 0], ['Sala a ovest', 17.6, 0, 0], ['Pronao', -27, 0, 0], ['Opistodomo', 27, 0, 0], ['Peristasi', 0, 0, 12.7], ['69,5 m', 'q', 0, 21.8], ['30,9 m', 'q', -42.5, 5]]
  },
  misure: [['Lunghezza', '69,5 m'], ['Larghezza', '30,9 m'], ['Altezza delle colonne', '10,4 m'], ['Colonne esterne', '46: 8 sulle facciate, 17 sui lati'], ['Statua di Atena', 'circa 11,5 m, base compresa']],
  note: ['«In origine» è una ricostruzione ipotetica: mostra tetto, colori e statue come li immaginano gli studiosi.', 'La statua di Atena, d’oro e d’avorio, è perduta: la conosciamo da descrizioni e copie più piccole.', 'Le sculture dei frontoni e del fregio sono sagome semplificate, non copie. Le metope non sono scolpite.', '«Oggi» mostra le rovine in modo semplificato: blocchi mancanti e muri non sono un rilievo.', 'Le persone sono alte 1,70 m: servono a capire quanto è grande il tempio.', 'Dentro la cella le luci sono aggiunte per vedere: nella realtà la luce entrava soprattutto dalla porta.']
};
}

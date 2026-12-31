/* Teatro di Epidauro: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/epidauro.bin (Blender).
   Metri; centro dell'orchestra in 0,0; le gradinate stanno verso +x, l'edificio della scena verso -x */
{
const A = Math.abs, W = 100 * Math.PI / 180, R1 = 12.3, P = .75, G = .37, N1 = 34, RD = R1 + N1 * P, ZD = N1 * G, R2 = RD + 2, RE = R2 + 21 * P;
/* dove si cammina: quota degli occhi, oppure null davanti alla scena e fuori dalle gradinate */
const cammina = (x, z, y, ver) => {
  const r = Math.hypot(x, z), a = A(Math.atan2(z, x));
  if (r < R1) return 1.62;
  if (a < W - .02) return r < RD ? 1.62 + (Math.floor((r - R1) / P) + 1) * G : r < R2 ? 1.62 + ZD : r < RE - .4 ? 1.62 + ZD + .9 + (Math.floor((r - R2) / P) + 1) * G : null;
  if (x < -46 || A(z) > 40) return null;
  if (x < (ver == 2 ? -12 : -12.6) && x > -22.8 && A(z) < 14.2) return null;
  return x < -3 && r < 46 && (x < -13 || A(z) < 26) ? 1.62 : null;
};
window.EDIFICIO = {
  file: 'epidauro', v: '3d36e62d', q: 300, titolo: 'Teatro di Epidauro', sotto: 'Circa 350 a.C., Policleto il Giovane',
  versioni: [{n: 'Oggi', s: 'Circa 350 a.C., Policleto il Giovane'}, {n: 'In origine', s: 'Con la scena, gli attori e il pubblico: ricostruzione ipotetica'}],
  viste: {est: {t: [12, 6, 0], y: 1.2, p: .42, d: 188}, z: {t: [14, 8, 0], y: .5, p: .12, d: 120}, x: {t: [0, 8, 0], y: 1.0, p: .12, d: 118}, y: {t: [12, 4, 0], y: .74, p: 1.0, d: 130}},
  corsa: {z: [-40, 40], x: [-22, 54], y: [.4, 24]}, taglio: {y: 6.013, z: .413, x: .013}, alto: 26, ombra: 80, mira: [12, 4, 0], muro: 99, suolo: -.6, terra: .5,
  centro: [14, 0], pianta: 124, piani: [{n: 'Tutto il teatro', y: 25}], linee: ({L, dim}) => { L([[-26, 0], [58, 0]]); dim([0, -61], [57, -61], true); },
  lampade: [], grana: [.6, 1.4, 0, 0], sole: [-.55, .66, .5], passo: 6, cammina,
  aperto: () => 1,
  luce: {est: [1.05, .95, .62, 5], spa: [.65, 1.5, 1.05, 4], int: [.85, 1.0, .8, 4.8], fuori: .6, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Al centro dell’orchestra': [-2.6, 1.62, 0, 1, 0, .2, 88], 'In prima fila': [14, 2.35, 1.6, -1, -.1, .02, 82], 'A metà delle gradinate': [30, 10.4, 7, -.97, -.22, -.2, 78], 'In cima': [53.6, 22.9, 0, -1, 0, -.3, 70], 'Dall’ingresso laterale': [-17.5, 1.62, 24, .72, -.7, .08, 78], 'Dietro la scena': [-32, 1.62, 9, 1, -.28, .1, 78]},
  etichette: {
    est: [['Cavea: le gradinate', 34, 14, 14], ['Orchestra', 0, .6, 0], ['Resti della scena (skené)', -19, 1.6, 0, 1], ['Scena (skené)', -19, 10.4, 0, 2], ['Corridoio a metà', 38.6, 13.6, -8], ['Ingresso laterale', -10.6, 6.4, 18.4], ['Collina', 60, 22, -24]],
    z: [['Orchestra', 0, .8, -1], ['Gradinate basse', 24, 8, -1], ['Corridoio', 38.8, 14, -1], ['Gradinate alte', 47, 20, -1], ['Scena', -19, 3, -1], ['Pendio della collina', 34, 4, 0]],
    x: [['Orchestra', 0, .8, 0], ['Gradinate', 0, 9, 28], ['Gradinate', 0, 9, -28]], y: [['Orchestra', 0, .6, 0], ['Cavea', 30, 6, 0], ['Scena', -19, 1.6, 0]],
    int: [['Orchestra', 0, .4, 0], ['Scalette tra i settori', 23, 6.6, 0], ['Ingresso laterale', -10.6, 5.9, 18.4], ['Ingresso laterale', -10.6, 5.9, -18.4], ['Scena (skené)', -14, 8.4, 0, 2], ['Pannelli dipinti', -13, 2.2, 5, 2]],
    p0: [['Orchestra', 0, 0, 0], ['Gradinate basse', 25, 0, 0], ['Gradinate alte', 47, 0, 0], ['Scena', -19, 0, 0], ['Ingresso', -10.6, 0, 22], ['Ingresso', -10.6, 0, -22]]
  },
  misure: [['Spettatori', 'circa 14 000'], ['File di posti', '55: 34 in basso e 21 in alto'], ['Orchestra', 'circa 20 m di diametro'], ['Scalette', 'dividono la cavea in settori'], ['Materiali', 'pietra calcarea, appoggiata alla collina']],
  note: ['Le gradinate non hanno archi sotto: poggiano sul pendio naturale della collina.', 'La forma a conchiglia aiuta le voci a salire fino alle ultime file.', '«In origine» è una ricostruzione ipotetica: della scena restano solo le fondamenta. Altezza, colori e pannelli sono supposti.', 'Le misure delle gradinate sono arrotondate. Il pubblico è ridotto: qui ci sono alcune centinaia di persone, non 14 000.', 'Le persone sono alte circa 1,70 m: servono a capire quanto è grande il teatro.']
};
}

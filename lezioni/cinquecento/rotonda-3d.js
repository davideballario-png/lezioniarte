/* La Rotonda: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/rotonda.bin (Blender). Metri; centro della sala in 0, 0 */
{
const A = Math.abs;
const cammina = (x, z) => {
  const a = Math.max(A(x), A(z)), b = Math.min(A(x), A(z)); if (a > 28.5) return null;
  if (Math.hypot(x, z) < 4.7) return 4.9; if (a < 12.4 && b < .85) return 4.9;
  if (a < 12.6) { if (A(x) > 6.7 && A(x) < 11.1 && (A(z) < 5.3 && A(z) > 2.1 || A(z) > 6.7 && A(z) < 11.1)) return 4.9; if (A(x) > 5 && A(x) < 11.1 && A(z) > 6.7 && A(z) < 11.1) return 4.9; if (A(A(x) - 8.8) < .4 && A(z) < 7) return 4.9; return null; }
  if (a < 17.6) { if (b > 7.4) return 1.7; if (b > 5.9) return null; return a > 16.4 && [1.24, 3.72, 6.2].some(t => A(b - t) < .7) ? null : 4.9; }
  if (a < 24 && b < 5.9) return 1.7 + 3.2 * Math.max(0, 1 - (a - 17.8) / 6.1);
  return a < 24.4 && b < 7.4 ? null : 1.7;
};
const v = {t: [0, 8, 0], y: 1.19, p: .2, d: 76};
window.EDIFICIO = {
  file: 'rotonda', v: '15ab427e', titolo: 'La Rotonda', sotto: 'Andrea Palladio, Vicenza, dal 1566 circa',
  viste: {est: {...v}, z: {t: [0, 11, 0], y: .5, p: .05, d: 66}, x: {t: [0, 11, 0], y: 1.0, p: .05, d: 66}, y: {t: [0, 2, 0], y: .74, p: 1.0, d: 74}},
  corsa: {z: [-17, 17], x: [-17, 17], y: [.5, 22]}, taglio: {y: 5.013, z: .013, x: .013}, alto: 24, ombra: 42, mira: [0, 6, 0], muro: 5.6, suolo: -.68, scarto: .03, vicino: .6, terra: .8,
  centro: [0, 0], pianta: 40, piani: [{n: 'Piano nobile', y: 5}], linee: ({L}) => { L([[-26, 0], [26, 0]]); L([[0, -26], [0, 26]]); },
  lampade: [[0, 9.2, 0, .3]], grana: [.24, .6, 0, 0], sole: [-.62, .6, .5], passo: 4, cammina, aperto: (x, z) => Math.max(A(x), A(z)) > 12.4 ? 1 : 0,
  luce: {est: [1.05, .95, .66, 5], spa: [.65, 1.5, 1.05, 4], int: [.68, 1.4, 1.35, 4.6], fuori: .66, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Davanti a una facciata': [-27, 1.7, 6.6, .93, -.32, .2, 78], 'Sotto il portico': [-15, 4.9, 4.6, .3, -.95, .1, 82], 'Nella sala rotonda': [-3.9, 4.9, 0, 1, 0, .2, 90], 'La cupola dal basso': [-1.5, 4.9, 0, 1, 0, 1.3, 90], 'Una stanza d’angolo': [10.4, 4.9, 10.4, -.75, -.66, .05, 84]},
  etichette: {
    est: [['Portico con sei colonne', -16.6, 7, 0], ['Frontone', -18, 14, 0], ['Scalinata', -21, 1.6, 0], ['Cupola', 0, 22.6, 0], ['Statue', -17.4, 17.4, 0], ['Quattro facciate uguali', 0, 9, 17.6]],
    z: [['Sala rotonda', 0, 7.5, -4], ['Cupola', 0, 21, -1], ['Portico', -15, 6, -3], ['Portico', 15, 6, -3], ['Ballatoio', 0, 9.6, -5]], x: [['Sala rotonda', 0, 7.5, 0], ['Portico', 0, 6, 15], ['Cupola', 0, 21, 0]],
    y: [['Sala rotonda', 0, 5, 0], ['Portico', -15, 5, 0], ['Portico', 15, 5, 0], ['Stanza', 8.8, 5, 8.8], ['Stanza', -8.8, 5, -8.8]],
    int: [['Cupola', 0, 17, 0], ['Ballatoio', 4.4, 9.2, 2.4], ['Colonne', -16.8, 8, 3.7]],
    p0: [['Sala rotonda', 0, 0, 0], ['Portico', -15, 0, 0], ['Portico', 15, 0, 0], ['Portico', 0, 0, 15], ['Portico', 0, 0, -15], ['Stanza', 8.8, 0, 8.8], ['Stanza', -8.8, 0, 8.8], ['Stanza', 8.8, 0, -8.8], ['Stanza', -8.8, 0, -8.8]]},
  misure: [['Facciate', '4 uguali, con sei colonne ciascuna'], ['Lato della casa nel modello', 'circa 24 m'], ['Sala rotonda nel modello', 'circa 11 m'], ['Colonne dei portici', '24 in tutto']],
  note: ['Taglia l’edificio o guarda la pianta: è un cerchio dentro un quadrato, uguale da tutti i lati.', 'Il modello è semplificato: stanze, scale interne, affreschi e stucchi non sono copie esatte. Le misure sono indicative.', 'Palladio morì nel 1580: la cupola fu finita da Vincenzo Scamozzi, più bassa di quella prevista.', 'Le persone sono alte 1,70 m.']
};
}

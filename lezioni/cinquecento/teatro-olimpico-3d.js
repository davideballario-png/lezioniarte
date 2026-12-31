/* Teatro Olimpico: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/teatro-olimpico.bin (Blender).
   Metri; la scena è a x = 0, il pubblico verso -x, le strade verso +x. Pezzi: 0 càvea, 1 portico, 2 pavimento e palco, 3 muro della scena, 4 colonne e statue, 5 pareti laterali, 6 strada centrale, 7 strade laterali, 8 tre persone, 9 pubblico */
{
const A = Math.abs, S = x => 1 - .7 * (x - 1) / 12, P = 2.95;
const cammina = (x, z) => {
  if (x > 1.2) return x < 11.6 && A(z) < 1.9 * S(x) - .3 ? 4.3 - 2.95 * S(x) + 1.6 : null;
  if (x > -1.2) return A(z) < 1.3 ? P : null;
  if (x > -6.1) return A(z) < 11.6 ? P : null;
  if (x > -8.6) return null;
  let a = 0, b = 9; if (H(x, z, 0) < 1) return 1.7; if (H(x, z, 7.9) > 1) return null;
  for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (H(x, z, m) > 1) a = m; else b = m; }
  return .5 + (Math.floor(a / .62) + 1) * .42 + 1.5;
};
const H = (x, z, q) => ((x + 8.6) / (3.2 + q)) ** 2 + (z / (9.2 + q)) ** 2;
const v = {t: [0, 4, 0], y: -.78, p: .52, d: 56};
window.EDIFICIO = {
  file: 'teatro-olimpico', v: 'e9ec0fa9', q: 700, titolo: 'Il Teatro Olimpico', sotto: 'Andrea Palladio, 1580; strade di Vincenzo Scamozzi, 1585. Vicenza',
  versioni: [{n: 'Il teatro', s: 'Andrea Palladio, 1580; strade di Vincenzo Scamozzi, 1585'}, {n: 'Le strade senza la scena', s: 'Il muro è tolto: si vede quanto sono corte le strade', via: [3, 4, 5], vista: {t: [5, 3.4, 0], y: .5, p: .3, d: 40}}],
  viste: {est: {...v}, z: {t: [1, 5, 0], y: .5, p: .08, d: 48}, x: {t: [0, 5, 0], y: -.4, p: .12, d: 52}, y: {t: [-1, 2, 0], y: .74, p: 1.0, d: 56}},
  corsa: {z: [-9, 9], x: [-15, 12], y: [.6, 13]}, taglio: {y: 3.6, z: .013, x: -3.013}, alto: 15, ombra: 30, mira: [-2, 3, 0], muro: 11, suolo: -.05, scarto: .02, vicino: .25, terra: .5,
  centro: [-2, 0], pianta: 44, piani: [{n: 'Pianta', y: 5.2}], linee: ({L}) => { L([[-20, 0], [14, 0]]); },
  lampade: [], grana: [.24, .6, 0, 0], sole: [-.62, .66, .42], passo: 2.4, cammina, aperto: () => 1,
  luce: {est: [1.05, .95, .66, 5], spa: [.65, 1.5, 1.05, 4], int: [.8, 1.1, 1.0, 4.6], fuori: .6, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Dal posto migliore': [-14.6, 4.3, 0, 1, 0, 0, 62], 'Sul palco': [-4.6, 2.95, 1.2, 1, -.12, .08, 76], 'In fondo alla strada': [11.2, 4.75, 0, -1, 0, -.02, 78], 'Dal palco verso il pubblico': [-4.4, 2.95, 0, -1, 0, .06, 84]},
  etichette: {
    est: [['Càvea semiellittica', -15, 4.6, 5], ['Portico di colonne', -20, 11, 0], ['Palco', -4, 1.7, -8], ['Porta centrale', 0, 7, 0, 1], ['Scena con statue', 0, 13, 6, 1], ['Strada centrale', 7, 7, 0], ['Strade laterali', 4.6, 6.6, 8]],
    z: [['Il pavimento sale', 7, 2.4, 0], ['Le case si abbassano', 9, 6.8, -1], ['Palco', -4, 1.6, 0], ['Càvea', -14, 3.4, 0]], x: [['Scena', 0, 11, 0], ['Porta centrale', 0, 5, 0]],
    y: [['Càvea', -15, 3.6, 0], ['Palco', -3.4, 2, 0], ['Strada centrale', 6, 4, 0], ['Porte laterali', .4, 3, 7.6]],
    int: [['Strada centrale', 4, 5.6, 0], ['Càvea', -14, 4, 0]],
    p0: [['Càvea', -15, 0, 0], ['Palco', -3.4, 0, 0], ['Strada centrale', 7, 0, 0], ['Portico', -19.6, 0, 5]]},
  misure: [['Lunghezza della strada nel modello', '12 m'], ['Altezza delle case all’inizio', 'circa 6 m'], ['Altezza delle case in fondo', 'circa 2 m'], ['Persone sulla strada', 'tutte alte 1,70 m']],
  note: ['Mettiti in «Dal posto migliore»: da lì la strada sembra molto più lunga.', 'Il modello è semplificato: nel teatro vero le strade e le statue sono di più. Le misure sono indicative.', 'Il soffitto e le pareti intorno al pubblico sono stati tolti per vedere dentro.', 'Le case sono inventate, ma si restringono come quelle vere.']
};
}

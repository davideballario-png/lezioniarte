/* Il Tempietto di San Pietro in Montorio: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/tempietto.bin (Blender). Metri; centro in 0, 0; porta a -x */
{
const H = Math.hypot;
const cammina = (x, z) => {
  const r = H(x, z); if (r > 9.6) return null;
  if (r < 2.05) return x > .7 && Math.abs(z) < 1.1 ? null : 2.65;
  if (r < 3.3) return x < 0 && Math.abs(z) < .42 ? 2.65 : null;
  if (r < 3.62) return 2.65;
  if (r < 4.45) { const a = (Math.atan2(z, x) / Math.PI * 8 + 16) % 1; return Math.abs(a - .5) < .24 && r > 3.62 && r < 4.38 ? null : 2.65; }
  if (r < 6.1) return 1.65 + Math.max(0, 1 - Math.max(0, r - 4.6) / 1.5);
  return 1.65;
};
const v = {t: [0, 5.6, 0], y: 1.19, p: .16, d: 27};
window.EDIFICIO = {
  file: 'tempietto', v: 'ab33ee79', q: 700, titolo: 'Il Tempietto', sotto: 'Donato Bramante, San Pietro in Montorio, Roma, dal 1502',
  viste: {est: {...v}, z: {t: [0, 6, 0], y: .5, p: .05, d: 27}, x: {t: [0, 6, 0], y: 1.0, p: .05, d: 27}, y: {t: [0, 1, 0], y: .74, p: 1.0, d: 24}},
  corsa: {z: [-6, 6], x: [-6, 6], y: [.3, 13]}, taglio: {y: 2.4, z: .013, x: .013}, alto: 14, ombra: 14, mira: [0, 4, 0], muro: 2.6, suolo: -.05, scarto: .02, vicino: .25, terra: .5,
  centro: [0, 0], pianta: 15, piani: [{n: 'Pianta', y: 2.4}], linee: ({L}) => { L([[-7, 0], [7, 0]]); L([[0, -7], [0, 7]]); },
  lampade: [[0, 4.4, 0, .25]], grana: [.24, .6, 0, 0], sole: [-.62, .6, .5], passo: 1.6, cammina, aperto: (x, z) => H(x, z) > 2.9 ? 1 : 0,
  luce: {est: [1.05, .95, .66, 5], spa: [.65, 1.5, 1.05, 4], int: [.68, 1.4, 1.35, 4.6], fuori: .66, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Davanti alla porta': [-7.4, 1.65, -4.6, .85, .53, .3, 82], 'Sotto il colonnato': [-2.4, 2.65, 2.5, .72, .69, .1, 86], 'Nella cella': [-1.7, 2.65, 0, 1, 0, .1, 92], 'La cupola dal basso': [-.8, 2.65, 0, 1, 0, 1.25, 92]},
  etichette: {
    est: [['Sedici colonne tuscaniche', -4, 3, 1.6], ['Fregio dorico', -4.3, 5.1, 0], ['Balaustra', -4.3, 6.2, 1.8], ['Tamburo con nicchie', -2.95, 7.6, 0], ['Cupola semisferica', 0, 11.2, 0], ['Gradini', -5.6, .3, -1.6]],
    z: [['Cella', 0, 3, -1], ['Cupola', 0, 11, -1], ['Tamburo', 0, 7.4, -1], ['Colonnato', -4, 3, 0]], x: [['Cella', 0, 3, 0], ['Cupola', 0, 11, 0], ['Tamburo', 0, 7.4, 0], ['Colonnato', 0, 3, 4]],
    y: [['Cella', 0, 2.4, 0], ['Porta', -2.8, 2.4, 0], ['Colonnato', 0, 2.4, 4]],
    int: [['Cupola', 0, 11, 0], ['Altare', 1.5, 3, 0]],
    p0: [['Cella', 0, 0, 0], ['Porta', -2.8, 0, 0], ['Colonnato', 0, 0, 4], ['Gradini', 0, 0, -5.4]]},
  misure: [['Colonne', '16, di granito'], ['Pianta', 'circolare'], ['Diametro del colonnato nel modello', 'circa 8 m'], ['Altezza nel modello', 'circa 14 m con la croce']],
  note: ['Guarda la pianta: è fatta solo di cerchi con lo stesso centro.', 'Il modello è semplificato: altare, statue e decorazioni non sono copie esatte. Le misure sono indicative.', 'Bramante si ispira ai templi rotondi antichi, le tholos.', 'Le persone sono alte 1,70 m.']
};
}

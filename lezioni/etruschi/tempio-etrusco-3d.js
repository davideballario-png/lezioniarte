/* Tempio etrusco: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Metri; x = asse (scalinata a -x), y = alto dal podio. Solidi e luce: modelli/etrusco.bin (Blender) */
{
const A = Math.abs, COL = [-9.7, -4.4].flatMap(x => [-8, -3.2, 3.2, 8].map(z => [x, z]));
/* dove si cammina: quota degli occhi, oppure null davanti a muri, colonne, statue e altare */
const cammina = (x, z, y, ver) => {
  const b = A(z); if (A(x) > 32 || b > 26) return null;
  if (x > -20 && x < -16.8 && b < 2.1 && ver == 2) return null;
  if (ver == 1) return x > -11.4 && x < 11.4 && b < 9.8 && (b > 8.2 || x < -9.8 && b > 2 || x > 9.8) ? null : -.2;
  if (x < -11 && x > -14.2 && b < 4.9) return 1.7 - 1.92 * Math.min(1, (-11 - x) / 2.95);
  if (x <= -11 && x > -14.7 && b >= 4.9 && b < 7.1) return null;
  if (x >= -11 && x < 11.6 && b < 10) {
    if (x < -10.6 && b > 4.9 || x > 10.2 || b > 9) return null;
    if (COL.some(([a, c]) => Math.hypot(x - a, z - c) < 1)) return null;
    if (x > 1.05) {
      const c = b < 3.2 ? 0 : 5.72, w = c ? .5 : .8, d = A(b - c);
      if (x < 2.5) return d < w ? 1.7 : null;
      if (d > (c ? 1.8 : 2.5) || x > 9.8 || x > 7.6 && d < 1.15) return null;
    }
    return 1.7;
  }
  return -.22;
};
window.EDIFICIO = {
  file: 'etrusco', v: '60054d2d', titolo: 'Tempio etrusco', sotto: 'Ricostruzione ipotetica',
  versione: 2, versioni: [{n: 'Oggi', s: 'Restano le fondamenta'}, {n: 'In origine', s: 'Ricostruzione ipotetica dalla descrizione di Vitruvio'}],
  viste: {est: {t: [-2.5, 5, 0], y: 1.22, p: .15, d: 62}, z: {t: [-2, 4, 0], y: .5, p: .08, d: 42}, x: {t: [0, 4.4, 0], y: 1.0, p: .07, d: 34}, y: {t: [-1, 1, 0], y: .74, p: .9, d: 42}},
  corsa: {z: [-9.2, 9.2], x: [-14, 11.4], y: [-1.6, 10]}, taglio: {y: 1.813, x: 5.013}, alto: 12, ombra: 24, mira: [-3, 3, 0], muro: 99, suolo: -1.94,
  centro: [-3, 0], pianta: 38, piani: [{n: 'Celle e portico', y: 1.8}],
  linee: ({L}) => { L([[-21, 0], [12.5, 0]]); }, scarto: .03,
  lampade: [[5.2, 3.6, 0, .15], [5.2, 3.6, 5.72, .15], [5.2, 3.6, -5.72, .15]], grana: [.5, 1.1, 0, 0], passo: 4, sole: [-.62, .62, -.48], cammina,
  aperto: (x, z, ver) => ver == 1 || A(z) > 9 ? 1 : x > 2 ? 0 : x > -8 ? .35 : Math.min(1, .35 + (-8 - x) / 5),
  luce: {est: [1.05, .95, .66, 5.2], spa: [.65, 1.5, 1.05, 3.6], int: [.75, 1.15, 1.25, 4.6], fuori: .64, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Davanti alla scalinata': [-27, -.22, 6, .95, -.28, .2, 72], 'Sotto il portico': [-7, 1.7, 5.6, .72, -.69, .12, 78], 'Davanti alle tre porte': [-3, 1.7, 0, 1, 0, .08, 88], 'La cella centrale': [2.9, 1.7, 0, 1, 0, .14, 78], 'La cella di lato': [2.8, 1.7, 5.72, 1, 0, .12, 82]},
  etichette: {
    est: [['Statue di terracotta', -3.4, 13, 0, 2], ['Colonne tuscaniche', -9.7, 3.4, -8.6, 2], ['Podio di pietra', -4, -1, -9.7, 2], ['Scalinata solo davanti', -13.6, -1.1, 0, 2], ['Altare', -18.4, -.4, 0, 2], ['Antefisse', 4, 6.4, -10.8, 2], ['Tetto sporgente', 5, 9, -6, 2], ['Lastre dipinte', -10.4, 6.7, 4, 2], ['Fondamenta di tufo', 0, -.6, -9, 1]],
    z: [['Cella centrale', 5.6, 4.6, -1, 2], ['Portico', -5, 4, -1, 2], ['Podio di pietra', 0, -1, 0, 2], ['Travi di legno', -5, 6.7, -1, 2], ['Statua del dio', 8.6, 4.2, 0, 2], ['Statue di terracotta', -3.4, 13, 0, 2]],
    x: [['Tre celle', 5, 5, 0, 2], ['Podio di pietra', 5, -1, 0, 2], ['Tetto sporgente', 5, 8.6, 8, 2]],
    y: [['Tre celle', 5.4, 1.8, 0, 2], ['Portico', -7, 1.8, 0, 2]],
    int: [['Statua del dio', 8.2, 3.9, 0, 2], ['Statua della dea', 8.2, 3.4, 5.72, 2], ['Statua della dea', 8.2, 3.4, -5.72, 2], ['Cella centrale', 1.4, 4.9, 0, 2], ['Colonna tuscanica', -9.7, 3.4, 3.2, 2], ['Travi di legno', -4.4, 6.6, -5.4, 2]],
    p0: [['Cella centrale', 5.6, 0, 0], ['Cella', 5.6, 0, 5.72], ['Cella', 5.6, 0, -5.72], ['Portico', -7, 0, 0], ['Scalinata', -13, 0, 3.6, 2], ['Altare', -18.4, 0, 3, 2]]
  },
  misure: [['Podio nel modello', 'circa 22 × 19 m'], ['Colonne', '8, solo davanti'], ['Celle', '3, una per ogni dio'], ['Materiali', 'tufo, legno, mattoni crudi e terracotta']],
  note: ['Nessun tempio etrusco è arrivato intero fino a noi: il legno e i mattoni crudi si consumano. Restano fondamenta, tegole e statue.', 'Il modello non è un tempio preciso: segue lo schema descritto da Vitruvio, un architetto romano.', 'Colori, statue e decorazioni sono ipotesi, semplificate. Le statue di terracotta sul tetto si conoscono, per esempio, dal tempio di Veio.', '«Oggi» mostra come possono apparire i resti: file di blocchi di tufo.', 'Le persone sono alte 1,70 m. Dentro le celle le luci sono aggiunte per vedere.']
};
}

/* Tumulo di Cerveteri: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/tumulo.bin (Blender).
   Metri; ingresso a -x; il pavimento delle stanze è a -2,1. Schema: pianta con scala, vestibolo, sala centrale, stanze ai lati e in fondo */
{
const A = Math.abs, F = -2.1, T = F + 1.62;
/* dove si cammina: quota degli occhi, oppure null davanti a muri, letti, troni e vasi */
const cammina = (x, z) => {
  const b = A(z);
  if (x < -18.6) return x < -23.8 || b > 19 ? null : 1.6;
  if (x < -13.6) return b < .65 ? 1.6 + F * Math.min(1, (x + 18.6) / 5) : b > 1.5 && x < -14.4 && b < 16 ? 1.6 : null;
  if (x < -9.1) return b < .32 ? T : null;
  if (x < -6) { if (b < 1.4) return T; if (b < 2.9) return A(x + 7.5) < .25 ? T : null; return b < 4.5 && x > -8.8 && x < -6.3 ? T : null; }
  if (x < -4.3) return b < .28 ? T : null;
  if (x < 1.3) {
    if (b < 2.95) return x > .1 && b > 1.6 || x < -3.7 && b > 1.6 ? null : T;
    if (b < 4.5) return A(x + 1.5) < .25 ? T : null;
    return x > -2.5 && x < -.5 && b < 6.6 ? T : null;
  }
  if (x < 2.9) return b < .28 ? T : null;
  return x < 6 && b < 1.25 ? T : null;
};
window.EDIFICIO = {
  file: 'tumulo', v: 'fec0264e', titolo: 'Un tumulo di Cerveteri', sotto: 'Schema di una tomba etrusca, VII-VI secolo a.C.',
  viste: {est: {t: [-3, 1.4, 0], y: 1.2, p: .2, d: 50}, z: {t: [-3, 1, 0], y: .5, p: .12, d: 42}, x: {t: [0, 1, 0], y: 1.0, p: .1, d: 40}, y: {t: [-3, -2, 0], y: .74, p: 1.05, d: 42}},
  corsa: {z: [-7.6, 7.6], x: [-12, 7], y: [-1.9, 5]}, taglio: {y: -.613, z: .013, x: -1.513}, alto: 9, ombra: 30, mira: [-3, 0, 0], muro: 99, suolo: -3.62, scarto: .03, vicino: .2, terra: .5,
  centro: [-4, 0], pianta: 29, piani: [{n: 'Le stanze scavate nel tufo', y: -.6}], linee: ({L}) => { L([[-21, 0], [10, 0]]); },
  lampade: [[-7.5, -.4, 0, .1], [-1.5, -.4, 0, .1], [4.9, -.4, 0, .1]], grana: [.5, 1.1, 0, 0], sole: [-.62, .62, .48], passo: 2.6, cammina,
  aperto: (x, z) => x < -13 ? 1 : x < -9 ? .4 : 0,
  luce: {est: [1.05, .95, .66, 5], spa: [.65, 1.5, 1.05, 4], int: [.75, 1.3, 1.3, 4.6], fuori: .64, pia: [.3, 2.4, 1.4, 0]},
  punti: {'Sulla via dei sepolcri': [-23, 1.6, 9, .8, -.6, .06, 76], 'Davanti alla scala': [-19.4, 1.6, 0, 1, 0, -.12, 78], 'Il vestibolo': [-8.9, T, 0, 1, 0, 0, 86], 'La sala centrale': [-4, T, .9, .97, -.2, .02, 92], 'Una stanza con i letti': [-1.5, T, 4.7, 0, 1, -.16, 92], 'La stanza di fondo': [3, T, 0, 1, 0, -.14, 92]},
  etichette: {
    est: [['Collina di terra', 1, 7.6, 0], ['Anello di pietra', -9.2, 1.4, 9], ['Scala d’ingresso', -16.4, .2, 0], ['Via dei sepolcri', -22, .3, -8], ['Altri tumuli', 9, 3, 17.2]],
    z: [['Scala d’ingresso', -15.4, 0, 0], ['Vestibolo', -7.5, -.2, -1], ['Sala centrale', -1.5, .3, -1], ['Stanza di fondo', 4.9, 0, -1], ['Collina di terra', 0, 6, -1], ['Tufo', 11, -3, 0]],
    x: [['Sala centrale', 0, .3, 0], ['Letti funebri', 0, -1.3, 6.4], ['Collina di terra', 0, 6, 0]], y: [['Vestibolo', -7.5, -1.4, 0], ['Sala centrale', -1.5, -1.4, 0], ['Stanza di fondo', 4.9, -1.4, 0], ['Letti funebri', .2, -1.3, 6], ['Scala d’ingresso', -15.4, -.6, 0]],
    int: [['Trono scolpito', 1.1, -.8, 2.35], ['Trono scolpito', 1.1, -.8, -2.35], ['Scudi', .6, .35, -3.1], ['Letto', 5, -1.2, 2], ['Letto', 5, -1.2, -2], ['Soffitto come un tetto', -1.6, .75, 0], ['Vasi del corredo', 6.7, -1.3, 0]],
    p0: [['Scala', -15.8, 0, 0], ['Vestibolo', -7.5, 0, 0], ['Sala centrale', -1.6, 0, 0], ['Stanza di fondo', 5, 0, 0], ['Stanza', -7.5, 0, 4.1], ['Stanza', -7.5, 0, -4.1], ['Stanza', -1.5, 0, 5.8], ['Stanza', -1.5, 0, -5.8]]
  },
  misure: [['Diametro nel modello', '25 m'], ['Stanze', '7, una per ogni gruppo della famiglia'], ['Materiali', 'tufo scavato e collina di terra'], ['Epoca', 'VII-VI secolo a.C.']],
  note: ['Il modello non copia una tomba precisa: unisce la pianta disegnata nel libro e i letti, i troni e gli scudi delle tombe di Cerveteri.', 'Le stanze sono scavate nel tufo, una pietra tenera. Il soffitto imita il tetto di legno di una casa.', 'Le case etrusche erano di legno e mattoni crudi e sono scomparse: le tombe ci aiutano a immaginarle.', 'Vasi e colori sono ipotesi. Le persone sono alte 1,70 m. Dentro le luci sono aggiunte per vedere.']
};
}

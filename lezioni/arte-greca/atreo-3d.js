/* Tesoro di Atreo: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/atreo.bin (Blender).
   Metri; si entra da -x; la camera rotonda ha il centro in 0,0; la camera laterale è a destra di chi entra (+z) */
{
const A = Math.abs, O = 1.62;
/* dove si cammina: quota degli occhi, oppure null davanti ai muri */
const cammina = (x, z) => {
  const b = A(z);
  if (x < -43) return x < -50 || b > 12 ? null : O;
  if (x < -12.4) return b < 2.6 ? O : null;
  if (Math.hypot(x, z) < 6.6) return O;
  if (x < 0 && b < .9) return O;
  if (z > 0 && A(x) < .4 && z < 10.2) return O;
  return A(x) < 2.6 && z > 9.9 && z < 15.2 ? O : null;
};
window.EDIFICIO = {
  file: 'atreo', v: '66297013', q: 700, titolo: 'Tesoro di Atreo', sotto: 'Micene, 1500-1400 a.C.',
  versioni: [{n: 'Oggi', s: 'Micene, 1500-1400 a.C.'}, {n: 'In origine', s: 'Con le decorazioni della facciata: ricostruzione ipotetica'}],
  viste: {est: {t: [-6, 4, 0], y: .8, p: .3, d: 78}, z: {t: [-6, 5, 0], y: .5, p: .12, d: 62}, x: {t: [0, 5, 2], y: 1.0, p: .1, d: 48}, y: {t: [-6, 2, 0], y: .74, p: 1.0, d: 62}},
  corsa: {z: [-6.9, 15.4], x: [-12.4, 7], y: [.6, 14]}, taglio: {y: 1.513, z: .013, x: .013}, alto: 16, ombra: 46, mira: [-6, 3, 0], muro: 99, suolo: -.35, scarto: .03, vicino: .2, terra: .5,
  centro: [-8, 2], pianta: 46, piani: [{n: 'Corridoio, camera rotonda, camera laterale', y: 1.5}], linee: ({L, dim}) => { L([[-46, 0], [9, 0]]); dim([-7.25, -11.5], [7.25, -11.5], true); },
  lampade: [[0, 7, 0, .1], [0, 3.2, 12.6, .1]], grana: [.6, 1.4, 0, 0], sole: [-.62, .62, .48], passo: 3, cammina,
  aperto: (x, z) => x < -12 ? 1 : x < -7 ? .4 : 0,
  luce: {est: [1.05, .95, .66, 5], spa: [.65, 1.5, 1.05, 4], int: [.75, 1.3, 1.3, 4.6], fuori: .64, pia: [.3, 2.4, 1.4, 0]},
  punti: {'All’inizio del corridoio': [-42, O, 0, 1, 0, .05, 60], 'Davanti alla porta': [-23, O, .5, 1, 0, .24, 66], 'Appena entrati': [-6, O, 0, 1, 0, .42, 92], 'Al centro, guardando in alto': [-.6, O, .4, .9, .1, 1.35, 96], 'Verso l’uscita': [5.4, O, 0, -1, 0, .3, 86], 'La camera laterale': [0, O, 10.6, 0, 1, .05, 90]},
  etichette: {
    est: [['Collina artificiale', 8, 14.5, 0], ['Corridoio (dromos)', -30, 4, 0], ['Porta d’ingresso', -13, 4.6, 0], ['Triangolo di scarico', -13, 9.4, 0, 1], ['Mezze colonne', -13.2, 6.6, 2.4, 2]],
    z: [['Corridoio (dromos)', -28, 2, -1], ['Architrave', -10.6, 6.1, -1], ['Triangolo di scarico', -11.8, 8.6, -1, 1], ['Camera rotonda (tholos)', 0, 6, -1], ['Blocchi sempre più sporgenti', 4.6, 10.4, -1], ['Collina di terra', 16, 6, -1]],
    x: [['Camera rotonda (tholos)', 0, 6, 0], ['Camera funeraria laterale', 0, 3.4, 12.6], ['Collina di terra', 0, 11, 13]],
    y: [['Corridoio (dromos)', -28, 1.4, 0], ['Camera rotonda (tholos)', 0, 1.4, 0], ['Camera funeraria laterale', 0, 1.4, 12.6]],
    int: [['Porta d’ingresso', -7.4, 3.6, 0], ['Triangolo di scarico', -7.2, 8, 0], ['Camera funeraria laterale', 0, 2.2, 7.4], ['Un anello di blocchi sull’altro', 5, 9, -2.4]],
    p0: [['Corridoio', -28, 0, 0], ['Tholos', 0, 0, 0], ['Camera laterale', 0, 0, 12.6], ['14,5 m', 'q', 0, -13.2]]
  },
  misure: [['Diametro della camera', 'circa 14,5 m'], ['Altezza della camera', 'circa 13,5 m'], ['Corridoio', 'circa 36 m'], ['Materiale', 'blocchi di pietra senza malta'], ['Epoca', '1500-1400 a.C. secondo il libro']],
  note: ['Ogni anello di blocchi sporge un poco più di quello sotto: gli anelli si stringono fino a chiudersi in alto. Non è una vera cupola ad arco.', 'Il triangolo vuoto sopra la porta alleggerisce il peso sull’architrave.', 'Il nome «Tesoro» è sbagliato: è una tomba. Non sappiamo chi vi fu sepolto.', '«In origine» è un’ipotesi: pezzi delle mezze colonne verdi sono conservati nei musei, i colori del triangolo e le rosette sono semplificati.', 'Il numero dei blocchi è ridotto. Le persone sono alte 1,70 m. Dentro le luci sono aggiunte per vedere.']
};
}

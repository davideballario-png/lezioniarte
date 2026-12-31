/* Cattedrale gotica ideale: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/cattedrale.bin (Blender).
   Metri; x = asse (facciata a -x, abside a +x). Pezzi: 0 pavimento, 1 pilastri, 2 archi e pareti, 3 costoloni, 4 volte, 5 navate laterali, 6 archi rampanti, 7 vetrate, 8 tetti, 9 facciata, 10 rosone, 11 persone */
{
const XC = [0, 1, 2, 3, 4, 5, 6, 7].map(i => -24.5 + 7 * i), v = {t: [-1, 26, 0], y: .73, p: .2, d: 158}, dietro = {t: [0, 21, 0], y: .28, p: .2, d: 138}, sopra = {...dietro, p: .5};
const dentro = (x, z) => {
  const b = Math.abs(z); if (x < -36 && x > -42) return b < 18; if (x <= -34 + 2 && x >= -36) return b < 2 || Math.abs(b - 10.6) < 1.2;
  if (x > -32 && x < -24) return b < 4.4 || b > 6.4 && b < 12.8; if (x < -24 || x > 36) return false;
  if (x > 24.5) { const r = Math.hypot(x - 24.5, z); return r < 12.6 && Math.abs(r - 7) > 1.25; }
  return b < 13 && !XC.some(c => Math.hypot(x - c, b - 7) < 1.4);
};
window.EDIFICIO = {
  file: 'cattedrale', v: 'bbe2a05c', titolo: 'Cattedrale gotica', sotto: 'Un modello ideale, non una chiesa precisa',
  versione: 6, versioni: [
    {n: '1', s: 'I pilastri portano il peso', via: [2, 3, 4, 5, 6, 7, 8, 9, 10], vista: dietro},
    {n: '2', s: 'Archi acuti e costoloni: lo scheletro', via: [4, 5, 6, 7, 8, 9, 10], vista: sopra},
    {n: '3', s: 'Le volte leggere poggiano sui costoloni', via: [5, 6, 7, 8, 9, 10], vista: sopra},
    {n: '4', s: 'Gli archi rampanti spingono dall’esterno', via: [7, 8, 9, 10], vista: dietro},
    {n: '5', s: 'I muri non reggono più: ci sono le vetrate', via: [8, 9, 10], vista: dietro},
    {n: 'Finita', s: 'Con il tetto, le torri e il rosone', vista: v}],
  viste: {est: {...v}, z: {t: [-1, 31, 0], y: .5, p: .05, d: 142}, x: {t: [0, 31, 0], y: 1.0, p: .05, d: 132}, y: {t: [-1, 4, 0], y: .5, p: 1.05, d: 120}},
  asse: 'x', corsa: {z: [-16, 16], x: [-32, 34], y: [1, 60]}, taglio: {y: 6.013, x: 3.513, z: .013}, alto: 60, ombra: 64, mira: [0, 18, 0], muro: 30, suolo: -1.22, scarto: .04, vicino: 1,
  centro: [-2, 0], pianta: 56, piani: [{n: 'Piano terra', y: 3.4}], linee: ({L}) => { for (const x of XC) L([[x, -14], [x, 14]]); L([[-34, 0], [38, 0]]); },
  lampade: [], grana: [.4, .9, 0, 0], sole: [-.42, .62, .66], passo: 5, dentro, aperto: (x, z, ver) => x < -33.5 ? 1 : ver < 4 ? .85 : ver < 6 ? .25 : 0,
  luce: {est: [1.05, .95, .74, 5], spa: [.7, 1.45, 1.0, 4.4], int: [.62, 1.6, 1.35, 5], fuori: .66, pia: [.3, 2.4, 1.4, 0]},
  punti: {'La navata centrale': [-20, 1.7, 0, 1, 0, .3, 84], 'Guarda in alto': [-7, 1.7, 0, 1, 0, 1.2, 92], 'La navata laterale': [-20, 1.7, 10.4, 1, 0, .16, 80], 'Vicino all’altare': [14, 1.7, 0, 1, 0, .34, 82], 'Il rosone': [4, 1.7, 0, -1, 0, .5, 70], 'Davanti ai portali': [-40, 1.7, 8, .75, -.66, .42, 92]},
  etichette: {
    est: [['Pilastri', -10, 6, 7, [1, 2, 3]], ['Archi acuti', 0, 13, 8, [2, 3]], ['Costoloni', 7, 34, 2, [2]], ['Volte a crociera', -7, 36.4, 0, [3, 4, 5]], ['Archi rampanti', -3.5, 28, 13, [4, 5, 6]], ['Contrafforti con pinnacoli', -10.5, 30, 18, [4, 5]], ['Vetrate', 7, 28, 7.6, [5, 6]], ['Rosone', -34, 30.2, 0, 6], ['Tre portali', -34.6, 8, 0, 6], ['Torri', -29, 62, 10.9, 6], ['Abside', 33, 12, 0, [5, 6]], ['Tetto di legno e piombo', 6, 45, 3, 6]],
    z: [['Navata centrale', 0, 16, -2], ['Volta a crociera', 0, 36.6, -1, [3, 4, 5, 6]], ['Vetrate', -7, 27, -7, [5, 6]], ['Triforio', 7, 17.4, -7, [2, 3, 4, 5, 6]], ['Abside', 30, 20, -1, [5, 6]], ['Tetto di legno', 8, 43, -1, 6], ['Torre', -29, 50, -8, 6]],
    x: [['Navata centrale', 6, 14, 0], ['Navata laterale', 6, 6, 10.5], ['Volta a crociera', 6, 36.8, 0, [3, 4, 5, 6]], ['Arco rampante', 6, 28.6, 12.5, [4, 5, 6]], ['Contrafforte', 6, 14, 17.6, [4, 5, 6]], ['Tetto di legno', 6, 43, 0, 6], ['Vetrata', 6, 28, -7, [5, 6]]],
    y: [['Navata centrale', -3, 6, 0], ['Pilastri', 3.5, 6, 7], ['Contrafforti', -3.5, 6, 17]],
    int: [['Costoloni', 3, 33, 3.4, [2, 3, 4, 5, 6]], ['Volta a crociera', 10, 35.6, 0, [3, 4, 5, 6]], ['Vetrata', 7, 28, -6.8, [5, 6]], ['Triforio', 14, 17.2, 6.6, [2, 3, 4, 5, 6]], ['Arco acuto', 7, 12.8, 6.6, [2, 3, 4, 5, 6]], ['Rosone', -32.6, 30, 0, 6], ['Altare', 26, 1.6, 0]],
    p0: [['Navata centrale', -4, 0, 0], ['Navata laterale', -4, 0, 10.5], ['Navata laterale', -4, 0, -10.5], ['Abside', 28, 0, 0], ['Portali', -36.4, 0, 5], ['Contrafforti', 10.5, 0, 19]]},
  misure: [['Lunghezza', 'circa 73 m'], ['Altezza della volta', 'circa 36 m'], ['Altezza delle torri', '58 m, senza i pinnacoli'], ['Campate', '7']],
  note: ['Non è una chiesa precisa: riunisce le parti che si trovano nelle grandi cattedrali francesi. Mancano il transetto e quasi tutte le sculture.', 'I numeri mostrano a che cosa serve ogni parte. Nei cantieri veri l’ordine era diverso: spesso il tetto si costruiva prima delle volte.', 'I disegni delle vetrate sono inventati: servono a capire l’effetto della luce colorata.', 'Le persone sono alte 1,70 m.']
};
}

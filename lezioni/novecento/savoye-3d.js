/* Villa Savoye: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Solidi e luce: modelli/savoye.bin (Blender).
   Metri; x = lato di 21,5 m, la terrazza è a +z. Pezzi: 0 prato, 1 piano terra, 2 primo piano, 3 tetto-giardino, 4 persone e alberi */
{
const PIL = [-9.5, -4.75, 0, 4.75, 9.5].flatMap(x => [-9, -4.5, 0, 4.5, 9].map(z => [x, z]));
/* si cammina nel prato, sotto la casa e sulla terrazza del primo piano */
const cammina = (x, z, y) => {
  if (y > 4) return x > -7.6 && x < 1.9 && z > 1.8 && z < 8.9 ? 4.85 : null;
  if (Math.abs(x) > 23 || Math.abs(z) > 21) return null;
  if (x > -9.7 && Math.abs(z) < 5.4 && (x < 2.2 || Math.hypot(x - 2.2, z) < 5.4)) return null;
  return PIL.some(([a, b]) => Math.hypot(x - a, z - b) < .45) ? null : 1.65;
};
const tutta = {t: [0, 5.5, 0], y: .28, p: .24, d: 50};
window.EDIFICIO = {
  file: 'savoye', v: '6ad4000a', titolo: 'Villa Savoye', sotto: 'Le Corbusier, Poissy, 1929-1931',
  versione: 1, versioni: [{n: 'I cinque punti', s: 'Le Corbusier, Poissy, 1929-1931', apri: 0, vista: tutta}],
  montato: true, pezzi: {2: 4.5, 3: 10}, modi: ['est', 'int'], nomi: {est: 'Tutta la casa', int: 'Cammina'}, nomiSubito: true, viste: {est: {...tutta}}, corsa: {}, alto: 20, ombra: 30, mira: [0, 4, 0], muro: 99, suolo: -.55, scarto: .03, vicino: .5, terra: .4, basso: -.04,
  centro: [0, 0], pianta: 40, piani: [{n: '', y: 1}], lampade: [], grana: [1, 1, 0, 0], sole: [.55, .62, .56], passo: 3, cammina, aperto: (x, z) => Math.abs(x) < 10 && Math.abs(z) < 9 ? .75 : 1,
  luce: {est: [1.05, .95, .66, 4.8], spa: [1, 1, .7, 4.6], int: [1, 1.1, .8, 4.8], fuori: .64, pia: [1, 1, .7, 0]},
  punti: {'Dal prato': [14.5, 1.65, 17, -.62, -.78, .06, 78], 'Tra i pilotis': [-6.8, 1.65, 7, 1, -.05, .03, 82], 'La terrazza': [-6.6, 4.85, 7.6, .84, -.54, .04, 88]},
  etichette: {
    est: [['1. Pilotis', 9.5, 1.6, 9], ['2. Tetto-giardino', -5, 7.4, -5, 0, 10], ['3. Pianta libera', 5, 4.6, 3.4, 0, 4.5], ['4. Finestre a nastro', 10.8, 4.8, -3, 0, 4.5], ['5. Facciata libera', 4, 6.2, 9.6, 0, 4.5], ['Terrazza', -4, 3.6, 5, 0, 4.5], ['Rampa', 1, 5.4, .6, 0, 4.5], ['Solarium', 4.4, 9.4, -5.2, 0, 10], ['Ingresso di vetro', 7.2, 1.5, 0]],
    int: [['Pilotis', 9.5, 2.4, 9], ['Rampa', 1, 5.6, .6], ['Finestre a nastro', -4, 4.8, 9.3]], p0: []},
  misure: [['Lati', 'circa 21,5 × 19 m'], ['Distanza tra i pilotis', '4,75 m'], ['Altezza', 'circa 9,5 m'], ['Costruzione', '1929-1931']],
  note: ['Muovi «Smonta» per alzare i piani e guardare dentro.', 'Il modello è semplificato: stanze, mobili e curve del solarium non sono copie esatte.', 'I pilotis portano il peso: per questo i muri si possono mettere dove si vuole e le finestre corrono lungo tutta la facciata.', 'Le persone sono alte 1,70 m.']
};
}

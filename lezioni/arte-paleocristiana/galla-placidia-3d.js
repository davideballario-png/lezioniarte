/* Mausoleo di Galla Placidia: descrizione per il visore edificio-3d.js. Metri; x = asse (ingresso a sinistra, -x), y = alto. Solidi e luce: modelli/galla.bin (Blender) */
window.EDIFICIO = {
  file: 'galla', v: '3aabb36b', titolo: 'Mausoleo di Galla Placidia', sotto: 'Ravenna, prima metà del V secolo',
  viste: {
    est: {t: [-.8, 4.2, 0], y: .69, p: .2, d: 27}, z: {t: [-.8, 4.4, 0], y: .5, p: .1, d: 21}, x: {t: [0, 4.5, 0], y: .98, p: .1, d: 19}, y: {t: [-.8, 1, 0], y: .68, p: .85, d: 22}
  },
  corsa: {z: [-4.9, 4.9], x: [-6.7, 4.9], y: [.3, 10.4]}, taglio: {y: 2.013}, alto: 11, ombra: 13, muro: 5,
  centro: [-.8, 0], pianta: 13.5, piani: [{n: 'Piano terra', y: 1.5}],
  linee: ({L, dim}) => { L([[-1.7, -1.7], [1.7, 1.7]]); L([[-1.7, 1.7], [1.7, -1.7]]); dim([-6.9, 6.1], [5.1, 6.1], true); dim([6.1, -5.1], [6.1, 5.1]); },
  lampade: [[0, 3.3, 0, 1]], finestre: null, grana: [.1, .42, 0, 0], raggi: [], passo: 1.8,
  luce: {est: [1, 1, .72, 5.5], spa: [.6, 1.7, 1.25, 3], int: [.8, 1.1, 1.75, 4.2], pia: [.25, 2.6, 1.45, 0]},
  dentro: (x, z) => Math.abs(z) < 1.3 && x > -6 && x < 2.75 || Math.abs(x) < 1.3 && Math.abs(z) < 2.75,
  punti: {
    'Ingresso': [-5.6, 1.65, 0, 1, 0, .22, 72], 'Sotto la cupola': [-.35, 1.65, 0, 1, 0, 1.12, 84], 'Il Buon Pastore': [-.7, 1.65, 0, -1, 0, .34, 62],
    'San Lorenzo': [-.6, 1.65, 0, 1, 0, .36, 62], 'Cervi alla fonte': [0, 1.65, -1.2, 0, 1, .37, 66]
  },
  etichette: {
    est: [['Torre: nasconde la cupola', -2.3, 7.6, 1], ['Archi ciechi', -4.6, 2.2, 2.4], ['Finestra di alabastro', 0, 3.7, 5.1], ['Ingresso', -7, 1.3, 0]],
    z: [['Cupola con le stelle', 0, 7, -.6], ['Apostoli', .5, 5.9, -1.7], ['Volta a botte', -3.9, 4.2, -.9], ['Il Buon Pastore', -5.9, 3.4, -.4], ['San Lorenzo', 4.2, 3.4, -.4], ['Sarcofago', 3.6, 1, -.5], ['Ingresso', -6.7, 1.2, 0]],
    x: [['Cupola con le stelle', .5, 7, 0], ['Apostoli', 1.6, 5.9, 0], ['Cervi alla fonte', 0, 3.7, 4.3], ['Sarcofago', 0, 1, -3.6], ['San Lorenzo', 4.4, 3.2, 0]],
    y: [['Ingresso', -6.6, 1, 0], ['Sarcofago', 3.7, 1, 0], ['Sarcofago', 0, 1, 3.7], ['Sarcofago', 0, 1, -3.7]],
    int: [['Cupola con le stelle', 0, 7.4, 0], ['Apostoli', 1.65, 5.8, 0], ['San Lorenzo', 4.4, 3.4, 0], ['Il Buon Pastore', -6.2, 3.4, 0], ['Cervi alla fonte', 0, 3.4, 4.4], ['Cervi alla fonte', 0, 3.4, -4.4], ['Volta a botte', -3.6, 4.5, 0], ['Sarcofago', 3.7, 1.2, 0]],
    p0: [['Ingresso', -6.3, 0, 0], ['Sarcofago', 3.7, 0, 0], ['Sarcofago', 0, 0, 3.7], ['Sarcofago', 0, 0, -3.7], ['12 m', 'q', -.9, 6.1], ['10,2 m', 'q', 6.1, 0]]
  },
  misure: [['Lunghezza, compreso il braccio d’ingresso', 'circa 12 m'], ['Larghezza', 'circa 10 m'], ['Altezza della torre centrale', 'circa 11 m'], ['Stelle nella cupola', 'più di 500']],
  note: ['Ricostruzione semplificata: misure approssimate, mosaici presi dalle fotografie.', 'La luce è calcolata: di giorno entra soltanto dalle sottili lastre di alabastro e dalla porta. Nel modello è un po’ più forte del vero, per far vedere i mosaici.', 'Le lastre di alabastro delle finestre sono moderne. Il pavimento, più alto di quello antico, nasconde la base dei muri.']
};

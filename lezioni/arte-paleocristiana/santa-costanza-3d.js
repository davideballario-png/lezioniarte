/* Mausoleo di Santa Costanza: descrizione per il visore edificio-3d.js. Metri; x = asse (ingresso a sinistra, -x), y = alto. Solidi e luce: modelli/costanza.bin (Blender) */
window.EDIFICIO = {
  file: 'costanza', v: '33450025', versione: 2, titolo: 'Mausoleo di Santa Costanza', sotto: 'Roma, metà del IV secolo',
  versioni: [{n: 'Oggi', s: 'Roma, metà del IV secolo'}, {n: 'In origine', s: 'Con il mosaico della cupola e il sarcofago al centro: ricostruzione ipotetica'}],
  viste: {
    est: {t: [-1.5, 7.2, 0], y: .7, p: .2, d: 62}, z: {t: [-1.8, 8.6, 0], y: .5, p: .12, d: 45}, x: {t: [0, 8.8, 0], y: .98, p: .11, d: 42}, y: {t: [-1.8, 2, 0], y: .68, p: .85, d: 50}
  },
  corsa: {z: [-13.2, 13.2], x: [-17, 13.2], y: [.4, 19]}, taglio: {y: 2.013}, alto: 20, ombra: 28, muro: 11.2,
  centro: [-1.8, 0], pianta: 34, piani: [{n: 'Piano terra', y: 2.4}],
  linee: ({L, arc, dim}) => { L(arc(0, 0, 5.6, 0, 360)); L(arc(0, 0, 11.25, 0, 360)); L([[-17.15, 0], [13.5, 0]]); dim([-11.25, 15.4], [11.25, 15.4], true); dim([15.4, -5.6], [15.4, 5.6]); },
  lampade: [], finestre: [9.5, 11.3, 6.6, 12], grana: [.16, .55, 0, 1], passo: 3,
  raggi: [...Array(12)].map((_, k) => { const a = k * Math.PI / 6; return [[6.4 * Math.cos(a), 9.5, 6.4 * Math.sin(a)], .55, 1.8, [Math.cos(a), Math.sin(a)]]; }),
  luce: {est: [1, 1, .72, 5.5], spa: [.6, 1.6, 1.15, 3], int: [.8, 1.05, 1.55, 4.2], pia: [.25, 2.6, 1.45, 0]},
  dentro: (x, z, y, v) => { const r = Math.hypot(x, z); if (v === 2 && Math.abs(x) < 1.6 && Math.abs(z) < 2.2) return false; if (Math.abs(z) < .8 && x < -10.5 && x > -16) return true; if (r > 10.7 || x > 9.9 && Math.abs(z) < 1.9) return false; if (r > 5.4 && r < 7.6) { const a = Math.atan2(z, x) * 6 / Math.PI; return Math.abs(a - Math.round(a)) * Math.PI / 6 * 6 < 1; } return true; },
  punti: {
    'Al centro, verso il sarcofago': [-4.6, 1.7, 0, 1, 0, .27, 80], 'La cupola dal basso': [-2.6, 1.7, 0, 1, 0, 1.12, 88], 'La volta con i mosaici': [-5.45, 1.7, 7.65, .93, .3, .5, 82],
    'Cristo consegna le chiavi': [0, 1.7, 5.2, 0, 1, .29, 46], 'Cristo consegna la legge': [0, 1.7, -5.2, 0, -1, .29, 46], 'Il sarcofago di porfido': [-5.1, 1.9, 1.2, .98, -.22, -.06, 48], 'Ingresso': [-13.9, 1.7, 0, 1, 0, .1, 66]
  },
  etichette: {
    est: [['Tamburo con dodici finestre', -3.6, 13.6, 6.4], ['Deambulatorio', 2, 5.6, 13.4], ['Ingresso', -17.4, 2.4, 0], ['Portico esterno (ipotesi)', 4, 3.2, 18, 2]],
    z: [['Cupola', 0, 17, -3], ['Tamburo con dodici finestre', 0, 11.6, -5.6], ['Volta a botte con i mosaici', 9.4, 6.5, -1], ['Deambulatorio', -9.4, 2.4, -1], ['Dodici coppie di colonne', 0, 2.8, -6.2], ['Nicchia del sarcofago', 11.8, 3.9, -.4], ['Ingresso', -16.9, 2.6, 0], ['Sarcofago di porfido', 0, 2.9, 0, 2]],
    x: [['Cupola', 0, 17, 0], ['Sarcofago di porfido', 0, 2.9, 0, 2], ['Tamburo con dodici finestre', 5.5, 11.6, 0], ['Volta a botte con i mosaici', 1, 6.5, 9.4], ['Cristo consegna le chiavi', .4, 3.7, 12.2], ['Cristo consegna la legge', .4, 3.7, -12.2], ['Dodici coppie di colonne', 6.2, 2.8, 0]],
    y: [['Nicchia del sarcofago', 11.8, 2, 0], ['Ingresso', -17, 2, 0], ['Deambulatorio', 6.4, 2, 6.8], ['Dodici coppie di colonne', -4.6, 2, 4.6]],
    int: [['Tamburo con dodici finestre', 5.4, 9.2, 0], ['Dodici coppie di colonne', 6.2, 2.6, 1.7], ['Nicchia del sarcofago', 11.8, 4.4, 0], ['Volta a botte con i mosaici', 4.7, 6.9, 8.1], ['Cristo consegna le chiavi', 0, 2.5, 12.4], ['Cristo consegna la legge', 0, 2.5, -12.4], ['Cupola', 0, 18.4, 0, 1], ['Mosaico perduto della cupola', 0, 18.4, 0, 2], ['Sarcofago di porfido', 0, 2.9, 0, 2]],
    p0: [['Nicchia del sarcofago', 11.8, 0, 0], ['Sarcofago di porfido', 0, 0, 0, 2], ['Ingresso', -17, 0, 0], ['Deambulatorio', 0, 0, -9.4], ['Cristo consegna le chiavi', 0, 0, 12], ['Cristo consegna la legge', 0, 0, -12], ['22,5 m', 'q', -4, 15.4], ['11,2 m', 'q', 15.4, 3.4]]
  },
  misure: [['Diametro interno', '22,5 m'], ['Diametro dello spazio centrale', 'circa 11 m'], ['Colonne', '12 coppie'], ['Finestre del tamburo', '12'], ['Altezza interna di questo modello', 'circa 18,5 m']],
  note: ['Ricostruzione semplificata: misure approssimate, mosaici presi dalle fotografie.', 'I disegni geometrici di alcune campate della volta sono ridisegnati, perché mancano fotografie adatte.', 'I mosaici della cupola sono andati perduti nel Seicento: scegli «Oggi» per vedere la cupola bianca.', 'In origine: il mosaico della cupola è ripreso da un disegno di Francesco Bartoli. Il disegno mostra metà cupola, qui ripetuta due volte. I colori sono un’ipotesi.', 'In origine: il sarcofago sta al centro, sotto la cupola. Anche questa posizione è un’ipotesi.', 'Oggi nella nicchia c’è una copia del sarcofago di porfido. L’originale si trova ai Musei Vaticani.', 'Il pulsante «In origine» aggiunge un portico rotondo esterno. Oggi non esiste più: altezza, numero delle colonne e tetto sono ipotesi.']
};

/* Pantheon: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Metri; x = asse (portico a -x, verso nord), y = alto. Solidi e luce: modelli/pantheon.bin (Blender) */
window.EDIFICIO = {
  file: 'pantheon', v: 'd8c45f9f', titolo: 'Pantheon', sotto: 'Roma, II secolo d.C.',
  versioni: [{n: 'Oggi', s: 'Roma, II secolo d.C.'}, {n: 'In origine', s: 'Con la cupola di bronzo: ricostruzione ipotetica'}],
  viste: {est: {t: [-9, 17, 0], y: .77, p: .2, d: 128}, z: {t: [-9, 20, 0], y: .5, p: .08, d: 108}, x: {t: [0, 21, 0], y: 1.0, p: .07, d: 100}, y: {t: [-8, 4, 0], y: .74, p: .85, d: 120}},
  corsa: {z: [-27, 27], x: [-48, 27], y: [.5, 44]}, taglio: {y: 5.013}, alto: 46, ombra: 58, mira: [-6, 12, 0], muro: 21.6, suolo: -1.76,
  centro: [-9, 0], pianta: 84, piani: [{n: 'Piano terra', y: 5}],
  linee: ({L, arc, dim}) => { L(arc(0, 0, 21.72, 0, 360)); L([[-49, 0], [28, 0]]); dim([-21.72, 34], [21.72, 34], true); },
  lampade: [[0, 9, 0, 9]], grana: [.22, .6, 0, 1], passo: 6, sole: [.30, .95, .55], oculo: [0, 44.3, 0, 4.4, 21.6],
  luce: {est: [1, 1, .72, 5.4], spa: [.6, 1.6, 1.1, 3.2], int: [.72, 1.15, 1.5, 4.6], pia: [.25, 2.6, 1.45, 0]},
  dentro: (x, z) => { const r = Math.hypot(x, z), a = Math.abs(z); if (r < 19.2) return true; if (x < -17 && x > -34 && a < 1.7) return true; if (x < -33.8 && x > -56 && a < 17 && ![[-46.6, 4.5], [-42, 0], [-37.4, 0]].some(([c, p]) => Math.abs(x - c) < 1.15 && (p ? Math.abs(((a + 2.25) % 4.5) - 2.25 - 0) > 1.1 && Math.abs((a % 4.5) - 2.25) < 1.15 : Math.abs(a - 6.75) < 1.15 || Math.abs(a - 15.75) < 1.15))) return true; if (x > 17 && x < 20.2 && a < 3.4) return true; return false; },
  punti: {'Dall’ingresso': [-17.5, 1.7, 0, 1, 0, .34, 84], 'La cupola dal basso': [-5, 1.7, 0, 1, 0, 1.28, 92], 'Il raggio dell’oculo': [12, 1.7, 12, -.62, -.78, .42, 84], 'L’abside': [2, 1.7, 0, 1, 0, .16, 62], 'Nicchie ed edicole': [-4, 1.7, -6, .5, .86, .16, 70], 'Sotto il portico': [-44.3, 1.7, 11.2, .55, -.8, .2, 74], 'Davanti alla facciata': [-55.8, 1.7, 8, .9, -.36, .3, 86]},
  etichette: {
    est: [['Portico con otto colonne', -47.5, 9, 0], ['Frontone', -47.6, 21, 0], ['Avancorpo', -29, 25.6, 12], ['Rotonda', 0, 16, 28.3], ['Cupola', 6, 41, 12], ['Oculo', 0, 45.6, 0]],
    z: [['Oculo, circa 9 m', 0, 46.4, 0], ['Cassettoni', 9, 38, -9], ['Muro spesso 6 metri', 24.6, 16, 0], ['Portico', -41, 8, -1], ['Avancorpo', -29, 20, -1], ['Abside', 23, 7, -.5], ['Edicola', 8, 6, -19], ['Porta di bronzo', -30.5, 9.6, -1]],
    x: [['Oculo, circa 9 m', 0, 46.4, 0], ['Cassettoni', 8, 38, 0], ['Muro spesso 6 metri', 1, 16, 24.6], ['Abside', 21, 13, 0]],
    y: [['Portico', -42, 5, 0], ['Abside', 23, 5, 0], ['Nicchia', 0, 5, 23.6]],
    int: [['Oculo', 0, 43.6, 0], ['Cassettoni', 14, 34, 9], ['Abside', 22, 13.4, 0], ['Edicola', 19, 8.6, 8], ['Nicchia', 16, 9, 16], ['Cassettoni', -10, 36, -9]],
    p0: [['Portico', -42, 0, 0], ['Avancorpo', -29, 0, 12], ['Rotonda', 0, 0, 8], ['Abside', 23, 0, 0], ['Nicchia', 0, 0, 23.6], ['Nicchia', 0, 0, -23.6], ['43,44 m', 'q', 0, 34]]
  },
  misure: [['Diametro interno', '43,44 m'], ['Altezza interna', '43,44 m'], ['Diametro dell’oculo', 'circa 9 m'], ['Colonne del portico', '16, otto sul fronte'], ['Cassettoni', '140, in cinque file'], ['Spessore del muro', 'circa 6 m']],
  note: ['Dentro la rotonda può stare una sfera perfetta: il diametro è uguale all’altezza.', 'Il modello è semplificato: nicchie, edicole, marmi e capitelli non sono copie esatte.', '«In origine» mostra la cupola coperta di bronzo dorato, il tamburo chiaro e i gradini davanti al portico. È una ricostruzione ipotetica.', 'Il fascio di luce entra dall’oculo, l’unica apertura della cupola. Nella realtà si sposta durante la giornata.']
};

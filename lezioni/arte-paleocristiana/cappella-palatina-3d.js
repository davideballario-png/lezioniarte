/* Cappella Palatina di Aquisgrana: descrizione per il visore edificio-3d.js. Metri; x = asse (ingresso a sinistra, -x), y = alto. Solidi e luce: modelli/aquisgrana.bin (Blender) */
window.EDIFICIO = {
  file: 'aquisgrana', v: 'dc955e2b', titolo: 'Cappella Palatina di Aquisgrana', sotto: 'Aquisgrana, fine dell’VIII secolo',
  viste: {
    est: {t: [0, 14, 0], y: .7, p: .2, d: 86}, z: {t: [0, 16.6, 0], y: .5, p: .1, d: 72}, x: {t: [0, 16.6, 0], y: .98, p: .1, d: 64}, y: {t: [0, 5, 0], y: .68, p: .85, d: 68}
  },
  corsa: {z: [-15.8, 15.8], x: [-21.5, 21.3], y: [.4, 34]}, taglio: {y: 10.013}, alto: 36, ombra: 42, muro: 7.2,
  centro: [0, 0], pianta: 45, piani: [{n: 'Piano terra', y: 2.9}, {n: 'Gallerie', y: 9.9}],
  linee: ({L, dim}) => { const p = (n, r) => [...Array(n + 1)].map((_, k) => { const a = (k + .5) * 2 * Math.PI / n; return [r / Math.cos(Math.PI / n) * Math.cos(a), r / Math.cos(Math.PI / n) * Math.sin(a)]; }); L(p(8, 7.25)); L(p(16, 14.4)); dim([-7.25, 18.4], [7.25, 18.4], true); dim([24, -16], [24, 16]); },
  lampade: [[0, 4.7, 0, 1.95]], finestre: [19.9, 23.1, 8.5, 8], grana: [.3, .6, 0, 0], passo: 3.6,
  raggi: [...Array(8)].map((_, k) => { const a = k * Math.PI / 4; return [[8.4 * Math.cos(a), 19.9, 8.4 * Math.sin(a)], .72, 2.9, [Math.cos(a), Math.sin(a)]]; }),
  luce: {est: [1, 1, .72, 5.5], spa: [.55, 1.7, 1.25, 3], int: [.8, 1.1, 1.6, 4.2], pia: [.25, 2.6, 1.45, 0]},
  dentro: (x, z, y) => {
    const ap = n => { const a = Math.atan2(z, x), d = 2 * Math.PI / n; return Math.hypot(x, z) * Math.cos(a - Math.round(a / d) * d); };
    const o = ap(8), e = ap(16), a = Math.atan2(z, x) * 4 / Math.PI, t = Math.abs(Math.hypot(x, z) * Math.sin((a - Math.round(a)) * Math.PI / 4)), su = y > 7;
    if (o < 6.8) return !su; if (o < 9.4) return !su && t < 1.8; if (e < 14) return !(su && x < -9.6 && Math.abs(z) < 1.4);
    return Math.abs(z) < 1.6 && x > 0 && x < (su ? 19.8 : 15.9) || Math.abs(z) < (x < -18 ? 1 : 1.5) && x < 0 && x > (su ? -18.2 : -19.6);
  },
  punti: {
    'Dall’ingresso, verso l’altare': [-6.4, 1.7, 0, 1, 0, .3, 78], 'La cupola dal basso': [-.6, 1.7, 0, 1, 0, 1.38, 88], 'Il deambulatorio': [-8.6, 1.7, 8.6, .75, .66, .16, 74],
    'La galleria, accanto al trono': [-9.75, 9.3, 1.75, 1, -.16, -.02, 74], 'Il trono': [-9.75, 9.3, 2.6, -.55, -.8, -.12, 70], 'La galleria e le colonne': [0, 9.3, 12.6, 0, -1, .16, 76]
  },
  etichette: {
    est: [['Ottagono', -4, 25, 8.4], ['Anello a sedici lati', 4, 11.8, 15.9], ['Corpo occidentale', -21.6, 16.6, 2.2], ['Torretta con la scala', -18.4, 17, 8.4], ['Ingresso', -21, 2.2, 0], ['Coro', 21.6, 11, 3.9]],
    z: [['Cupola', 0, 30.4, -2], ['Tamburo con otto finestre', 0, 21.6, -7.2], ['Gallerie', 11.8, 12.5, -1], ['Deambulatorio', 11.8, 2.6, -2], ['Trono di Carlo Magno', -11.9, 10, -.6], ['Altare', 17.2, 1.8, -.8], ['Ingresso', -20.6, 2, 0], ['Colonne su due ordini', 0, 12, -8]],
    x: [['Cupola', 0, 30.4, 0], ['Tamburo con otto finestre', 7.2, 21.6, 0], ['Gallerie', 2, 12.4, -11.8], ['Deambulatorio', 2, 2.6, -11.8], ['Colonne su due ordini', 8, 12, 0], ['Altare', 17, 2.2, 0]],
    y: [['Trono di Carlo Magno', -12, 10, 0], ['Gallerie', 8.3, 10, 8.3], ['Ottagono', 0, 10, 0], ['Torretta con la scala', -18.4, 10, 5.6], ['Coro', 17.6, 10, 0]],
    int: [['Trono di Carlo Magno', -11.9, 10.4, 0], ['Altare', 17.2, 1.9, 0], ['Tamburo con otto finestre', 7.2, 22.4, 0], ['Colonne su due ordini', 8.1, 11.8, 0], ['Lampadario del Barbarossa', 0, 5.4, 0]],
    p0: [['Ingresso', -21, 0, 0], ['Ottagono', 0, 0, 0], ['Deambulatorio', 0, 0, 11.7], ['Altare', 17.2, 0, 0], ['Torretta con la scala', -18.4, 0, -5.6], ['14,5 m', 'q', -3.6, 18.4], ['32 m', 'q', 24, 0]],
    p1: [['Trono di Carlo Magno', -11.8, 0, 0], ['Gallerie', 0, 0, 11.7], ['Coro', 17.4, 0, 0], ['Torretta con la scala', -18.4, 0, -5.6], ['14,5 m', 'q', -3.6, 18.4], ['32 m', 'q', 24, 0]]
  },
  misure: [['Altezza interna dell’ottagono', 'circa 31 m'], ['Lati dell’ottagono', '8'], ['Lati del muro esterno', '16'], ['Spessore dei pilastri', '1,75 m'], ['Colonne delle gallerie, sotto', '3,70 m'], ['Colonne delle gallerie, sopra', '3,20 m']],
  note: ['Ricostruzione semplificata: misure approssimate, mosaico della cupola preso da una fotografia.', 'L’esterno è un’ipotesi su come era al tempo di Carlo Magno: piccolo coro rettangolare e tetti semplici. Oggi ci sono il grande coro gotico, le cappelle, il campanile e un’altra copertura.', 'L’interno è quello che si vede oggi: marmi e mosaici sono stati rifatti tra l’Ottocento e il Novecento.', 'Il lampadario è un dono dell’imperatore Federico Barbarossa, del XII secolo: ha 48 candele, qui semplificate.', 'I mosaici delle volte e delle pareti sono suggeriti con un fondo d’oro o chiaro, senza figure.']
};

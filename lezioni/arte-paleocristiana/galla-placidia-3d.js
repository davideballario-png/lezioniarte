/* Mausoleo di Galla Placidia, Ravenna, V secolo. Croce latina: bracci larghi 3,4 m dentro, quello d’ingresso più lungo; altezze approssimate. */
'use strict';
{
const A = 1.7, W = .6, E = A + W, IM = 2.9, IC = 5.2, RS = A * Math.SQRT2, GR = 5, CO = 5.95;
/* bracci: direzione verso l’esterno e lunghezza */
const BR = [{d: [0, 1], l: 4.6, n: 'n'}, {d: [0, -1], l: 2.8, n: 's'}, {d: [1, 0], l: 2.8, n: 'e'}, {d: [-1, 0], l: 2.8, n: 'o'}];

function costruisci(C, dopo) {
  C.hPianta = 1.6;
  const L = (map, o = {}) => new T3.MeshLambertMaterial({map, ...o}), F = (n, sp) => new T3.MeshBasicMaterial({map: foto(n, dopo, sp), color: 0xf6f0e8});
  C.materiale('mattoni', L(TRAME.mattoni([184, 124, 84]))); C.materiale('ombra', L(TRAME.mattoni([184, 124, 84]), {color: 0xb9aea6})); C.materiale('tegole', L(TRAME.tegole())); C.materiale('marmo', L(TRAME.marmo('#cda665', '#7d5426'), {emissive: 0x2c1f0c}));
  C.materiale('chiaro', L(TRAME.marmo('#e6ded0', '#8b7d6c'))); C.materiale('pav', L(TRAME.pavimento('#d8cdb9', '#7d7468'))); C.materiale('terra', new T3.MeshLambertMaterial({color: 0x93a868}));
  C.materiale('volta', F('volta', 1)); C.materiale('cupola', F('cupola')); C.materiale('tralci', F('tralci-oro', 1)); C.materiale('oro', new T3.MeshBasicMaterial({color: 0xb78d3a}));
  for (const n of ['pastore', 'lorenzo', 'cervi', 'apostoli']) C.materiale(n, F(n));
  C.materiale('alabastro', new T3.MeshBasicMaterial({color: 0xe89a3c})); C.materiale('buio', new T3.MeshLambertMaterial({color: 0x3a2b20}));
  C.materiale('sarc', L(TRAME.marmo('#d9d0c2', '#7f7263'), {emissive: 0x1c1812}));

  for (const {d, l, n} of BR) {
    /* M(x, y, z): x di traverso, z verso l’esterno del braccio */
    const M = (x, y, z) => [x * d[1] + z * d[0], y, z * d[1] - x * d[0]], P2 = (x, z) => { const m = M(x, 0, z); return [m[0], m[2]]; }, fondo = A + l, porta = n === 'n';
    /* pareti lunghe, fondo con il frontone, archi ciechi */
    for (const s of [1, -1]) {
      C.muro({P: (q, t) => P2(s * (A + W * t), q), s0: A, s1: fondo, y0: 0, y1: GR, dentro: 'marmo', fuori: 'ombra', taglio: 'mattoni', k: .7, testate: false});
      const na = l > 4 ? 3 : 2, z0 = E, z1 = fondo + W, p = (z1 - z0) / na; C.muro({P: (q, t) => P2(s * (E + .2 * t), q), s0: z0, s1: z1 + .2, y0: 0, y1: 4.55, fuori: 'mattoni', taglio: 'ombra', k: .7, sezione: false, ap: Array.from({length: na}, (_, i) => ({s: z0 + p * (i + .5), w: p * .34, y0: .45, y1: 3.1}))});
    }
    const finestra = porta ? [{s: 0, w: .62, y0: 0, y1: 2.1, arco: false}] : [{s: 0, w: .2, y0: 3.35, y1: 4, arco: false}];
    C.muro({P: (q, t) => P2(q, fondo + W * t), s0: -E, s1: E, y0: 0, y1: GR, cima: s => GR + (1 - Math.abs(s) / E) * (CO - GR), dentro: 'marmo', fuori: 'ombra', taglio: 'mattoni', k: .7, ap: finestra});
    C.muro({P: (q, t) => P2(q, fondo + W + .2 * t), s0: -E - .2, s1: E + .2, y0: 0, y1: 4.55, fuori: 'mattoni', taglio: 'ombra', k: .7, sezione: false, ap: porta ? [{s: 0, w: .85, y0: 0, y1: 2.35, arco: false}] : [{s: -1.1, w: .72, y0: .45, y1: 3}, {s: 1.1, w: .72, y0: .45, y1: 3}]});
    if (!porta) C.faccia('alabastro', M(-.2, 3.35, fondo + .3), M(.2, 3.35, fondo + .3), M(.2, 4, fondo + .3), M(-.2, 4, fondo + .3));
    else { C.scatola('chiaro', -.85, -.62, 0, 2.35, fondo + W, fondo + W + .28, .5, q => M(...q)); C.scatola('chiaro', .62, .85, 0, 2.35, fondo + W, fondo + W + .28, .5, q => M(...q)); C.scatola('chiaro', -.95, .95, 2.1, 2.45, fondo + W, fondo + W + .32, .5, q => M(...q)); }
    /* volta a botte: stelle e fiori nel braccio lungo, tralci d’oro nei due laterali */
    const lat = n === 'e' || n === 'o';
    C.pelle(lat ? 'tralci' : 'volta', 32, 6, (u, v) => { const t = Math.PI * u; return M(-A * Math.cos(t), IM + A * Math.sin(t), E + (l - W) * v); }, lat ? (u, v) => [u, 1 - v] : (u, v) => [u * 1.5, v * l / 3.6]);
    /* lunetta di fondo (la foto comprende la finestra) */
    const nome = porta ? 'pastore' : n === 's' ? 'lorenzo' : 'cervi', b = fondo - .02;
    const lunetta = (mat, y0, z, r) => { for (let i = 0; i < 28; i++) { const q = j => { const t = Math.PI * j / 28; return [r * Math.cos(t), r * Math.sin(t)]; }, a = q(i), c = q(i + 1), m = p => M(-p[0] * -1, y0 + p[1], z), w = p => [.5 + p[0] / r / 2 * (z > 0 ? -1 : 1) * 1, p[1] / r]; C.faccia(mat, m([0, 0]), m(a), m(c), null, w([0, 0]), w(a), w(c)); } };
    lunetta(nome, IM, b, A);
    /* cornice d’oro all’imposta */
    for (const s of [1, -1]) C.faccia('oro', M(s * (A - .015), IM - .13, A), M(s * (A - .015), IM - .13, fondo), M(s * (A - .015), IM, fondo), M(s * (A - .015), IM, A));
    C.faccia('oro', M(-A, IM - .13, b), M(A, IM - .13, b), M(A, IM, b), M(-A, IM, b));
    /* parete alta dell’incrocio: arco del braccio, apostoli e finestra */
    C.muro({P: (q, t) => P2(q, A + W * t), s0: -A, s1: A, y0: IM, y1: 7, dentro: 'volta', fuori: 'mattoni', taglio: 'volta', k: .3, kf: .7, ap: [{s: 0, w: A, y0: IM, y1: IM}]});
    C.muro({P: (q, t) => P2(q, A + W * t), s0: -A, s1: A, y0: 7, y1: 9.2, dentro: 'ombra', fuori: 'mattoni', taglio: 'mattoni', k: .7, ap: [{s: 0, w: .22, y0: 7.35, y1: 8.1, arco: false}]});
    C.faccia('alabastro', M(-.22, 7.35, E - .2), M(.22, 7.35, E - .2), M(.22, 8.1, E - .2), M(-.22, 8.1, E - .2));
    lunetta('apostoli', IC, A - .02, A);
    for (const [y0, mat] of [[IM, 'oro'], [IC, 'oro']]) C.pelle(mat, 28, 1, (u, v) => { const t = Math.PI * u, r = A - .1 * v; return M(-r * Math.cos(t), y0 + r * Math.sin(t), A - .035); });
    /* tetto a due falde */
    const x1 = E + .36, z1 = fondo + W + .4, yg = GR - .1, cima = CO + .08;
    for (const s of [1, -1]) C.faccia('tegole', M(s * x1, yg, E), M(s * x1, yg, z1), M(0, cima, z1), M(0, cima, E), [0, 0], [(z1 - E) * .7, 0], [(z1 - E) * .7, 1.9], [0, 1.9]);
    const g = d[1]; if (g) C.tagliX.push([[g * (E - .05), cima - .12], [g * z1, cima - .12], [g * z1, cima], [g * (E - .05), cima]], [[g * A, IM + A], [g * fondo, IM + A], [g * fondo, IM + A + .3], [g * A, IM + A + .3]]);
    /* sarcofagi nei tre bracci corti */
    if (!porta) { const z = fondo - .75; C.scatola('sarc', -1.05, 1.05, .1, 1.25, z - .5, z + .5, .5, q => M(...q)); C.scatola('chiaro', -1.15, 1.15, 0, .1, z - .6, z + .6, .5, q => M(...q));
      C.pelle('sarc', 1, 12, (u, v) => { const t = Math.PI * v; return M(-1.1 + 2.2 * u, 1.25 + .42 * Math.sin(t), z - .55 * Math.cos(t)); }); for (const x of [-1.1, 1.1]) C.pelle('sarc', 1, 12, (u, v) => { const t = Math.PI * v; return M(x, 1.25 + .42 * Math.sin(t) * u, z - .55 * Math.cos(t)); }); }
    C.faccia('pav', M(-A, .01, A), M(A, .01, A), M(A, .01, fondo + (porta ? W : 0)), M(-A, .01, fondo + (porta ? W : 0)), [0, 0], [1.7, 0], [1.7, l / 2], [0, l / 2]);
  }
  /* spigoli della torre, cornice, tetto a piramide */
  for (const x of [1, -1]) for (const z of [1, -1]) { C.scatola('mattoni', x > 0 ? A + .01 : -E, x > 0 ? E : -A - .01, 0, 9.2, z > 0 ? A + .01 : -E, z > 0 ? E : -A - .01, .7); C.tagliY.push([[x * A, z * A], [x * E, z * A], [x * E, z * E], [x * A, z * E]]); }
  C.scatola('mattoni', -E - .12, E + .12, 9.05, 9.3, -E - .12, E + .12, .7);
  const q = E + .32; for (const [a, b] of [[[-q, q], [q, q]], [[q, q], [q, -q]], [[q, -q], [-q, -q]], [[-q, -q], [-q, q]]]) C.faccia('tegole', [a[0], 9.25, a[1]], [b[0], 9.25, b[1]], [0, 10.7, 0], null, [0, 0], [3.8, 0], [1.9, 2.2]);
  for (const s of [1, -1]) C.tagliX.push([[s * q, 9.25], [0, 10.7], [0, 10.55], [s * (q - .3), 9.25]]);
  /* cupola a vela: foto del mosaico proiettata dal basso */
  C.pelle('cupola', 40, 40, (u, v) => { const x = (u * 2 - 1) * A, z = (v * 2 - 1) * A; return [x, IC + Math.sqrt(Math.max(0, RS * RS - x * x - z * z)), z]; },
    (u, v) => { const x = (u * 2 - 1) * A, z = (v * 2 - 1) * A, y = Math.sqrt(Math.max(0, RS * RS - x * x - z * z)), k = 809 / (y + 6.11); return [.5 + x * k / 480, .5 + z * k / 640]; });
  C.arcoX(0, IC, RS, RS + .3, Math.PI / 4, Math.PI * 3 / 4, 24);
  C.faccia('pav', [-A, .01, A], [A, .01, A], [A, .01, -A], [-A, .01, -A], [0, 0], [1.7, 0], [1.7, 1.7], [0, 1.7]);
  C.pelle('terra', 40, 1, (u, v) => [14 * v * Math.sin(u * 2 * Math.PI), -.03, 1 + 14 * v * Math.cos(u * 2 * Math.PI)]); C.tagliX.push([[-A - 2.8 - W, -.35], [A + 4.6 + W, -.35], [A + 4.6 + W, 0], [-A - 2.8 - W, 0]]);
}

mausoleo({
  titolo: 'Mausoleo di Galla Placidia · modello 3D', costruisci,
  bersaglio: [0, 4, 1], distanza: [31, 11, 55], spaccato: {c: [0, 4.6, .9], r: 29}, pianta: {c: [0, 0, 1.7], r: 34}, inizio: 'ingresso',
  punti: {
    ingresso: {p: [0, 1.65, 5.4], g: [0, 3.5, -3], f: 72, et: {lorenzo: [0, 2.75, -4.4], volta: [-1.1, 4.1, 3.4], apostoli: [0, 5.6, -1.7], sarcofago: [0, .8, -3.2]}},
    cupola: {p: [0, 1.65, .5], g: [0, 7, -.35], f: 84, et: {cupola: [0, 7.4, .5], apostoli: [0, 5.5, -1.66]}},
    pastore: {p: [0, 1.65, .9], g: [0, 3.35, 6.3], f: 62, et: {pastore: [0, 2.75, 6.2], volta: [0, 4.6, 3.6], ingresso: [0, 1.4, 6.3]}},
    lorenzo: {p: [0, 1.65, .6], g: [0, 3.25, -4.5], f: 62, et: {lorenzo: [0, 2.75, -4.4], sarcofago: [0, .8, -3.2]}},
    cervi: {p: [1.3, 1.65, 0], g: [-4.5, 3.55, 0], f: 68, et: {cervi: [-4.4, 2.75, 0], alabastro: [-4.4, 4.2, 0], sarcofago: [-3.2, .8, 0]}}
  },
  etichette: [
    {id: 'torre', n: 'Torre: nasconde la cupola', E: [0, 8.4, 2.4], S: [0, 9.9, -2.4]}, {id: 'archi', n: 'Archi ciechi', E: [2.5, 2.2, 4.9]},
    {id: 'cupola', n: 'Cupola con le stelle', vai: 'cupola', S: [-.6, 7.1, 0], P: [0, 1.6, 0]}, {id: 'apostoli', n: 'Apostoli', vai: 'cupola', S: [-1.7, 5.7, 0]},
    {id: 'volta', n: 'Volta a botte', vai: 'ingresso', S: [-.8, 4.1, 3.9]}, {id: 'pastore', n: 'Il Buon Pastore', vai: 'pastore', S: [-.9, 3.3, 6.1], P: [0, 1.6, 5.6]},
    {id: 'lorenzo', n: 'San Lorenzo', vai: 'lorenzo', S: [-.9, 3.3, -4.3], P: [0, 1.6, -4.4]}, {id: 'cervi', n: 'Cervi alla fonte', vai: 'cervi', S: [-4.4, 3.2, 0], P: [-4.2, 1.6, 0]},
    {id: 'alabastro', n: 'Finestra di alabastro', vai: 'cervi', E: [4.9, 3.7, 0]}, {id: 'sarcofago', n: 'Sarcofago', vai: 'lorenzo', S: [-.6, .8, -3.3]},
    {id: 'ingresso', n: 'Ingresso', vai: 'pastore', E: [0, 1.2, 7.1], S: [0, 1.2, 6.7], P: [0, 1.6, 7]}]
});
}

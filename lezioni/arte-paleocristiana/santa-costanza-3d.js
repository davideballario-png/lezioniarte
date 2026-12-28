/* Mausoleo di Santa Costanza, Roma, IV secolo. Diametro interno 22,5 m; sala centrale 11,5 m circa; altezze approssimate. */
'use strict';
{
const gr = Math.PI / 180, RI = 11.25, RM = 12.9, RE = 13.5, RT = 5.6, RD = 7.3, RV = 9.375, IV = 5.2, rv = 1.875;
const giro = (r0, r1, R) => (s, t) => { const r = r0 + (r1 - r0) * t, a = s / R; return [r * Math.sin(a), r * Math.cos(a)]; };
const pol = (r, a, y) => [r * Math.sin(a), y, r * Math.cos(a)];

function costruisci(C, dopo) {
  const L = (map, o = {}) => new T3.MeshLambertMaterial({map, ...o}), F = (n, sp) => new T3.MeshBasicMaterial({map: foto(n, dopo, sp), color: 0xf4eee2});
  C.materiale('mattoni', L(TRAME.mattoni())); C.materiale('ombra', L(TRAME.mattoni(), {color: 0xb9aea6})); C.materiale('tegole', L(TRAME.tegole()));
  C.materiale('intonaco', new T3.MeshLambertMaterial({color: 0xe9dfcb, emissive: 0x2a241a})); C.materiale('cupola', new T3.MeshLambertMaterial({color: 0xe3d5b8, emissive: 0x3a3122}));
  C.materiale('marmo', L(TRAME.marmo('#e6ded0', '#8b7d6c'))); C.materiale('granito', L(TRAME.marmo('#a89d92', '#5a5048')));
  C.materiale('pav', L(TRAME.pavimento('#cdbfa8', '#8f7f6c'))); C.materiale('terra', new T3.MeshLambertMaterial({color: 0xa9ad86})); C.materiale('porta', new T3.MeshLambertMaterial({color: 0x34554b}));
  C.materiale('porfido', new T3.MeshBasicMaterial({map: foto('porfido', dopo), color: 0xe8dcdc})); C.materiale('porfidoL', new T3.MeshLambertMaterial({color: 0x6a2a2c, emissive: 0x1a0808}));
  C.mat.porfido.userData.intero = C.mat.porfidoL.userData.intero = true;
  /* mosaici della volta, dall’ingresso alla nicchia: 1 geometrico, 2 croci, 3 cerchi, 4 vendemmia, 5 rami e uccelli, 6 rami e oggetti */
  const mosaico = f => tela(256, 256, (g, w) => { g.fillStyle = '#ece4d2'; g.fillRect(0, 0, w, w); f(g, w); for (let i = 0; i < 5000; i++) { g.fillStyle = caso() > .5 ? '#fff2' : '#0001'; g.fillRect(caso() * w, caso() * w, 3, 3); } });
  const geo = mosaico((g, w) => { const n = 4, d = w / n; g.lineWidth = 4; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i * d + d / 2, y = j * d + d / 2; g.strokeStyle = '#4a3a33'; g.beginPath(); for (let k = 0; k < 8; k++) g.lineTo(x + Math.cos((k + .5) * Math.PI / 4) * d * .53, y + Math.sin((k + .5) * Math.PI / 4) * d * .53); g.closePath(); g.stroke(); g.fillStyle = (i + j) % 2 ? '#9c4a36' : '#4d6550'; g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-d * .15, -d * .15, d * .3, d * .3); g.restore(); } });
  const croci = mosaico((g, w) => { const n = 4, d = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i * d + d / 2, y = j * d + d / 2; g.fillStyle = (i + j) % 2 ? '#3f5a4c' : '#8f3f30'; for (let k = 0; k < 4; k++) { g.save(); g.translate(x, y); g.rotate(k * Math.PI / 2); g.beginPath(); g.ellipse(0, -d * .24, d * .1, d * .2, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = '#4a3a33'; g.beginPath(); g.arc(i * d, j * d, d * .12, 0, 7); g.fill(); } });
  const V = {v1: geo, v2: croci}; for (const k in V) C.materiale(k, new T3.MeshBasicMaterial({map: V[k], color: 0xf1ead9}));
  C.materiale('v3', F('cerchi', 1)); C.materiale('v4', F('vendemmia', 1)); C.materiale('v5', F('rami', 1)); C.materiale('v6', F('uccelli', 1)); C.materiale('legge', F('legge')); C.materiale('chiavi', F('chiavi'));
  const rip = {v1: [1.5, 2], v2: [1.5, 2], v3: [1, 1.4], v4: [1, 1.25], v5: [1, 1.5], v6: [1, 1.4]}, campata = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v1', 'v6', 'v5', 'v4', 'v3', 'v2'];

  /* muro rotondo: strato interno con le nicchie, strato esterno con la porta */
  const nic = [[90, 1.5, 3.1], [180, 1.6, 3.6], [270, 1.5, 3.1], ...[30, 60, 120, 150, 210, 240, 300, 330].map(a => [a, .75, 2.3])];
  const giri = (R, o) => ({s0: -.4 * R, s1: (2 * Math.PI - .4) * R, passo: R * 3 * gr, testate: false, ...o});
  C.muro(giri(RI, {P: giro(RI, RM, RI), y0: 0, y1: 6.4, dentro: 'intonaco', ap: [{s: 0, w: 1.1, y0: 0, y1: 3.4}, ...nic.map(([a, w, y1]) => ({s: a * gr * RI, w, y0: a % 90 ? .8 : 0, y1}))]}));
  C.muro(giri(RM, {P: giro(RM, RE, RM), y0: 0, y1: 7.8, dentro: 'intonaco', fuori: 'mattoni', ap: [{s: 0, w: 1.1, y0: 0, y1: 3.4}], k: .45}));
  /* nicchie grandi ai lati, con i due mosaici */
  for (const [a, mat] of [[90, 'chiavi'], [270, 'legge']]) { const A = a * gr, ca = Math.cos(A), sa = Math.sin(A), r = 1.5, M = (x, y, d) => { const q = Math.sqrt(RI * RI - x * x) + d - .01; return [q * sa + x * ca, y, q * ca - x * sa]; };
    C.pelle('intonaco', 20, 1, (u, v) => { const t = Math.PI * u; return M(-r * Math.cos(t), v * 3.1, r * Math.sin(t)); });
    C.pelle(mat, 28, 12, (u, v) => { const t = Math.PI * u, f = v * Math.PI / 2; return M(-r * Math.cos(t) * Math.cos(f), 3.1 + r * Math.sin(f), r * Math.sin(t) * Math.cos(f)); },
      (u, v) => { const t = Math.PI * u, f = v * Math.PI / 2, x = Math.cos(t) * Math.cos(f), q = Math.sin(f) - .62 * Math.sin(t) * Math.cos(f), c = .635; return [.5 + x * .49 * (a === 90 ? 1 : 1), q >= 0 ? c + q * .34 : c + q / .62 * .6]; });
    C.tagliY.push(...Array.from({length: 12}, (_, i) => { const p = j => { const t = Math.PI * j / 12, m = M(-r * Math.cos(t), 0, r * Math.sin(t)); return [m[0], m[2]]; }, q = j => { const m = M(-r * Math.cos(Math.PI * j / 12), 0, RM - RI); return [m[0], m[2]]; }; return [p(i), p(i + 1), q(i + 1), q(i)]; })); }
  /* volta anulare del deambulatorio, dodici campate */
  for (let k = 0; k < 12; k++) { const m = campata[k], [ru, rw] = rip[m];
    C.pelle(m, 10, 20, (u, v) => { const a = (k - .5 + u) * 30 * gr, t = Math.PI * v; return pol(RV - rv * Math.cos(t), a, IV + rv * Math.sin(t)); }, (u, v) => [u * ru, v * rw]);
    const a = (k + .5) * 30 * gr; C.pelle('marmo', 1, 20, (u, v) => { const t = Math.PI * v; return pol(RV - (rv - .02) * Math.cos(t), a + (u - .5) * .03, IV + (rv - .02) * Math.sin(t)); }); }
  C.arcoX(RV, IV, rv, rv + .45); C.arcoX(-RV, IV, rv, rv + .45);
  /* tamburo su dodici archi, con dodici finestre */
  const RM2 = 6.45, ar = [...Array(12)].flatMap((_, k) => [{s: k * 30 * gr * RM2, w: 1.22, y0: 4.9, y1: 4.9}, {s: k * 30 * gr * RM2, w: .62, y0: 9.5, y1: 11.4}]);
  C.muro(giri(RM2, {P: giro(RT, RD, RM2), y0: 4.9, y1: 16.4, dentro: 'intonaco', fuori: 'mattoni', taglio: 'intonaco', ap: ar, k: .45}));
  /* cupola e tetti */
  C.pelle('cupola', 72, 18, (u, v) => { const f = v * Math.PI / 2; return pol((RT - .01) * Math.cos(f), u * 2 * Math.PI, 13 + RT * Math.sin(f)); }); C.arcoX(0, 13, RT, RT + .35, 0, Math.PI, 40);
  const cono = (r0, y0, r1, y1, n) => { C.pelle('tegole', n, 1, (u, v) => pol(r0 + (r1 - r0) * v, u * 2 * Math.PI, y0 + (y1 - y0) * v), (u, v) => [u * r0 * 2 * Math.PI * .5, v * Math.hypot(r1 - r0, y1 - y0) * .8]); for (const s of [1, -1]) C.tagliX.push([[s * r0, y0], [s * r1, y1], [s * r1, y1 + .18], [s * r0, y0 + .18]]); };
  cono(7.85, 16.3, .01, 19.5, 72); cono(13.95, 7.9, RD, 9.1, 72);
  C.tornio('mattoni', 0, 0, [[RD, 15.8], [7.55, 16], [7.6, 16.25], [7.85, 16.3]], 72, .45); C.tornio('mattoni', 0, 0, [[RE, 7.5], [13.75, 7.7], [13.95, 7.9]], 72, .45);
  /* dodici coppie di colonne */
  for (let k = 0; k < 12; k++) { const a = (k + .5) * 30 * gr; for (const r of [5.98, 6.98]) C.colonna(r * Math.sin(a), r * Math.cos(a), 0, 4.32, .27, 'granito', 'marmo');
    C.scatola('marmo', -.42, .42, 4.32, 4.9, 5.55, 7.4, .5, ([x, y, z]) => [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)]); }
  /* avancorpo con la porta */
  const dr = (z0, z1) => (s, t) => [s, z0 + (z1 - z0) * t], lato = x => (s, t) => [x + Math.sign(x) * .6 * t, s];
  C.muro({P: dr(16.2, 16.8), s0: -7, s1: 7, y0: 0, y1: 8.4, dentro: 'intonaco', fuori: 'ombra', ap: [{s: 0, w: 1.15, y0: 0, y1: 4.1, arco: false}], k: .45});
  C.muro({P: dr(16.8, 17.15), s0: -7.6, s1: 7.6, y0: 0, y1: 8.4, fuori: 'mattoni', taglio: 'ombra', ap: [{s: 0, w: 1.5, y0: 0, y1: 4.45, arco: false}, {s: -4.3, w: 1.15, y0: 0, y1: 3.1}, {s: 4.3, w: 1.15, y0: 0, y1: 3.1}], k: .45});
  for (const x of [-7, 7]) C.muro({P: lato(x), s0: 9.5, s1: 16.8, y0: 0, y1: 8.4, dentro: 'intonaco', fuori: 'mattoni', taglio: 'mattoni', ap: [], k: .45, sezione: true});
  C.scatola('mattoni', -7.8, 7.8, 8.4, 8.6, 11, 17.35, .45); C.faccia('tegole', [-7.9, 8.6, 17.45], [7.9, 8.6, 17.45], [7.9, 9.1, 10.6], [-7.9, 9.1, 10.6], [0, 0], [8, 0], [8, 5], [0, 5]);
  C.tagliX.push([[13.5, 8.4], [17.35, 8.4], [17.35, 8.75], [13.5, 8.95]]);
  C.scatola('marmo', -1.5, -1.15, 0, 4.1, 16.75, 17.22); C.scatola('marmo', 1.15, 1.5, 0, 4.1, 16.75, 17.22); C.scatola('marmo', -1.6, 1.6, 4.1, 4.5, 16.75, 17.25);
  C.faccia('porta', [-1.15, 0, 16.3], [-1.15, 4.1, 16.3], [-1.75, 4.1, 15.3], [-1.75, 0, 15.3]); C.faccia('porta', [1.15, 0, 16.3], [1.15, 4.1, 16.3], [1.75, 4.1, 15.3], [1.75, 0, 15.3]);
  /* pavimento e terreno */
  C.pelle('pav', 48, 1, (u, v) => pol(13 * v, u * 2 * Math.PI, .01), (u, v) => [13 * v * Math.sin(u * 2 * Math.PI) * .3, 13 * v * Math.cos(u * 2 * Math.PI) * .3]); C.faccia('pav', [-7, .005, 17], [7, .005, 17], [7, .005, 11], [-7, .005, 11], [0, 0], [4.2, 0], [4.2, 1.8], [0, 1.8]);
  C.pelle('terra', 48, 1, (u, v) => pol(24 * v, u * 2 * Math.PI, -.05)); C.tagliX.push([[-RE, -.5], [17.2, -.5], [17.2, 0], [-RE, 0]]);
  /* sarcofago di porfido, nella nicchia di fronte all’ingresso */
  const z = -11.7, w = 1.12, l = .62;
  C.scatola('marmo', -1.3, 1.3, 0, .25, z - .8, z + .8);
  C.scatola('porfidoL', -w, w, .25, 1.75, z - l, z + l - .005); C.faccia('porfido', [-w, .25, z + l], [w, .25, z + l], [w, 1.95, z + l], [-w, 1.95, z + l], [0, 0], [1, 0], [1, 1], [0, 1]);
  C.scatola('porfidoL', -w * .86, w * .86, 1.75, 2.12, z - l * .8, z + l * .8);
}

const alto = [0, 13, 0];
mausoleo({
  titolo: 'Mausoleo di Santa Costanza · modello 3D', costruisci,
  bersaglio: [0, 5.6, 2], distanza: [60, 18, 95], spaccato: {c: [0, 7.6, 1.8], r: 50}, pianta: {c: [0, 0, 3.4], r: 74}, inizio: 'centro',
  punti: {
    centro: {p: [0, 1.7, 5], g: [0, 5.6, -6], f: 80, et: {tamburo: [0, 8.6, -5.6], colonne: [2.4, 2.4, -5.9], sarcofago: [0, 2.9, -11], cupola: [0, 13.2, -5.4], volta: [-5.4, 5.2, -3.4]}},
    cupola: {p: [0, 1.7, 1.2], g: [0, 16, -1.4], f: 88, et: {tamburo: [0, 10.6, -5.6], cupola: [0, 18.4, 0]}},
    volta: {p: [9.4 * Math.sin(.95), 1.7, 9.4 * Math.cos(.95)], g: [9.4 * Math.sin(1.75), 5.6, 9.4 * Math.cos(1.75)], f: 84, et: {volta: [9.4 * Math.sin(1.6), 6.9, 9.4 * Math.cos(1.6)], colonne: [6.9 * Math.sin(1.55), 2.3, 6.9 * Math.cos(1.55)], chiavi: [11.6, 3.5, .4]}},
    legge: {p: [-8, 1.8, 0], g: [-12.2, 3.55, 0], f: 62, et: {legge: [-12, 2.3, 0]}}, chiavi: {p: [8, 1.8, 0], g: [12.2, 3.55, 0], f: 62, et: {chiavi: [12, 2.3, 0]}},
    sarcofago: {p: [0, 1.8, -7.6], g: [0, 1.9, -12], f: 62, et: {sarcofago: [0, 3, -11.2]}}
  },
  etichette: [
    {id: 'cupola', n: 'Cupola', vai: 'cupola', S: [0, 17.4, 0]}, {id: 'tamburo', n: 'Tamburo con dodici finestre', vai: 'cupola', E: [3.6, 12.6, 6.4], S: [-5.4, 10.4, 0]},
    {id: 'volta', n: 'Volta a botte con i mosaici', vai: 'volta', S: [-1.5, 6.2, -9.4]}, {id: 'deamb', n: 'Deambulatorio', vai: 'volta', S: [-1, 2.6, 9.4], P: [9.4 * Math.sin(.8), 2, 9.4 * Math.cos(.8)]},
    {id: 'colonne', n: 'Dodici coppie di colonne', vai: 'centro', S: [-6.4, 2.3, 1.6], P: [0, 2, 3.4]}, {id: 'sarcofago', n: 'Nicchia del sarcofago', vai: 'sarcofago', S: [0, 3, -11.8], P: [0, 2, -12]},
    {id: 'legge', n: 'Cristo consegna la legge', vai: 'legge', P: [-12, 2, 0]}, {id: 'chiavi', n: 'Cristo consegna le chiavi', vai: 'chiavi', P: [12, 2, 0]},
    {id: 'ingresso', n: 'Ingresso', vai: 'centro', E: [0, 3, 17.3], S: [0, 2.2, 16.6], P: [0, 2, 17]}]
});
}

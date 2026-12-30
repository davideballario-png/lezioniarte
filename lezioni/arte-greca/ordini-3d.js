/* Ordini architettonici: descrizione per il visore /lezioni/arte-paleocristiana/edificio-3d.js. Il modello è del docente («Ordini architettonici.blend»), alleggerito per il sito: modelli/ordini.bin.
   Unità: 1 = diametro della colonna in basso. Gruppi: 1 colonne, 3 capitelli da smontare, 4 fusti e basi */
window.EDIFICIO = {
  file: 'ordini', v: '2a11e3a2', q: 3000, titolo: 'Ordini architettonici', sotto: 'Dorico, ionico, corinzio',
  versione: 1, versioni: [
    {n: 'Colonne', s: 'Colonne con lo stesso diametro', g: 1, vista: {t: [0, 5.75, 0], y: .5, p: .05, d: 21.5}, soli: [[-2.45, 2.9, 11.5], [0, 4.7, 18], [2.45, 5.2, 20]]},
    {n: 'Capitelli', s: 'Dorico, ionico, corinzio', g: 3, apri: 0, vista: {t: [.1, 1.7, 0], y: .5, p: .1, d: 8.4}, soli: [[-2.45, 1.5, 4.4], [.05, 1.5, 4.4], [2.65, 1.9, 5.2]]},
    {n: 'Abaco ed echino', s: 'In rosso l’abaco, in blu l’echino', g: 3, apri: 1, colori: 1, vista: {t: [.1, 2.35, 0], y: .5, p: .06, d: 9.4}, soli: [[-2.45, 1.9, 5.6], [.05, 1.95, 5.6], [2.65, 2.6, 7.8]]},
    {n: 'Fusti e basi', s: 'Le scanalature viste dall’alto', g: 4, vista: {t: [0, .9, 0], y: .5, p: .42, d: 6.6}, soli: [[-1.72, 1.1, 4], [0, 1.1, 4], [1.72, 1.1, 4]], appoggio: .297}],
  pezzi: {3: 1.45, 5: 0.12, 6: 0.12, 7: 1.45, 8: 0.12, 9: 0.12, 11: 1.22, 12: 0.12, 13: 0.72, 16: 0.34, 18: 0.9, 20: 0.24, 22: 0.58, 23: 0.58, 24: 0.58},
  singoli: ['Tutti', 'Dorico', 'Ionico', 'Corinzio'], dividi: 3, testi: ['Tutti'],
  modi: ['est'], nomiSubito: true, viste: {est: {t: [0, 4.9, 0], y: .5, p: .06, d: 18}}, corsa: {}, alto: 10, ombra: 8, mira: [0, 4, 0], muro: 99, suolo: -.004, scarto: .012, vicino: .1, terra: .1,
  centro: [0, 0], pianta: 10, piani: [{n: '', y: 1}], lampade: [], grana: [1, 1, 0, 0], sole: [-.50, .62, .62],
  luce: {est: [1.1, .9, .6, 5], spa: [1, 1, .7, 4.6], int: [1, 1, .7, 4.6], pia: [1, 1, .7, 0]},
  dentro: () => false, punti: {'Davanti': [0, 1.7, 9, 0, -1, 0, 60]},
  etichette: {est: [
    ['Dorico', -2.45, -.25, .9, 1], ['Ionico', 0, -.25, .9, 1], ['Corinzio', 2.45, -.25, .9, 1],
    ['Senza base', -3.55, .3, .3, 1], ['Base', 1.05, .3, .3, 1], ['Plinto', 3.65, .1, .3, 1], ['Fusto', -1.65, 2.8, .3, 1], ['Capitello', -1.5, 5.3, .3, 1], ['Capitello', 1.05, 8.8, .3, 1], ['Capitello', 3.6, 9.4, .3, 1],
    ...[2, 3].flatMap(v => [['Dorico', -2.45, .5, .6, v], ['Ionico', .05, .5, .6, v], ['Corinzio', 2.65, .5, .6, v]]),
    ['Abaco', -1.6, 2.83, .2, 3, .72], ['Echino', -1.6, 2.29, .2, 3, .34], ['Abaco', .95, 2.97, .2, 3, .9], ['Volute', 1.02, 2.4, .2, 3, .58], ['Echino', .95, 2.08, .2, 3, .24],
    ['Abaco', 3.72, 4.32, .2, 3, 1.45], ['Kalathos', 3.6, 3.5, .2, 3, 1.22], ['Foglie di acanto', 3.85, 2.2, .2, 3, .12],
    ['Dorico', -1.72, .12, .9, 4], ['Ionico', 0, .12, .9, 4], ['Corinzio', 1.72, .12, .9, 4], ['Spigoli vivi', -1.72, 1.8, 0, 4], ['Scanalature separate da listelli', .86, 1.9, 0, 4], ['Senza base', -1.72, .5, .6, 4], ['Base', 0, .5, .75, 4], ['Base e plinto', 1.72, .5, .75, 4]
  ], int: [], p0: []},
  misure: [['Dorico', 'alto circa 5,5 diametri'], ['Ionico', 'alto circa 9 diametri'], ['Corinzio', 'alto circa 10 diametri']],
  note: ['Le tre colonne hanno lo stesso diametro in basso: così si vede quale ordine è più slanciato.', 'Nel capitello corinzio il posto dell’echino è preso dal kalathos, un cesto coperto di foglie di acanto.', 'Le proporzioni cambiano da un tempio all’altro: queste sono di esempio.', 'I colori rosso e blu servono solo a riconoscere le parti.']
};

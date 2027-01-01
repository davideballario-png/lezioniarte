/* DOMANDE APERTE · archivio per «Quanti minuti ho?» di Prepara lezione (metodo Kora: Osservare, Fare, Confrontare, Ritornare).
   lez: lezione; q: domanda; osserva, fai, confronta, torna: una consegna per passaggio (se manca vale quella di APERTE_COMUNI);
   slide: le slide da mostrare nel confronto, in ordine; altre: approfondimenti facoltativi. h: titolo della slide, per ritrovarla se cambia numero.
   Alle domande scritte qui il modulo aggiunge quelle delle tappe Kora (dati/kora.js) e delle Grandi domande (dati/domande.js) che toccano la lezione.
   Le note «Per chi insegna» non vanno qui: il sito è pubblico. */
window.APERTE_COMUNI = {
  osserva: 'Prima di rispondere, guarda: quale dettaglio ti fa pensare a questa domanda?',
  fai: 'Fai due versioni della tua risposta: poche forme, niente parole. La seconda deve dire il contrario della prima. Poi scegline una.',
  confronta: 'Che cosa hanno scelto gli altri? Che cosa vedi che ti fa dire questo?',
  torna: 'Riprendi la domanda iniziale. Quale scelta cambieresti ora? Indica il dettaglio che ti ha fatto cambiare idea.'
};
window.DOMANDE_APERTE = [
  {lez: 'arte-greca', q: 'Di che colore è il tempo?',
    osserva: 'Davanti a una statua greca, quali tracce vi fanno pensare che un tempo avesse un aspetto diverso?',
    fai: 'Su due copie della stessa sagoma, mostra come immagini la statua appena finita e come potrebbe apparire dopo secoli.',
    confronta: 'Quali colori sono documentati? Quali restano incerti?',
    slide: [[34, 'Le statue erano colorate'], [36, 'Ricostruzioni a colori'], [35, 'Korai a colori']],
    altre: [[127, 'I colori originali'], [128, 'La ricostruzione a colori']]}
];

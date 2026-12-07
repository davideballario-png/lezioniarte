/*
  LABORATORI
  ----------
  Per aggiungere un laboratorio:
  1. metti le foto nella cartella  laboratori/img/  (es. mani-1.jpg, mani-2.jpg)
  2. aggiungi un blocco qui sotto, tra le parentesi quadre, copiando l'esempio
  3. ricarica tutta la cartella su Netlify

  Campi:
    classe       prima, seconda o terza (obbligatorio)
    titolo       nome del laboratorio (obbligatorio)
    foto         elenco delle foto; la prima fa da copertina (obbligatorio)
    descrizione  due righe su cosa si è fatto
    tecnica      es. "Tempera spruzzata su carta"
    lezione      id della lezione collegata (preistoria, etruschi-e-romani, cinquecento)
    didascalie   elenco di testi, uno per foto, nello stesso ordine (facoltativo)
*/
window.LABORATORI = [
  // {
  //   classe: "prima",
  //   titolo: "Mani in negativo",
  //   foto: ["mani-1.jpg", "mani-2.jpg", "mani-3.jpg"],
  //   descrizione: "Come nelle grotte: la mano appoggiata sul foglio e il colore soffiato intorno.",
  //   tecnica: "Tempera spruzzata su carta",
  //   lezione: "preistoria",
  // },
  {
    classe: "prima",
    titolo: "Kiki e Bouba",
    foto: ["kiki-bouba.webp"],
    descrizione: "Forme che hanno un suono: indovinelli, colori e un disegno fatto solo di forme spigolose e morbide.",
    pagina: "laboratori/kiki-bouba/",
  },
  {
    classe: "prima",
    titolo: "Tre video",
    foto: ["tre-video.webp"],
    pagina: "laboratori/tre-video/",
  },
];

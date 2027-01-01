/* VIAGGI NEL TEMPO · due modi di attraversare le lezioni (pagina /viaggi/).
   PASSATO «Dal presente al passato»: si parte da un'immagine di oggi, si sceglie un dettaglio e lo si cerca in opere sempre più lontane.
     Ogni passo dice se c'è un legame documentato (l: 'legame') oppure solo una somiglianza (l: 'somiglia'); p è la frase che lo spiega.
     Un legame si scrive solo se lo dice già la slide citata.
   STESSO «Nello stesso tempo»: opere di luoghi diversi della stessa epoca, con data, luogo, materia e una domanda sola per tutte.
     da/a: anni per la linea del tempo (negativi: a.C.). Stare vicine nel tempo non vuol dire essersi conosciute: se un contatto è documentato lo si dice in legame.
     prova: 1 segna gli accostamenti proposti, da confermare dal docente.
   im: immagine; s: [lezione, slide] da cui viene il dato. Immagini nuove in /img/viaggi/ con crediti.txt. Controllo: node verifiche/viaggi.mjs */
(() => {
  const L = (l, f) => '/lezioni/' + l + '/img/' + f + '.webp', K = f => '/img/kora/' + f + '.webp';
  window.VIAGGI_PASSATO = [
    {id: 'volto', nome: 'Da una foto profilo a un ritratto romano', q: 'Che cosa vogliamo raccontare di noi attraverso il volto?',
      passi: [
        {im: L('quattrocento', 'i073'), t: 'Un selfie agli Uffizi', d: 'Oggi', s: ['quattrocento', 142]},
        {im: L('postimpressionismo', 'o031_5bc5dc'), t: 'Vincent van Gogh, Autoritratto con cappello di paglia', d: '1887', l: 'somiglia', p: 'Anche Van Gogh ritrae se stesso: si guarda allo specchio e prova ogni volta colori diversi.', s: ['postimpressionismo', 42]},
        {im: L('quattrocento', 'q_trivulzio'), t: 'Antonello da Messina, Ritratto d’uomo', d: '1476', l: 'somiglia', p: 'Il volto è girato di tre quarti e gli occhi ci guardano. Il ritratto però lo fa un’altra persona.', s: ['quattrocento', 121]},
        {im: L('etruschi-e-romani', 'fayum_donna1'), t: 'Ritratto del Fayum', d: 'I-III secolo d.C.', l: 'somiglia', p: 'È dipinto su una tavoletta di legno e stava su una mummia, nell’Egitto dei Romani.', s: ['etruschi-e-romani', 20]},
        {im: L('etruschi-e-romani', 's127_1'), t: 'Ritratto romano di anziano', d: 'I secolo a.C.', l: 'somiglia', p: 'Mostra le rughe e i difetti. Le famiglie nobili conservavano i volti dei loro morti.', s: ['etruschi-e-romani', 72]}]},
    {id: 'veneri', nome: 'Da un palloncino d’acciaio a una statuina di pietra', q: 'Che cosa resta di una forma quando cambia la materia?',
      passi: [
        {im: L('preistoria', 'p/p153'), t: 'Jeff Koons, Balloon Venus', d: 'Oggi', s: ['preistoria', 84]},
        {im: L('preistoria', 'p/p138'), t: 'Venere di Willendorf', d: 'circa 30.000 anni fa', l: 'legame', p: 'Koons è partito dalle Veneri della preistoria: stesse forme, ma acciaio lucido al posto della pietra.', s: ['preistoria', 84]}]},
    {id: 'ponte', nome: 'Dal giardino di Giverny a una stampa giapponese', q: 'Quante mani ha attraversato questo ponte?',
      passi: [
        {im: L('ottocento', 'o120_16ac87'), t: 'Il ponte giapponese a Giverny', d: 'Oggi', s: ['ottocento', 42]},
        {im: L('dopoguerra', 'n_ninfee_e93c98'), t: 'Claude Monet, Il ponte giapponese', d: '1899', l: 'legame', p: 'È lo stesso ponte: Monet lo fece costruire nel suo giardino e poi lo dipinse.', s: ['ottocento', 42]},
        {im: L('ottocento', 'o121_0ddcb0'), t: 'Utagawa Hiroshige, il ponte del santuario di Kameido', d: '1856', l: 'legame', p: 'Monet collezionava stampe giapponesi e volle un ponte come quelli del Giappone.', s: ['ottocento', 41]}]},
    {id: 'onda', nome: 'Da un personaggio dei manga a un’onda del 1830', q: 'Come si disegna qualcosa che gira e non sta mai fermo?',
      passi: [
        {im: L('postimpressionismo', 'o055_4d4640'), t: 'Naruto, personaggio dei manga', d: 'Oggi', s: ['postimpressionismo', 33]},
        {im: L('postimpressionismo', 'o051_4b9ae3'), t: 'Utagawa Hiroshige, I vortici di Naruto', d: '1855', l: 'legame', p: 'Naruto è un luogo del Giappone famoso per i vortici del mare. Da lì viene il nome del personaggio.', s: ['postimpressionismo', 33]},
        {im: L('neoclassicismo', 'n_onda_7916ca'), t: 'Katsushika Hokusai, La Grande Onda di Kanagawa', d: 'circa 1830-1831', l: 'somiglia', p: 'È un’altra stampa giapponese con il mare in movimento: qui mostriamo solo la somiglianza.', s: ['neoclassicismo', 80]}]},
    {id: 'cerchio', nome: 'Da un cerchio in un museo a Stonehenge', q: 'Perché mettere le pietre in cerchio?',
      passi: [
        {im: L('dopoguerra', 'n_long2_287371'), t: 'Richard Long, South Bank Circle', d: 'Arte contemporanea', s: ['dopoguerra', 63]},
        {im: L('preistoria', 'b_stonehenge'), t: 'Stonehenge, Inghilterra', d: 'circa 2500 a.C.', l: 'somiglia', p: 'Anche Long usa il cerchio, una forma antica e semplice. Qui mostriamo solo la somiglianza.', s: ['dopoguerra', 63]},
        {im: L('dopoguerra', 'n_cromlech_6e6a5d'), t: 'Il cromlech di Almendres, Portogallo', d: 'Preistoria', l: 'somiglia', p: 'Le pietre stanno ancora in cerchio, ma viste dall’alto. A che cosa servisse non lo sappiamo con certezza.', s: ['dopoguerra', 63]}]}
  ];
  window.VIAGGI_STESSO = [
    {id: 'duemilacinquecento', nome: 'Verso il 2500 a.C.', q: 'Quale di queste opere ha chiesto il lavoro di molte persone? Da che cosa lo capisci?', prova: 1, opere: [
      {im: L('egitto', 's157_1_r'), t: 'Le piramidi di Giza', area: 'Egitto', luogo: 'Giza', d: 'circa 2585 a.C. la piramide di Cheope', m: 'Blocchi di pietra', da: -2600, a: -2500, s: ['egitto', 16]},
      {im: K('gioco-ur'), t: 'Il Gioco reale di Ur', area: 'Mesopotamia', luogo: 'Ur', d: 'circa 2600-2400 a.C.', m: 'Conchiglia, calcare rosso, lapislazzuli', da: -2600, a: -2400, s: ['sumeri', 53]},
      {im: L('preistoria', 'b_stonehenge'), t: 'Stonehenge', area: 'Europa', luogo: 'Inghilterra', d: 'circa 2500 a.C.', m: 'Pietra', da: -2550, a: -2450, s: ['preistoria', 91]}]},
    {id: 'quinto', nome: 'V secolo a.C.', q: 'Quali gesti suggeriscono le forme dei due oggetti?', opere: [
      {im: L('arte-greca', 'g_niobidi'), t: 'Cratere dei Niobidi', area: 'Grecia', luogo: 'Atene', d: '460-450 a.C.', m: 'Ceramica a figure rosse, 54 cm', da: -460, a: -450, s: ['arte-greca', 151]},
      {im: '/img/viaggi/hu-cleveland.webp', t: 'Vaso per il vino, hu', area: 'Cina', luogo: 'Periodo degli Stati Combattenti', d: 'V secolo a.C.', m: 'Bronzo con oro, 27,6 cm', da: -475, a: -400}]},
    {id: 'terzo', nome: 'Tra III e II secolo a.C.', q: 'Una figura ferma può sembrare pronta a muoversi? Quale dettaglio lo fa pensare?', prova: 1, opere: [
      {im: L('etruschi', 'n_arciere_a683fe'), t: 'Arciere dell’Esercito di terracotta', area: 'Cina', luogo: 'Xi’an', d: 'III secolo a.C.', m: 'Terracotta, un tempo dipinta', da: -246, a: -210, s: ['etruschi', 48]},
      {im: L('arte-greca', 'g_samotracia'), t: 'Nike di Samotracia', area: 'Grecia', luogo: 'Samotracia', d: 'circa 190 a.C.', m: 'Marmo, 328 cm', da: -195, a: -185, s: ['arte-greca', 157]}]},
    {id: 'fayum', nome: 'Tra I e III secolo d.C.', q: 'Stavano nelle tombe. Che cosa raccontano della vita?', prova: 1, opere: [
      {im: L('etruschi-e-romani', 'fayum_donna1'), t: 'Ritratto del Fayum', area: 'Egitto romano', luogo: 'Fayum', d: 'I-III secolo d.C.', m: 'Encausto su legno', da: 1, a: 300, s: ['etruschi-e-romani', 20]},
      {im: K('casa-nayarit'), t: 'Casa in ceramica', area: 'Messico', luogo: 'Nayarit', d: '100-300 d.C.', m: 'Ceramica', da: 100, a: 300}], legame: 'Tra Egitto e Nayarit non c’è stato contatto.'},
    {id: 'ottavo', nome: 'Tra VII e VIII secolo', q: 'Chi arriva deve capire che questo è un luogo speciale. Quale forma glielo dice?', prova: 1, opere: [
      {im: L('arte-paleocristiana', 's269_1'), t: 'Cupola della Roccia', area: 'Vicino Oriente', luogo: 'Gerusalemme', d: 'fine del VII secolo', m: 'Pianta a otto lati con cupola', da: 685, a: 700, s: ['arte-paleocristiana', 143]},
      {im: K('guardiano-tang'), t: 'Guardiano di tomba', area: 'Cina', luogo: 'Dinastia Tang', d: 'inizio dell’VIII secolo', m: 'Ceramica invetriata a tre colori', da: 700, a: 730},
      {im: L('arte-paleocristiana', 's262_1'), t: 'Cappella Palatina, oggi nel duomo', area: 'Europa', luogo: 'Aquisgrana', d: 'fine dell’VIII secolo', m: 'Pianta a otto lati con cupola', da: 790, a: 805, s: ['arte-paleocristiana', 135]}]},
    {id: 'millequattrocentoventi', nome: '1420', q: 'Che cosa deve pensare chi alza gli occhi davanti a questi edifici?', opere: [
      {im: L('quattrocento', 'i115'), t: 'Cupola di Santa Maria del Fiore', area: 'Italia', luogo: 'Firenze', d: '1420-1436, Brunelleschi', m: 'Mattoni messi a spina di pesce', da: 1420, a: 1436, s: ['quattrocento', 38]},
      {im: L('quattrocento', 'q_pechino'), t: 'La Città Proibita', area: 'Cina', luogo: 'Pechino', d: '1406-1420', m: 'Un palazzo chiuso da mura', da: 1406, a: 1420, s: ['quattrocento', 123]}]},
    {id: 'cinquecento', nome: 'XVI secolo', q: 'Come si riempie uno spazio senza fare confusione?', prova: 1, opere: [
      {im: K('jali'), t: 'Finestra di pietra traforata', area: 'India', luogo: 'Ahmedabad', d: 'XVI secolo', m: 'Pietra intagliata', da: 1500, a: 1599},
      {im: K('cammello'), t: 'Cammello composito con il suo guardiano', area: 'Iran', luogo: 'Arte persiana', d: 'terzo quarto del XVI secolo', m: 'Pittura su carta', da: 1550, a: 1575}]},
    {id: 'seicento', nome: 'Inizio del Seicento', q: 'Dove ti porta la luce? Che cosa guardi per primo?', prova: 1, opere: [
      {im: L('barocco', 'b094_5501af'), t: 'Caravaggio, Vocazione di San Matteo', area: 'Italia', luogo: 'Roma', d: '1599-1600', m: 'Olio su tela', da: 1599, a: 1600, s: ['barocco', 65]},
      {im: K('cupola-isfahan'), t: 'Cupola della moschea dello sceicco Lotfollah', area: 'Iran', luogo: 'Isfahan', d: 'inizio del XVII secolo', m: 'Ceramica invetriata', da: 1603, a: 1619}]},
    {id: 'milleottocentotrenta', nome: '1830', q: 'Che cosa fa sembrare in movimento un’immagine ferma?', prova: 1, opere: [
      {im: L('neoclassicismo', 'n_onda_7916ca'), t: 'Hokusai, La Grande Onda', area: 'Giappone', luogo: 'Edo', d: 'circa 1830-1831', m: 'Xilografia a colori', da: 1830, a: 1831, s: ['neoclassicismo', 80]},
      {im: L('neoclassicismo', 'r034_d6b81f'), t: 'Delacroix, La Libertà che guida il popolo', area: 'Francia', luogo: 'Parigi', d: '1830', m: 'Olio su tela', da: 1830, a: 1830, s: ['neoclassicismo', 74]}]},
    {id: 'fineottocento', nome: 'Fine dell’Ottocento', q: 'Quanto tempo ci è voluto? Quale dettaglio te lo dice?', prova: 1, opere: [
      {im: K('chilkat'), t: 'Mantello da cerimonia Chilkat', area: 'America del Nord', luogo: 'Popolo Tlingit', d: 'fine del XIX secolo', m: 'Lana di capra delle nevi, corteccia di cedro', da: 1870, a: 1900},
      {im: L('postimpressionismo', 'o070_c00029'), t: 'Seurat, La Grande Jatte', area: 'Francia', luogo: 'Parigi', d: '1884-1886', m: 'Olio su tela', da: 1884, a: 1886, s: ['postimpressionismo', 10]}]}
  ];
})();

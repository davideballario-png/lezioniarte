# LezioniArte · Registro condiviso

## Ultima pubblicazione confermata

- **2 gennaio 2027** (pubblicato alle 07:34 UTC), commit `87f1d6c`, deploy Netlify `6b38a866e718aaab5518fd69`, stato `ready`, https://lezioniarte.netlify.app
- Contenuto: rubrica «Persone come noi» in Grandi domande, dodici articoli.
- Controlli online: un articolo risponde con il titolo giusto e `/come-noi/` porta a `/domande/#come-noi`; contenuto non riesaminato online perché chiede il PIN.
- **Attenzione ai consumi:** dopo la pubblicazione del 30 dicembre il sito ha risposto per un periodo 503 «usage_exceeded» (limite dell’account Netlify). Evitare prove ripetute sul sito pubblico. Da ricontrollare cinque immagini di Avanguardie che avevano risposto 503.

## Cronologia

### 2 gennaio 2027 · Claude (Opus 5.6) · «Grandi domande» diventa «Persone come noi»

- **Obiettivo:** precisazione del docente: la sezione intera cambia nome e tutte le domande stanno insieme.
- **Fatto:** nuovo nome in pagina, Strumenti, ricerca, Prepara e guida; una sola griglia con 24 percorsi e 12 articoli. Indirizzi invariati (`/domande/`, `/come-noi/…`). Corrette le fonti di Masaccio e una frase su Caravaggio, attribuita ad «alcuni studiosi» senza riscontro.
- **Prove:** griglia, un articolo, un percorso e la visione a 1366 × 768, 1920 × 1080 (tema scuro) e 390 × 844; controlli `.mjs`.
- **Stato:** inviato con il push su `main` su richiesta del docente; da confermare con Netlify.

### 2 gennaio 2027 · Claude (Opus 5.6) · Undici articoli nuovi in «Erano come noi»

- **Obiettivo:** richiesta del docente: altri undici articoli come quello sullo Stendardo di Ur.
- **Fatto:** ciottolo di Makapansgat, maschera di Tutankhamon, Doriforo, Sarcofago degli Sposi, Colosseo, àncora e pesci, Cacciata di Masaccio, Gioconda, San Matteo di Caravaggio, L’assenzio, «Arte degenerata». Ognuno ha sei parti, una consegna da proiettare e le note del docente. I testi stanno in `dati/come-noi.json`; `verifiche/come-noi.mjs --aggiorna` scrive le pagine. Il testo dello Stendardo non cambia; l’elenco è una griglia.
- **Da confermare (docente):** testi, consegne e durate (stimate) mai provati in classe.
- **Da correggere:** nella slide 60 dei Romani (34 a schermo) l’incisione descritta come «Uno spettacolo nell’arena» mostra un teatro. Non usata negli articoli.
- **Prove:** 25 pagine a 1366 × 768, 1920 × 1080 (tema scuro) e 390 × 844, senza errori né immagini mancanti; 19 slide collegate aperte e confrontate; controlli `.mjs`. Non provati LIM vera, pannello Promethean e Chromium 108. Solo in italiano.
- **Spostata e rinominata:** su richiesta del docente la sezione è ora la rubrica «Persone come noi» dentro Grandi domande (`/domande/#come-noi`); tolta la voce da Strumenti, `/come-noi/` rimanda lì.
- **Stato:** pubblicato con il commit `87f1d6c`, confermato da Netlify.

### 2 gennaio 2027 · Claude (Opus 5.6) · Nuova sezione «Erano come noi»

- **Obiettivo:** richiesta del docente: portare nel sito, in una sezione apposita, il suo testo sullo Stendardo di Ur «Chi ha il diritto di occupare più spazio?».
- **Fatto:** `come-noi/` con elenco delle unità, unità sullo Stendardo (sei parti, testo del docente) e consegna da proiettare «La fotografia impossibile», che non mostra né nomina l’opera e fa comparire la domanda conclusiva con «Lavoro finito». Le note «Per il docente» si vedono solo in modalità Docente. Voce in Strumenti (`dati/sezioni.js`). Le slide dei Sumeri non cambiano.
- **Da decidere (docente):** l’unità dice che non sappiamo a che cosa servisse lo Stendardo (così anche il British Museum); il testo della lezione lo dà per certo «per le processioni».
- **Prove:** 1366 × 768, 1920 × 1080 (tema scuro) e 390 × 844, senza errori né immagini mancanti; controlli `.mjs`. Non provati LIM vera, pannello Promethean e Chromium 108. Le pagine nuove sono solo in italiano.
- **Stato:** pubblicato con il commit `44658c3`, confermato da Netlify.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · Otto nuove grandi domande

- **Obiettivo:** richiesta del docente: aggiungere altri quesiti alle Grandi domande.
- **Fatto:** otto percorsi completi in `dati/domande.js` (da 16 a 24): animali, lavoro, donne, artista, incontri tra culture, movimento, luce, casa. In tutto 92 tappe, ciascuna con una frase già presente nella slide, 23 confronti e 32 spunti. Indice della ricerca aggiornato.
- **Da confermare (docente):** cinque collegamenti segnati `verifica`, visibili in «Contenuti da verificare».
- **Prove:** elenco e percorsi, anche a tutto schermo, a 1366 × 768, 1920 × 1080 (tema scuro) e 390 × 844 (due percorsi), senza errori né immagini mancanti; controlli `.mjs` pertinenti. Non provati LIM vera, pannello Promethean e Chromium 108.
- **Stato:** inviato con il push su `main`; da confermare con Netlify.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · Crediti e fonti come archivio di immagini

- **Obiettivo:** richiesta del docente: trasformare la sezione crediti in un archivio di immagini a griglia, come Google Immagini, con i crediti sotto ciascuna e pochi spazi bianchi.
- **Fatto:** `/fonti/` si apre su una griglia a righe piene con 3.051 immagini delle 16 lezioni, intere (esclusi i 48 segnaposto `n_L_`). Sotto ognuna nome, autore e licenza. Ricerca, filtro per lezione e per crediti; un tocco apre l’immagine grande con i crediti completi e il collegamento alla slide. Le schede delle opere e le fonti consultate restano nella vista «Opere e fonti». Nuovi `fonti/archivio.js`, `fonti/archivio.css`, `dati/archivio.json` (scritto da `immagini.mjs --aggiorna`).
- **Prove:** 1366 × 768, 1920 × 1080 (tema scuro) e 390 × 844 con tocco, filtri, immagine grande, cambio di misura e collegamenti diretti, senza errori; 18 controlli `.mjs`. Prova LIM non eseguita: nessun file delle presentazioni è cambiato. Non provati pannello Promethean, LIM vera e Chromium 108.
- **Aperto:** 511 immagini hanno autore o fonte; 2.540 dicono «Fonte da documentare». Le immagini di Kora, Galleria e Viaggi non sono nell’archivio.
- **Stato:** pubblicato con il commit `73255b5`.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · Tre volti nuovi nella home

- **Obiettivo:** foto date dal docente per tre fasce: Buon Pastore (Arte paleocristiana), David (Tardo Rinascimento), testa grottesca scolpita (Romanico e Gotico).
- **Fatto:** sostituiti i tre file in `img/home/volti/` (816 × 1200), nuovi punti dell’occhio in `FASCE`, `?v=14` in `sito.js`, `dati/sezioni.js` e `index.html`.
- **Da confermare:** provenienza e datazione della testa grottesca, non indicate dal docente; fonti delle tre foto.
- **Prove:** home a fasce chiuse e aperte, pagina della seconda e telefono, senza errori; controlli `.mjs`.
- **Stato:** pubblicato con il commit `f501fda`.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · PIN all’ingresso

- **Obiettivo:** richiesta del docente: PIN di sei cifre all’ingresso, soluzione semplice, su tutto il sito.
- **Fatto:** `lezioni/comune/ingresso.js`, primo script delle 94 pagine: tastiera a schermo e tastiera fisica, tema chiaro e scuro, una volta per dispositivo; poi si torna alla pagina e alla slide richieste. Nei file c’è solo l’impronta del PIN. Nuovo `verifiche/ingresso.mjs` (controllo, `--aggiorna`, `--pin`).
- **Limite, detto al docente:** ferma i curiosi, non gli esperti; il repository resta pubblico e immagini e file si aprono se si conosce l’indirizzo.
- **Prove:** PIN sbagliato e giusto su 1366 × 768, 1920 × 1080, 390 × 844 e 844 × 390; controlli `.mjs`; prova LIM su tre lezioni (il test parte con il PIN già inserito). Non provati LIM vera e pannello Promethean.
- **Stato:** pubblicato con il commit `6bce637`.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · Sito più rapido

- **Obiettivo:** richiesta del docente: sito il più rapido e responsivo possibile senza rinunciare alla qualità.
- **Caratteri:** le pagine precaricavano ancora Jost, non più usato; ora precaricano Archivo e Instrument Serif. I titoli saltano molto meno all’apertura (spostamento da 0,42-0,76 a 0,04 nelle lezioni peggiori).
- **Mappe:** i contorni (`comune/geo.js`, 1,3 MB, 323 KB compressi) si scaricano alla prima mappa e non all’apertura in sette lezioni (`conGeo()` in `preistoria/worldmap.js`).
- **Memoria del browser** (`_headers`): immagini, script, stili e dati già visti si riusano subito e si ricontrollano in sottofondo; le pagine HTML si controllano sempre. `versioni.mjs` dà ora il `?v=` anche ai file caricati dagli script.
- **Home:** la pagina della lezione si prepara appena si apre la sua fascia. Viaggi usa miniature (da 3,1 a 1 MB), firma da 57 a 14 KB.
- **Qualità:** nessuna immagine delle lezioni è stata ricompressa o rimpicciolita.
- **Prove:** misure prima e dopo con processore rallentato quattro volte; mappe delle sette lezioni; 64 pagine su tablet verticale e telefono orizzontale; tre slide di ogni lezione su quattro misure di schermo; 17 controlli `.mjs`; prova LIM su Preistoria e Ottocento, 0 anomalie. Non provati pannello Promethean, LIM vera e Chromium 108.
- **Stato:** pubblicato con il commit `e42d5f9`.

### 1 gennaio 2027 · Claude Code (Opus 5.6) · Stendardo di Ur, durate dei laboratori, rifiniture

- **Obiettivo:** due problemi segnalati dal docente (lo Stendardo di Ur 3D resta in caricamento; 61 laboratori su 73 senza durata) e un controllo generale del sito.
- **Stendardo:** i tre modelli della Mesopotamia stavano in un solo file da 12 MB (`glb.js`), con la scritta ferma a «0%» e nessun avviso se la rete si bloccava. Ora ogni modello ha il suo file in `lezioni/sumeri/modelli/` (lo Stendardo è 2,6 MB) e `lezioni/comune/scarica3d.js` mostra l’avanzamento, riprova da solo e poi offre «Riprova». Stesso controllo per i modelli degli edifici (`scheda3d.js`, `edificio-3d.js`). `glb.js` è tolto dal sito; copia in `.lavoro/vecchi/`.
- **Durate:** i 61 laboratori hanno ora una durata **stimata** dall’attività richiesta (campo `stima`), mostrata come «circa … minuti (stima)»; vale per filtri, timer e lezioni a tempo. Le 12 durate confermate non cambiano.
- **Rifiniture:** anteprime dei laboratori senza angoli bianchi, scritta centrata in «Proietta per la classe», «Azzera» sulla riga dei filtri; sul telefono i tasti dei modelli 3D vanno a capo senza tagliare le parole e il titolo della Torre Eiffel non è più coperto; miniatura mancante dell’Ottocento; avvisi tradotti nelle otto lingue.
- **Prove:** Stendardo e Lamassu in galleria e nella lezione con rete buona, assente e bloccata; 64 pagine a 1366 × 768 e sul telefono (metà nel tema scuro) senza errori; 17 controlli `.mjs`; prova LIM su Mesopotamia e Arte greca, 0 anomalie. Non provati il browser del docente, il pannello Promethean e Chromium 108.
- **Aperto (docente):** confermare o correggere le durate stimate dopo averle provate in classe.
- **Stato:** pubblicato (`ee8d59f`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Quindici idee per il sito

- **Obiettivo:** richiesta del docente («Al lavoro!») sul documento con quindici idee. Guida e Galleria c’erano già; delle altre tredici, undici sono fatte, una (doppio schermo) funziona sul computer ma non dal telefono, una (tablet degli alunni) aspetta una decisione.
- **Lezione:** «Quanti minuti ho?» in Prepara, da una domanda aperta o da un argomento, con fasi e minuti, approfondimenti facoltativi e avviso quando manca il laboratorio Kora. «Viaggi nel tempo» (`viaggi/`): cinque percorsi dal presente al passato, dieci confronti nello stesso tempo.
- **Docente** (voce «Per il docente» in Strumenti): registro per classe, verifiche, libro in PDF, museo della classe, regia su seconda finestra. Tutti i dati restano nel browser.
- **Galleria:** «Quanto è grande davvero?» (22 oggetti), «Che cosa sappiamo davvero?» (dieci modelli), «La tua mostra in tre oggetti».
- **File comuni toccati:** `museo.js`, `percorso.js`, `ripresa.js`, `kora.js`, `guida.js`, `dati/sezioni.js`, `cornice.js`, `editoriale.css`. Nei percorsi personalizzati i tasti restano ora toccabili anche sopra laboratori e cartelli.
- **Prove:** pagine nuove aperte a 1366 × 768 (chiaro e scuro), i viaggi a 1920 × 1080, tutte le pagine nuove sul telefono, senza errori né scritte fuori schermo; percorso a tempo, regia con la presentazione collegata, museo con cinque lavori di prova, PDF del libro e della verifica generati e guardati; 17 controlli `.mjs` superati; prova LIM sulle 16 lezioni: 0 anomalie. Non provati: LIM vera come secondo schermo, pannello Promethean, Chromium 108, tasti dei percorsi con una classe.
- **Aperto (docente):** decidere se usare un servizio in rete per telefono e tablet (privacy dei minori, costi); confermare gli accostamenti `prova: 1` in `dati/viaggi.js`; indicare nove fonti mancanti in `dati/sappiamo.js`.
- **Stato:** pubblicato (`0013bb3`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Tre caratteri nuovi in tutto il sito

- **Obiettivo:** richiesta del docente: ArcWide per maiuscole larghe dei titoli, titoletti e numeri; Instrument Serif corsivo per la parte in corsivo dei titoli, frasi grandi, didascalie e copertine; Archivo normale e grassetto per i testi.
- **File:** `fonts/` (Archivo, che alla larghezza 125% è ArcWide, e Instrument Serif, con le licenze SIL OFL), `fonts/caratteri.css`, `editoriale.css`, `lim.css`, `scheda3d.css`, `mappe.css`, tutte le lezioni, le pagine 3D e le attività. Nessuna pagina chiede più caratteri a Google.
- **Titoli a due voci** (`lezioni/comune/titoli.js`): il corsivo comincia da solo dopo i due punti o dalla prima preposizione (GROTTA *di Chauvet*). Vale anche per inglese, francese, spagnolo e wolof; non per arabo, bengalese e cinese. I testi nei dati non cambiano.
- **Copertine** in minuscolo corsivo; **didascalie** più grandi, perché il corsivo è più stretto; nelle slide con più di otto immagini restano piccole.
- **Conservati:** i file di Jost e Source Serif 4, non più usati e tolti dagli elenchi offline.
- **Prove:** tutte le slide delle 16 lezioni aperte col testo a 1366 × 768, senza scritte tagliate (corretta una slide dell’Egitto con sedici immagini); 29 pagine interne nel tema scuro; Kora, menu, indice, lingue e telefono provati; prova LIM senza anomalie; 16 controlli `.mjs` superati. Non provato sul pannello Promethean vero né su Chromium 108.
- **Stato:** pubblicato (`02a9742`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Interfaccia Kora per le slide

- **Obiettivo:** richiesta del docente: un menu per cambiare interfaccia. AM è il sito com’è ora; Kora è una prova sulle sole slide, basata su «Metodo Kora 7».
- **Menu:** accanto a «Indice» in ogni lezione e, in Strumenti, «Interfaccia slide». Si parte da AM, che resta invariata salvo il nuovo menu nella barra. I collegamenti per gli studenti aprono sempre AM, senza menu.
- **Percorso Kora** (`lezioni/comune/kora.js`, `dati/kora.js`): 18 tappe con domanda, passaggio e quattro parti (Limite, Scelta, Incontro, Domanda). L’opera e la domanda arrivano solo dopo il lavoro della classe. Sette tappe hanno il laboratorio del metodo; nelle altre undici il docente può scrivere la propria consegna, salvata sul dispositivo. Le foto dei lavori restano in memoria: non si salvano e non si inviano.
- **Slide:** tre tempi sotto ogni immagine: Silenzio, «Che cosa vedi che ti fa dire questo?», Il racconto. Etruschi e Postimpressionismo non hanno una tappa nel metodo: usano solo i tre tempi.
- **Immagini:** 15 opere nuove in `img/kora/`, di pubblico dominio, CC0 o CC BY-SA, con i crediti; il rotolo di Qingming è intero e si scorre da destra.
- **Non messi online:** il PDF, le note «Per chi insegna» e il peso.
- **Prove:** 18 tappe percorse per intero a 1366 × 768 (chiaro o scuro), quattro sul telefono; menu, foto, consegna del docente, tasto T, studenti e ritorno ad AM provati al tocco; un campione di circa dieci slide per lezione in Kora, senza testi coperti; 16 controlli `.mjs` superati; prova LIM sulle 16 lezioni in AM: 0 anomalie. Non provati: pannello reale, Chromium 108.
- **Aperto (docente):** confermare i dieci accostamenti proposti da Claude (`prova: 1`) e l’opera del Romanico; scegliere l’opera non europea del Neoclassicismo e l’opera di oggi sullo schermo; immagini di Campbell’s Soup Cans (ora segnaposto) e Dusasa II (diritti riservati, solo collegamento). Kora è solo in italiano.
- **Stato:** pubblicato (`f4210bb`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Revisione del sito, galleria 3D, guida, Grandi domande

- **Obiettivo:** richiesta del docente: revisione generale; mappe, linee del tempo e modelli 3D con lo stesso stile e la stessa interfaccia; sviluppo delle Grandi domande; due voci nuove nel menu (guida e galleria dei modellini).
- **Uniformità:** una sola linea del tempo per 15 slide (`lezioni/comune/tempo.js`), un solo aspetto per le mappe (`mappe.css`, `mappe.js`), stessi tasti «+ − Rimetti a posto» e stessa tastiera nei modelli (`scheda3d.js`). I nomi sulle mappe hanno misura fissa e non si coprono.
- **Galleria modellini** (`galleria/`, `dati/modellini.js`): 39 modelli su uno scaffale, filtri per epoca, luogo e tipo, apertura a tutto schermo, passaggio alla lezione e ritorno allo stesso ripiano. Prima le anteprime (880 KB in tutto), poi il file 3D solo se scelto.
- **Come funziona il sito** (`guida/`, `lezioni/comune/guida.js`): tre strade, ognuna con «Prova subito» sulla pagina vera.
- **Grandi domande:** da 12 a 16 (volto, guerra, natura, copia), 194 tappe. Linea delle epoche, filtro per classe, confronti e spunti a tutto schermo uno alla volta, rimandi tra domande, passaggio a «Prepara lezione».
- **Difetti corretti:** 50 miniature mancanti (46 Cinquecento, 4 Arte greca); segnaposto del libro nella linea del Novecento; parole nuove tradotte in otto lingue e 216 voci superate tolte dai file `lingue/`.
- **Prove:** tutte le 1853 slide aperte a 1366 × 768 (nessun errore, nessuna immagine mancante); 29 pagine interne in tre formati, nessun collegamento interno rotto; tre percorsi della guida provati dall’inizio alla fine; rotazione da tastiera su 39 modelli; 15 controlli `.mjs` superati; prova LIM sulle 16 lezioni superata (Egitto e la parte finale al secondo tentativo, da soli: al primo il PC era sotto carico). Non provati: pannello reale, Chromium 108.
- **Aperto (docente):** rileggere i testi nuovi delle quattro domande. Traduzioni non rilette da madrelingua. Restano da avere le foto delle pp. 68 (Etruschi), 220-223 (Quattrocento), 268-269 (Cinquecento).
- **Stato:** pubblicato (`7f75cb5`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Preistoria: tre deviazioni

- **Obiettivo:** richiesta del docente: la marcia del progresso e le opere contemporanee diventano deviazioni, il resto non cambia. Liberare spazio sul disco.
- **Risultato:** nessuna slide spostata, tolta o riscritta: 107 slide, 100 sul percorso e 7 in tre deviazioni (numeri mostrati): 4 La marcia del progresso (posizioni 5-8, con le parodie); 79 Le Veneri di Jeff Koons (84-85); 90 Pietre colorate nel deserto (97). Restano sul percorso la slide 2, che apre la lezione, e «Un albero, non una fila», che la corregge.
- **File:** `window.DEVIAZIONI` in `lezioni/preistoria/data.js`, uguale in `dati/lezioni.js`; versioni ed elenco offline aggiornati.
- **Prove:** 14 controlli `.mjs` superati; tre deviazioni provate al tocco (avanti, tasto giallo, ritorno); schermate guardate a 1366 × 768 con tema chiaro; prova LIM su Preistoria, Barocco e Sumeri: 0 anomalie. Non provati: pannello reale, Chromium 108.
- **Disco C:** da 217 MB a 4,4 GB liberi, togliendo solo file temporanei delle sessioni di Claude. Sorgenti Blender e script salvati prima in `.lavoro/archivio` (D:, fuori dal sito).
- **Stato:** pubblicato (`8f309e5`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Cinquecento nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare il Cinquecento all’unità 9 «Tardo Rinascimento» (pp. 228-271), come le altre lezioni.
- **Risultato:** 281 slide (erano 238), 128 sul percorso e 153 in ventisei deviazioni (numeri mostrati): 8 Nella bottega del Verrocchio; 10 Il ritratto di Ginevra; 14 I paesaggi uno per uno; 21 L’Ultima Cena copiata e trasformata; 26 Leonardo sul lettino di Freud; 27 La Battaglia dei centauri; 29 Il Compianto di Giotto; 39 La storia della Pietà; 40 Il David da vicino; 41 Il canone del Doriforo; 44 Il Tondo Doni da vicino; 47 La sfida di Palazzo Vecchio; 50 Il conclave; 52 Le storie della Genesi; 55 Una mano famosissima; 57 Dentro il Giudizio universale; 63 San Pietro e il Campidoglio; 66 Lo Sposalizio da vicino; 69 Da dove viene la Deposizione; 73 La Scuola di Atene da vicino; 74 La Stanza della Segnatura; 78 Altri capolavori di Raffaello; 84 La Basilica dei Frari; 87 L’Assunta; 111 Rosso Fiorentino e Parmigianino; 118 L’Acqua e Vertumno. Nessuna slide vecchia è stata tolta. Capitoli nuovi: Giorgione, Palladio, Veronese, Bruegel, «Riconosco, confronto e creo».
- **Attività nuove** (`lezioni/cinquecento/widgets-lezione.js`): linee nascoste (Cena di Leonardo, Scuola di Atene, Cena di Tintoretto), confronti Quattrocento-Cinquecento e fra le due Cene, Pietà in tre passi, prospettiva aerea, tonale o timbrica, serliana, pianta della Rotonda, tavolozza di Pontormo, quadro da girare, solidi platonici, quiz dei volti.
- **Modelli 3D nuovi (Blender):** cupola di San Pietro (147) e Teatro Olimpico (253), con misure indicative.
- **Immagini:** 46 nuove: 42 da Wikimedia Commons con i crediti in `dati/immagini/cinquecento.json`, e 4 riprese da altre lezioni (la cupola di Firenze e il David di Donatello erano e restano senza fonte documentata).
- **Rimandi:** `VERSIONE_SLIDE` 3, `RINUMERATE`, indice, catalogo, domande, operazioni, percorsi, laboratori, richiami, ricerca, offline, otto lingue.
- **Prove:** 14 controlli `.mjs` superati; tutte le slide aperte a 1366 × 768 senza e con il testo, le nuove guardate una per una; un campione di 18 in arabo con tema scuro e sul telefono; 26 deviazioni e sei richiami provati, tasti delle attività premuti. Prova LIM sulle 16 lezioni: 0 anomalie. Non provati: pannello reale, Chromium 108.
- **Aperto (docente):** mancano le foto delle pp. 268-269 del Cinquecento, 220-223 del Quattrocento e 68 degli Etruschi. Traduzioni non rilette da madrelingua. Disco C: quasi pieno.
- **Stato:** pubblicato (`d8b56e9`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Quattrocento nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare il Quattrocento all’unità 8 «Primo Rinascimento», come le altre lezioni. Segue il Cinquecento.
- **Risultato:** 152 slide (erano 115), 97 sul percorso e 55 in venti deviazioni (numeri mostrati): 2 Machiavelli e gli antichi; 6 L’antico riscoperto; 17 Le altre porte; 20 Il campanile e la pianta; 21 L’uovo e le cupole famose; 25 Il simbolo di Firenze; 35 Il David di marmo; 37 Il David da vicino; 39 Tre amici, tre arti; 44 Le altre storie della cappella; 45 Giotto e Masaccio; 48 Il soldato a terra; 55 Altre opere di Piero; 60 Prova a guardare così; 62 Dove sono le opere; 65 Dieci piccole storie; 67 Moda, frutta e stanza; 68 Altri pittori fiamminghi; 91 Venere da vicino; 93 La Primavera da vicino. Pagine del libro in alto. Capitoli nuovi: Leon Battista Alberti, Hieronymus Bosch, Antonello da Messina, Intanto in Cina, Donato Bramante.
- **Attività nuove** (`lezioni/quattrocento/widgets-lezione.js`): linee della prospettiva (16), confronto Gotico-Rinascimento (19), parole (20), modulo del portico (42), quadrati di Santa Maria Novella (46), punti da toccare su San Gerolamo (120), coro finto di San Satiro (129). Ampliati linea del tempo, quiz e riassunto; carte del glossario più grandi.
- **Modello 3D nuovo (Blender):** Tempietto di San Pietro in Montorio (131), `tempietto-3d.*`, `modelli/tempietto.bin`.
- **Immagini:** 56 nuove: 51 da Wikimedia Commons, tutte con i crediti in `dati/immagini/quattrocento.json`, e 5 riprese da Gotico ed Egitto (quelle del Gotico erano e restano senza fonte documentata).
- **Corretto:** il San Sebastiano di Mantegna mostrato è quello del Louvre (circa 1480): la didascalia diceva 1457-1459.
- **Rimandi:** `VERSIONE_SLIDE` 3, `RINUMERATE`, indice, catalogo, domande, operazioni, percorsi, laboratori, richiami (tre nuovi), ricerca, offline, otto lingue.
- **Prove:** 14 controlli `.mjs` superati; tutte le slide aperte a 1366 × 768 senza e con il testo, le nuove guardate una per una; un campione di 16 in arabo con tema scuro e sul telefono; 20 deviazioni e attività provate al tocco. Prova LIM sulle 16 lezioni: 0 anomalie. Non provati: pannello reale, Chromium 108.
- **Aperto (docente):** il PDF è troncato: mancano le pp. 220-223 (fine di Botticelli, Dürer), quindi Dürer non c’è e le slide sulla Primavera non hanno la pagina. Traduzioni non rilette da madrelingua. Manca ancora la foto di p. 68 per gli Etruschi. Disco C: quasi pieno.
- **Stato:** pubblicato (`63780dc`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Canone di Policleto: un ottavo

- **Obiettivo:** scelta del docente: tenere la misura del libro (testa = 1/8 del corpo).
- **Risultato:** corretta la slide «Il canone» di Arte greca (113) in italiano e nelle 8 traduzioni; aggiornati indice e ricerca. La misura non compare altrove.
- **Prove:** 14 controlli `.mjs` superati. Slide non riaperta nel browser: cambia una sola parola.
- **Aperto (docente):** foto di p. 68 per gli Etruschi. Il disco C: del PC è pieno (0 MB liberi).
- **Stato:** pubblicato (`f45c031`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Arte greca nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare Arte greca all’unità 3 «Mondo greco» (pp. 32-63), come le altre lezioni.
- **Risultato:** 170 slide, 96 sul percorso e 74 in sedici deviazioni (numeri mostrati): 22 I dettagli dei kouroi; 23 Cleobi e Bitone; 25 Le statue a colori; 28 Le origini del tempio; 36 Vitruvio; 39 La leggenda del capitello corinzio; 44 Il Vaso François; 45 La Tomba del Tuffatore; 50 Il Discobolo da vicino; 51 Il dio di Capo Artemisio; 52 L’Auriga da vicino; 57 Altre opere di Policleto; 59 La scoperta e il restauro; 63 I Bronzi da vicino; 84 Hermes e Dioniso; 92 La storia del Laocoonte. 51 slide nuove, dieci capitoli, pagine del libro in alto. Le due vecchie copertine di capitolo sono state sostituite.
- **Attività nuove** (`lezioni/arte-greca/widgets-lezione.js`, `mappa.js`): mappa dei luoghi, linea del tempo, punti da toccare (salto del toro, Porta dei Leoni, Doriforo, Niobidi, Laocoonte), carte delle parole e dei vasi, figure nere e rosse, cantiere e parti del tempio, cera persa, rettangolo aureo, vite del Partenone, «Di che periodo è?», meandro.
- **Modelli 3D nuovi (Blender):** Tesoro di Atreo (11) e Teatro di Epidauro (149), con «In origine» dichiarato ipotetico.
- **Immagini:** 52 nuove da Wikimedia Commons, 47 con i crediti in `dati/immagini/arte-greca.json`; le cinque dei vasi nelle carte da girare (cratere, lekythos, rhyton, aryballos, alabastron) non entrano nel registro automatico: sono di pubblico dominio o CC0 (Louvre, Petit Palais, Walters, MET, da Wikimedia Commons).
- **Rimandi:** `VERSIONE_SLIDE` 3, `RINUMERATE`, indice, catalogo, domande, operazioni, percorsi, unità didattiche, laboratori, richiami, ricerca, offline, otto lingue.
- **Prove:** 14 controlli `.mjs` superati; tutte le slide viste a 1366 × 768 con il testo; le nuove anche in tema scuro e arabo e sul telefono (campione); attività e 16 deviazioni provate al tocco. Prova LIM col browser sulle 16 lezioni: 0 anomalie. Non provati: pannello reale, Chromium 108.
- **Differenze dal libro:** il rettangolo aureo del Partenone è presentato come idea discussa; il canone di Policleto è 1/8 nel libro, 1/7 in una slide precedente; Partenone 447-432 a.C. (statua e tetto 438); i quadri di von Klenze e Werner sono dichiarati dipinti.
- **Aperto (docente):** traduzioni non rilette da madrelingua; manca ancora la foto di p. 68 per gli Etruschi.
- **Stato:** pubblicato (`5a03628`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Etruschi nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare gli Etruschi all’unità 4 (pp. 65-73), come le altre lezioni.
- **Risultato:** 49 slide (erano 39), 34 sul percorso e 15 in sei deviazioni (numeri effettivi delle slide): 6 Trilite e arco; 14 Capitelli di ogni epoca; 20 Banchetti dipinti; 27 Vasi greci; 33 L’Apollo a confronto; 39 Dal volto ideale al ritratto romano. Pagine del libro in alto. Lupa e Chimera ora hanno slide e testi separati. Nuovo capitolo «Intanto in Cina» (45-49).
- **Attività nuove** (`lezioni/etruschi/widgets-lezione.js`): linea del tempo (3), Sarcofago in tre passi (30), punti da toccare sulla Chimera (39).
- **Modello 3D nuovo (Blender):** tumulo di Cerveteri (18), `tumulo-3d.*`, `modelli/tumulo.bin`.
- **Immagini:** 13 nuove da Wikimedia Commons, con crediti. La vecchia foto sfocata del modellino di tempio non si usa più.
- **Rimandi:** `VERSIONE_SLIDE` 3, `RINUMERATE`, catalogo (la Chimera puntava alla foto della Lupa: corretta), domande, operazioni, percorsi, laboratori, richiami, indice, ricerca, offline, otto lingue (anche i nomi dei capitoli in alto).
- **Prove:** 14 controlli `.mjs` superati; tutte le slide viste a 1366 × 768 con il testo, le nuove anche senza testo, in tema scuro, in arabo e sul telefono (campione); attività, deviazioni e tasto giallo provati al tocco; modelli 3D aperti senza errori. `lim.py` in quattro parti sulle 16 lezioni: una segnalazione sui Sumeri, non ripetuta in due prove da soli (0 anomalie). Non provati: pannello reale, Chromium 108.
- **Differenze dal libro:** l’arco è più antico in Mesopotamia; Chimera 400-380 a.C. (libro: 380); Lupa di data discussa; il canopo della foto è simile a quello del libro, non lo stesso; la balestra è una ricostruzione.
- **Aperto (docente):** manca la foto di p. 68 (la Tomba dei Leopardi indica p. 65, dove il libro la mostra); traduzioni non rilette da madrelingua.
- **Stato:** pubblicato (`e1070c3`), confermato da Netlify.

### 31 dicembre 2026 · Claude Code (Opus 5.6) · Neoclassicismo, Dopoguerra, sette modelli 3D, richiami e revisione

- **Obiettivo:** richieste del docente: Neoclassicismo e Dopoguerra nell’ordine del libro; modelli 3D in Blender dove servono; tasto che riporta all’opera citata; striscia delle lingue più sottile; testi senza sovrapposizioni e impaginazione uniforme.
- **Neoclassicismo e Romanticismo:** unità 11 (pp. 309-333) aggiunta all’unità 12. 85 slide, 67 sul percorso e 18 in sei deviazioni (numeri mostrati): 33 David: la morte di Socrate; 37 Napoleone imperatore e Ingres; 50 Friedrich: solitudine, rovine e boschi; 51 Constable: la campagna inglese; 53 Turner: tempeste, naufragi e vulcani; 58 Delacroix: Sardanapalo e il Marocco. 31 slide nuove, 38 immagini libere.
- **Dopoguerra e oggi:** unità 15 (pp. 471-505). 125 slide, 88 sul percorso e 37 in dodici deviazioni: 14 Pollock prima del dripping; 18 Rothko: campi di colore; 29 Warhol: divi, miti e dollari; 33 González-Torres: coppie e ricordi; 38 Penone e l'albero; 48 Sagome nella natura; 51 Altre performance di Abramović; 58 Jean-Michel Basquiat; 61 Kiefer: la memoria e i corvi; 63 Hirst: teschi, mosche e pillole; 66 Murakami: il mondo superpiatto; 67 Cattelan: Him. 53 slide nuove, 34 immagini libere con crediti; attività nuove: mobile, Op Art, dripping, taglio, parola fatta di cose.
- **Modelli 3D nuovi (Blender, visore comune):** Colosseo (Romani 59), cattedrale gotica (Gotico 9), cupola di Brunelleschi (Quattrocento 25), Rotonda (Cinquecento 237), Villa Savoye (Avanguardie 154), Grande Cretto e Centre Pompidou (Dopoguerra 28 e 118). Le prime cinque sono slide nuove: numeri aggiornati in indice, Atlante, domande, percorsi, laboratori, `RINUMERATE`. Crediti in `img/3d/crediti.txt`.
- **Richiami:** 109 rimandi in `dati/richiami.js`, tasto blu sotto la barra; il cubo e il tasto giallo non si coprono più.
- **Impaginazione comune:** striscia blu delle lingue più sottile (area di tocco di almeno 34 px); Jost anche nelle attività, dove prima c’era Helvetica; nomi delle mappe che si spostano per non coprirsi; fili delle linee del tempo di Avanguardie e Dopoguerra che non tagliano più le scritte.
- **Prove:** tutti i 14 controlli `.mjs` superati; prova LIM col browser sulle 16 lezioni (in quattro parti) con 0 anomalie; tutte le slide riviste con il testo a 1366 × 768; richiami provati andata e ritorno col tocco; modelli 3D aperti senza errori, anche a 390 × 780 e 1920 × 1080. Corretti anche la larghezza delle animazioni accanto alle immagini (`lettore.js`) e il riquadro 3D sul telefono (`pagina3d.js`). Restano scritte fitte su alcune mappe piccole (Romani 38, Etruschi 2, Cinquecento 3, Sumeri 36), che si possono ingrandire. Non provati: pannello reale, Chromium 108
- **Aperto (docente):** immagini da fornire per 30 segnaposto del Dopoguerra e 18 di Avanguardie (`img/n_L_*.webp`, con la pagina del libro); pagine del libro non fotografate: 476, 482, 484, 486, 488, 496, 498, 500; Spaccapietre: 1943 nel libro, 1945 nella slide; traduzioni non rilette da madrelingua.
- **Problema aperto:** disco C: del PC quasi pieno (circa 150 MB liberi): va liberato spazio.
- **Stato:** pubblicato (`fe660fe`), confermato da Netlify. Il 31/12/2026 il sito ha risposto per un periodo 503 `usage_exceeded` (limite d’uso Netlify), poi di nuovo 200: controllare i consumi dell’account

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Avanguardie nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare Avanguardie (`novecento`) all’unità 14 «Avanguardie storiche» (pp. 409-469). Dopoguerra e oggi resta com’è.
- **Risultato:** 165 slide, 103 sul percorso e 62 in 19 deviazioni (numeri mostrati): 10 Matisse: la stanza rossa e la Musica; 20 Kirchner: la folla e lo specchio; 21 Paesaggi e ritratti a confronto; 25 Picasso bambino e studente; 26 Un amico perduto e il periodo rosa; 27 Gertrude Stein, un ritratto difficile; 29 Come nascono le Demoiselles; 31 Picasso: corride, ritorno all'antico e ritratti; 35 Guernica in lavorazione; 38 Donne che piangono; 40 Braque: dalle brocche ai paesaggi; 45 I futuristi in viaggio; 53 Balla: le automobili in corsa; 60 Kandinskij: dalle fiabe alla montagna; 61 Improvvisazioni e Composizioni; 67 Klee: città di quadretti; 68 Mondrian: altri alberi; 76 L'ultimo quadro di Mondrian; 88 Altri sogni: Ernst e Picasso. 41 slide nuove, nessuna tolta. Capitoli: Fauves, Espressionismo, Picasso e il Cubismo, Guernica, Braque e Brâncuși, Futurismo, Metafisica, Astrattismo, Scuola di Parigi, Dada, Surrealismo, Funzionalismo, Architettura organica.
- **Animazioni nuove:** 63 forme e colori di Kandinskij, 88 cadavere squisito, 91 i cinque punti di Villa Savoye (disegni del sito, in `widgets-lezione.js`, testi in `data.js`). La linea del tempo ora usa tutto il riquadro.
- **Immagini:** 38 nuove con licenza libera, crediti in `dati/immagini/novecento.json`. Per 18 opere ancora protette c’è un segnaposto (libro e numero di pagina), file `img/n_L_*.webp`: le immagini le fornisce il docente. Elenco: 11 Bouquet di foglie (Henri Matisse) p. 417; 11 Il circo (dal libro «Jazz») p. 417; 43 Chitarra (Programma «Statue d'épouvante») p. 426; 54 Festa della sedia (Fortunato Depero) p. 431; 55 Treno blindato in azione (Gino Severini) p. 432; 57 Le Muse inquietanti (Giorgio De Chirico) p. 434; 58 Piazza d'Italia metafisica (Giorgio De Chirico) p. 435; 79 Io e il mio villaggio (Marc Chagall) p. 445; 79 Parigi dalla finestra (Marc Chagall) p. 445; 84 L'uso della parola I (René Magritte) p. 448; 84 La condizione umana (René Magritte) p. 448; 85 La riproduzione vietata (René Magritte) p. 449; 85 L'impero delle luci (René Magritte) p. 449; 86 Il carnevale di Arlecchino (Joan Miró) p. 450; 86 Ballerina II (Joan Miró) p. 450; 87 Cigni che riflettono elefanti (Salvador Dalí) p. 452; 87 Giraffa in fiamme (Salvador Dalí) p. 452; 93 Cappella di Notre-Dame-du-Haut (Le Corbusier) p. 459.
- **Differenze dal libro:** Modigliani è mostrato con Madame Kisling al posto della Donna con la cravatta nera; Aalto con la Poltrona 400 al posto del vaso; l’Unité d’habitation con quella di Berlino. «Marcella» di Kirchner resta solo sul libro.
- **Rimandi:** RINUMERATE, `VERSIONE_SLIDE` 3, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, otto traduzioni, `lim.py` (mappa ora alla 37).
- **Prove:** 13 verifiche `.mjs`; `lim.py` in quattro parti: 0 anomalie. La prova finale cercava la mappa alla vecchia slide 28: corretta e ripetuta, passa. Slide nuove viste a 1366 × 768 con e senza testo; animazioni toccate; alcune in arabo, in tema scuro e sul telefono; indice. Non provati il pannello vero e Chromium 108.
- **Aperto (docente):** 18 immagini da fornire; traduzioni non rilette da madrelingua.
- **Stato:** pubblicato (`208f3a2`), ma il sito è fermo per il limite di consumo Netlify: vedi in alto.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Romanticismo e Realismo nell’ordine del libro

- **Obiettivo:** richiesta del docente: adattare le due presentazioni, che restano separate, all’ordine dell’unità 12 (pp. 339-363). Il Romanticismo sta in Neoclassicismo e Romanticismo, il Realismo in Realismo e Impressionismo.
- **Neoclassicismo e Romanticismo:** 54 slide, 42 sul percorso e 12 in quattro deviazioni (numeri mostrati): 25 Friedrich: solitudine, rovine e boschi; 26 Constable: la campagna inglese; 28 Turner: tempeste, naufragi e vulcani; 33 Delacroix: Sardanapalo e il Marocco. Ordine: Friedrich, Constable, Turner, Hayez, Delacroix, Géricault, Hokusai. 12 slide nuove.
- **Realismo e Impressionismo:** 86 slide, 56 sul percorso e 30 in sette deviazioni; nuove: 11 Courbet: il granaio e il funerale; 19 Silvestro Lega: la calma delle case. Capitoli nuovi: Millet e Signorini, prima e dopo Courbet e Fattori. 7 slide nuove. Torre Eiffel ora 48 e 3D 49 (posizioni 78 e 79).
- **Pagine del libro:** nella parte sul Neoclassicismo non compare nessuna indicazione (`lib: 0`), perché l’unità 11 non è stata fornita.
- **Immagini:** 24 nuove da Wikimedia Commons, autore e licenza in `dati/immagini/`. Copertine di Millet e Signorini composte con lo sfondo sfocato della stessa immagine.
- **Rimandi:** RINUMERATE, `VERSIONE_SLIDE` 2 e 4, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, otto traduzioni.
- **Prove:** 13 verifiche `.mjs`; `lim.py` in quattro parti: 0 anomalie, salvo gli Etruschi (non modificati) falliti una volta con il computer sotto carico e passati due volte da soli. Slide nuove viste a 1366 × 768 con e senza testo; alcune in arabo, in tema scuro e sul telefono; indice. Non provati il pannello vero e Chromium 108.
- **Aperto (docente):** unità 11 da confrontare; il libro dice che gli Spaccapietre andarono distrutti nel 1943, la slide 1945; il file di «Soldati francesi del ’59» è piccolo (600 pixel); traduzioni non rilette da madrelingua.
- **Stato:** pubblicato.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Impressionismo e Postimpressionismo nell’ordine del libro, Torre Eiffel in 3D

- **Obiettivo:** richiesta del docente: le due presentazioni restano due e ciascuna segue il libro (unità 13, pp. 365-407); gli approfondimenti diventano deviazioni; modello della Torre Eiffel.
- **Realismo e Impressionismo:** 79 slide, 54 sul percorso e 25 in cinque deviazioni: 5 Salon e Accademia; 24 Monet: treni, Giverny e ninfee; 27 Manet e il Giappone; 33 altre opere di Renoir; 38 Degas: ballerine, teatro e caffè (numeri mostrati). Capitoli nuovi: Morisot, La fotografia, Cassatt, Eiffel. 15 slide nuove.
- **Postimpressionismo e Decadentismo:** 77 slide, 56 sul percorso e 21 in quattro deviazioni: Seurat: studi e circo; Una montagna, due pittori; Gauguin: Bretagna, Giappone e Tahiti; Van Gogh: fiori, Giappone e disegni. Capitoli nuovi: Divisionismo, Art Nouveau, Gaudí, Klimt. 14 slide nuove.
- **Torre Eiffel (slide 72, mostrata 47):** cinque momenti (1887, aprile e agosto 1888, 1889, oggi), «Da sotto» in cui si cammina, «Smonta», etichette, misure e note, palazzo di sei piani per il confronto.
- **Pagine del libro:** in alto compare «Libro p. N» nelle slide trattate dal libro (`lib` in `data.js`).
- **Corretti anche:** nomi e tondi schiacciati nella slide «I protagonisti» (la regola `.pn` di `editoriale.css` valeva anche lì, pure nel Neoclassicismo); colonne di «Misure e note» che si sovrapponevano nei modelli 3D.
- **Immagini:** 41 nuove da Wikimedia Commons, autore e licenza in `dati/immagini/`. Nelle cinque copertine nuove lo sfondo della foto è prolungato a sinistra per il titolo.
- **Rimandi:** RINUMERATE, `VERSIONE_SLIDE` 3 e 2, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, otto traduzioni.
- **Prove:** 13 verifiche `.mjs`; `lim.py` in tre parti, 0 anomalie (nella ripetizione finale il Postimpressionismo ha superato una volta il tempo di apertura con il computer sotto carico; ripetuto da solo due volte, passa); circa 60 slide viste a 1366 × 768, alcune con testo, in tema scuro, in arabo e sul telefono; indice e tasto giallo; torre in tutte le viste; gli altri nove modelli del visore riaperti senza errori. Non provati il pannello vero e Chromium 108.
- **Aperto (docente):** Accademia, Realismo, Munch e Simbolismo non sono in questa unità e sono rimasti; il libro dà 324 m per la torre, dal 2022 sono 330; traduzioni non rilette da madrelingua.
- **Stato:** pubblicato.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Ordini in 3D: ogni capitello da solo

- **Obiettivo:** richiesta del docente: nella slide 27 di Arte greca scegliere i capitelli uno per volta e vederli singolarmente.
- **Risultato:** tasti «Tutti, Dorico, Ionico, Corinzio», oppure un tocco sul capitello. Vale in tutte e quattro le viste, anche con «Smonta», che ora c’è anche sul telefono. «Tutti» torna ai tre ordini.
- **File:** `edificio-3d.js` (`singoli`, `dividi`, `soli`, `appoggio`), `ordini-3d.js`, `scheda3d.css`, otto traduzioni di «Tutti».
- **Prove:** scelta con tasti e tocco, testo aperto, telefono in arabo e tema scuro; Partenone e Pantheon ricontrollati; 13 verifiche `.mjs`. `lim.py` in tre parti, dopo la pubblicazione: 0 anomalie. Non provati il pannello vero e Chromium 108.
- **Stato:** pubblicato.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Partenone, tempio etrusco e ordini architettonici in 3D

- **Obiettivo:** richiesta del docente: Partenone e tempio etrusco in Blender «come prima»; portare nel formato dei modelli 3D il suo file «Ordini architettonici» e inserirlo in Arte greca.
- **Slide nuove:** Arte greca 17 «Entra nel Partenone» e 27 «Gli ordini in 3D» (121 slide); Etruschi 7 «Entra nel tempio etrusco» (39 slide). Testi, domande e otto traduzioni. Nessun contenuto tolto.
- **Partenone:** «Oggi» (rovine) e «In origine» (tetto, colori, statua di Atena, fregio), spaccato, interno in cui si cammina, pianta. **Tempio etrusco:** schema di Vitruvio, si apre «In origine»; «Oggi» mostra le fondamenta.
- **Ordini:** quattro viste: colonne, capitelli, abaco ed echino colorati, fusti e basi; il cursore «Smonta» separa i pezzi. Solidi del docente alleggeriti, luce ricalcolata, senza muro né pavimento. Il `.blend` originale (54 MB) resta in `lezioni/arte-greca/models/`, escluso dal sito.
- **File:** `edificio-3d.js` (dodici superfici nuove, pezzi da smontare, viste per versione), `edificio-3d.css`, `pagina3d.js`, tre `<nome>-3d.html/js` con `modelli/*.bin`, anteprime e crediti; negli Etruschi `WIDGETS.tempio3d` in `index.html`.
- **Rimandi:** RINUMERATE e `VERSIONE_SLIDE` 2 per le due lezioni; catalogo, operazioni, domande, percorsi, unità, Studio, indice, ricerca, immagini, offline; illustrazione della slide 42 in `lim.js`.
- **Prove:** 13 verifiche `.mjs`; `lim.py` in tre parti, 0 anomalie nelle sedici lezioni. Viste dei tre modelli; dentro le lezioni a 1366 × 768 con testo aperto, telefono e arabo in tema scuro (ordini e tempio etrusco); frecce e percorsi a piedi in Partenone e tempio etrusco; negli Etruschi testo acceso e spento senza ricaricare il modello. Sul PC del docente (Intel HD 520, 1920 × 1080) circa 60 immagini al secondo. Santa Costanza e Stonehenge ricontrollati dopo le modifiche al visore. Non provati il pannello vero e Chromium 108.
- **Aperto (docente):** le versioni «In origine» sono ipotesi; misure principali quelle comunemente riportate, il resto approssimato; sculture semplificate, metope non scolpite; traduzioni non rilette da madrelingua.
- **Stato:** pubblicato.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Stonehenge, Cheope e Pantheon in Blender, Santa Costanza con mosaico e sarcofago, modelli fluidi

- **Obiettivo:** richiesta del docente: frecce per camminare solo a destra, nessuno scatto, Stonehenge, piramide di Cheope e Pantheon in Blender come Santa Sofia, mosaico della cupola e sarcofago al centro in Santa Costanza. Comprende la pubblicazione dei modelli senza sfondo (voce sotto).
- **Modelli nuovi:** Stonehenge (Preistoria 95), Cheope (Egitto 18), Pantheon (Romani, nuova slide 66 «Entra nel Pantheon»: la lezione ha 104 slide). Hanno «Oggi» e «In origine», spaccato o percorso del sole, interno in cui si cammina, pianta, misure e note. Le due foto della slide 18 dell’Egitto sono passate alla 17.
- **Santa Costanza:** si apre «In origine»: cupola con il mosaico perduto, ripreso da un disegno di Francesco Bartoli (metà cupola ripetuta due volte, colori ipotetici), e sarcofago al centro. «Oggi» mostra la cupola bianca e la copia nella nicchia.
- **Fluidità:** un solo programma grafico per tutte le viste, tutto preparato durante il caricamento, movimento smorzato, qualità ridotta solo in movimento. Sul PC del docente (Intel HD 520, 1920 × 1080) sette modelli su sette a circa 60 immagini al secondo; prima il cambio di vista si bloccava anche per alcuni secondi.
- **File:** `edificio-3d.js`, `santa-sofia-3d.html`, `scheda3d.css`, nuovo `lezioni/comune/pagina3d.js`, tre `<nome>-3d.html/js` con `modelli/*.bin` e `img/3d/crediti.txt`. Non più usati ma conservati: `preistoria/stonehenge.js` ed `egitto/modelli/cheope*`. I `.blend` sono sul Desktop del docente.
- **Rimandi:** RINUMERATE, `VERSIONE_SLIDE` 3 dei Romani, deviazioni, catalogo, domande, operazioni, percorsi, indice, ricerca, immagini, offline, otto traduzioni.
- **Prove:** 13 verifiche `.mjs`; `lim.py` in tre parti, 0 anomalie nelle sedici lezioni (aveva trovato un errore in sette lezioni che usano le attività della Preistoria, corretto). Viste dei quattro modelli a 1366 × 768; dentro le lezioni Stonehenge, Cheope e Pantheon con testo aperto, tasto cubo e chiusura; Stonehenge anche in arabo e sul telefono, Stonehenge e Cheope in tema scuro; frecce provate su Pantheon, Stonehenge, Cheope e Santa Sofia; undici deviazioni dei Romani. La «Luce reale» di San Pietro si accende, ma su questo PC si affina molto lentamente. Non provati il pannello vero e Chromium 108.
- **Aperto (docente):** le versioni «In origine» sono ipotesi; misure principali quelle comunemente riportate, il resto approssimato; traduzioni non rilette da madrelingua. In movimento l’immagine è un po’ meno nitida, da ferma torna piena.
- **Stato:** pubblicato.

### 30 dicembre 2026 · Claude Code (Opus 5.6) · Modelli 3D senza sfondo, comandi come nella presentazione

- **Obiettivo:** richiesta del docente: nessuno sfondo nei modelli 3D (si vede quello della scheda), comandi coerenti con il resto, dieci anteprime da guardare.
- **Risultato:** tolti cielo, terreno, nebbia e fondi colorati da tredici pagine: Santa Costanza, Galla Placidia, Aquisgrana, Santa Sofia, San Pietro, Vaso François, ziqqurat di Ur e di Babilonia, Karnak, piramidi, Cheope, altezze, Nefertari. Resta solo l'ombra. Tasti di solo testo in Jost, scelto in cobalto, cursori sottili, angoli vivi, tema chiaro e scuro seguiti dalla lezione. Con il testo aperto il modello si sposta a destra.
- **File:** nuovi `lezioni/comune/scheda3d.css` e `scheda3d.js`, caricati da ogni pagina `*-3d.html`; `riquadro-modello.js` (`sfuma` e `scala` in `window.MODELLO`), `edificio-3d.js`, `lim.css`, `widgets.js`.
- **Da sapere:** nelle ziqqurat il recinto schematico intorno alla torre svanisce, perché il bordo tagliato sembrava uno sfondo. Le animazioni video dei Sumeri (sigillo, Ishtar, mattone) hanno ancora i comandi di prima.
- **Prove:** 13 verifiche `.mjs`; modelli visti a 1366 × 768, quasi tutti nei due temi; telefono e arabo su due modelli. Il resto delle prove è nella voce sopra.
- **Stato:** approvato dal docente e pubblicato insieme alla voce sopra.

### 29 dicembre 2026 · Claude Code (Opus 5.6) · Santa Costanza, Galla Placidia e Aquisgrana rifatti in Blender come Santa Sofia

- **Obiettivo:** richiesta del docente: rifare in Blender i modelli 3D di Galla Placidia, Santa Costanza e Aquisgrana con la qualità di quello di Santa Sofia, poi pubblicare.
- **Risultato:** tre modelli con esterno, spaccato mobile in tre direzioni, interno in cui si cammina, pianta con misure, etichette, note, luce calcolata. I mosaici sono le fotografie già usate prima; ridisegnati i due motivi geometrici di Santa Costanza. Santa Costanza ha anche la vista «In origine», con il portico esterno ipotetico.
- **Aquisgrana:** prima non aveva un modello: nuova slide 140 «La Cappella Palatina in 3D», dopo i tre passi (sul percorso). La lezione ha ora 147 slide. Esterno ipotetico del tempo di Carlo Magno, interno di oggi: è scritto nelle note.
- **File:** visore comune `edificio-3d.js` e `edificio-3d.css`, descrizioni `<nome>-3d.js`, solidi e caratteri in `modelli/`. Tolti `mausolei-3d.js` e `mausolei-3d.css`. I file `.blend` sono sul Desktop del docente, fuori dal sito.
- **Santa Sofia:** corretto il tema scuro (sfondo bianco e testo chiaro): `pagina3D` in `widgets.js` passa il tema alla pagina del modello.
- **Rimandi:** quinta tabella in RINUMERATE, `VERSIONE_SLIDE` 5, deviazione 143, domande, indice, ricerca, immagini, offline. `verifiche/traduzioni.mjs` legge anche i testi dei modelli.
- **Prove:** 13 verifiche `.mjs`; `lim.py` in tre parti, 0 anomalie (la parte A si era fermata una volta su un clic nella home con il computer sotto carico; ripetuta da sola, passa). Viste principali dei tre modelli a 1366 × 768; nella lezione tema chiaro e scuro, tocco sui tasti, arabo, francese a 1920 × 1080; Galla Placidia sul telefono. Percorsi a piedi senza uscire dai muri; dodici deviazioni; un vecchio segnalibro (78 → 92). Non provati il pannello vero, Chromium 108 e la fluidità su un computer di scuola.
- **Aperto (docente):** le misure di Aquisgrana vengono da Wikipedia e, dove mancano, sono stimate dalle foto; le altezze dei due mausolei restano approssimate. Traduzioni non rilette da madrelingua.
- **Stato:** pubblicato.

### 29 dicembre 2026 · Claude Code (Opus 5.6) · Arte paleocristiana nell’ordine del libro, con dodici deviazioni

- **Obiettivo:** richiesta del docente: come per i Romani, la lezione segue il libro (unità 5, pp. 101-117); ciò che non rientra negli argomenti diventa deviazione.
- **Percorso:** da 133 a 146 slide: 70 sul percorso e 76 nelle deviazioni (tasto giallo). Nessun contenuto tolto: confronto automatico delle 133 slide di prima, zero differenze. Capitoli: dal 300 all’anno 1000, San Pietro, Santa Costanza, simboli nelle catacombe, Galla Placidia, Sant’Apollinare Nuovo, San Vitale, gli altari medievali (prima «L’arte dei Longobardi»), Cappella Palatina, il mondo islamico.
- **Deviazioni:** 2 Gesù e gli apostoli; 3 Bisanzio; 21 Altri mosaici di Santa Costanza; 30 Altri simboli cristiani; 37 Altri mosaici di Galla Placidia; 44 San Marco e Fondazione Prada; 45 I tre Magi; 49 Cupola e abside di San Vitale; 54 Santa Sofia e le moschee di Istanbul; 60 Monaci, abbazie e codici miniati; 63 Aquisgrana e Santa Sofia; 66 La Cupola della Roccia.
- **Slide nuove:** 13, con testi riscritti, domande e otto traduzioni: 7-11, 25, 31, 42, 54, 58, 64, 66, 70. Quattro sono attività al tocco: parole, immagini con due significati, indizi nei mosaici, Cappella Palatina in tre passi.
- **Foto:** 14 nuove da Wikimedia Commons con autore e licenza nel registro delle immagini; due riprese da Egitto e Romani, con provenienza non documentata come nelle lezioni d’origine.
- **Rimandi:** quarta tabella in RINUMERATE, `VERSIONE_SLIDE` 4, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline.
- **Prove:** 13 verifiche `.mjs`; tutte le slide a 1366 × 768 con testo, metà in chiaro e metà in scuro; quattro sul telefono, sei a 1920 × 1080, tre in arabo; dodici deviazioni con frecce e tasto giallo; un vecchio segnalibro (78 → 92); testi in otto lingue. `lim.py` in tre parti: 0 anomalie in 15 lezioni; negli Etruschi, non modificati, il controllo sulla fine di un’animazione entro 0,3 s passa a volte sì e a volte no. Non provati il pannello vero, Chromium 108, la stampa.
- **Aperto (docente):** rileggere i testi nuovi e le risposte degli indizi, scritte da Claude; traduzioni non rilette da madrelingua. San Vitale: la slide 47 dice 526-547, il libro 532-547. Manca una foto libera della Visitazione (slide 58), raccontata solo nel testo. Nel modello 3D di Santa Sofia (54.6), in tema scuro, il testo è chiaro su fondo bianco e si legge male: difetto già presente.
- **Stato:** pubblicato.

### 29 dicembre 2026 · Claude Code (Opus 5.6) · Romani nell’ordine del libro, con undici deviazioni

- **Obiettivo:** richiesta del docente: la presentazione sui Romani segue l’ordine del testo (unità 4, pp. 74-95); le cose in più diventano deviazioni, come nella Mesopotamia.
- **Percorso:** da 79 a 103 slide: 59 sul percorso e 44 nelle deviazioni (tasto giallo). Nessun contenuto tolto. Capitoli: la civiltà romana, l’arco e le tecniche, strade ponti e acque, la città, teatro e anfiteatro, Pantheon, ritratto, colonne e statue imperiali, pittura e mosaico, Villa dei Misteri.
- **Deviazioni:** 2 Enea, colli, dèi e popoli italici; 4 Un impero sul Mediterraneo; 7 Vitruvio e il capitello corinzio; 12 L’Arco di Tito; 26 Augusta Taurinorum; 33 Terme e spettacoli; 37 La basilica romana; 41 Facce da monete; 46 La Colonna di Marco Aurelio; 49 Costantino; 54 Il mosaico.
- **Slide nuove:** 24, per gli argomenti del libro che mancavano, con testi riscritti, domande e otto traduzioni. Sei attività al tocco e una carta in `widgets-lezione.js`: linea del tempo, parole, pianta della domus, Colosseo in tre passi, interno della Colonna Traiana, colori; carta dei luoghi.
- **Foto:** 38 nuove da Wikimedia Commons e Wikipedia, con autore e licenza nel registro delle immagini. Tre sono ritagli; le quattro scene della Colonna Traiana sono calchi in gesso, indicati in didascalia.
- **Rimandi:** prima tabella dei Romani in RINUMERATE, `VERSIONE_SLIDE` 2, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline.
- **Prove:** 13 verifiche `.mjs`; `lim.py` su tutte le 16 lezioni, 0 anomalie (eseguito in tre parti); tutte le 103 slide a 1366 × 768 con testo, metà in chiaro e metà in scuro; dieci sul telefono, quattro a 1920 × 1080, otto in arabo; sei attività toccate; tutte le undici deviazioni con frecce e tasto giallo; un vecchio segnalibro (39 → 65); testi cercati in tutte le otto lingue. Non provati il pannello vero, Chromium 108, la stampa.
- **Aperto (docente):** rileggere i testi nuovi; traduzioni non rilette da madrelingua. La slide 56 dice 24 ottobre 79 d.C. per l’eruzione, come prima.
- **Stato:** pubblicato.

### 29 dicembre 2026 · Claude Code (Opus 5.6) · Una sola grafica per tutto il sito, striscia delle lingue, Barocco completato

- **Obiettivo:** richieste del docente: completare le parti mancanti; identità grafica coerente e chiara in tutte le pagine; lingue in una sola striscia colorata che non si confonda col testo.
- **Grafica:** le pagine interne hanno la cornice della home (mano, tendina «Strumenti», barra Prima/Seconda/Terza), gli stessi caratteri, angoli vivi e foto col nome in bianco. `cornice.js` nuovo; elenco unico degli strumenti in `dati/sezioni.js`. Rifatta la pagina `tre-video`; Kiki-Bouba usa i colori del sito. Le presentazioni conservano il loro aspetto.
- **Lingue:** striscia blu su una riga, lingua scelta in bianco, nel testo e nelle domande (`lezioni/comune/lim.css`, `lim.js`).
- **Barocco:** da 109 a 116 slide (62 sul percorso). Nuovo capitolo Borromini (58-60), Canestra di frutta (62), Medusa (63), Artemisia Gentileschi (72), Rosalba Carriera (111), con domande e otto traduzioni. Undici foto da Wikimedia Commons con autore e licenza nel registro delle immagini. Quarta tabella in RINUMERATE, `VERSIONE_SLIDE` 4, rimandi aggiornati ovunque.
- **Altre parti completate:** ripasso del Gotico; «Le grandi domande» nella ricerca; traduzione di «Il restauro della tomba» (Egitto); numeri vecchi corretti nei percorsi brevi sull'Egitto di Studio.
- **Prove:** 13 verifiche `.mjs`; `lim.py` su tutte le 16 lezioni, 0 anomalie (nel test aggiornate le slide 3D dell'Egitto, 97 e 98; prima parte e seconda parte eseguite separatamente); 21 pagine a 1366 × 768 e telefono, 9 anche in tema scuro; arabo e wolof. Non provati il pannello vero, Chromium 108, la stampa. Traduzioni nuove non rilette da madrelingua.
- **Aperto (docente):** testi nuovi del Barocco da rileggere; approfondimenti «Metodo Kora 6» presenti solo in tre lezioni (serve il documento); durata, materiali e modo di lavoro dei laboratori; provenienza di circa 2500 immagini.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Parti in preparazione completate: nove grandi domande e due rubriche

- **Obiettivo:** completare le parti del sito ancora «in preparazione», su richiesta del docente.
- **Le grandi domande** (`dati/domande.js`): scritti i nove percorsi mancanti (ricordati, bello, paura, distruggere, vedere, prezioso, mondi, invisibile, resta), 109 tappe. Ogni tappa cita una frase già nella slide. Sono nuovi solo frasi d’ingresso, domande per i confronti e spunti.
- **Pagina** (`domande/`): dodici schede su quattro colonne; il titolo «In preparazione» compare solo se serve; nei confronti le foto verticali non coprono più la domanda (difetto già presente online).
- **Crediti e fonti** (`dati/fonti.json`): rubrica «Le cose stanno proprio così?» per la maschera di Humbaba e le tavolette cuneiformi, da due schede del British Museum su Google Arts & Culture lette davvero.
- **Da decidere (docente):** rileggere i testi nuovi in `/domande/#da-verificare`; data della scrittura (la slide 5 dei Sumeri dice 3500 a.C., il museo 3200 circa, voce `scrittura-data`).
- **Non completato:** durata, materiali e modo di lavoro dei laboratori, che può indicare solo il docente; le immagini senza provenienza nota. «Le grandi domande» non sono ancora nella ricerca del sito.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Egitto: quattro modellini Blender, pagine unite. Mesopotamia: Lamassu

- **Obiettivo:** elenchi del docente (numeri vecchi). Egitto: modellini 3D alle pagine 11, 13, 14 e 55; 21 e 22 unite; 56 senza due foto; 49.6 solo le tre immagini; 49.7 un solo confronto più la seconda immagine della 49.8; tolte 49.14 e 49.18. Mesopotamia: 37 titolo in alto; 38 secondo modello in piccolo tra le foto; 40 incisione ad alta risoluzione; «44» solo la seconda immagine.
- **Risultato Egitto:** da 184 a 181 slide, 66 sul percorso. Pagine `piramidi-3d.html`, `cheope-3d.html`, `altezze-3d.html`, `nefertari-3d.html` con `modelli/<nome>.*`; in `widgets-lezione.js` li apre `modello3d(nome, titolo)`. Sostituiscono le animazioni `piramide`, `cheope`, `altezze`: i testi sono rimasti nei modelli. Sono ricostruzioni semplificate; nella tomba le figure delle pareti sono foto di pitture vere, ma ripetute e non al loro posto.
- **Visore (`riquadro-modello.js`):** tre opzioni nuove: scritta di fianco al punto (`sinistra`, `destra`), angolo massimo per vista (soffitti), scritte che non si coprono nei riquadri stretti.
- **Risultato Mesopotamia:** la 44 è il glossario, senza immagini: modificata la 41, che aveva due foto e la prima sfocata. Foglia `mini` per il secondo Lamassu, con tasto per scambiare i due modelli; `alto` nelle copertine per il titolo in alto.
- **Rimandi:** sesta tabella in RINUMERATE, `VERSIONE_SLIDE` 6, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, traduzioni.
- **Prove:** 13 verifiche `.mjs`, controllo LIM su Egitto e Mesopotamia; 1366 × 768 nei due temi, telefono, arabo, Chromium 108; sette deviazioni avanti e indietro. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Aperto:** confermare che la «44» fosse la 41. 3500 m² nella tomba di Nefertari (52): decide il docente. `s037_1` (47.24) ha una scritta gialla e `s039_1` (47.26) un bordo bianco.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Egitto: scoperta di Tutankhamon più breve, cartigli disegnati

- **Obiettivo:** elenco del docente sulla deviazione 48 (numeri vecchi): 48.4 grafica al posto delle immagini; 48.5 e 48.24 senza cornice; 48.6-7, 48.15-16, 48.19-20, 48.21-23, 48.32-33 unite; 48.25-27 senza bordo e testo; 48.28 una sola immagine.
- **Risultato:** da 190 a 184 slide; la deviazione passa da 45 a 39. La 48.4 è `W.cartigli` (`CARTIGLI` in `data.js`): segni da toccare con nome e significato; sul telefono un cartiglio alla volta.
- **Immagini:** ritagliate sul posto `s011_1`, `s027_1`, `s028_1`, `s030_1`, `s031_1`, `s032_1`, `s033_1`; le tavole con più foto sono divise (`s027_2`, `s028_2`, `s031_2`, `s031_3`). Rifatta la miniatura di Tutankhamon nell'Atlante.
- **Rimandi:** quinta tabella in RINUMERATE, `VERSIONE_SLIDE` 5, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, traduzioni.
- **Prove:** 13 verifiche `.mjs`, controllo LIM sull'Egitto; 1366 × 768 nei due temi, telefono, arabo; sette deviazioni avanti e indietro. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Aperto:** `s037_1` (48.23) ha una scritta gialla in basso e `s039_1` (48.25) un bordo bianco: non richiesti, da chiedere. 3500 m² nella tomba di Nefertari: decide il docente.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Egitto: tomba di Nefertari in meno pagine, restauro come deviazione

- **Obiettivo:** elenco del docente (numeri vecchi, 85 pagine): 51 dopo la 56; 54-56 unite; 57-58 unite; dalla 59 alla 72 due sole pagine; 79-81 deviazione.
- **Risultato:** da 205 a 190 slide, 67 sul percorso. Nuove: 53 scoperta della tomba, 54 scheda, 55 pianta e plastico, 56 «Dentro la tomba» (ambienti e geroglifici), 57 «Il viaggio di Nefertari» (figure). Il restauro è 63.1-63.3. Conservati tutti i testi e le foto; tolta solo una copia della stessa foto d'ingresso.
- **Corretto:** nel catalogo due rimandi (Abu Simbel e Tutankhamon) erano rimasti alla numerazione di prima del riordino.
- **Rimandi:** quarta tabella in RINUMERATE, `VERSIONE_SLIDE` 4, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, traduzioni.
- **Prove:** 13 verifiche `.mjs`, controllo LIM sull'Egitto; 1366 × 768 nei due temi, telefono, arabo; sette deviazioni avanti e indietro. Non provato il pannello vero.
- **Aperto:** 3500 m² di pitture nella tomba di Nefertari: decide il docente.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Egitto: pagine unite e modello Blender del Tempio di Amon

- **Obiettivo:** elenco del docente: unire molte pagine, toglierne alcune, sfondi bianchi via da 13-15, pagina 34 in un modellino Blender, niente immagini doppie. I numeri di questa riga sono quelli vecchi (113 pagine).
- **Risultato:** da 233 a 205 slide, da 113 a 85 sul percorso. Pagine nuove: 3 piena e campi, 4 linea del tempo unica (11 date con immagine, tre regni, Egizi, Sumeri, Babilonesi, Assiri), 5 aldilà e pesatura, 9-15 piramidi, 18 modello del tempio, 20 viale, 21 cortile e sala ipostila, 26 Micerino, 37-38 Akhenaton e Nefertiti.
- **Tolte:** pagine 2, 40 e 50. Il testo della 32 sta nella nuova 21. Tolte le copie di spaccato, rilievo di Akhenaton e busto di Nefertiti (anche `s171_3`, stessa foto quasi nera). I file restano nella cartella.
- **Sfondi:** `narmer`, `s180_2_r`, `s193_1`, `s193_2` ora trasparenti. Nei due acquerelli resta il foglio color crema, che fa parte dell'opera.
- **Modello:** `lezioni/egitto/karnak-3d.html` con `modelli/karnak.json` e `.bin`, costruiti in Blender 4.5; stesso visore delle ziqqurat (`riquadro-modello.js`, con due opzioni nuove: etichette per vista e distanza sul telefono). È una ricostruzione semplificata dal disegno del libro.
- **Rimandi:** terza tabella in RINUMERATE; `VERSIONE_SLIDE` ora è in `data.js` (mancava); deviazioni, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline, traduzioni.
- **Prove:** 13 verifiche `.mjs`, controllo LIM sull'Egitto; 1366 × 768 nei due temi, Chromium 108, telefono, arabo; sei deviazioni avanti e indietro; ziqqurat di Ur ancora a posto. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Aperto:** 3500 m² di pitture nella tomba di Nefertari: decide il docente.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Egitto: ordine del libro, sei deviazioni, animazioni e mappe

- **Obiettivo:** richiesta del docente, con l'unità 2 del libro: testi e ordine del libro, approfondimenti come deviazioni, più immagini, mappe e animazioni, senza eliminare nulla.
- **Ordine (233 slide, 113 sul percorso):** Dono del Nilo 1-15, piramidi di Giza 16-30, Tempio di Amon 31-50, statua di Micerino 51-60, volti dei faraoni 61-77, tomba di Nefertari 78-109, riconosco e confronto 110-113. Le 199 slide di prima ci sono tutte.
- **Deviazioni (tasto giallo):** riscoperta dell'Egitto 14.1-14.5, piramidi e stelle 30.1-30.10, obelischi 45.1-45.3, Abu Simbel 50.1-50.35, scoperta della tomba di Tutankhamon 76.1-76.45, volto di Tutankhamon e colori 77.1-77.22.
- **Nuovo (34 slide):** animazioni e attività in `lezioni/egitto/widgets-lezione.js` (linea del tempo, piena del Nilo, pesatura del cuore, rilievo, dalla mastaba alla piramide, interno di Cheope, altezze, visita a Karnak, Micerino e Nefertari da toccare, dei, sarcofagi, nome nel cartiglio, spostamento di Abu Simbel, carte e quiz). Mappa in `mappa.js` e `geo-luoghi.js`.
- **Testi lunghi:** divisi su più slide; tolti i numeri delle figure del libro rimasti nel testo.
- **Immagini:** foto libere con autore e licenza nel registro delle immagini e in `img/crediti.txt`. Quattordici schermate con la finestra del browser sostituite dal ritaglio della sola immagine (nomi con `_r`).
- **Lettore comune:** le illustrazioni delle slide di solo testo dell'Egitto stanno in `art` nei dati (`window.ILLUSTRAZIONI`), non più in `lim.js`.
- **Arte paleocristiana, slide 54:** foto con filigrana sostituita con una libera (CC0).
- **Rimandi:** RINUMERATE, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline.
- **Prove:** 13 verifiche `.mjs`, controllo LIM su Egitto e Arte greca; 1366 × 768 nei due temi, Chromium 108, telefono, arabo e francese; deviazioni avanti e indietro. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Aperto:** il libro parla di 3500 m² di pitture nella tomba di Nefertari; altre fonti indicano circa 520 m². Testo lasciato com'è: decide il docente.
- **Stato:** pubblicato.

### 28 dicembre 2026 · Claude Code (Opus 5.6) · Arte paleocristiana: ordine del libro, Santa Sofia deviazione, due modelli 3D nuovi

- **Obiettivo:** richiesta del docente, con l'unità 5 del libro: integrare ciò che manca, riordinare gli argomenti, Santa Sofia come deviazione, modelli nuovi di Santa Costanza e Galla Placidia, più immagini, mappe aggiornate.
- **Ordine (133 slide, 106 sul percorso):** apostoli 1-4, simboli 5-22, dal 300 all'anno 1000 23-30, basilica 31-33, Santa Costanza 34-45, Galla Placidia 46-59, Sant'Apollinare Nuovo 60-64, San Vitale 65-74, Santa Sofia e moschee (tasto giallo, 74.1-74.27), Longobardi, Aquisgrana, monaci e codici, mondo islamico, San Marco, Fondazione Prada.
- **Nuovo (25 slide):** orante, Editto di Milano, linea del tempo, pianta della basilica da toccare, sarcofago di Costantina, Sant'Apollinare Nuovo (5), San Vitale (5), Longobardi (3), Carlo Magno, trono e cupola, Vuolvinio, moschea di Ibn Tulun (4). Fatti dal libro, riscritti con parole nostre.
- **Corretto:** il sarcofago di Costantina stava nella nicchia di fronte all'ingresso, non al centro.
- **Modelli 3D:** esterno, spaccato, interno, pianta, etichette da toccare; mosaici dalle fotografie. Altezze approssimate. I vecchi file `g3d.offline.js` e `santa-costanza3d.js` restano nella cartella, ma la lezione non li usa più.
- **Mappe:** cinque luoghi nuovi; la mappa «I monumenti della lezione» ne elenca 17.
- **Fonti:** 37 immagini nuove con autore e licenza nel registro. In «Cieli stellati» la foto con filigrana Alamy è stata sostituita; `s293_2` (slide 54) ha ancora la filigrana: da decidere con il docente.
- **Rimandi:** terza tabella in RINUMERATE, catalogo, domande, operazioni, percorsi, laboratori, indice, ricerca, offline.
- **Prove:** 13 verifiche `.mjs`, controllo LIM; 1366 × 768 nei due temi, Chromium 108, telefono. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: Gioco reale di Ur come deviazione

- **Obiettivo:** richiesta del docente: inserire il gioco fornito da lui come deviazione nella Mesopotamia.
- **Risultato:** slide 53, mostrata come 24.1, dopo le due pagine sul lapislazzuli: stessi materiali e stesso cimitero dello Stendardo. Si gioca contro il computer (tre livelli) o in due. La pagina è `lezioni/sumeri/app-gioco-ur.html`; aggiunti solo i tasti della lezione e un ingrandimento di menu e regole sulle LIM grandi. In tutto 79 slide, 44 sul percorso.
- **Lingue:** titolo e testo tradotti, non riletti da madrelingua. Il gioco resta in italiano.
- **Rimandi:** le slide da 53 in poi avanzano di uno: RINUMERATE, catalogo, domande, operazioni, percorsi, unità, fonti, indice, ricerca, offline.
- **Prove:** partite avviate contro il computer e in due, col tocco; 1366 × 768 nei due temi, Chromium 108 a 1920 × 1080, telefono; 13 verifiche `.mjs` e controllo LIM su sumeri. Non provato il pannello vero.
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: nuove immagini della caccia ai leoni

- **Obiettivo:** richiesta del docente: quattro foto fornite da lui alle pagine 40-42, sei immagini nella caccia al leone.
- **Risultato:** pagina 41 (slide 75): alla sala dei rilievi si aggiunge la parete intera. Pagina 42 (slide 76): sei immagini su due file; entrano il re sul carro, il re a cavallo e il leone ucciso, esce il particolare giallo girato di lato (`s6101`, il file resta). La pagina 40 riguarda il trasporto dei Lamassu e non è cambiata.
- **Didascalie:** tradotte in tutte le lingue, non rilette da madrelingua.
- **Da sapere:** le foto sono piccole (da 500 a 960 pixel): a schermo intero sono meno nitide. Provenienza da indicare. La «Leonessa ferita» già presente ha la criniera: sembra un leone, da confermare al docente.
- **Prove:** 13 verifiche `.mjs` e controllo LIM su sumeri; 1366 × 768 nei due temi, Chromium 108 e telefono. Non provato il pannello vero.
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Barocco: commedia dell'arte, parrucche, mappe delle chiese, animazioni; mano Home ferma

- **Obiettivo:** richieste del docente: copertine a tutto schermo; mappe quando si parla di una chiesa; due deviazioni (commedia dell'arte, parrucche del Settecento); più immagini e animazioni, sostituendo quella della camera oscura; tasto Home sempre fermo in alto a sinistra con la manina.
- **Deviazioni:** dopo Canaletto (46) tasto giallo per «La commedia dell'arte», 13 slide (46.1-46.13); dopo Bellotto (48) «Parrucche del Settecento», 7 slide (48.1-48.7). In tutto 109 slide, 55 sul percorso. Gli otto personaggi sono disegni forniti dal docente, solo scontornati.
- **Mappe:** dieci slide di chiese hanno la mappa apribile, fino alle strade di Torino e Roma (`piante.js`, dati OpenStreetMap). `worldmap.js` accetta `citta`; corretta anche la mappa fuori centro sul telefono alla prima apertura.
- **Animazioni** (`widgets-scena.js`): compagnia in scena, stella di San Lorenzo, colonnato di San Pietro, camera ottica (nuova), acconciatura che cresce.
- **Home:** la stessa mano nello stesso punto in tutte le pagine; resta visibile anche quando i comandi si ritirano.
- **Fonti:** 39 immagini nuove con autore e licenza in `dati/immagini/barocco.json` (Commons, Met).
- **Rimandi:** terza tabella in RINUMERATE, operazioni, indice, ricerca e offline. `verifiche/traduzioni.mjs` legge anche `widgets-scena.js`.
- **Prove:** 13 verifiche `.mjs`; controlli LIM su barocco, preistoria, sumeri, neoclassicismo, ottocento, gotico; Chromium 108 a 1366 × 768, recente, telefono, due temi, inglese, arabo e wolof. Non provato il pannello vero. Traduzioni non rilette da madrelingua.
- **Da confermare dal docente:** il personaggio con fascia rossa e fiasco è stato chiamato Rugantino (potrebbe essere Meo Patacca).
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Barocco: Torino come deviazione, nuovo ordine, mappa animata, testi sul libro

- **Obiettivo:** richiesta del docente, con l'unità 10 del libro: slide 1 a tutta pagina; 2-38 come deviazione al modo di Gilgamesh; 39-44 in fondo; soffitti subito dopo il primo capitolo; San Pietro più avanti; mappe di Torino in un'unica animazione.
- **Ordine (89 slide, 55 sul percorso):** 1 copertina, 2 Torino (tasto giallo: 2.1-2.34), Che cos'è il Barocco 3-9, Soffitti 10-12, San Pietro 13-23, Caravaggio 24-36, Bernini 37-44, Vedute 45-50, Ripasso 51-55. Le vedute stanno prima del Ripasso, che resta l'ultimo.
- **Mappa:** le slide 3, 4 e 6 sono diventate una sola («Torino cresce», 2.1). Mura e isolati sono ricalcati dalle cinque piante di prima (`mappa-torino.js`, `W.growth`). Le vecchie immagini restano in `img/`. Aggiunti i nomi dei luoghi.
- **Testi:** 15 slide riviste con dati del libro, riscritti con parole nostre, e tradotte in tutte le lingue. In alto compare la pagina del libro, senza la scansione. Le traduzioni nuove non sono state rilette da madrelingua.
- **Parti comuni:** il motore `preistoria/app.js` ora gestisce le deviazioni (`window.DEVIAZIONI`), usate solo dal Barocco. Nell'indice chiuso il riquadro giallo mostra il nome della deviazione, anche nei Sumeri.
- **Rimandi:** aggiornati RINUMERATE, catalogo, domande, operazioni, percorsi, laboratori, indice e ricerca. `verifiche/lezioni.mjs` controlla le deviazioni; `lim.py` legge il numero mostrato.
- **Prove:** 13 verifiche `.mjs`; controlli LIM su barocco e altre sette lezioni; Chromium 108 a 1366 × 768 nei due temi, 1920 × 940, telefono, arabo. Non provato il pannello vero.
- **Prossimo passo:** nel libro ci sono argomenti che la lezione non ha (natura morta, Medusa, Artemisia Gentileschi, Rosalba Carriera, Borromini): da proporre al docente.
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Home e classi in una sola striscia

- **Obiettivo:** richiesta del docente: scegliendo una classe in basso cambia solo il numero di schede; le altre escono solo scorrendo; la barra in alto resta uguale e quella in basso non sparisce.
- **Come funziona:** home e classi sono ora la stessa pagina (`sito.js`, `editoriale.css`; stesso corpo in `index.html`, `prima/`, `seconda/`, `terza/`). La scelta filtra la striscia senza ricaricare; l'indirizzo diventa `/prima/` ecc. e il tasto Indietro funziona. Un secondo tocco sulla classe, o Home, mostra di nuovo tutte le lezioni.
- **Barre:** in alto sempre casa e «Lezioni di arte» (un solo tasto Home). In basso le tre classi, con quella scelta colorata e una ×; la sezione è in basso a destra.
- **Cambiato:** i nomi delle fasce sono quelli della home anche nelle classi («Romanico e Gotico» invece di «Il Gotico»). Tolti i passaggi tra pagine del browser del 27 dicembre: lo scorrimento ora vale anche sui browser vecchi.
- **Prove:** Chromium 108 a 1366 × 768 e 911 × 467, Chromium recente a 1920 × 1080 scuro e 390 × 780; fotogrammi dello scorrimento; sezioni, segnalibro, Condividi, Studente, Strumenti, tastiera, Indietro, tocchi rapidi e movimento ridotto; 13 verifiche `.mjs` e `lim.py`. Non provato il pannello vero.
- **Stato:** pubblicato.
### 28 dicembre 2026 · Claude Code (Opus 5.6) · Laboratori interattivi a fasce

- **Obiettivo:** il docente ha scelto la prova 5 per i laboratori: ogni laboratorio è una fascia, nello stile della home.
- **Pagina nuova:** `/laboratori/fasce/?classe=prima|seconda|terza`, dal tasto «Laboratori interattivi» nella fascia Laboratori di ogni classe (prima portava ai siti esterni). Prima 28, seconda 28 (tutto il sito delle seconde), terza 8 (Humument di Pinocchio e i sette che il catalogo assegna alla terza). Primo tocco: si apre la fascia; secondo: parte il laboratorio, con «← Laboratori» per tornare.
- **Apertura:** i due siti d'origine non sono cambiati. Si passa da `/lab/…` e il riquadro giusto si preme da solo; se non riesce entro 5 secondi si apre la pagina propria del laboratorio, o il sito.
- **Catalogo:** aggiunta la scheda «Sondaggio» (prima) e un'anteprima disegnata per l'Humument di Pinocchio.
- **Prove:** Chromium 108 a 1366 × 768 e 911 × 467, recente a 1920 × 1080 e 390 × 780, due temi; apertura e chiusura di quattro laboratori; titoli di tutti confrontati con i siti; 13 verifiche `.mjs` e `lim.py`. «Invia» non provato, per non spedire lavori finti. Non provato il pannello vero.
- **Da sapere:** il nome inserito in «Chi sei?» va scritto di nuovo la prima volta, perché qui l'indirizzo è diverso.
- **Stato:** pubblicato.
### 27 dicembre 2026 · Claude Code (Opus 5.6) · Menu delle classi corretto e passaggio animato con la home

- **Obiettivo:** richieste del docente: un solo tasto Home nel menu delle classi; una transizione tra la home e le classi; pubblicare.
- **Menu:** tolto «Lezioni di arte» con la firma, che portava anch'esso alla home. Ora, da sinistra: Home, le tre classi, la sezione; a destra Cerca, Strumenti e tema, nella stessa posizione della home.
- **Transizione:** passaggi tra pagine del browser (`@view-transition` nelle quattro pagine, regole in fondo a `editoriale.css`). Ogni foto si chiama `v-<lezione>` e il suo testo `t-<lezione>`: le foto in comune scorrono e si allargano, i testi sfumano. Vale anche tra una classe e l'altra. Serve Chrome 126 o successivo; sui browser più vecchi (pannello, LIM) c'è una breve dissolvenza. Con il movimento ridotto non c'è animazione.
- **Caricamento:** `#pronto` fa attendere le fasce prima del primo disegno; in `_headers` i volti restano in memoria 30 giorni (se cambia una foto, aumentare `?v=` in `sito.js`).
- **Prove:** fotogrammi del passaggio in tutte le direzioni a 1366 × 768; tre classi con Chromium 108, 911 × 467, 1920 × 1080 e telefono; sezioni, Condividi, Studente e tastiera; 13 verifiche `.mjs` e `lim.py`. Non provato il pannello vero.
- **Stato:** pubblicato.
### 27 dicembre 2026 · Claude Code (Opus 5.6) · Pagine delle classi a fasce alte, come la home

- **Obiettivo:** richieste del docente: tra le dieci prove, la numero 1 per Prima, Seconda e Terza; tasto Home in alto a sinistra.
- **Risultato:** una fascia per lezione, con le stesse foto della home, più quella dei laboratori. La fascia aperta mostra domanda, testo, «Riprendi» (solo sull'ultima lezione usata dalla sezione), «Apri la lezione» o «Dall'inizio», Ripasso, Laboratorio, Prova tu, Confronta, Approfondimento e Condividi. In alto: Home, sezione, classi, Cerca, «Strumenti» e tema.
- **Laboratori:** il sito dei laboratori non è più mostrato in una finestra dentro la pagina; si apre in una nuova scheda dalla fascia «Laboratori».
- **File:** `sito.js` (`FASCE`, `creaPannello()` e `riprendi()` comuni), `editoriale.css`, le tre pagine; in `sito.css` la firma ha anche `-webkit-mask` (su Chrome 108 era un rettangolo grigio).
- **Prove:** tutte le fasce delle tre classi a 1366 × 768 (Chromium 108), 1920 × 1080 scuro, 911 × 467 e telefono, senza testo tagliato; sezioni e segnalibri, Condividi, modalità Studente, tastiera, home; 13 verifiche `.mjs` e `lim.py`. Non provato il pannello vero.
- **Stato:** pubblicato.
- **Prossimo passo:** il docente ha chiesto dieci proposte per i siti dei laboratori (prime e seconde). Sono pronte, fuori dal repository; quei siti sono progetti Netlify separati e non sono stati modificati.
### 27 dicembre 2026 · Claude Code (Opus 5.6) · Indice delle lezioni a fasce orizzontali, come la home

- **Obiettivo:** richiesta del docente: indice coerente con la home. Viste dieci prove (fuori dal repository), scelta la numero 3.
- **Risultato, in tutte le 16 presentazioni:** una riga per capitolo con il nome a sinistra. Il capitolo della slide corrente è aperto e mostra tutte le slide con i titoli; le righe chiuse mostrano le slide che ci stanno e un riquadro «+N». Toccare il nome o «+N» apre la riga, toccare una foto apre la slide. Le deviazioni sono riquadri gialli e si aprono sotto la riga. Sul telefono i capitoli sono fasce e le slide stanno sotto quella aperta.
- **Strumenti:** Lettura, Ripasso, Laboratorio, Confronta, Cerca, Condividi, Prova tu, tema e aiuto per la tastiera sono nel pannello «Strumenti» dell'indice.
- **File:** nuovo `lezioni/comune/indice.js`, stile in fondo a `lim.css`; ritocchi a `ripresa.js` e `comandi.js` (`th` = miniatura scelta a mano, usata per la mappa nella slide 2 di Mesopotamia).
- **Prove:** tocchi, deviazioni, pannello, Esc e ritorno alla slide a 1366 × 768 (anche Chromium 108), 1920 × 1080 e telefono, nei due temi; `lim.py` su tutte le lezioni; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Da sapere:** nelle lezioni con molti capitoli (Gotico, Quattrocento) o con capitoli lunghi (Michelangelo, 97 slide) l'indice scorre. Le slide senza immagine sono riquadri blu.
- **Stato:** pubblicato.
- **Prossimo passo:** il docente ha chiesto dieci prove anche per la pagina della classe. Sono pronte, fuori dal repository; si attende la scelta prima di modificare `prima/`, `seconda/` e `terza/`.
### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: nuova copertina del Lamassu e due modelli 3D insieme

- **Obiettivo:** richiesta del docente: una delle sue due immagini come copertina a pagina 37; ripristinare il modello 3D del secondo Lamassu.
- **Copertina (slide 71, pagina 37):** `s6141`, sala del trono di Nimrud ricostruita da Layard (*The Monuments of Nineveh*, 1849, tav. 2; scheda del V&A in «Fonti»). Scartata l'altra stampa (ricostruzione di Fergusson con visitatori dell'Ottocento). Didascalia in otto lingue. La foto del Louvre resta a pagina 38.
- **Modelli (slide 72, pagina 38):** il secondo c'era ancora, ma solo dietro il pulsante «Di fronte». Ora i due modelli si vedono insieme e si girano separatamente: `coppia` nei dati, funzione `coppia3D`. Ognuno ha la sua parte di finestra (`--taglio`); a schermo intero si spostano se il testo è visibile. `models` (uno alla volta) resta disponibile nel codice.
- **Prove:** 1366 × 768 e telefono anche con Chromium 108, 1920 × 1080 con tema scuro; rotazione, schermo intero (solo browser nuovo: il 108 di prova non lo attiva neppure per lo Stendardo), passaggi ripetuti tra slide; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero: due modelli insieme pesano di più.
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: scavi dopo la Porta di Ishtar, animazione in una slide sua, foto delle miniere

- **Obiettivo:** richieste del docente: spostare la slide 8 («Gli scavi») dopo la 29; togliere l'animazione dalla 30 e metterla in una slide nuova dopo la 31; rimettere le immagini delle miniere di lapislazzuli.
- **Risultato (numeri mostrati nuovi):** 28 Babilonia, 29 Gli scavi (ora nel capitolo della Porta di Ishtar), 30 la porta, 31 le due foto del museo, 32 l'animazione. La lezione ha 78 slide, 44 fuori dalle deviazioni. `RINUMERATE` converte i vecchi segnalibri; aggiornati domande, operazioni, percorsi, unità, catalogo, fonti e `dati/indice.json`.
- **Lapislazzuli (23 e 24):** il collage `s6059`, tolto il 26 dicembre, è tornato diviso in cinque foto (`s6135`–`s6139`), con didascalie nuove in otto lingue. Le pietre lucidate sono nella 23, le altre quattro nella 24 con la miniera e l'ornamento.
- **Foto della porta:** `s6140` sostituisce `s6065`, che era una schermata con pulsanti e un avviso visibili: ritagliata e ripulita, punti toccabili riposizionati.
- **Prove:** slide cambiate a 1366 × 768 (Chromium 108), 1920 × 1080 con tema scuro e testo, telefono; tutte le 78 slide senza errori; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Da completare:** la foto del minatore porta la scritta «Copyright © Philip Poupin»: chiarire i diritti. La slide 32 non ha domande «?».
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: tavolette senza sfondo nella slide 6

- **Obiettivo:** richiesta del docente: tavolette di Gilgamesh al centro della slide 6, senza sfondo e con un po' di margine intorno.
- **Risultato:** ritagliate tutte le tavolette; il file `s6134` ha lo sfondo trasparente e sostituisce `s6133`. La slide non è più una copertina scura a tutta finestra (`cover`) ma una slide normale: prende il colore del tema e con T mostra didascalia e testo sotto. `chap` conserva il segno del capitolo nella barra di avanzamento.
- **Prove:** 1366 × 768 (Chromium 108) e 1920 × 1080 con tema scuro, con e senza testo; telefono; ingrandimento; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Da completare:** provenienza dell'immagine.
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: altre due pagine sulla scrittura e nuova immagine nella slide 6

- **Obiettivo:** richieste del docente: aggiungere «Attaccate o staccate?» e «Che fine hanno fatto?» al discorso sulla scrittura, prima di kiki e bouba; cambiare l'immagine della slide 6.
- **Ordine della deviazione:** 5.1 planisfero, **5.2 Che fine hanno fatto?** (`app-fine.html`), 5.3 alfabeto che cambia, 5.4 lettere in viaggio, **5.5 Attaccate o staccate?** (`app-attaccate.html`), 5.6 frase fatta di forme (kiki e bouba).
- **Numeri:** la lezione ha 77 slide. I numeri mostrati fuori dalla deviazione non cambiano; `RINUMERATE` converte i vecchi segnalibri. Aggiornati anche domande, operazioni, percorsi, unità, catalogo, fonti, laboratori e `dati/indice.json`.
- **Adattamenti:** le due pagine seguono il tema della lezione; colori senza `color-mix()`. Sul telefono, in «Che fine hanno fatto?», la vista segue gli anni e il riquadro informativo resta in basso.
- **Slide 6:** la copertina usa `s6133`, fornita dal docente (1344 × 756), al posto di `s6013`, tolta perché non usata altrove. Didascalia e traduzioni invariate. Lo sfondo sembra rielaborato; provenienza non indicata.
- **Testi:** quelli del tasto T sono scritti da Claude e tradotti in otto lingue. Le scritte dentro le pagine restano in italiano.
- **Prove:** due pagine e passaggi 5 → 5.1 → 5.6 → 6 a 1366 × 768 anche con Chromium 108; telefono; 1920 × 1080 con tema scuro; tutte le 77 slide senza errori; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provati il pannello vero e Chrome 109.
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: nuove immagini nelle slide 4 e 5

- **Obiettivo:** richiesta del docente: nella slide 5 le immagini di due pagine web (Università di Magonza e di Amburgo), soprattutto le tavolette; nella slide 4 sei immagini fornite da lui.
- **Slide 5:** aggiunte due foto di tavolette nello scavo di Haft Tappeh, la biblioteca a nicchie di Dur-Sharrukin e l'archivio di Ebla (`s6123`–`s6126`). Non inserite le altre foto dello scavo (tombe, spada, vasi, paesaggi) e la striscia in testa alla pagina di Amburgo, senza didascalia.
- **Slide 4:** aggiunte cinque ricostruzioni moderne e una foto aerea di scavo (`s6127`–`s6132`), con la mappa e l'incisione che c'erano già. Le didascalie dicono che le ricostruzioni hanno particolari di fantasia.
- **Impaginazione:** `dentro` nei dati della slide mette il video o la mappa nella griglia, come un riquadro tra le immagini.
- **Chrome 108:** ogni tanto una foto già caricata non veniva disegnata. In tutta la lezione le immagini delle slide ora usano `decoding="sync"`.
- **Prove:** 1366 × 768, 1920 × 1080 in arabo, telefono, due temi, anche con Chromium 108; tocco sulla mappa e ingrandimenti; tutte le 75 slide; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Diritti da chiarire:** le immagini della slide 5 non hanno una licenza aperta (autori e pagine sono in «Fonti»). Di quelle della slide 4 non si conosce la provenienza, né la città della foto aerea.
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: quattro slide sulla scrittura (5.1–5.4)

- **Obiettivo:** richiesta del docente: inserire le sue quattro pagine nella deviazione dalla slide 5: 5.1 planisfero, 5.2 alfabeto che cambia, 5.3 lettere in viaggio, 5.4 frase fatta di forme.
- **Risultato:** al posto della slide vuota ci sono `app-planisfero.html`, `app-alfabeto.html`, `app-lettere.html` e `app-forme.html`, a tutta slide (`intera` nei dati). `riquadro-pagina.js` passa alle pagine il tema della lezione e restituisce alla lezione PagSu, PagGiù e T. Le frecce della tastiera cambiano slide solo nel planisfero: le altre pagine le usano per i propri passi.
- **Numeri:** la lezione ha 75 slide. Le posizioni interne dalla 7 in poi salgono di 3 (`RINUMERATE` converte i vecchi segnalibri); i numeri mostrati non cambiano. Aggiornati anche domande, operazioni, percorsi, unità, catalogo, fonti, laboratori e `dati/indice.json`.
- **Testi:** titoli e brevi testi del tasto T scritti da Claude e tradotti in otto lingue. Le scritte dentro le pagine restano in italiano.
- **Chrome 108/109:** in `app-forme.html` il colore delle sillabe lette è calcolato senza `color-mix()`, che quei browser non conoscono.
- **Prove:** tocchi, passi, palette, tema e passaggi 5 → 5.1 → 5.4 → 6 a 1366 × 768 anche con Chromium 108; telefono; 1920 × 1080 (5.1–5.3); tutte le 75 slide senza errori; `lim.py` su Mesopotamia e Arte greca; 13 verifiche `.mjs`. Non provati il pannello vero e Chrome 109.
- **Da sapere:** il cambio di tema ricarica la pagina interna, che riparte dall'inizio. Le quattro slide non hanno domande «?».
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: linea del tempo sotto la mappa nella slide 2

- **Obiettivo:** richiesta del docente: nella slide 2 togliere l'immagine del fiume e mettere la linea del tempo sotto la mappa della Mezzaluna fertile.
- **Risultato:** mappa e linea del tempo una sopra l'altra, larghe uguali, con e senza testo. Tolta la foto dell'Eufrate (`s6111`) con miniatura e traduzioni. La mappa era quasi quadrata: ora continua a ovest e a est, con i confini di Natural Earth 1:50m (pubblico dominio) nella stessa proiezione; città, fiumi e mezzaluna sono invariati. `vista` nei dati della mappa sceglie l'inquadratura iniziale. I fatti della linea stanno in colonne e si leggono tutti anche nel periodo più affollato.
- **Altri ritocchi:** «Mar Rosso» spostato lungo il mare per restare intero; sul telefono le date della linea non si accavallano più. La stessa mappa è usata nella slide 32 (Ziqqurat di Ur).
- **Copia senza rete:** aggiunte le tre vedute dal satellite della slide 3, che mancavano dall'elenco: `offline.mjs --aggiorna` conta solo i file già aggiunti a Git, quindi va eseguito dopo `git add`.
- **Prove:** 1366 × 768 con e senza testo, 1920 × 1080 in arabo con tema scuro, telefono; punti della linea, tocco su una città e «Tutta la mappa», anche con Chromium 108; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Stato:** pubblicato, dopo che il docente ha ricaricato i crediti Netlify (il primo tentativo era stato saltato per crediti esauriti).
- **Per risparmiare crediti:** ogni push su `main` è una pubblicazione. Unire più modifiche in un solo push; per i soli aggiornamenti del registro scrivere `[skip netlify]` nel messaggio del commit.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: Nilo, Tigri ed Eufrate dal satellite

- **Obiettivo:** richiesta del docente: nella slide 3 tre grandi rettangoli con i fiumi visti dal satellite, per mostrare il verde lungo l'acqua; le due foto di oggi più piccole, vicino al Nilo.
- **Risultato:** tre vedute alte (`s6120`, `s6121`, `s6122`) con il nome del fiume sull'immagine (`nome` nella voce dell'immagine); sotto il Nilo le foto `s6001` e `s6002`. Didascalie nuove tradotte in otto lingue. Sul telefono, senza testo, il Nilo sta sopra e gli altri due sotto (`alt`).
- **Fonte:** non Google Maps, le cui schermate non si possono ripubblicare, ma Sentinel-2 cloudless di EOX (CC BY 4.0; Nilo 2016, Tigri ed Eufrate 2017). I colori sono ravvivati per far risaltare la vegetazione: lo dicono didascalia e «Fonti». Le scale sono diverse: il Nilo mostra quasi tutto l'Egitto, gli altri due un tratto di circa 100 km (Tigri a nord di Baghdad, Eufrate in Siria).
- **Prove:** 1366 × 768 con e senza testo, arabo, telefono con tema scuro; ingrandimento e frecce con Chromium 108; `lim.py` sulla Mesopotamia; 13 verifiche `.mjs`. Non provato il pannello vero.
- **Da completare:** provenienza delle foto `s6001` e `s6002`.
- **Stato:** pubblicato.

### 27 dicembre 2026 · Claude Code (Opus 5.6) · Ricerca e correzione degli errori in tutto il sito

- **Obiettivo:** richiesta del docente: risolvere ogni errore del sito.
- **Lingue (Mesopotamia, Etruschi, Cinquecento):** dopo un'altra lingua, «Italiano» non riportava il testo in italiano. L'avviso di `lingue.js` arrivava a metà del tocco e il pannello delle domande rimetteva la lingua di prima.
- **Barocco:** toccando un punto della linea del tempo non si apriva la scheda (`byTitle` mancante).
- **Telefono:** nelle slide con due riquadri interattivi (Preistoria 87 e 89, Dopoguerra 20) riquadri e testo uscivano dallo schermo; ora stanno uno sotto l'altro. Tolti i numeri vuoti sotto i video di Arte greca 89.
- **Mappe:** il tasto «Ingrandisci la mappa» mostrava «?»; ora ha la freccia doppia delle altre mappe.
- **Studio:** il punto di lettura segue le rinumerazioni (`PUNTO_STUDIO` in `dati/lezioni.js`, chiave `studio-r-<lezione>`). I punti salvati prima di oggi restano com'erano: non si sa quale numerazione usassero.
- **Gotico:** creata la miniatura mancante dell'indice (`g016`).
- **`lim.py`:** per la Mesopotamia contava le slide mostrate (43) e non tutte (72).
- **Prove:** tutte le slide a 1366 × 768, su telefono, in arabo con tema scuro e con Chromium 108; tutti i comandi dei riquadri; comandi principali delle 16 lezioni; pagine del sito su PC e telefono; schede di Studio, Atlante e laboratori; miniature; San Pietro e Santa Sofia nel Chrome installato; `lim.py` (eseguito a parti); 13 verifiche `.mjs`. Non provati: pannello reale, Chrome 109, siti esterni dei laboratori, video YouTube e Sketchfab.
- **Da decidere (docente):** alcuni laboratori si aprono da slide poco vicine al tema: «Lo sfumato» da «La volta» (Cinquecento 104), «Mosaico di carta» da «La cupola del Pantheon» (Romani 39), «Scrivere nell'argilla» da «La storia di Gilgamesh» (Mesopotamia 9).
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: Lamassu in una slide, tolta la 41, nuova 5.1

- **Obiettivo:** richiesta del docente (numeri mostrati): unire le pagine 37 e 38, eliminare la 41, mettere alla 5 il cartello verso una 5.1 ancora vuota.
- **Risultato:** «Strani animali proteggono il palazzo» è una sola slide (66) con i due modelli 3D, uno alla volta, scelti con «Di lato» e «Di fronte» (`models` nella slide; vale anche a schermo intero). A destra i due Lamassu del Louvre, la vista di fronte e quella di lato. La foto `s6093` non è ripetuta qui: resta nella «Scoperta dei Lamassu». Tolta la vecchia 69, la cui foto è nella 66; la sua domanda è passata alla slide precedente. Nuova slide 6 (5.1) «La scrittura: approfondimento», vuota, aperta dal tasto giallo della 5.
- **Numerazione:** 72 slide, 43 mostrate. Deviazioni: 5.1 (6), 6.1–6.22 (8–29), 35.1–35.6 (59–64). Aggiornati rimandi, segnalibri (`RINUMERATE`, `VERSIONE_SLIDE` 4) e traduzioni nelle otto lingue.
- **Prove:** Chrome 158 con tocco: cartello, frecce, cambio dei modelli, schermo intero, testo acceso e spento, telefono, tema scuro; 13 verifiche `.mjs`. Non provati il pannello vero, Chrome 108/109 e `lim.py`.
- **Da completare:** contenuto della 5.1, che attende il docente.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: tolto lo sfondo bianco tra le statue di oranti

- **Obiettivo:** richiesta del docente: a pagina 15 (slide 37) togliere il bianco dello sfondo sotto le ascelle delle statue.
- **Risultato:** trasparenti i vuoti tra braccia e busto, e anche quelli tra le gambe e sulle basi, dove restava lo stesso bianco. Nuovo file `s6006_d84f1e.webp` al posto di `s6006_48f932.webp`; statue, misure e didascalia invariate.
- **Prove:** ritagli ingranditi su fondo chiaro e scuro; slide nei due temi; 13 verifiche `.mjs`.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: i volti degli oranti in una sola slide

- **Obiettivo:** richiesta del docente: unire le pagine 17, 18 e 19 e separare ogni immagine.
- **Risultato:** le slide 39, 40 e 41 sono diventate la 39 (numero mostrato: 17). Gli «Occhi di un orante» stanno al centro, con due volti grandi ai lati e diciotto piccoli sotto. Le foto dei due collage (`s6008`, `s6009`) sono state ritagliate una per una in `orante01`–`orante20`; ogni immagine si apre da sola. Le statue ripetute compaiono una volta sola, nella foto migliore. Tolta anche la testa di profilo: è la stessa a destra degli occhi e aveva una filigrana.
- **Lettore della Mesopotamia:** `alt` nella slide indica disposizioni alternative (righe da sei o da nove volti secondo lo spazio); `did` sceglie quali didascalie mostrare sotto una foto.
- **Numerazione:** la lezione passa da 75 a 73 slide. Dalla 42 in poi i numeri scendono di due; la deviazione di Babele parte dalla 57 (mostrata 35) e occupa 58–63 (35.1–35.6). Aggiornati Atlante, operazioni, domande, fonti, percorsi, unità, indice e segnalibri (`RINUMERATE`, `VERSIONE_SLIDE` 3).
- **Prove:** 1366 × 768, 1920 × 1080 e telefono, tema chiaro e scuro, con e senza testo; navigazione e deviazioni; apertura di un volto; 13 verifiche `.mjs`. Non provati il pannello vero e `lim.py`.
- **Da completare:** provenienza e autori delle foto. Molte sono piccole all'origine: ingrandite restano poco nitide.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: nuova immagine degli dei

- **Obiettivo:** richiesta del docente: sostituire l'immagine della slide 14 («Gli dei della Mesopotamia») con quella allegata.
- **Risultato:** stesse otto figure in alta definizione (`s6047_6524d5.webp`, 1361 × 1001, sfondo trasparente) al posto di `s6047_ad27be` (421 × 307). Didascalia e testo invariati. Rifilati i margini vuoti e tolto il velo quasi trasparente attorno alle figure.
- **Prove:** tema chiaro e scuro, con e senza testo; 13 verifiche `.mjs`.
- **Da completare:** autore o provenienza del disegno.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Ziqqurat di Ur: solo il modello, con tre momenti a confronto

- **Obiettivo:** richiesta del docente per la slide della ziqqurat di Ur (11): togliere il disegno e lasciare il modello con le sue indicazioni, eliminare la barra orizzontale tenendo la linea verticale, aggiungere un terzo modello con la ziqqurat come fu ritrovata (foto allegata).
- **Risultato:** disegno `s6041` tolto da slide, file, miniatura, traduzioni e indici. «Santuario», «Muro a scarpa» e «Rampa» sono sul modello e, toccati, danno la spiegazione che era sul disegno. Viste: Com'era, Ritrovata, Oggi, Confronta (tre fasce con due linee verticali), Altra ipotesi, Dentro. Anche in Babilonia (37.6) c'è solo la linea verticale.
- **Modello «Ritrovata»:** non è un rilievo. Parte dalle misure del modello Blender di oggi e le consuma seguendo le foto d'archivio (cupola di macerie, tre rampe, due bastioni, facciate in parte visibili). Sta in `modelli/ur.json` e `ur.bin`, gruppo «Ritrovata».
- **Indice:** `dati/indice.json` usa per la slide 33 (posizione) la foto `s6038`; nell'indice della lezione un riquadro può avere `poster` (`comandi.js`).
- **Prove:** linee trascinate col tocco, scritte, LIM, telefono in francese, arabo; 13 verifiche `.mjs`. Non provati: pannello reale, Chrome 108/109.
- **Dubbio:** il docente ha scritto «pag 56»; la richiesta è stata applicata alla slide 11, l'unica con la ziqqurat di Ur e il modello.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Schermo intero dei riquadri e barra «Oggi – Com'era»

- **Obiettivo:** il docente segnala che il modello non va a schermo intero e che «nella versione originale» c'era una barra da scorrere.
- **Causa dello schermo intero:** ingrandendo un riquadro (iframe) la finestra cambia misura, `lettore.js` ridisegnava la slide e toglieva il riquadro. Ora non ridisegna mentre un iframe è a schermo intero, né all'uscita se la finestra è rimasta uguale. Vale per tutte le lezioni con questo lettore. Dentro il riquadro il tasto diventa «Chiudi».
- **Barra:** nei file `.blend` e sul PC non c'è traccia della versione originale. Aggiunta nelle due ziqqurat una barra che divide la vista: a sinistra la ricostruzione, a destra i resti di oggi. Funziona anche con «Altra ipotesi»; non compare in «Dentro». Due frasi nuove tradotte in otto lingue.
- **Prove:** Chrome 158 a schermo intero e ritorno (slide 11, 32, 37.6); barra trascinata col tocco; 13 verifiche `.mjs`. Non provati: pannello reale, Chrome 108/109.
- **Da chiarire:** se la barra originale faceva altro.
- **Stato:** pubblicato.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: ziqqurat 3D che si riprendono da sole

- **Obiettivo:** il docente ha visto «Il modello 3D non si è caricato» sulla slide 37.6 alle 14:02, poco dopo una pubblicazione.
- **Causa:** non accertata. Con lo stesso Chrome 158 e la stessa scheda grafica (Intel HD 520), in un profilo pulito, il modello si è sempre aperto; possibili rete o scheda grafica occupata.
- **Risultato:** file richiesti fino a quattro volte; scheda grafica riprovata con impostazioni più leggere; se non basta, le quattro viste compaiono in immagine (`modelli/<nome>-1…4.webp`) con «Riprova» (tradotto nelle otto lingue). Il motivo del guasto è scritto nella console.
- **Prove:** in Chrome 158, guasti simulati di rete, codice e grafica, temporanei e definitivi; 13 verifiche `.mjs`. Non provati: pannello reale, Chrome 108/109.
- **Stato:** pubblicato (il docente ha chiesto di pubblicare sempre a lavoro finito).

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: modelli Blender al posto delle vecchie animazioni

- **Obiettivo:** richiesta del docente: inserire i modelli Blender messi in `lezioni/sumeri/`, al loro posto, sostituendo i vecchi.
- **Risultato:** sigillo (28), Porta di Ishtar (32) e mattone invetriato (34): `app-sigillo`, `app-ishtar` e `app-mattone.html` ora mostrano i filmati calcolati da Blender (`video/*.mp4`, ricompressi, 15,7 MB in tutto) con pausa, da capo, linea del tempo, schermo intero e spiegazione dei passaggi. Ziqqurat di Ur (11) e di Babilonia (37.6): nuovi modelli da ruotare (`app-ziqqurat-ur` e `app-ziqqurat-babilonia.html`, dati in `modelli/`) con «Oggi», «Com’era», «Altra ipotesi» e «Dentro»; le immagini che c'erano restano accanto. File comuni: `riquadro.css`, `riquadro.js`, `riquadro-video.js`, `riquadro-modello.js`.
- **Testi:** 45 frasi nuove tradotte in otto lingue; quelle dentro i riquadri sono elencate in `verifiche/traduzioni-composte.json`. Le ipotesi (Woolley, Heinrich, tavoletta dell'Esagil, stele) vengono dai nomi dei gruppi nei file Blender: non sono state verificate su altre fonti.
- **Attenzione:** i `.blend` restano solo sul PC (`*.blend` in `.gitignore`). `ziggurat-di-ur (1).blend` è una copia identica. I filmati si vedono solo con la connessione, i modelli anche nella lezione salvata.
- **Prove:** 13 verifiche `.mjs`; le cinque slide nel browser a 1366 × 768, tema scuro, telefono, arabo e francese; i tre mp4 riprodotti in Firefox. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: deviazione sulla Torre di Babele

- **Obiettivo:** richiesta del docente: tasto giallo sulla slide 37 e deviazione per le slide 38–43.
- **Risultato:** seconda voce in `deviazioni` (posizioni 60–65, dalla 59): ora 37.1–37.6. La lezione principale va da 1 a 47; il Lamassu comincia dalla 38. Titolo della deviazione tradotto nelle nove lingue.
- **Prove:** 13 verifiche `.mjs`; tasto, frecce, rientro, numeri e indice nel browser. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: numeri 6.1–6.22 per la deviazione

- **Obiettivo:** richiesta del docente: slide principali numerate in ordine, quelle della storia di Gilgamesh 6.1, 6.2 ecc.
- **Risultato:** la lezione va da 1 a 53, la deviazione da 6.1 a 6.22. Cambia solo il numero mostrato: indirizzi (`#29`), segnalibri e dati usano ancora la posizione da 1 a 75. Regola in `numSlide` (`dati/lezioni.js`, campo `deviazioni`) e, per la presentazione, in `comandi.js`; `verifiche/lezioni.mjs` controlla che le due dichiarazioni coincidano. Usata in contatore, indice, barra, avvisi e tastiera della presentazione, e in home, Studio, Confronta, Atlante, Operazioni, Domande, Laboratori, Prepara, Fonti e Ricerca.
- **Attenzione:** le voci precedenti di questo registro usano le posizioni (la «slide 27» ora si legge 6.21, la 48 si legge 26).
- **Prove:** 13 verifiche `.mjs`; numeri controllati nel browser nella presentazione e nelle altre pagine. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: tasto giallo al posto del cartello

- **Obiettivo:** richiesta del docente: dalla slide 6 togliere titolo e cartello e mettere lo stesso tasto giallo delle slide 7–28.
- **Risultato:** un solo tasto (`#devia` in `comandi.js`), sotto la barra: sulla 6 apre la 7, nella deviazione riporta alla 29. Copertina della 6 senza titolo né sfumatura (`lezioni/sumeri/index.html`); tolte le due traduzioni del titolo non più usate.
- **Prove:** 13 verifiche `.mjs`; tutti i passaggi con tocco e frecce; 1366 × 768 e telefono. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: deviazione su Gilgamesh e indice rivisto

- **Obiettivo:** richiesta del docente: alla slide 6 un cartello a freccia apre le slide 7–28; senza toccarlo si passa alla 29. Rivedere l'indice.
- **Risultato:** `deviazioni` nei dati di `lezioni/sumeri/index.html`; cartello, tasto giallo di rientro (sotto la barra) e indice in `comandi.js`; `lettore.js` accetta la funzione facoltativa `passo`. Dalla 29 indietro si torna alla 6; la fine della deviazione porta alla 29. Numeri delle slide, collegamenti e lezioni personalizzate invariati. Nell'indice le slide 7–28 stanno in un gruppo apribile e gli argomenti ripetuti mostrano il titolo dell'immagine. Cartello tradotto nelle nove lingue. Le altre lezioni non cambiano.
- **Prove:** 13 verifiche `.mjs`; tutti i passaggi con tocco e frecce; 1366 × 768, 1920 × 1080 e telefono, chiaro e scuro; avanti/indietro in Etruschi e Gotico. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Mesopotamia: immagini nuove e slide riordinate

- **Obiettivo:** richiesta del docente, solo per `lezioni/sumeri/`: sostituire alcune immagini, unire, togliere e spostare slide.
- **Risultato:** da 85 a 75 slide. Tolte le vecchie 7 e 53; unite 26–27, 49–52, 65–66, 67–68, 76–77, 82–83; 32–36 dopo la 43; 80 dopo la 75. Immagini nuove nelle slide 1 (foto del docente), 2 (Eufrate, NASA, pubblico dominio), 5 (tavolette: BabelStone CC BY-SA 3.0 e Zunkir CC BY-SA 4.0), 49 (Met Museum, CC0). Slide 2 con mappa, foto e linea del tempo ricomposte; slide 28 (ex 30) su fondo chiaro fisso, sempre visibile; tolta la casa dalla 48 (ex 54). Corretta la didascalia del corteo funebre di Ur: è un'illustrazione, non una foto. Aggiornati testi e didascalie in tutte le lingue, domande, fonti, percorsi, indici e segnalibri vecchi (`RINUMERATE`).
- **Prove:** 13 verifiche `.mjs`; slide modificate a 1366 × 768 con e senza testo, alcune a 1920 × 1080 nel tema scuro e tre sul telefono. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Problemi aperti:** le slide 4 e 27 (ex 4 e 29) aspettano le foto del docente; l'immagine attuale della 4 ha la filigrana Getty Images. Autore e licenza della foto della slide 1 non indicati. Sul telefono le scritte della linea del tempo sono fitte.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Tendina Strumenti allineata e mano come tasto Home

- **Obiettivo:** richiesta del docente con schizzo: lente, linea, «Strumenti» allineato alla tendina, tendina del colore dello sfondo, tasto Home sempre con la mano.
- **Risultato:** nella barra della home (`index.html`, `editoriale.css`) Cerca è solo la lente e «Strumenti» fa da titolo alla tendina, allineato alle voci; si chiude ritoccandolo. La mano del sito è ora anche nella home e nelle presentazioni al posto della casetta (`lim.js`, `lim.css`). Sotto 1000 px o in verticale la tendina scorre sopra e conserva titolo e X.
- **Prove:** 13 verifiche `.mjs`; home a 5 formati e nei due temi; mano in Gotico, Sumeri e Barocco. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 26 dicembre 2026 · Claude Code (Opus 5.6) · Home: pannello Strumenti a destra

- **Obiettivo:** richiesta del docente: il menu Strumenti apre un pannello bianco da destra che stringe le fasce e contiene le voci.
- **Risultato:** pannello dentro `main` (`sito.js`, `editoriale.css`): 12 voci e Modalità in una colonna; le sedici fasce si stringono tutte allo stesso modo, nessuna aperta (richiesta del docente); toccandone una il pannello si chiude e la fascia si apre, alla chiusura torna quella di prima. Si chiude con la X, con «Strumenti» o con Esc. Sotto 1000 px o in verticale il pannello scorre sopra le fasce e si chiude anche toccando fuori. Nel tema scuro il pannello è scuro.
- **Prove:** 13 verifiche `.mjs`; pannello a 6 formati, tocco e tastiera, nessun titolo tagliato. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: volto della Venere degli stracci

- **Obiettivo:** richiesta del docente: sostituire l'ultima immagine con una foto in cui si vede il volto.
- **Risultato:** `img/home/volti/dopoguerra.webp` rifatta; l'occhio è visibile anche a fascia chiusa (`FASCE` in `sito.js`).
- **Prove:** 13 verifiche `.mjs`; home a 6 formati in locale. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** autore e licenza della foto non indicati.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: profilo della Venere a fascia chiusa

- **Obiettivo:** richiesta del docente: il profilo della Venere degli stracci si deve vedere anche a fascia chiusa.
- **Risultato:** inquadratura della striscia spostata sul contorno destro della testa (`FASCE` in `sito.js`); fascia aperta invariata.
- **Prove:** 13 verifiche `.mjs`; home a 6 formati in locale. Non provati: pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: foto nuova della Venere degli stracci

- **Obiettivo:** richiesta del docente: usare la sua foto, inquadrando la nuca grande come i volti delle altre fasce.
- **Risultato:** `img/home/volti/dopoguerra.webp` rifatta dalla foto fornita (1080 × 1440); punto dell'inquadratura aggiornato in `sito.js`.
- **Prove:** 13 verifiche `.mjs`; home a 6 formati in locale. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** autore e licenza della foto non indicati.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: Picasso, Venere degli stracci, David di Donatello e Dafne

- **Obiettivo:** richiesta del docente: scultura di Picasso e, alla fine, la Venere degli stracci; David di Donatello nel Primo Rinascimento; Dafne nel Barocco.
- **Risultato:** Dafne di Bernini su Barocco e Settecento (tolte da `editoriale.css` le due regole che servivano alla vecchia foto); David di Donatello su Primo Rinascimento (ritaglio dalla copertina di un libro Giunti, senza titolo né marchi); Picasso su Avanguardie; Venere degli stracci su Dopoguerra e oggi (foto della lezione, slide 44, 633 × 337: un po' sgranata), con ombra più alta a fascia chiusa. File: `img/home/volti/`, `sito.js`, `index.html`, `editoriale.css`.
- **Prove:** 13 verifiche `.mjs`; home a 6 formati in locale. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** autore e licenza delle foto di Picasso e di Dafne non indicati; la foto del David viene da una copertina Giunti / Firenze Musei: diritti da verificare.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: altre foto

- **Obiettivo:** richiesta del docente: foto più grande del guerriero con elmo, testa di Rodin, lamassu ingrandito, Brancusi per il Decadentismo.
- **Risultato:** guerriero su Neoclassicismo e Romanticismo; «Il pensiero» di Rodin su Realismo e Impressionismo (fascia scelta da Claude: Rodin è in quella lezione); lamassu ritagliato più stretto (la punta della corona esce dal bordo); testa di Brancusi su Postimpressionismo e Decadentismo (non ha occhi scolpiti: a fascia chiusa si vedono naso e bocca). File: `img/home/volti/`, `sito.js`, `index.html`.
- **Prove:** 13 verifiche `.mjs`; home a 6 formati in locale e online. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** autore e licenza delle fotografie non indicati.
- **Stato:** pubblicato.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Home: sei foto nuove

- **Obiettivo:** richiesta del docente: sostituire le foto di Preistoria, Mesopotamia, Egitto, Etruschi, Romani e Neoclassicismo con quelle fornite da lui.
- **Risultato:** Dama di Brassempouy, toro androcefalo assiro, maschera di Tutankhamon, Apollo di Veio, busto di Caracalla, guerriero con elmo in marmo (opera non indicata) in `img/home/volti/` (816 × 1200); punto dell'occhio aggiornato in `FASCE` di `sito.js`.
- **Prove:** 13 verifiche `.mjs`; home a 6 formati senza titoli tagliati; le sei fasce viste aperte e chiuse. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** autore e licenza delle sei fotografie non indicati dal docente.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 24 dicembre 2026 · Claude Code (Opus 5.6) · Una lezione per ogni fascia della home

- **Obiettivo:** richiesta del docente: dividere le presentazioni, con slide dedicate a Neoclassicismo e Romanticismo e a ogni altra fascia.
- **Risultato:** Ottocento e Novecento diventano cinque lezioni: Neoclassicismo e Romanticismo (42 slide, nuova, dalla presentazione del docente), Realismo e Impressionismo (64), Postimpressionismo e Decadentismo (63, con il Simbolismo che era nel Novecento), Avanguardie (124), Dopoguerra e oggi (72). Ognuna ha copertina, linea del tempo, glossario, carte di ripasso, riassunto e mappa. Ogni fascia apre la sua lezione dall'inizio. Le lezioni del sito passano da 13 a 16.
- **Collegamenti aggiornati:** Atlante (sette opere nuove), operazioni, grandi domande, laboratori, Studio, ricerca, copie senza connessione, registro delle immagini. I vecchi segnalibri passano alla lezione giusta.
- **Traduzioni:** testi, domande e didascalie delle cinque lezioni in tutte le otto lingue (di Claude, non riviste da madrelingua).
- **Errore corretto:** la fascia Neoclassicismo e Romanticismo pubblicata il 23 dicembre apre per sbaglio la slide di Vitruvio (Etruschi e Romani 9).
- **Prove:** 13 verifiche `.mjs`; le 42 slide nuove viste una per una; delle altre quattro lezioni viste le slide nuove o cambiate; tema chiaro e scuro, sole immagini, cinque lingue, home a 6 formati. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Da rivedere dal docente:** testi e domande della lezione nuova. Esclusa la diapositiva 51 dell'originale (cavaliere in armatura): opera non identificata con certezza. Il titolo di Constable «La casa di Willy Lott a Flatford» è probabile, non certo.
- **Limite:** un vecchio indirizzo salvato a mano di una slide con numero ancora esistente (per esempio `novecento/#slide-5`) apre la slide che oggi ha quel numero.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Home a sedici fasce

- **Obiettivo:** richiesta del docente: sedici fasce per periodo, con i titoli indicati da lui.
- **Risultato:** elenco `FASCE` in `sito.js`. Cinque fasce aprono una slide precisa: Neoclassicismo e Romanticismo → Etruschi e Romani 9; Realismo e Impressionismo → Ottocento 11; Postimpressionismo e Decadentismo → Ottocento 60; Avanguardie → Novecento 10; Dopoguerra e oggi → Novecento 127. Foto nuove da immagini delle lezioni: Perseo di Canova, Manet, Basquiat. I titoli delle lezioni non cambiano.
- **Domande nuove (di Claude, da rivedere):** Neoclassicismo, Postimpressionismo, Dopoguerra.
- **Prove:** 13 verifiche `.mjs` OK; 16 fasce a 6 formati senza titoli tagliati; le cinque slide di partenza al tocco. `lim.py` aggiornato ma non eseguito. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** su Neoclassicismo e Romanticismo esiste una sola slide; Simbolismo (Novecento 3-9) resta fuori dal percorso della fascia «Postimpressionismo e Decadentismo».

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Home: foto fino in fondo, nomi dentro le foto

- **Obiettivo:** richiesta del docente: allungare le foto verso il basso, scritte dentro le foto, fascia sotto uguale a quella sopra.
- **Risultato:** foto alte 676 px su 768 (prima 499), ritagliate di nuovo (volto intero, un occhio sempre visibile); nome bianco su un'ombra sfumata nera solo alla base (scelta del docente dopo aver visto l'etichetta piena); fasce sopra e sotto della stessa altezza (`--fascia` in `editoriale.css`). Sul telefono le fasce sono larghe quanto lo schermo. File: `index.html`, `sito.js`, `editoriale.css`, `img/home/volti/`.
- **Prove:** 13 verifiche `.mjs` OK; home a 9 formati, due temi, tocco e tastiera. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo l'approvazione del docente.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Home: un occhio in ogni fascia, nessuna ombra, telefono con fasce orizzontali

- **Obiettivo:** richiesta del docente: titolo in alto migliore, via «Riprendi», occhio visibile a fascia chiusa, via le ombre sfumate, fasce orizzontali sul telefono.
- **Risultato:** 13 foto rifatte in primo piano a tutto riquadro, dalle stesse immagini delle lezioni (Dafne nella posizione reale; fondo grigio dove la foto era scontornata: Egitto, Etruschi). Nome sotto la foto. Anche sul telefono il primo tocco apre la fascia e il secondo la lezione. File: `index.html`, `sito.js`, `editoriale.css`, `img/home/volti/`.
- **Prove:** 13 verifiche `.mjs` OK; home a 9 formati, due temi, tocco e tastiera. Non provati: `lim.py`, pannello reale, Chrome 108/109.
- **Limite:** le foto di Picasso, Dafne e Mesopotamia sono piccole in origine e su uno schermo 4K risultano morbide.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Home: volti più grandi, fasce sottili

- **Obiettivo:** richiesta del docente: immagini tutte più grandi, fasce sopra e sotto più sottili ed essenziali.
- **Risultato:** a 1366 × 768 i volti occupano 690 px su 768 (prima 547). «Riprendi» sta nella testata; la riga delle classi ha solo nome e freccia; «Crediti e fonti» in fondo alla stessa riga (sotto 1100 px resta in «Strumenti»). File: `index.html`, `editoriale.css`, `sito.js`, `sito.css`.
- **Prove:** 13 verifiche `.mjs` OK; home a 8 formati, chiaro e scuro, senza scorrimento sulla LIM, 0 errori JavaScript. Non provati: pannello reale, Chrome 108/109.
- **Stato:** pubblicato dopo la conferma del docente.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Home «Volti nel tempo», «Prova tu» a destra, impaginazione

- **Obiettivo:** pubblicare la home con i 13 volti scelta dal docente; riordinare le slide con piccole correzioni, senza cambiare stile; spostare «Prova tu» fra i comandi a destra.
- **Home:** 13 strisce raggruppate per classe, con volti della stessa grandezza (`img/home/volti/`). Il primo tocco apre la striscia, il secondo la lezione; sul telefono basta un tocco. «Strumenti» e «Cerca» sono nella testata. File: `index.html`, `sito.js`, `editoriale.css`.
- **«Prova tu»:** cerchio arancione con la matita sopra la barra; gli altri comandi non si spostano (`provatu.js`, `lim.css`).
- **Impaginazione (`lim.js`, `lim.css`):** didascalie grigie e allineate al bordo sinistro dell'immagine; nove lingue su una riga; «Fonti» si riduce al simbolo quando coprirebbe il testo; testi fuori posto in Egitto 191–199 e Paleocristiana 7 e 9; comandi visibili sulle slide nere.
- **Corretti anche:** proporzioni sbagliate di due immagini del Cinquecento (16 e 106); modelli 3D di Preistoria (72–83) che coprivano le foto con il testo aperto; tasti della maschera di Tutankhamon sotto la barra (Egitto 35).
- **Prove:** 13 verifiche `.mjs` OK; misurate 1610 slide con il testo aperto a 1366 × 768, segnalazioni restanti riviste a campione; home a 7 formati e da tastiera; tocco di «Prova tu» in 12 lezioni (Gotico non ne ha); prova a campione di arabo e tema scuro. `lim.py` aggiornato alla nuova home ma non eseguito. Non provati: pannello reale, Chrome 108/109.
- **Problemi aperti:** le slide con testi molto lunghi (per esempio Egitto 198) restano fitte.
- **Prossimo passo:** provare home e «Prova tu» sul pannello della classe.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Traduzioni complete e fonti di tutte le immagini

- **Obiettivo:** completare le traduzioni di tutte le presentazioni, didascalie comprese, e indicare le fonti di ogni immagine di ogni slide.
- **Lingue:** testi, didascalie, domande, dettagli, capitoli e attività completi in tutte le 13 lezioni e in tutte le nove lingue. Traduzioni di Claude, non riviste da madrelingua. `traduzioni.mjs` conta anche `tdict.js` e le etichette delle copertine.
- **Fonti:** nuovo registro `dati/immagini/<lezione>.json` (2465 immagini: 7 con autore dichiarato nella didascalia, 2458 di provenienza non documentata), controllo `verifiche/immagini.mjs`, tasto «Fonti» in ogni slide con immagini, elenco per lezione in «Crediti e fonti». Regole in `fonti/LEGGIMI.md`.
- **Decisione del docente:** la slide 45 dei Sumeri resta com'è (voce `ur-funzione` chiusa con data ed esito). Il libro di testo (Unità 2, pp. 14–29) è registrato come fonte; dove il museo dice altro la voce resta aperta.
- **Corretti:** titoli tradotti che uscivano dallo schermo nelle copertine di Sumeri ed Etruschi; testo della copertina che toccava la foto.
- **Prove:** 13 verifiche `.mjs` OK; copertine delle 13 lezioni in 8 lingue senza titoli tagliati a 1366 × 768; schermate a campione. Non eseguiti: `lim.py`, prova sul pannello reale, Chrome 108/109.
- **Problemi aperti:** Wikimedia Commons blocca i programmi che non indicano un contatto (429, «robot policy»): nessuna foto è stata riconosciuta. Le pagine del libro di testo sono visibili nel sito pubblico (voce `libro-pagine`).
- **Prossimo passo:** il docente decide se indicare un contatto a Wikimedia; `--importa` di `immagini.mjs` è pronto per ricevere i risultati. Rilettura delle traduzioni da parte di madrelingua, prima wolof e darija.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Inglese e francese, seconda tappa

- **Obiettivo:** continuare inglese e francese in tutte le presentazioni.
- **Risultato:** completi Arte greca, Gotico, Arte paleocristiana e Barocco (testi, didascalie, domande, dettagli, capitoli, carte, glossari, linee del tempo, schede delle mappe). Con Sumeri ed Etruschi sono 6 lezioni su 13. Traduzioni di Claude, non riviste da madrelingua.
- **`lingue.js`:** traduce anche le didascalie divise «Autore, resto», i grandi titoli delle copertine, «Capitolo N», «Domanda N». `traduzioni.mjs` conta ora anche i testi scritti nel codice delle attività e nelle mappe; ciò che non è testo si segna con «numero|-» (`verifiche/traduzioni-ignora.json`).
- **Corretti:** l'inglese dell'Arte paleocristiana era sparito dal menu con la pubblicazione `6343590`; foto di Sant'Ambrogio coricata (Gotico 14); residui di copia-incolla nel testo sulla Deesis.
- **Prove:** 12 verifiche `.mjs` OK; Playwright 1366 × 768: Gotico e Barocco in inglese, Arte greca in francese, Arte paleocristiana e Barocco in inglese e francese, tutte le slide, 0 errori JS. Non eseguiti: `lim.py`, prova sul pannello reale.
- **Fonti delle immagini:** nessuna nuova immagine documentata. La ricerca di Wikimedia Commons rifiuta quasi tutte le richieste (circa 25 su 2188 riuscite); due candidati da confermare a vista per lo Stendardo di Ur.
- **Ancora da fare:** inglese e francese in Egitto, Etruschi e Romani, Preistoria, Quattrocento, Cinquecento, Ottocento, Novecento; didascalie e attività nelle 6 lingue originali; Gotico nelle 6 lingue; fonti delle foto di tutte le lezioni.

### 23 dicembre 2026 · Claude Code (Opus 5.6) · Revisione del lavoro del 22, lingue comuni, inglese e francese (prima tappa)

- **Obiettivo:** rivedere quanto fatto il 22, correggere i difetti, aggiornare le fonti, tradurre testi e didascalie in tutte le lingue e aggiungere inglese e francese a tutte le presentazioni.
- **Errori miei corretti in `dati/fonti.json`:** il Lamassu AO 19859 era dato per certo dal «palazzo di Sargon II», ma la scheda del Louvre indica la porta n. 3 della città (ora «incerto», voce `lamassu-luogo`); la larghezza della Porta di Ishtar non è per forza un errore della lezione (forse misura una parte sola); il legno dello Stendardo è giustificato; intervalli di slide sbagliati (Torre di Babele, Humbaba, tavolette).
- **Fonti nuove lette:** Staatliche Museen zu Berlin (scavi 1899–1917, mattoni moderni, Nabucodonosor II), British Museum su Google Arts & Culture (tavoletta del Diluvio, rilievi della caccia, maschera di Huwawa), Metropolitan Museum e ISAC di Chicago (oranti), UNESCO (Ur). 10 opere, 8 verificate. Nessuna immagine ancora «documentata».
- **Difetti corretti:** tasto «Fonti» che ridisegnava senza sosta; frecce e telecomando bloccati dopo la chiusura del foglio; Esc; indirizzi `/fonti/#opera`; salvataggio senza connessione interrotto (resta «Riprendi»/«Elimina», niente miscuglio di file vecchi e nuovi, messaggio se lo spazio finisce); Sumeri 46 e 75, il modello 3D copriva il testo (era già online).
- **Lingue:** nuovo `lezioni/comune/lingue.js`, collegato a tutte le 13 lezioni e alle domande. Una sola scelta vale ovunque; didascalie, dettagli, glossari e mappe si traducono nella pagina. Sumeri ed Etruschi completi in inglese e francese (testi, didascalie, domande, dettagli, capitoli). Traduzioni fatte da Claude, non riviste da madrelingua.
- **Prove:** tutte le `.mjs` OK, compresa la nuova `traduzioni.mjs`; Playwright 1366 × 768: 85 + 38 slide in inglese e francese, campione delle altre 11 lezioni nelle lingue esistenti, 0 errori JS. Non eseguiti: `lim.py`, prova sul pannello reale.
- **Ancora da fare:** inglese e francese nelle altre 11 lezioni (paleocristiana ha già l'inglese); didascalie e dettagli nelle 6 lingue originali; Gotico in tutte le lingue; provenienza delle foto (Wikimedia Commons sovraccarico il 23/12).

### 22 dicembre 2026 · Claude Code · Crediti e fonti: struttura generale e caso pilota Mesopotamia

- **Obiettivo:** sistema centrale per fonti e provenienza di immagini e informazioni; pagina «Crediti e fonti»; pannello nelle schede; rubrica «Le cose stanno proprio così?»; registro interno dei contenuti da verificare. Solo la lezione Mesopotamia (`sumeri`), senza analizzare le altre slide.
- **File nuovi:** `dati/fonti.json` (fonti, opere, immagini, rubrica, `daVerificare`); `fonti/fonti.js` e `fonti.css` (componente comune); `fonti/index.html` + `pagina.js` (Crediti e fonti); `fonti/registro.html` + `registro.js` (solo docente, noindex); `fonti/LEGGIMI.md` (regole); `verifiche/fonti.mjs`.
- **Modificati:** `museo.js` carica `fonti.js` (tasto «Fonti» in basso a sinistra solo nelle slide di opere documentate; si ritira con gli altri comandi, nascosto in Solo opera, zoom e indice); `atlante/atlante.js` e `index.html` (pannello «Fonti e crediti» nella scheda; per le opere non documentate mostra i campi del catalogo come «non ancora verificati»); link «Crediti e fonti» nella barra strumenti (`sito.js` e 11 pagine) e nel piè di pagina (home, classi, 404); `atlante/gestione.html` collega il registro; `dati/catalogo.json` (Stendardo di Ur e Porta di Ishtar allineati ai dati verificati); `verifiche/offline.mjs` (include fonti); `_headers`; `CLAUDE.md`, `PROGETTO.md`; versioni, elenchi offline e ricerca rigenerati.
- **Fonti lette davvero il 22/12/2026:** British Museum su Google Arts & Culture (Stendardo di Ur; la pagina del British Museum dà accesso negato ai programmi: da aprire a mano), Staatliche Museen zu Berlin (Porta di Ishtar su Google Arts & Culture, capolavori, notizia sulla riapertura del Pergamonmuseum il 4/6/2027), Louvre (Lamassu AO 19859 e sala di Sargon II), Kunsthistorisches Museum (Torre di Babele, GG 1026). 4 opere verificate con rubrica; 5 opere con dati «dalla lezione» (Ziqqurat di Ur, oranti, caccia ai leoni, tavolette di Gilgamesh, maschera di Humbaba). Nessuna immagine ha provenienza documentata (0 su 11).
- **Registro (16 voci scritte, 2 priorità alta):** slide 45 presenta come certo l'uso dello Stendardo su un'asta, ma per il museo la funzione è sconosciuta; didascalia della Porta di Ishtar con larghezza 15,70 m contro 26,41 m del museo. Altre: materiali dello Stendardo, mattoni «originali» della Porta, Nabucodonosor e scavi non confermati, alabastro del Lamassu, sette ingressi, credito del modello 3D senza collegamento, «olio» e Colosseo nella Torre di Babele, quattro livelli e nome della ziqqurat, date della caccia ai leoni, infografica della slide 58, file di licenza di Jost mancante. Le slide non sono state modificate.
- **Prove:** tutte le `.mjs` OK (nuova `fonti.mjs` compresa); Playwright 1366 × 768 col tocco: tasto e foglio sulle slide 45, 58, 75, assente sulla 2 e nelle altre 12 lezioni (0 errori JS); pannello nell'Atlante (Stendardo e Nebamun); pagina e registro; temi chiaro e scuro; axe-core 0 violazioni su Crediti e fonti, registro, Atlante e Sumeri; home ancora senza scorrimento. Non eseguiti: `lim.py`, prova sul pannello reale.
- **Stato:** pubblicato col commit `1c1c069` (deploy `6b2afda3de1e90bb3cc49341`). Elenco dei punti irrisolti per il docente in un documento Claude Docs «LezioniArte: cose ancora da risolvere» (fuori dal repository).
- **Prossimo passo:** il docente decide sulle voci ad alta priorità (correggere le slide 45 e 57) e indica, se le conosce, l'origine delle foto; poi documentare la lezione successiva.

### 22 dicembre 2026 · Claude Code · Revisione tecnica: Etruschi e Romani, tappa 3 (senza connessione), tappa 4 (accessibilità)

- **Etruschi e Romani:** `tdict.js` (1 MB, lingue) si scarica solo scegliendo una lingua diversa dall'italiano; `comune/geo.js` e `geo-hi.js` (1,3 MB) alla prima mappa («Carico la mappa…», senza rete «Mappa non disponibile senza connessione»); `tr.js` non si carica più (app.js lo riallineava soltanto, senza leggerlo; il file resta). Tag `<script type="text/plain" data-dopo>` + `caricaDopo()` in `widgets.js`. Apertura da 4,6 a 1,96 MB. 8 mappe identiche alla versione online (confronto dei tracciati), ingrandimento, spagnolo, arabo salvato all'avvio: OK.
- **Tappa 3:** nuovi `sw.js`, `offline/index.html`, `offline.js`, `offline.css`; link «Senza connessione» nelle barre strumenti; `_headers` (sw.js `no-cache`). Salva/Aggiorna/Riprendi/Elimina per lezione, avanzamento, spazio occupato, versione nuova segnalata. Service worker prudente: rete prima; copia solo se la rete manca, dà 5xx o tarda oltre 6 s (poi per 30 s copia subito); pagina non salvata senza rete → /offline/ con avviso. Elenchi `dati/offline/` rigenerati (mancavano `museo.js` e `percorso.js`).
- **Prove tappa 3** (server locale che simula rete assente o lenta): salvataggio Etruschi 8,8 MB in 1,1 s, Etruschi e Romani 36 MB in 4,8 s; senza rete entrambe si aprono (mappe e spagnolo compresi), 0 errori; lezione non salvata e home → pagina con avviso; rete lenta (10 s per file): da 42 s a 1,2 s.
- **Tappa 4** (axe-core 4.14, WCAG 2.1 AA, 18 pagine × 2 temi, più 12 Tab per pagina): corretti contrasto dei pulsanti arancioni nel tema scuro (testo `var(--paper)`: Trova, Prepara, Senza connessione, Paleocristiano), didascalia di Solo opera (`lim.css`), Indice di Etruschi e Romani, link nei Sumeri, colore #247080 → #1f6170 in Mappa delle opere; etichette coerenti col testo visibile (schede classe in `sito.js`, gruppi dell'Atlante, pagine del libro in `comandi.js` e `app.js` di Preistoria, Arte greca, Paleocristiano); tasti ≥ 34 px (Mappa delle opere, video dei Sumeri, libro di Etruschi e Romani, punti della mappa del Paleocristiano). Dopo: 0 violazioni axe; focus visibile ovunque (unica eccezione un iframe di mappa); testi sotto 13 px solo indicazioni del docente.
- **Verifiche:** tutte le `.mjs` OK (anche `offline.mjs`, ora nell'elenco di CLAUDE.md); 13 lezioni aperte e scorse senza errori JS. Non eseguiti: `lim.py`, prova sul pannello reale.
- **Stato:** pubblicato col commit `1fd98ed`.
- **Prossimo passo:** provare sul pannello «Salva» di una lezione e l'apertura con il Wi-Fi spento.

### 22 dicembre 2026 · Claude Code · Pubblicazione

- **Obiettivo:** pubblicare su richiesta del docente.
- **Prima:** `git pull` (nulla di nuovo), verifiche `.mjs` tutte OK; `offline.mjs` segnalava 4 elenchi superati, rigenerati con `--aggiorna`; `git diff --check` solo fine riga CRLF di `lettore.js`. Nessun dato personale nei file nuovi.
- **Risultato:** commit `8f410bb` su `main`, deploy Netlify `6b2acc2add6d0951f7772f15` pronto; controlli online nella sezione sopra.
- **Prossimo passo:** Etruschi e Romani più leggera all'apertura, poi tappa 3 (offline e rete).

### 22 dicembre 2026 · Claude Code · Revisione tecnica, tappa 2: immagini e 3D

- **Obiettivo:** riprendere la tappa 2 (foto di riserva per i modelli 3D, `nebamun.jpg`, miniature, dispositivo lento).
- **Trovato:** una sessione precedente aveva già scritto, senza annotarlo, il ripiego 3D in `lezioni/comune/lettore.js` e `lim.css` (foto con «Riprova» se il modello non si carica, se WebGL manca o se resta fermo su «Carico…» per 20 s; smontaggio dopo 10 s) e in `viewer3d.js` di Preistoria ed Egitto (risoluzione 1,5x sui dispositivi con poca memoria, niente rotazione automatica con movimento ridotto). Conservato e verificato.
- **Modifiche di questa sessione:** la foto di ripiego ora sta nello spazio che la lezione riserva al modello (prima copriva tutta la slide e finiva sotto le altre immagini, es. Preistoria 83); messaggio e tasti del visore nascosti sotto la foto; `preistoria/app.js` annota anche `data-gw` (spazio libero reale, senza l'allargamento `mrw`); in `preistoria/data.js` campo `poster` per Makapansgat (`mk_sasso`), Brassempouy (`br8`) e Uomo leone (`lm5`), perché la prima foto della slide era la valle, una ricostruzione o la grotta. Versioni aggiornate.
- **Non modificato:** `approfondimenti/nebamun.jpg` resta JPG: `verifiche/unita.mjs` ne blocca l'impronta (foto verificata per la scala). Miniature: nessuna pagina le scarica all'apertura; Mappa delle opere, Laboratori, Domande e Operazioni ne scaricano 12–38 visibili, al massimo 1,4 MB.
- **Prove:** `modelli3d.cjs` su Preistoria (5 slide), Egitto (35) e Paleocristiano (29) nei modi senza rete, senza modello, senza WebGL e modello bloccato: foto corretta, 0 contesti WebGL dopo l'uscita, 0 errori JS; schermate a 1366 × 768 controllate (Preistoria 72, 77, 83; Egitto 35). Dispositivo lento simulato (CPU 4x, ~4 Mbit/s, 150 ms) su 10 lezioni: copertina in 1,6–7,6 s (la più lenta Etruschi e Romani, 4,6 MB all'apertura), slide successive pronte in 0,1–1,3 s. Verifiche `.mjs` tutte OK. Non eseguiti: `lim.py` (Playwright Python non installato), tema scuro del ripiego, prova sul pannello reale.
- **Stato:** pubblicato col commit `8f410bb`.
- **Prossimo passo:** alleggerire l'apertura di Etruschi e Romani, che carica subito `tdict.js` (1 MB, traduzioni), `comune/geo.js` (1 MB), `tr.js` (384 KB) e `geo-hi.js` (335 KB); poi tappa 3 (offline e rete).

### 22 dicembre 2026 · Claude Code · Revisione tecnica, tappa 1: misure di riferimento

- **Obiettivo:** prima delle quattro tappe della revisione (1 misure e immagini, 2 immagini e 3D, 3 offline e rete, 4 accessibilità). Solo misure, nessuna modifica al sito.
- **File:** nuovi `verifiche/prestazioni/giro.cjs` (apre ogni lezione a 1366 × 768 col tocco e la scorre tutta) e `modelli3d.cjs` (apre le slide 3D, esce, conta i contesti WebGL). Richiedono `playwright-core` installato a parte; Playwright Python non è installato su questo PC, quindi `verifiche/lim.py` non si può eseguire.
- **Apertura delle lezioni (prima della revisione):** 0,6–4,6 MB e 21–33 richieste; immagini delle altre slide in `loading="lazy"`; heap JS 2–5 MB; 0 immagini senza `alt`; 0 errori JS.
- **Giro completo:** 5,5 MB (Etruschi) – 73 MB (Cinquecento, 237 slide); heap finale 1–11 MB; immagini decodificate a fine giro 1–46 Mpx: le immagini lasciate indietro vengono rilasciate.
- **3D:** Preistoria (slide 72, 75, 77, 80, 83) ed Egitto (35): il modello si scarica solo sulla sua slide, al massimo 2 contesti WebGL vivi, 0 dopo 8 s dall'uscita. Etruschi e Romani: la volta a crociera ferma l'animazione all'uscita. Sumeri `glb.js` (11,6 MB) e Paleocristiano (iframe) si caricano solo sulla slide. **Manca un'immagine alternativa:** senza rete compare solo «Visore 3D non disponibile.» o «Non riesco a caricare il modello 3D.».
- **Immagini:** 3619 WebP (306 MB in tutto, miniature escluse); nessuna oltre 2560 px, 3541 entro 1920 px; la più pesante 696 KB. 86 hanno compressione debole (> 3 bit per pixel): lasciate invariate per non perdere qualità. Unico JPG pesante: `approfondimenti/nebamun.jpg` (1,6 MB). I file più grossi sono video (69 MB) e modelli `.glb` (24,5 MB).
- **Stato:** solo locale, nessun commit.
- **Prossimo passo:** tappa 2: immagine di riserva per i modelli 3D, `nebamun.jpg`, miniature dell'indice caricate troppo presto, prove su un dispositivo lento simulato.

### 22 dicembre 2026 · Claude Code · Trova un laboratorio

- **Obiettivo:** strumento del docente per scegliere un laboratorio secondo le condizioni reali della classe (tempo 10/20/30/50/100 minuti, materiali, tablet, internet, classe agitata, italiano L2, supplenza, aperto, silenzio, coppie, collettiva, mostra), combinabili.
- **File:** nuovi `laboratori/trova.html`, `trova.js`, `trova.css`; link «Trova un laboratorio» nella pagina Laboratori (solo docente) in `catalogo.js`/`catalogo.css`; campo facoltativo `condizioni` documentato in `laboratori.js`; `verifiche/laboratori.mjs` controlla `condizioni` e gli SVG con attributi ripetuti; `CLAUDE.md`; versioni e ricerca aggiornate.
- **Logica:** solo il catalogo reale, nessun servizio esterno. Ogni condizione è «sì» (dati: tempo, materiali, modalità, lavoro, oppure `condizioni`), «forse» con il motivo (deduzione dichiarata), «non indicato» o «no». Risultati in tre gruppi: Adatti, Probabili, e un elenco chiuso «da controllare». Ogni risultato: miniatura, durata, materiali, classe consigliata, collegamento diretto (app, slide o consegna), Scheda, Proietta. Senza risultati: suggerimenti cliccabili (durata più lunga, togli una condizione, tutte le classi) con il numero di risultati. Filtri nell'indirizzo (`?min=&f=&classe=`).
- **Correzione:** `laboratori/anteprime/seconde-catena-di-carta.svg` aveva un attributo ripetuto e non si vedeva (anche online, nella pagina Laboratori): tolto il doppione.
- **Dati scoperti:** 60 laboratori su 72 non indicano la durata e 51 non dicono se il lavoro è individuale, a coppie o di gruppo: per ora restano «da controllare».
- **Prove:** Playwright: 17 condizioni, combinazioni (50 min = 12 adatti; 10 min + senza internet = nessuno, con suggerimento che porta a 11 adatti), indirizzo, collegamento diretto all'app, Studente escluso, tema scuro, telefono con tocco, tasti ≥ 34 px; 0 errori JS. Verifiche `.mjs` tutte OK.
- **Stato:** solo locale, nessun commit.
- **Prossimo passo:** completare in `laboratori.js` durata e tipo di lavoro delle app (dal docente); pubblicare solo su richiesta.

### 22 dicembre 2026 · Claude Code · Le grandi domande

- **Obiettivo:** nuova sezione che attraversa epoche e culture a partire da 12 domande (Perché costruiamo monumenti? … Che cosa resta di noi?), con le immagini prima delle spiegazioni.
- **File:** nuovi `domande/index.html`, `domande/domande.js`, `domande/domande.css`, `dati/domande.js`, `verifiche/domande.mjs`; link «Grandi domande» nella barra strumenti di `sito.js` e delle pagine con barra fissa; `CLAUDE.md`; versioni e indice della ricerca aggiornati.
- **Contenuti:** tre percorsi completi con opere già nel sito: «Perché costruiamo monumenti?» (11 tappe, 5 epoche), «Come si rappresenta il potere?» (12 tappe), «Come si rappresenta qualcuno che non c'è più?» (12 tappe, 6 epoche). Ogni tappa cita una frase della slide (controllata), con 3 confronti verso «Confronta opere», laboratori e 4 spunti aperti per percorso. Le altre 9 domande sono predisposte (`stato: "in-preparazione"`, con le lezioni da cui partire). 6 collegamenti interpretativi e tutti i testi nuovi (frasi d'ingresso, guide dei confronti, spunti) sono raccolti in `#da-verificare` (solo docente).
- **Criteri:** nessuna risposta unica; spunti sulle opere, mai sulla vita privata (la verifica rifiuta forme in seconda persona); opere religiose presentate come testimonianze delle culture.
- **Navigazione:** griglia (12 domande visibili a 1366 × 768), percorso con immagini grandi e testi piccoli, «Guarda il percorso» a tutto schermo (frecce, dito, Esc, tasto T per la frase, schermata finale con gli spunti).
- **Prove:** Playwright: griglia, tre percorsi con tutte le immagini, visione con tastiera/tocco/scorrimento, link alla slide (Sumeri 45), Confronta opere, Da verificare, modalità Studente senza note, tema scuro, telefono 390 px senza scorrimento orizzontale, tasti di 48 px; 0 errori JS. Verifiche `.mjs` tutte OK. `git diff --check` segnala solo i ritorni a capo CRLF già usati in `lettore.js` e `lim.css`.
- **Stato:** solo locale, nessun commit.
- **Problemi aperti:** domande non ancora nella ricerca del sito; `lim.py` intermittente (vedi voce precedente).
- **Prossimo passo:** il docente rilegge `/domande/#da-verificare` e indica come completare le altre 9 domande; pubblicare solo su richiesta.

### 22 dicembre 2026 · Claude Code · Atlante delle operazioni artistiche

- **Obiettivo:** nuova sezione, complementare all'Atlante del tempo, che esplora la storia dell'arte attraverso 16 verbi (ingrandire … sottrarre).
- **File:** nuovi `atlante/operazioni.html`, `atlante/operazioni.js`, `atlante/operazioni.css`, `dati/operazioni.js`, `verifiche/operazioni.mjs`; link «Operazioni» nella barra strumenti di `sito.js` e delle pagine con barra fissa (approfondimenti, atlante, mappa delle opere, gestione, laboratori, prepara, studio); `CLAUDE.md`; versioni aggiornate.
- **Contenuti:** 89 esempi scelti a mano da slide esistenti; ognuno cita una frase della slide (controllata dalla verifica). 25 associazioni interpretative marcate `verifica` e raccolte in `#da-verificare` (solo docente), con le operazioni povere di esempi (Cancellare, Cucire, Isolare, Raccogliere…) e le 32 frasi redazionali (spiegazioni e domande aperte, generali, senza date né attribuzioni). Opere di riferimento dal catalogo, epoca dalla lezione (o campo `epoca` per Koons, Rondinone, Lascaux IV), classe da `dati/lezioni.js`, materiale dalle parole del testo/didascalie o dal catalogo, confronti fra esempi sicuri di epoche diverse con link a «Confronta opere», laboratori collegati per consegna o operazione.
- **Navigazione:** griglia di immagini e verbi (16 in due righe a 1366 × 768), filtri epoca/materiale/classe nell'indirizzo, scheda per verbo con precedente/successivo.
- **Prove:** Playwright: 16 schede, filtri, link alle slide (Novecento 96), Confronta opere, opere dal catalogo, vista Studente senza note, tema scuro, telefono 390 px, nessun nome che sborda a 1100/1366/1920; 0 errori JS. Verifiche `.mjs` OK. `lim.py`: esecuzioni alterne (TOTAL 2, poi 1, poi 0): fallisce in modo intermittente `t.url.endswith('4')` su lezioni diverse; 96 ripetizioni mirate, con e senza museo.js, tutte corrette.
- **Stato:** solo locale, nessun commit.
- **Problemi aperti:** le operazioni non sono ancora nella ricerca del sito; `lim.py` intermittente da indagare (attesa di 750 ms dopo i clic).
- **Prossimo passo:** il docente rilegge `#da-verificare`; pubblicare solo su richiesta.

### 22 dicembre 2026 · Claude Code · Prepara lezione (lezioni personalizzate)

- **Obiettivo:** strumento del docente per comporre lezioni con le slide del sito, senza toccare le presentazioni originali e senza backend.
- **File:** nuova cartella `prepara/` (`index.html`, `prepara.js`, `prepara.css`); nuovo `lezioni/comune/percorso.js`; `lezioni/comune/museo.js` (carica percorso.js solo con `?percorso=`, niente «Riprendi» in quel caso); `sito.js` (link «Prepara lezione» nella barra strumenti, nascosto in modalità Studente); `CLAUDE.md`; versioni aggiornate.
- **Funzioni:** scelta di slide da tutte le 13 presentazioni (filtro per capitolo e testo, «aggiungi tutto il capitolo»), laboratori del catalogo, riordino con maniglia (dito, mouse, frecce da tastiera) o ↑ ↓, nascondi/mostra, appunti personali, nome, duplica, elimina con conferma, esporta (tutte o una) e importa in `.json` senza doppioni. Percorso breve da 10/30/50 minuti configurabile (lezione, capitoli, ritmo in minuti per slide, laboratorio in chiusura): apertura con la prima slide, prima slide di ogni capitolo, poi opere del catalogo e slide con spiegazione, ordine originale. «Adatta alla durata» nasconde le slide in eccesso senza toglierle. Salvataggio in localStorage `arte-mie-lezioni` con verifica, copia precedente in `arte-mie-lezioni-prec`, `navigator.storage.persist()`, promemoria se non esportato.
- **Presentazione:** «Presenta» apre la presentazione originale con `?percorso=<id>&passo=<k>`; avanti/indietro seguono il percorso (anche fra presentazioni diverse), le slide nascoste si saltano, indice libero con «Torna al percorso», appunti solo a richiesta, laboratori a tutta finestra, avviso di fine. Le lezioni aperte normalmente non cambiano.
- **Prove:** Playwright (1366 × 768, tema scuro, telefono con trascinamento al tocco): creazione 30 min Egitto (20 slide, tutte le aperture di capitolo), adatta a 10 min (6 visibili, nessuna tolta), aggiunta slide Sumeri e laboratorio, riordino con pulsanti/trascinamento/tastiera, appunti, duplica, esporta, elimina, importa, presentazione Egitto → laboratorio → Sumeri 12 → fine, lezione normale invariata, modalità Studente esclusa; 0 errori JS. Verifiche `.mjs` OK; `lim.py` TOTAL 0 (una prima esecuzione interrotta da un'asserzione, poi due esecuzioni pulite).
- **Stato:** solo locale, nessun commit. Restano locali anche museo, Confronta e modello dei laboratori.
- **Prossimo passo:** provare sulla LIM; pubblicare solo su richiesta.

### 22 dicembre 2026 · Claude Code · Modello di pagina dei laboratori

- **Obiettivo:** pagina riutilizzabile per ogni laboratorio (Prima della lezione, In classe, Dopo la lezione) con pannello «Come lo insegno?» riservato al docente, ispirata all'organizzazione del FLEX Curriculum ma originale.
- **File:** nuovo `laboratori/pagina.js` (modello: sezioni, voci, ripieghi sui dati reali, vista da proiettare, timer); `laboratori/catalogo.js` (scheda con il modello, `#proietta/<id>`, caricamento di `dati/indice.json` e `dati/percorsi.json`); `laboratori/catalogo.css`; `laboratori/index.html`; intestazione di `laboratori/laboratori.js` con i nuovi campi; `studio/studio.js` (link «Scheda completa del laboratorio»); versioni e indice della ricerca aggiornati.
- **Risultato:** le voci senza contenuto non compaiono; nessun testo didattico inventato. Ripieghi reali: domande della slide e domanda guida, parole chiave del Ripasso per chi conosce poco l'italiano, consegna su carta della stessa lezione come alternativa senza tablet, altri laboratori come estensioni, `verifica` come autovalutazione, `nota` come preparazione. «Prima della lezione», «Valutazione» e «Come lo insegno?» sono chiusi, mai in modalità Studente né nella proiezione. Il pannello elenca le voci ancora vuote da scrivere. Partenza: `studio-egitto`.
- **Prove:** Playwright su `studio-egitto`, `prime-nefertari`, `tre-video`, vista Studente, `#proietta` (Esc torna alla scheda), timer avvio/azzeramento, 72 schede senza errori JS, 1366 × 768, telefono in tema scuro; verifiche `.mjs` OK.
- **Stato:** solo locale, nessun commit. Restano locali anche museo e Confronta.
- **Prossimo passo:** il docente compila i campi del modello (obiettivi, difficoltà, insegno…) nei laboratori che usa; pubblicare solo su richiesta.

### 22 dicembre 2026 · Claude Code · «Confronta opere» come strumento di analisi visiva

- **Stato** — Solo locale, nessun commit (insieme alla voce sulle presentazioni).
- **Strumento** — Nuovi `studio/confronto.js` e `studio/confronto.css`; `studio.js` chiama `Confronto.apri` al posto della vecchia funzione. Restano scelta di lezione e immagine (ora con miniature e ricerca in tutte le lezioni), link alla slide, «Nascondi didascalie», schermo intero e zoom indipendente. Aggiunti: affianca, sopra e sotto, sovrapponi con trasparenza, cursore scorrevole, scambio, zoom insieme, «Ripristina zoom», rotella, due dita e trascinamento; annotazioni su un canvas separato (mano libera levigata, linea, freccia, cerchio, punto, 6 colori, 3 spessori, gomma, annulla e ripristina anche con Ctrl+Z/Y, nascondi, cancella tutto), salvate nelle coordinate dell’opera, quindi seguono zoom e scambio; PNG del confronto annotato con didascalie (le immagini di altri siti senza permesso CORS vengono sostituite da un riquadro con avviso); link condivisibile `#confronto/<lezA>/<slideA>/<immA>/<lezB>/<slideB>/<immB>?vista=…&sinc=1&scala=1` (docente: finestra Condividi con QR; studente: Copia link). Il vecchio `#confronto/<lezione>/<slide>/<immagine>` funziona ancora. Confronto del Gotico ora disponibile.
- **Scala reale** — Solo opere con `dimensioni` e nuovo campo `scala` in `dati/catalogo.json` (foto verificata dell’opera intera e porzione verticale occupata): David di Michelangelo (517 cm, `quattrocento/img/i011.webp`, 3–100%) e Venere di Hohle Fels (6 cm, `img/n/hf1c.webp`, 1,6–99,4%). La foto del catalogo per il David (`s083_1`) è un primo piano e non viene usata. `dati/catalogo.js` legge `catalogo.json?v=4`.
- **Miniature** — Create le 847 miniature mancanti (`lezioni/*/img/th/`, WebP, lato lungo 360 px, 13,2 MB) per le immagini di `indice.json`: servono alla scelta del Confronta e agli indici delle lezioni, che prima caricavano l’originale.
- **Verifiche** — `versioni --aggiorna`, `ricerca --aggiorna`, `versioni`, `lettore`, `catalogo`, `lezioni`, `unita`, `laboratori`, `ricerca`. Playwright 1366 × 768 con tocco: viste, scelta con miniature progressive (114 di 201 caricate all’apertura), ricerca «david», zoom indipendente e sincronizzato, pizzico CDP, tutti gli strumenti di disegno, gomma, annulla/ripristina, nascondi, immagine originale invariata, scambio, PNG (450 KB), Condividi, scala 517 : 6 esatta, scala non disponibile per il primo piano e senza dimensioni, telefono 390 px in modalità studente, schermo intero nel tema scuro; nessun errore JavaScript.
- **Problemi aperti** — Prova del docente sulla LIM (disegno col dito, pizzico). Le altre opere dell’Atlante non hanno ancora dimensioni documentate: la scala reale si estende aggiungendo `dimensioni` e `scala` nel catalogo.
- **Prossimo passo** — Controllo del docente; pubblicazione solo su richiesta.

### 22 dicembre 2026 · Claude Code · Presentazioni come visita al museo

- **Stato** — Solo locale, nessun commit.
- **Modulo** — Nuovo `lezioni/comune/museo.js`, caricato dopo `lim.js` in tutte le 13 lezioni; funziona con i due motori (app.js con `#deck` e motore LESSON di Sumeri, Etruschi, Cinquecento). Stile in fondo a `lim.css`. `lettore.js` memorizza l’indirizzo d’apertura (`window.HASH_INIZIALE`); in Sumeri, Etruschi e Cinquecento una riga rende leggibile `zState` dello zoom. Nessuna slide, testo o widget modificato.
- **Funzioni** — «Solo opera» (tasto O e nuova icona a cornice dopo lo schermo intero, prima del cubo): nasconde comandi, didascalie, testo e barra; un tocco mostra «Esci da Solo opera», Esc esce, il testo torna com’era. Comandi che si ritirano dopo 4,5 s senza tocchi e tornano al primo tocco, mouse o tasto (non con indice, ingrandimento, video, iframe o modelli 3D). Zoom: rotella, pizzico a due dita, trascinamento, + − 0 e frecce, tasto «Ripristina» in basso a sinistra; il tocco singolo ingrandisce 2,4× come prima. Tastiera: Inizio/Fine, numero + Invio, I indice, F schermo intero, Backspace torna. Posizione: capitolo accanto al contatore, tacche dei capitoli sulla barra, slide corrente evidenziata nell’indice, intervallo di slide per capitolo, legenda dei tasti in fondo all’indice. Ritorno: «↩ Torna alla slide N» dopo un salto voluto (indice, numero, Inizio/Fine, link); «Riprendi dalla slide N» se si apre la lezione senza numero di slide. Punto salvato per lezione in `arte-vista`, per classe in `arte-vista-<classe>` (studenti `arte-vista-studente-<classe>`), con `VERSIONE_SLIDE`; `arte-pos-*` di `ripresa.js` invariati.
- **Verifiche** — `versioni --aggiorna`, `versioni`, `lettore`, `catalogo`, `lezioni`, `unita`, `laboratori`, `ricerca`, `lim.py` (TOTAL 0). Playwright 1366 × 768 con tocco: oltre 60 controlli superati e nessun errore JavaScript su tutte le 13 lezioni (Egitto, Sumeri, Barocco nel dettaglio; pizzico con due dita via CDP; tema scuro; telefono 390 px; slide 23 del Paleocristiano con modello 3D: comandi non ritirati, cubo sotto «Solo opera»). `git diff --check` segnala solo i fine riga CRLF già presenti in `lim.css` e `lettore.js`.
- **Problemi aperti** — Prova del docente sulla LIM Promethean (pizzico reale, tempi di ritiro dei comandi). L’icona «Solo opera» sposta di mezzo tasto la barra centrata. Nell’indice di Chrome le miniature pigre si caricano con un margine ampio (128 di 184 nell’Egitto dopo l’apertura).
- **Prossimo passo** — Controllo del docente; pubblicazione solo su richiesta.

### 22 dicembre 2026 · Claude Code · Ricerca del sito unificata

- **Stato** — Pubblicato il 22 dicembre 2026 (commit `34ea25e`, deploy `6b2a269fd0f0f0bce8f328b0`) e verificato online.
- **Motore** — Nuovo `ricerca.js` + `ricerca.css` (radice), usato da «Cerca» dello Studio e dall’Atlante. Indice compatto `dati/ricerca.json` (715 KB, si scarica solo alla prima ricerca) generato da `verifiche/ricerca.mjs --aggiorna`: 1610 slide, 111 schede dell’Atlante, 72 laboratori, 218 voci. Accenti, maiuscole, apostrofi, prefissi/plurali, varianti e sinonimi (`dati/voci.js`, nuovo, modificabile) ed errori di battitura (distanza di modifica sul vocabolario del sito, con «Risultati per …»).
- **Risultati** — Per categoria con miniature e link: artisti, opere, movimenti, periodi, civiltà, luoghi, tecniche, operazioni artistiche, laboratori, schede dell’Atlante, slide dedicate (voce nel titolo della slide o del capitolo), citazioni (solo nel testo), altri testi. Ogni voce mostra «Argomento principale» (lezione e intervalli di slide) separato da «Citato in N slide». Prime voci per categoria, il resto si disegna solo con «Mostra tutti»; immagini lazy.
- **Studio** — `#cerca` usa il nuovo motore (stesso indirizzo `#cerca/<lezione>?q=`, filtro per lezione, link per docente e studente come prima) e non scarica più `indice.json`; le altre pagine lo scaricano solo quando servono. Corretto un errore già presente: lettura, ripasso e confronto del Gotico (assente in `percorsi.json`) si fermavano con un errore.
- **Atlante** — Se la ricerca non trova schede, propone i risultati delle altre sezioni e il link a tutti i risultati. Menu Strumenti: «Cerca nelle slide» → «Cerca».
- **Gotico** — Create le miniature `lezioni/gotico/img/th/` (171, lato lungo 360 px) per i risultati della ricerca.
- **Verifiche** — Ricerche Giotto (13 dedicate, 36 citazioni, scheda Atlante), Romanico (17/1), David (15/11, Donatello e Michelangelo), Michelangelo (99/30; Caravaggio come voce separata), prospettiva (3/52 + operazione e laboratorio), Botticelli (15/7); refusi «prospetiva», «giottto», «PERSPETTIVA», «michelangiolo», «botticeli», «hagia sophia», «l’uomo leone». Processore rallentato 6×: 23–111 ms per ricerca. Playwright: indice scaricato una volta, nessun `indice.json` su Cerca, vecchi indirizzi, filtro lezione, Atlante «Botticelli», pagine dello Studio; 0 errori JS. `versioni`, `lettore`, `catalogo`, `unita`, `lezioni`, `laboratori`, `ricerca`.
- **Problemi aperti** — Le voci di `dati/voci.js` e le loro varianti vanno riviste dal docente; ogni modifica a lezioni, Atlante o laboratori richiede `node verifiche/ricerca.mjs --aggiorna` (il controllo lo segnala).
- **Prossimo passo** — Prova del docente sulla LIM; su richiesta commit e push.

### 22 dicembre 2026 · Claude Code · Laboratori: catalogo unico, «Prova tu» e ricerca

- **Stato** — Pubblicato il 22 dicembre 2026 (commit `34ea25e`, deploy `6b2a269fd0f0f0bce8f328b0`) e verificato online.
- **Catalogo** — `laboratori/laboratori.js` è ora il catalogo unico (72 laboratori): 12 consegne analogiche dello Studio (spostate da `dati/percorsi.json`, che non ha più i campi lab/items/task/check), 55 app dei siti prime111 e seconde2 (titoli, sezioni e consegne prese dalle app; anteprime = disegni SVG dei siti in `laboratori/anteprime/`), Humument di Pinocchio, 2 attività dentro le lezioni (Ottocento 91, Novecento 145), Kiki e Bouba e Tre video (invariati). Campi: id, titolo, classe, lezione, slide, opera, scheda (Atlante), operazione, consegna, verifica, tempo, materiali, modalita, lavoro, app, sito, nota, anteprima. Tempo, materiali e lavoro delle app non sono indicati da nessuna parte: lasciati vuoti, la scheda li segnala al docente come «da completare».
- **Collegamenti** — 19 laboratori collegati a lezione e slide (Preistoria 69/72/76/83, Egitto 147 «Il cielo di Nefertari», una consegna per lezione tranne Gotico, Ottocento 91, Novecento 145). Nessun URL inventato; le 10 app senza pagina propria rimandano al sito dei laboratori con una nota.
- **Lezioni** — Nuovo `lezioni/comune/provatu.js` (caricato da `ripresa.js`): tasto «Prova tu» in basso a sinistra nelle slide collegate e voce «Prova tu · N laboratori» nell’indice. Preistoria: il tasto «Lab» esistente si chiama ora «Prova tu» (niente doppioni).
- **Pagina** — Nuova `/laboratori/` (`index.html`, `catalogo.js`, `catalogo.css`): ricerca per testo, classe, lezione, operazione, durata, materiali, modalità; scheda `#id`; app a tutta finestra `#app/id` con «← Lezione, slide N» (parametri `da` e `slide`). Studente: niente Condividi né note per il docente. Menu Strumenti: «Ripassi» e «Laboratori». Pagine delle classi: link al catalogo e «Prova tu · N» nelle lezioni. Studio: legge le consegne dal catalogo.
- **Verifiche** — Nuovo `verifiche/laboratori.mjs` (aggiunto a CLAUDE.md); `versioni --aggiorna`, `versioni`, `lettore`, `catalogo`, `unita`, `lezioni`, `lim.py` (0 errori); Playwright 31 controlli: Egitto 147 → app → ritorno alla slide, Preistoria senza doppioni, consegna analogica del Paleocristiano, filtri, Studio, pagina della prima, tema scuro, studente in browser vuoto a 390 px.
- **Problemi aperti** — Le app dei siti esterni hanno un proprio elenco di classi (1A 1B 1C 1G 2A 2B **2D** 3A 3B 3D) diverso da `dati/sezioni.js`: va allineato nei loro repository. Da completare dal docente: tempo, materiali e lavoro delle app; operazioni artistiche da rivedere.
- **Prossimo passo** — Controllo del docente; poi migliorare la ricerca del sito (richiesta successiva).

### 21 dicembre 2026 · Claude Code · Paleocristiano: San Pietro, nuovo ordine e due modelli 3D

- **Stato** — Pubblicato il 21 dicembre 2026 (commit `7d12244`, deploy `6b29acf692fdd9886a59ee93`) e verificato online.
- **Ordine** — 108 slide (erano 105): 1-21 invariate; 22 «L’antica basilica di San Pietro» (nuovo capitolo); **23 «San Pietro in 3D»**; 24-49 carta dei monumenti, Santa Costanza (3D alla 29), Galla Placidia (erano 22-47); 50-55 Bisanzio e Giustiniano (erano 61-66); 56-82 Santa Sofia con **60 «Santa Sofia in 3D»** (erano 67-92); 83-95 Monaci (erano 48-60); 96-108 (erano 93-105).
- **Modelli 3D** — I due file del docente sono stati rinominati `san-pietro-3d.html` e `santa-sofia-3d.html` (contenuto invariato, nessuna risorsa esterna). Nuovi widget `spietro3d` e `sofia3d` in `widgets.js`: si caricano solo all’apertura della slide, a tutta finestra come gli altri 3D (regola di `lim.css`), con tasto cubo; all’interno si spostano a destra il titolo e i riquadri del modello per non coprire «Prima», «Indice», la colonna dei comandi e il pannello T.
- **File** — `lezioni/arte-paleocristiana/` (`data.js`, `testi.js`, `tr.js`, `domande.js`, `en.js`, `ratios.js`, `widgets.js`, immagini `spietro_1/2` con miniature, i due modelli); `dati/indice.json`, `percorsi.json` ([5,11,25,47,55]), `catalogo.json`, `lezioni.js` (108 slide; `RINUMERATE` elenco di due tabelle, la seconda porta dalla numerazione pubblicata a 105 a quella nuova a 108); `sito.js` (`rinumera` con campo `r`); `lezioni/comune/ripresa.js` (`r: VERSIONE_SLIDE`); `?v=` aggiornati.
- **Verifiche** — `versioni --aggiorna`, `versioni`, `lettore`, `catalogo`, `unita`, `lezioni`, `git diff --check`; Playwright: titoli, capitoli, T, spagnolo, domande, segnalibri rinumerati; slide 23 e 60: modello caricato, canvas attivo, cubo visibile, nessun errore, iframe rimosso uscendo dalla slide, schermate a 1366 con e senza testo. `lim.py` ultimo giro: 0 errori (nei giri precedenti un controllo di tempi instabile a turno in Etruschi, Egitto, Ottocento).
- **Problemi aperti** — Il progresso dello Studio non viene rinumerato; i link `#slide-N` oltre la 21 già condivisi puntano ad altre slide; traduzioni nuove (wolof, darija) da far controllare; modelli 3D (~2 MB l’uno) da provare sulla LIM Promethean (Chrome 108).
- **Prossimo passo** — Prova dei due modelli 3D sulla LIM Promethean.

### 21 dicembre 2026 · Claude Code · Modalità Docente/Studente e «Condividi con la classe»

- **Stato** — Pubblicato il 21 dicembre 2026 (commit `2ace8af`, insieme alle voci precedenti di oggi) e verificato online.
- **Sezioni** — Nuovo `dati/sezioni.js`: elenco unico `SEZIONI` (1A 1B 1C 1G 2A 2B 3A 3B 3D; per aggiungerne una basta scriverla lì) e funzioni comuni `window.ARTE` usate da home, classi, Studio, Approfondimenti, lezioni e laboratori (21 pagine). `sito.js`, `studio.js`, `ripresa.js` e `percorsi.js` non hanno più elenchi propri.
- **Indirizzi** — `?sezione=2B&modo=studente` (oppure `?classe=seconda&modo=studente`) su classi, lezioni (`#slide-N` o `#N`), Studio (`#leggi/id/n`) e laboratori. Il docente può aprire `/seconda/?sezione=2B` per scegliere la sezione.
- **Condividi** — Nuovo `condividi.js` (QR generato in locale, nessun servizio esterno): finestra con sezione, «Che cosa» (slide attuale, inizio, lettura guidata, ripasso, laboratorio), link, QR e «Copia link». Pulsante «Condividi con la classe» nelle schede delle classi, nell’indice di ogni lezione e nello Studio; nascosto agli studenti.
- **Separazione** — La visita da link vale solo per la scheda (`sessionStorage arte-visita`): non tocca `arte-modo`, `arte-pos-*`, `arte-ultima`, `arte-gruppo-*`. Lo studente salva in `arte-studente-<sezione>` e `studio-<sezione>-<id>`. Nascosti agli studenti: segnalibri del docente, «Prepara la lezione», domanda del docente negli Approfondimenti, link «Approfondimento» nell’indice. Non è un sistema di accesso: lo dice anche la finestra.
- **Verifiche** — `versioni --aggiorna`, `versioni`, `lettore`, `catalogo`, `unita`, `lezioni` (nuovi controlli sulle sezioni), `git diff --check`. Browser (Playwright, 64 controlli, anche in un browser vuoto): link e QR letti da OpenCV a 1920, 1366, 1280 e 390 px; copia; segnalibri del docente invariati dopo un link studente nello stesso browser; avanzamento separato 1A/1B; ritorno alla classe da studente; scelta Docente chiude la visita. `lim.py`: 3 prove su 5 senza errori; le altre due si sono fermate una volta sul tocco della chiusura 3D dell’Egitto e una volta su un controllo di tempi degli Etruschi (casuali, già visti in passato).
- **Problemi aperti** — I QR dei link lunghi (versione 6, ~90 caratteri) in rari casi non sono letti da OpenCV a certe scale; da provare con i telefoni della classe. `lim.py` a volte instabile.
- **Prossimo passo** — Prova del docente con un telefono sulla LIM; su richiesta commit e push.

### 21 dicembre 2026 · Claude Code · Copertina degli Etruschi e slide del Paleocristiano

- **Stato** — Solo in locale, niente commit né pubblicazione. Nessuna slide cancellata.
- **Etruschi** — Copertina «GLI ETRUSCHI / PRIMA DI ROMA» (prima «ETRUSCHI / E ROMANI»); titolo della lezione e della slide 1 «Gli Etruschi» nelle 7 lingue (`index.html`, `domande.js`, `dati/indice.json`). Testo della copertina invariato.
- **Paleocristiano** — «Pani e pesci» spostata dalla 47 alla 21, alla fine dei «Simboli nelle catacombe», in `data.js`, `testi.js`, `tr.js` (chiavi rinumerate), `domande.js` e `dati/indice.json`; le slide 21-46 diventano 22-47. «L’imperatore Giustiniano» resta la 66 (presenta l’imperatore prima di Santa Sofia, che lo cita) ma passa al capitolo «Dal 300 all’anno 1000»; l’indice della lezione non mostra più capitoli vuoti (`app.js`). Percorso in `percorsi.json` 22,44 → 23,45.
- **Segnalibri** — `window.RINUMERATE` in `dati/lezioni.js`: i «Riprendi» salvati prima vengono rinumerati una volta da `sito.js`; `ripresa.js` salva ora `r:1` sui nuovi.
- **Verifiche** — `versioni`, `lettore`, `catalogo`, `unita`, `lezioni`, `git diff --check`, `lim.py` (TOTAL 0). Browser: slide 21, 22 e 66 con pannello T, traduzione spagnola e domande della 21, indice della lezione, copertina Etruschi, segnalibro vecchio (30→31) e nuovo (30 invariato), nuovo salvataggio con `r:1`, percorso in Studio; prova completa dei collegamenti (180 controlli, 99 rimandi del catalogo, nessuna risorsa mancante; un falso allarme sulla Preistoria verificato a mano).
- **Problemi aperti** — Il progresso delle letture in Studio (`studio-arte-paleocristiana`) non viene rinumerato.
- **Prossimo passo** — Prova del docente; su richiesta commit e push.

### 21 dicembre 2026 · Claude Code · Organizzazione delle lezioni fra le classi

- **Stato** — Solo in locale, niente commit né pubblicazione. Nessuna slide cancellata, nessun URL cambiato (id e cartelle invariati).
- **Classe principale** — In `dati/lezioni.js` la classe principale coincide con la tappa della linea del tempo: Romani e Paleocristiano → prima, Cinquecento → seconda. Restano visibili anche nella classe dove si usano quest'anno, con l'etichetta «Ripasso · dalla prima/seconda» (`anche: { seconda: "ripasso" }`). Conteggi automatici: «3 lezioni · 2 di ripasso». Il tasto «← Classe» delle lezioni riporta alla classe da cui la lezione è stata aperta (`?gruppo=`, in `ripresa.js`); senza gruppo porta alla classe principale.
- **Titoli e descrizioni** — «Sumeri» → «Mesopotamia» (sottotitolo «Sumeri, Babilonesi, Assiri»; copertina interna invariata). Romani: descrizione corretta (parlava di Etruschi e Bisanzio, che stanno in altre lezioni), sottotitolo «Da Roma a Costantino». Paleocristiano: sottotitolo «Bisanzio e l’alto Medioevo», descrizione con Santa Sofia, San Vitale, Aquisgrana.
- **Separazione** — Etruschi: solo Etruschi (la copertina interna si intitola ancora «Etruschi e Romani»). Romani: `immagini.js` imposta `window.RANGE=[40,113]`, le slide etrusche e paleocristiane del vecchio file restano nascoste, non cancellate. Paleocristiano comprende anche Bizantino e alto Medioevo.
- **Sumeri rinumerato** — La riorganizzazione del commit af0380e aveva lasciato 87 slide in `indice.json` e nella scheda, contro 85 reali, e i rimandi spostati. Rigenerato l'indice del Sumeri da `window.LESSON`; aggiornati con la corrispondenza vecchio → nuovo (verificata sulle immagini) catalogo (ur 47→44, ishtar 60→57, sumeri/babilonesi/assiri/persiani 3→2, scrittura 7→5), percorso (`percorsi.json` 7,9,18,47,72 → 5,32,9,44,69) e approfondimento della Preistoria (`unita.json` slide 86→83). Versioni fisse portate a `catalogo.js?v=3`, `catalogo.json?v=3`, `unita.json?v=2`.
- **Configurazione unica** — In `dati/lezioni.js` campo `indirizzo: "#"` e funzioni `ALTRE_CLASSI`, `RUOLO`, `INDIRIZZO_SLIDE`, usate da `sito.js`, `studio.js`, `dati/catalogo.js` (prima la regola #N/#slide-N era ripetuta). Studio raggruppa le lezioni per classe principale.
- **Verifiche** — Nuovo `verifiche/lezioni.mjs` (classe = tappa della linea, ruoli, indirizzi, tasto di ritorno, numero di slide; `--aggiorna` corregge «N slide», provato). `lim.py` ora confronta anche il totale mostrato da ogni lezione con l'indice. Superati `versioni`, `lettore`, `catalogo`, `unita`, `lezioni`, `git diff --check`, `lim.py` (TOTAL 0). Prova dei collegamenti nel browser: home, classi, Studio, ritorno alla classe di partenza (6 casi), letture del percorso Sumeri, 99 rimandi del catalogo alle slide (titoli Sumeri controllati), confronto Sumeri 83: nessun errore né risorsa mancante.
- **Problemi aperti** — Segnalibri «Riprendi» salvati prima della rinumerazione del Sumeri possono puntare alla slide sbagliata. Copertina interna degli Etruschi «Etruschi e Romani». Nel Paleocristiano slide fuori capitolo (47 «Pani e pesci», 66 «L’imperatore Giustiniano»): non spostate per non cambiare i numeri.
- **Prossimo passo** — Decisione del docente sulle etichette di ripasso e sulla copertina degli Etruschi; su richiesta commit e push.

### 21 dicembre 2026 · Claude Code · Coerenza grafica e navigazione

- **Stato** — Solo in locale, niente commit né pubblicazione. Nessun contenuto didattico modificato.
- **Intestazione unica** — Atlante, Mappa delle opere, Verifica del catalogo, Studio, Approfondimenti e 404 hanno ora l'intestazione della home e delle classi: logo, firma, Prima/Seconda/Terza e tasto tema (40 px, stessa posizione). Sotto, la stessa riga di strumenti della home (Atlante, Mappa delle opere, Cerca nelle slide, Ripassi e laboratori, Confronta opere, Approfondimenti; pagina attiva con `aria-current`). In Studio la riga contiene anche «Modalità». Nella Mappa delle opere Nuvola/Temi/Cronologia sono passati nel contenuto (`.testata`, `#vista`).
- **Tema** — Nuovo `/tema.js` comune (chiave `lez-theme`) caricato da home, classi e sezioni. Tolti i gestori duplicati da `sito.js`, `atlante.js`, `opere.js`, `percorsi.js`. Aggiunto `compat.js` alle sezioni che non lo caricavano.
- **CSS** — Tolte da `atlante.css`, `opere.css`, `studio.css`, `percorsi.css` le regole generiche su `header`, `nav`, `.logo`, `svg` che alteravano l'intestazione. In `sito.css` regole `.top …` più robuste, focus visibile, riga strumenti compatta sotto 680 px. In `editoriale.css` il carattere Jost del corpo resta limitato a home, classi e 404.
- **Testi** — «Kora»/«Percorso Kora» → «Approfondimento» (`sito.js`, `studio.js`, `atlante.js`, `ripresa.js`); intestazione e titolo scheda di Approfondimenti senza «Kora 6» (la nota con la pagina del metodo resta). Terza: «Dal Barocco a oggi». Titoli delle schede nel formato «Titolo · Lezioni di arte» (classi, lezioni, laboratori, app dei Sumeri, Vaso François, mappa della Preistoria); «Etruschi e Romani» → «Etruschi». Le app `app-pareti` e `app-sasso` della Preistoria tengono il titolo, perché lo traducono cercandolo in un dizionario.
- **Verifiche** — `versioni --aggiorna` (262 riferimenti), `lettore`, `catalogo`, `unita`, `git diff --check`, `lim.py` (TOTAL 0). Screenshot di 9-10 pagine a 360 × 640, 390 × 844, 768 × 1024, 1366 × 768, 1920 × 1080 nei due temi: nessuno scorrimento orizzontale, nessun errore JS. Tasto tema provato col tocco su 8 pagine. Selettore della lingua: uno solo per lezione (provato con e senza T); nessun tasto fisso fuori schermo.
- **Problemi aperti** — Il Gotico mostra le 7 lingue ma ha solo l'italiano. In Approfondimenti la scheda «Prima» non è evidenziata. Il secondo «?» nella mappa dei Sumeri è un comando della mappa (lasciato).
- **Prossimo passo** — Controllo del docente sulla LIM; su richiesta commit e push.

### 21 dicembre 2026 · Claude Code · Analisi e mappa del progetto

- **Stato** — Solo in locale. Creato `PROGETTO.md` con architettura, tre famiglie di motore, componenti comuni, convenzioni, chiavi di salvataggio e problemi noti. Nessun file del sito modificato.
- **Verifiche** — Inventario di cartelle, script caricati da ogni lezione, `localStorage`, media e duplicati.
- **Problemi aperti** — Istruzioni di pubblicazione in conflitto (`git push` contro deploy Netlify diretto), errore `byTitle` del Barocco, chiavi della lingua non uniformi, three.js triplicato, `uniforme.js` orfano. Dettagli in `PROGETTO.md` § 7.
- **Prossimo passo** — Attendere le richieste del docente. Leggere `PROGETTO.md` a inizio sessione e aggiornarlo dopo ogni intervento strutturale.

### 21 dicembre 2026 · Claude Code · Nuova lezione «Il Gotico» (seconda)

- **Stato** — Solo in locale, niente commit né pubblicazione. Creata `lezioni/gotico/` dal PowerPoint `GOTICA 2025.pptx.pptx` (177 MB, lasciato nella cartella ma escluso con `*.pptx` in `.gitignore`). Usa il motore del Barocco: `index.html` copiato, `data.js`, `immagini.js`, `ratios.js`, `domande.js` (solo italiano), `tr.js` vuoto, `widgets-lezione.js` (confronto, glossario, carte, riassunto, linea del tempo, con `byTitle` definito). 126 slide in 14 capitoli, 176 immagini WebP (20 MB) con i ritagli del PowerPoint.
- **Contenuti** — Il PowerPoint aveva solo immagini: titoli, testi, didascalie e domande sono nuovi e da rivedere. Escluse le slide vuote (83-85, 110-128, 130-131), il video del telegiornale (90 MB, al suo posto un fotogramma), il link YouTube `SoUHSCXu-aI` e quelli esterni (Google Earth, BnF, articoli).
- **Altri file** — `dati/lezioni.js` (voce «Il Gotico», seconda, linea [1, 0.25]), `_headers` (cache di `lezioni/gotico/img/*`), `dati/indice.json` (voce gotico generata dai dati), `dati/catalogo.json` (schede `saint-denis-coro` e `giotto`), `verifiche/lim.py` (13 lezioni in home). Versioni `?v=` aggiornate.
- **Verifiche** — `versioni`, `lettore`, `catalogo`, `unita`, `git diff --check` e `lim.py` superati (gotico: 0 anomalie). Screenshot Chromium a 1366 × 768 in tema chiaro e scuro, con pannello T, griglie, confronto, linea del tempo, glossario, carte, riassunto, home e pagina della seconda. Collegamenti dalla linea del tempo e dal riassunto verificati.
- **Problemi aperti** — Didascalie incerte: rosoni e portali senza nome, slide 81 (portale, cappella e sala gotici), 93 (croci del XII secolo), 102 (croce sospesa), 74 (statua della Madonnina), progetti per Notre-Dame. Mancano traduzioni e domande nelle altre 6 lingue. Errore preesistente nel Barocco: toccando un punto della linea del tempo compare «byTitle is not defined».
- **Prossimo passo** — Revisione dei testi da parte del docente, poi eventuali traduzioni. Provare sulla LIM e, su richiesta, fare commit e push.

### 20 dicembre 2026 · Codex · Mappa HTML portatile

- **Stato** — Copia autonoma di `LezioniArte-Mappa.html` salvata in Download. Nessuna pubblicazione.
- **Verifiche** — Apertura locale in Chromium senza rete, 37 miniature nelle tre viste, selezione di un tema e apertura della scheda. I collegamenti alle lezioni richiedono Internet.
- **Prossimo passo** — Rigenerare la copia se cambia il catalogo o la mappa del sito.

### 20 dicembre 2026 · Codex · Mappa delle opere

- **Stato** — Solo in locale. In `atlante/index.html` aggiunto il collegamento a `atlante/opere.html`. I file `opere.js` e `opere.css` dispongono 37 opere illustrate per tema, data iniziale o tonalità. Sono disponibili sei temi, schede con domande e collegamenti alle lezioni quando presenti.
- **Verifiche** — Chromium a 1366 × 768 senza scorrimento in tutte le viste, filtro tematico, scheda, navigazione e larghezza 390 px. Verificati catalogo, versioni e apertura dell'anteprima HTML temporanea.
- **Prossimo passo** — Provare sulla LIM. Le associazioni tematiche sono scelte didattiche modificabili in `opere.js`. Per opere nuove aggiungere il relativo ID al gruppo scelto.

### 20 dicembre 2026 · Codex · Passaggio di consegne

- **Stato** — Solo in locale. Creati `AGENTS.md` e `REGISTRO.md`, aggiornato `CLAUDE.md`. Entrambi gli assistenti hanno le stesse istruzioni di aggiornamento del registro.
- **Verifiche** — Controllati i riferimenti tra i tre file, la conservazione delle istruzioni precedenti e la codifica UTF-8.
- **Da verificare** — Alla prossima sessione controllare che l'assistente legga il registro e aggiunga la voce dopo il primo intervento significativo.

### 20 dicembre 2026 · Codex · Comandi delle slide 3D

- **Stato** — Pubblicato. In `lezioni/comune/lim.js` e `lezioni/comune/lim.css` il cubo appare sotto il tasto schermo intero senza spostare gli altri sei comandi. Aggiornati i riferimenti delle lezioni e il test in `verifiche/lim.py`.
- **Verifiche** — In locale a 740 × 360 e 1366 × 768. Online in Chromium a 1366 × 768, passaggio dalla slide 34 alla 35 dell'Egitto e ritorno. Coordinate dei sei comandi invariate.
- **Da verificare** — Uso sulla LIM fisica in aula.

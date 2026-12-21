# LezioniArte · Piano di lavoro

12 dicembre 2026 · Ambiente locale. Nessuna pubblicazione automatica.

## 1. Ricognizione

L’obiettivo è passare dall’immagine a una traccia di vita, distinguendo le prove dalle nostre interpretazioni. Una posizione sulla linea del tempo indica la datazione della testimonianza, della vita o dell’evento. La contemporaneità non dimostra contatti fra culture.

### Inventario prima dell’intervento

| Area | Struttura e comportamento | Attenzioni |
| --- | --- | --- |
| Ingresso | index.html, prima, seconda, terza, sito.js, sito.css, dati/lezioni.js | Quattro intestazioni statiche, tre colori, firma, tema, classi condivise tramite anche. Le posizioni linea sono grafiche, non anni. Mantenere la linea rapida e aggiungere un solo accesso all’Atlante. |
| Lezioni | 12 cartelle più comune. Nove leggono data.js, quattro riusano anche il motore della Preistoria. Sumeri, Etruschi e Cinquecento incorporano window.LESSON. | Le prime usano #slide-N, le altre #N. I Romani riordinano S e applicano RANGE a runtime. Indicizzare la sequenza finale. |
| Comandi | comune contiene compatibilità, ingrandimento, schermo intero, domande, navigazione, mappe e ripresa. Ci sono anche comandi locali, indici, widget e controlli da tastiera. | Conservare ?gruppo, arte-pos-*, arte-ultima, studio-*, arte-modo e lez-theme. Un salto di consultazione non deve spostare la classe. |
| Lingue | domande.js per unità, pannello in sette lingue, testi in tr.js, testi.js, en.js o gruppi interni secondo il motore. | Le lingue dei testi non sono uniformi. Non dedurre la presenza di traduzioni dalla lingua delle domande. |
| Studio | studio/studio.js, dati/indice.json, dati/percorsi.json. Ricerca, lettura, glossario, confronto, zoom, ripassi e stampa, laboratori. | L’indice deriva da un’estrazione nel browser. Lo script LezioniArte-indice.py si trova fuori dal progetto. I numeri di slide possono cambiare. Separare gli identificativi delle opere. |
| Media | 4.883 WebP, 13 MP4, 7 GLB, ulteriori file incorporati, disegni, ricostruzioni e 3D in JS. | Una foto non equivale a un’opera. Le immagini del confronto sono riferimenti, con riusi, dettagli e riproduzioni. Non assegnare licenze in base alla sola disponibilità locale. |
| Geografia e tempo | comune/geo.js, worldmap.js, geo-hi.js, mappe nelle lezioni. TL, TLD, timeline e lives usano formati diversi. | Riutilizzare la proiezione e la base geografica. Separare data, intervallo di attività e data di rinvenimento. |
| Laboratori | laboratori/laboratori.js, due attività locali, siti delle prime e seconde tramite _redirects, terza in iframe esterno. | Dipendenze di rete. Il ridimensionamento ispeziona il DOM interno. Non modificare permessi e proxy in questa fase. |
| Distribuzione | Netlify statico dalla radice, _headers, _redirects, manifest, icone, 404, font locali. | Nessun passaggio di build. Le pagine pubblicate dalla radice non costituiscono un archivio privato. Mantenere materiali riservati fuori dalla radice. |

| Unità | Slide | Riferimenti a immagini in Studio |
| --- | ---: | ---: |
| Preistoria | 107 | 233 |
| Sumeri | 87 | 114 |
| Egitto | 199 | 334 |
| Arte greca | 118 | 211 |
| Etruschi | 38 | 64 |
| I Romani | 79 | 173 |
| Arte paleocristiana | 105 | 154 |
| Quattrocento | 114 | 225 |
| Cinquecento | 237 | 381 |
| Barocco | 91 | 159 |
| Ottocento | 111 | 180 |
| Novecento | 196 | 242 |
| Totale | 1.482 | 2.470 |

Ricognizione strutturale e controlli automatici sui dati. La verifica iconografica e dei diritti dell’intero corpus resta editoriale. Metodo-Kora-6.pdf non individuato nella ricerca locale. Recuperare il documento prima di dichiarare conformità al metodo. Le modifiche locali precedenti, anche non tracciate, costituiscono la base da conservare.

## 2. Catalogo e Atlante

- Creare un catalogo di entità con identificatori permanenti, riferimenti alle slide e ai file originali. Distinguere le opere dai periodi, dalle vite e dagli eventi. Non promuovere automaticamente ogni file a documento storico.
- Rendere controllabili dati mancanti, provenienza e tipo di testimonianza. Consentire navigazione fra Atlante, Studio, confronto e lezione senza cambiare il segnalibro.
- Disegnare sette fasce su un’unica scala lineare esplicita, senza anno zero storico. Usare intervalli e precisione dichiarata. Offrire zoom, spostamento, selezione temporale, mappa, filtri, ricerca, generazioni e schermo intero.
- Verificare che ogni opera collegata sia raggiungibile, che non vi siano identificatori duplicati, che le date a cavallo delle ere conservino la durata e che il sito originario sia utilizzabile. Registrare risultati e limiti in fondo a questo documento.

## Fasi successive da avviare separatamente

3. Progettare le sei rubriche facoltative e tre piloti su Preistoria, Egitto e Grecia. Separare osservazione, fonte, ipotesi e limite. Consentire al docente di scegliere il momento delle domande.
4. Integrare Kora 6 dopo lettura del documento. Introdurre filtri, operazioni trasversali, interfacce docente e studente e verifica del peso nascosto prima di mostrare esempi.
5. Estendere il confronto esistente con strumenti LIM, disegno, livelli e bilingue. Progettare il museo con anonimizzazione e autorizzazioni esplicite prima di qualsiasi acquisizione. Completare gradualmente le sei sezioni Lezioni, Atlante, Laboratori Kora, Museo, Studio e Approfondimenti evitando voci vuote.
6. Verificare tutti i flussi su LIM 1366×768, desktop, tablet e telefono, compresi touch reale, accessibilità, temi, traduzioni, prestazioni, collegamenti esterni e regressioni dei segnalibri.

## Consuntivo della fase 2

### Struttura operativa

- `dati/catalogo.json` contiene 106 entità con identificatori permanenti. Sono 38 opere e siti, 24 vite, 31 periodi e 13 eventi. 96 schede richiamano le 12 lezioni e 10 aggiungono contesti da UNESCO. 51 hanno un punto geografico orientativo. La scelta dei luoghi non implica un confine politico moderno né l’origine dell’immagine.
- `dati/catalogo.js` risolve le relazioni con dati/lezioni.js, normalizza gli anni e genera gli indirizzi. Il percorso `/atlante/#david` resta stabile anche se si aggiorna il numero della slide. Le pagine di lettura cercano i rimandi nel catalogo solo quando servono. La lezione originale resta autonoma.
- `atlante/` offre zoom centrato, trascinamento, puntatore, filtro per area e tipo, ricerca, gruppi di schede, cursore, generazioni e mappa. La scala è lineare e comune a tutte le fasce. Le barre sottili rappresentano le date, le etichette sono controlli. La vista iniziale consente un confronto fra regioni nel periodo 1300–1701. Il selettore Tutto l’atlante estende la scala dal 40000 a.C. all’anno corrente.
- Le 39 miniature sono derivate da immagini locali e occupano in totale circa 106 KiB. I file originali non sono stati modificati. La mappa usa la geometria di `lezioni/comune/geo.js` solo all’apertura. La formula della proiezione riprende worldmap.js. I punti vicini sono selezionabili anche dall’elenco testuale.
- `/atlante/gestione.html` segnala campi mancanti. È un controllo pubblico di sola lettura, privo di dati privati. Il catalogo è modificabile nel file JSON. Gli identificativi vanno conservati anche in caso di correzione di un titolo. Le voci devono avere una fonte esterna o una lezione. Conservare null per dati assenti.
- La struttura ammette titolo, autore o cultura, estremi di datazione, incertezza, tecnica, materiali, dimensioni, conservazione, provenienza, fonte museale, bibliografia, crediti e licenza. Il campo natura distingue documentazione, copia, ricostruzione e tradizione. Inserire esplicitamente eventuali ipotesi, interpretazioni o immagini generate con IA e tenerle distinte dalle fonti documentarie. Non c’è un riconoscimento automatico di provenienza o autenticità.
- Per aggiungere una voce usare un nuovo id breve in minuscolo, tipo opera/artista/evento/periodo, area da 0 a 6 nell’ordine di catalogo.js, inizio e fine interi storici con segno e senza zero. Impostare circa per le stime. Le slide partono da 1 e gli indici delle immagini da 0. Le coordinate seguono l’ordine longitudine, latitudine. Se c’è un file, mantenere il percorso relativo alla lezione, il suo indice in pics e la miniatura. Annotare i casi nei quali la data dell’opera differisce da quella della riproduzione.
- Per le datazioni interne sono stati consultati testi, didascalie, cronologie TL, TLD e window.LESSON. Per le opere esterne o integrate i collegamenti sono nel campo fonte. Fra i riscontri ci sono il [David dell’Accademia](https://www.galleriaaccademiafirenze.it/opere/david/), [Apollo e Dafne](https://www.collezionegalleriaborghese.it/it/opere/apollo-e-dafne), [Moenjodaro](https://whc.unesco.org/en/list/138/), [Nan Madol](https://whc.unesco.org/en/list/1503) e [Teotihuacan](https://whc.unesco.org/en/list/414).

### Come verificare

Dalla radice del progetto eseguire `node verifiche/catalogo.mjs` dopo ogni modifica al catalogo, alle slide o a indice.json. Per vedere il progetto via HTTP, avviare `python -m http.server 8000 --bind 127.0.0.1` nella radice e aprire [l’atlante locale](http://127.0.0.1:8000/atlante/). Fermare il server con Ctrl+C. L’apertura diretta da file non carica i moduli e i dati. I proxy dei laboratori richiedono Netlify.

| Prova locale | Risultato |
| --- | --- |
| Integrità del catalogo, riferimenti, miniature e conversioni temporali | 106 identificatori distinti, sette aree, dodici lezioni. Risoluzione dei riferimenti e apertura dei file immagine controllate. |
| Chromium, larghezze 320, 390, 768 e 1366 px | Nessuno scorrimento orizzontale indesiderato in home, classi, Studio e Atlante. Esaminata anche una schermata a 1366×768. |
| Anno zero, scala, secoli e generazioni | Zero rifiutato, passaggio diretto 1 a.C. → 1 d.C. Confermata la variazione della media da 25 a 20. |
| Zoom e spostamento | Pulsanti, rotella, trascinamento, tastiera e touch simulato. Con il gesto a due dita la finestra è passata da 100 a 50 anni. |
| Mappa, ricerca, filtri, tema, schermo intero | Caricamento locale e sincronizzazione verificati. Provati anno a.C., artista, cultura, luogo, filtri e apertura di un gruppo di controlli. |
| Navigazione | Discobolo, David, Stendardo di Ur e Guernica aprono le slide attese. Verificato il ritorno da Studio al David. Visitare una lezione dall’atlante conserva il punto della 1A in Egitto alla slide 26. |

### Questioni aperte e confini del rilascio

- È una selezione documentata. Le 2.470 occorrenze di immagini nell’indice non sono 2.470 opere autonome. La catalogazione iconografica esaustiva, le verifiche di provenienza, i diritti e la bibliografia sono ancora da completare. Le coordinate sono approssimative e le aree hanno copertura diseguale. I confronti temporali usano gli estremi disponibili, senza inferire rapporti causali.
- Il controllo dei riferimenti rileva immagini mancanti o spostate rispetto a indice.json. Non rileva da solo un testo cambiato nella lezione. Rigenerare e controllare prima l’indice di Studio dopo aggiornamenti dei contenuti. La manutenzione dei dati di catalogo resta editoriale.
- Il collaudo ha usato Chromium locale e simulazione touch. Non comprende LIM fisica, Safari, Firefox, validazione di ogni fonte esterna, prove di rete scolastica, verifica integrale di tutte le traduzioni o collaudo Netlify. Il controllo completo multipiattaforma resta previsto nella fase 6.
- Nessun deploy e nessuna modifica alle lezioni o ai segnalibri preesistenti in questo intervento. Le fasi 3–6 sono sospese.

## Fase 3 · Rubriche e tre unità pilota

Il 12 dicembre 2026 è stato fornito il documento Metodo-Kora-6.pdf dalla cartella Downloads. L’indicazione di assenza nella ricognizione iniziale si riferisce alla sola fase 1. Il PDF rimane fuori dalla radice pubblica. Il lavoro è locale.

### Accesso

Dopo aver avviato il server HTTP locale come sopra, entrare in [Approfondimenti](http://127.0.0.1:8000/approfondimenti/). Accessi alternativi dalla classe prima, dall’indice delle tre lezioni, da Studio e dalla relativa scheda in Atlante. Gli URL aprono una schermata neutra. Non è stato aggiunto un altro comando alla home.

| Unità e pagina del metodo | Tempo | Apertura e confronto |
| --- | ---: | --- |
| [Chauvet](http://127.0.0.1:8000/approfondimenti/#preistoria) · p. 15 | 90 min | Cinque profili mobili, leoni e bisonti, caccia reale a Ninive. Il particolare dei leoni proviene dalla slide 58. L’intero pannello è documentato nella fonte francese. |
| [Nebamun](http://127.0.0.1:8000/approfondimenti/#egitto) · p. 16 | 120 min | Corredo di un oggetto, osservazione della palude prima del contesto, banchetto di Paestum. |
| [Grecia](http://127.0.0.1:8000/approfondimenti/#arte-greca) · p. 17 | 90 min | Tre tracce simulate, marmo, ipotesi e pigmenti. Il confronto con le terracotte Qin usa documenti esterni collegati. |

I testi delle attività adattano il Metodo Kora 6 di Davide Ballario, edizione di lavoro per la sperimentazione 2026–27. I due ingressi riprendono p. 10. Per i primi due percorsi è consigliato partire dal fare. Nel terzo si può iniziare dalla scultura senza mostrare la ricostruzione. L’insegnante può aprire la domanda anche prima, scegliendo se rischia di suggerire la risposta.

### Interazioni e dati

- In ciascuna unità sono facoltative Prima di noi, Le grandi domande, È davvero così?, Connessioni, Nel frattempo nel mondo e Un giorno saremo il passato. Nel percorso di verifica l’ipotesi della classe precede l’idea da esaminare, poi vengono prova, spiegazione, limiti e domanda finale.
- La modalità Studente nasconde le note di preparazione. In modalità Docente la scheda si apre dopo un passaggio esplicito. È una separazione didattica e non un sistema di autenticazione. Il sito rimane statico. Nessun dato sensibile deve essere inserito nei materiali.
- Il cartellino è temporaneo. Le note restano in memoria nella pagina fino a ricaricamento o chiusura. Si può stampare il cartellino o svuotarlo. Nessun invio di risposte. Le matrici sono simulazioni grafiche per la classe.
- Il catalogo è passato da 106 a 109 schede. I nuovi id sono chauvet-leoni, nebamun-palude e kore-peplo. Il file dati/unita.json conserva il percorso e i rinvii alle immagini della lezione. Per aggiungere altri percorsi occorre aggiornare i riferimenti e i test. Dopo un cambio di ordine delle slide ricontrollare anche le immagini secondarie.
- Nuova riproduzione locale di [Nebamun](https://commons.wikimedia.org/wiki/File:Tomb_of_Nebamun.jpg) in pubblico dominio secondo la scheda del file, SHA-1 confrontato con Wikimedia. Fonte del contesto funerario nelle [note del British Museum](https://www.britishmuseum.org/sites/default/files/2025-08/Nebamun_tomb_paintings_teacher_notes.pdf#page=3). Ulteriori riferimenti nelle unità, fra cui il [pannello dei leoni](https://archeologie.culture.gouv.fr/chauvet/fr/les-panneaux-composes), la [Kore del peplo](https://www.theacropolismuseum.gr/en/statue-kore-peplos-kore) e la [guida Chroma](https://www.metmuseum.org/it/exhibitions/chroma/visiting-guide).

### Collaudo e punti aperti

- Eseguiti node verifiche/catalogo.mjs e node verifiche/unita.mjs, controllo sintattico dei file JavaScript e git diff --check. Verificati in Chromium locale entrambi gli ingressi, 18 combinazioni di rubriche e unità, avanzamento della prova, separazione delle note docente, moduli, proiezione, ingrandimento, navigazione da Studio, Atlante e lezioni. Schermi simulati a 1366, 768, 390 e 320 px. Una prima prova mobile riusava lo stesso URL senza azzerare la vista. Ripetuta su indirizzi distinti con esito positivo.
- Stampe A4 in Documenti, esterne al sito. LezioniArte-Kora-Classe.pdf contiene tre serie di consegna, matrice e cartellino. LezioniArte-Kora-Docente.pdf contiene le tre schede di preparazione. Stampare la matrice greca a colori.
- Le date sono indicative. Il dettaglio di Chauvet non data ogni singolo segno. Le fotografie greche del sito non sono attribuite automaticamente alla Kore Acr. 679. Verificare identificazioni, autori e diritti delle immagini pregresse prima di una pubblicazione. Le foto di scavo dei Qin e le guide museali richiedono rete. Non è stata condotta una sperimentazione in classe o una prova su LIM fisica.
- Il lavoro si ferma dopo i tre piloti. Le fasi 4–6 e il deploy restano separati. I laboratori preesistenti e le traduzioni sono stati conservati. Le nuove rubriche sono in italiano.

## 13 dicembre 2026 · Home e viste per la LIM

- La home conserva firma, tre fotografie con titoli sovrapposti, pigmenti di classe, collegamenti rapidi, modalità e ripresa quando disponibile. Titoli in Source Serif 4, comandi in Jost. File locali e licenza del nuovo carattere in fonts. Stili comuni in editoriale.css.
- Le 12 lezioni caricano lezioni/comune/lim.css e lim.js. Solo la scelta tra Immagini e Con testo forma un nuovo gruppo a metà del bordo destro. La scorciatoia T resta attiva. Le fasce di navigazione, le domande, l'indice, il libro quando presente, il tema e lo schermo intero restano nella disposizione consueta.
- Il testo appare a sinistra, sotto le immagini sugli schermi stretti. In Immagini si nascondono i testi e le didascalie della pagina. Restano leggibili le scritte incorporate nelle riproduzioni e gli elementi interattivi. Per 18 slide prive di immagini si usano riferimenti locali della stessa lezione, 15 in Egitto, 2 in Arte greca e 1 in Arte paleocristiana. Controllare la corrispondenza in lim.js se cambia l'ordine delle slide.
- Chromium locale a 1366 × 768. Prova di entrambe le viste, scorciatoia T, avanzamento, ritorno, apertura e chiusura dell'indice e pulsante tema in tutte le lezioni, su slide campione. Verificato il caricamento delle 18 immagini. Prove aggiuntive per le domande e a 320 e 390 px. Corretto il livello del tasto Chiudi sopra l'indice, lo spazio dei pulsanti sui telefoni e il contrasto del monogramma di Cristo. Superati i controlli del catalogo, delle unità, della sintassi JS e git diff --check.
- Anteprima di cinque pagine in Documenti, LezioniArte-Anteprima-LIM.pdf. La schermata della home è di un profilo senza ripresa di classe. Il controllo visivo è a campione, la prova su LIM fisica resta da fare. Nessuna pubblicazione.

### 13 dicembre 2026 · Composizioni delle immagini

- Nuova impaginazione per gruppi da due a sei immagini. Le griglie rispettano la sequenza, allineano foto e didascalie e confrontano lo spazio disponibile per file e colonne. Dei ritratti simili si privilegia la lettura affiancata. Sui telefoni restano le didascalie numerate. Le disposizioni specifiche dei widget e le griglie esplicite delle lezioni restano affidate ai lettori originali.
- I dipinti si vedono interi. Tolto il ritaglio generico del lettore dei Romani. Solo le foto principali della Valle dei Re (Egitto 9) e della casa di Monet (Ottocento 33) possono perdere fino al 10% della larghezza nella griglia. Verificare sempre le due fotografie elencate in lezioni/comune/lim.js in caso di sostituzione. Zoom e file originali restano integri.
- Chromium locale a 1366 × 768. Misurate 432 griglie automatiche senza testo e 430 con testo nei nove percorsi con app.js. Nessuno sconfinamento rilevato nella verifica finale. Per le composizioni speciali o troppo dense rimane disponibile il calcolo originale. Sumeri, Etruschi e Cinquecento sono stati provati a campione. Verificati anche zoom, ridimensionamento a 390 e 768 px, entrambi i temi e ritorno alla larghezza LIM. Controlli JS, catalogo, unità e git diff --check superati.
- Anteprima di sei schermate in Documenti, LezioniArte-Composizioni.pdf. Revisione in locale successiva alla pubblicazione della prima versione LIM. Nessun nuovo deploy.

### 13 dicembre 2026 · Comandi e allineamenti nella composizione

- Nelle 12 lezioni otto icone a destra richiamano Indietro, Avanti, Immagini, Testo, Domande, tema chiaro, tema scuro e schermo intero. I tasti hanno etichette accessibili e suggerimenti al passaggio del mouse. Classe, libro e indice restano in alto. Le immagini usano la larghezza della pagina con margini simmetrici. Mantenuti la tastiera e lo zoom.
- Il testo è trasparente e senza bordi. In base allo spazio e alla lingua compare accanto alle opere, sotto la composizione o come quarta cella. Nei lettori storici restano le prime due soluzioni. Sul telefono si privilegia la lettura sotto le immagini. Allineamento calcolato anche sulle didascalie. Lingue compatte, inversione immediata tra testo e domande.
- Controlli Chromium su tutte le lezioni, classi di esempio a 1366 × 700 e 1366 × 768, ridimensionamento e pieno schermo simulato. Misurati i contenuti italiani di 1.482 slide, usando la misura del solo pannello nelle slide con widget. Ricontrollati i casi con scorrimento. Tra i testi estesi che richiedono ancora lo scorrimento a 1366 × 700 ci sono Arte paleocristiana 70 ed Egitto 191 e 198. Il comportamento può variare con caratteri di sistema, lingua e zoom. Controllo visivo a campione, anche in darija. Restano da provare i comandi su LIM fisica.
- Anteprima locale in Documenti, LezioniArte-LIM-13-dicembre.pdf. Revisione successiva alla pubblicazione Netlify, disponibile solo in locale.

## Stabilità sulla LIM · 15 dicembre 2026

- Le 12 lezioni condividono navigazione, transizioni, gestione dei gesti e calcolo delle composizioni in lezioni/comune/lettore.js. Restano due adattatori per i diversi formati dei contenuti.
- A schermo intero la pagina conserva le dimensioni native. Un tocco sullo spazio vuoto lascia ferma la slide. Le frecce e gli scorrimenti decisi consentono di cambiare pagina.
- Verifiche locali con node verifiche/lettore.mjs e Chromium. Navigazione e testo nelle 12 lezioni, touch simulato e schermo intero in Egitto e Cinquecento. Resta la prova sulla LIM fisica.

## Prestazioni e usabilit? della LIM ? 16 dicembre 2026

Il lettore carica le immagini della slide corrente e delle vicine, attiva i widget alla prima visita e crea le miniature alla prima apertura dell'indice. I due visori Three.js di Preistoria ed Egitto fermano il disegno all'uscita e liberano le risorse dopo otto secondi. Le copertine recuperano i titoli gi? presenti e conservano le proporzioni delle opere.

Per le mappe prive di un comando dedicato, il pulsante di espansione usa lo schermo intero e pu? ripiegare sulla finestra del browser. Le mappe con un proprio ingrandimento conservano i comandi originali. Se un file manca, la navigazione resta disponibile.

### Verifiche locali

- Eseguire node verifiche/versioni.mjs --aggiorna dopo modifiche ai file CSS e JS collegati nell'HTML. Controllare con node verifiche/versioni.mjs prima della pubblicazione. Le risorse dinamiche come tr.js richiedono la rivalidazione. Nessun service worker aggiunto.
- Eseguire node verifiche/lettore.mjs, node verifiche/catalogo.mjs e node verifiche/unita.mjs.
- Eseguire python verifiche/lim.py con Playwright e Chromium. Il test usa un profilo temporaneo isolato e i file locali. Controlla 12 lezioni a otto dimensioni della finestra, comprese due ridotte per simulare lo spazio disponibile con zoom, cinque mappe e il rifiuto della richiesta di schermo intero.
- Percorse separatamente 1.482 slide in modalit? rapida senza errori JavaScript rilevati. Questo controllo non riproduce ogni video o attivit? interattiva.
- Campione di 100 avanzamenti dalla slide 4 in Chromium a 1366 ? 700. Tempo mediano del comando JS, escluso il disegno successivo, da 8,8 a 3,75 ms per Egitto e da 1,75 a 1 ms per Cinquecento. Heap JS dopo la prova invariato rispetto alla prova iniziale, 2,5 e 2,9 MiB. Risultati indicativi. Il caricamento iniziale del documento ? variabile, da 861 a 697 ms per Egitto e da 154 a 306 ms per Cinquecento nelle due misurazioni.
- Restano da verificare la cache su Netlify dopo la pubblicazione, i servizi esterni, lo zoom reale dei browser, dispositivi Android e una lezione completa sulla LIM fisica.

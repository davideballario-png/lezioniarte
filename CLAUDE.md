# LezioniArte

LezioniArte è una piattaforma di storia dell’arte per la scuola secondaria di primo grado. Il docente spiega in piedi a destra della LIM. La classe deve poter osservare le opere anche da lontano. Comunica con il docente in italiano.

## Continuità tra Claude Code e Codex

- All'inizio di ogni sessione leggi `REGISTRO.md` nella radice del progetto. Consulta l'ultima pubblicazione confermata e le voci recenti pertinenti. Confrontale con i file locali e la richiesta attuale del docente.
- Prima di concludere ogni intervento significativo, anche se parziale o bloccato, rileggi il registro e aggiungi una voce in cima alla cronologia. Conserva le voci degli altri collaboratori. Le semplici risposte informative non richiedono una voce.
- Indica data, autore, obiettivo, file o lezioni coinvolte, risultato, prove effettivamente svolte, problemi aperti e prossimo passo utile. Distingui sempre le modifiche locali da quelle pubblicate.
- Solo dopo conferma di Netlify aggiorna anche la sezione «Ultima pubblicazione confermata» con data, ID, URL e risultato dei controlli online. Una richiesta di modifica non autorizza la pubblicazione.
- Mantieni le regole stabili nei file di istruzioni e lo stato del lavoro nel registro. Scrivi in italiano, in modo sintetico. Evita credenziali, dati personali e trascrizioni delle chat. Se non puoi aggiornare il registro, avvisa il docente.

## Riprendere il lavoro

- Parti dalla radice del progetto. Leggi la richiesta corrente e controlla `git status --short` e `git diff` prima di intervenire. Esamina anche i file nuovi pertinenti, che possono essere esclusi dal diff.
- Conserva il lavoro locale, incluse le modifiche di Codex e di altre sessioni. Se un file cambia mentre lavori, rileggilo prima di salvarlo.
- Per una singola lezione limita le modifiche a quella lezione. Per richieste comuni alle presentazioni parti dal lettore condiviso. Mantieni i componenti già funzionanti.
- Consulta `ROADMAP.md` per il contesto. Segui la richiesta attuale del docente per decidere quali interventi eseguire.

## Dove intervenire

- `index.html`, `sito.css`, `sito.js` ed `editoriale.css` gestiscono la home e lo stile del sito. La home è «Volti nel tempo»: sedici fasce con un primo piano ciascuna in `img/home/volti/` (816 × 1200, foto a tutto riquadro, senza sfumature nel file; solo sculture e fotografie, mai dipinti ritagliati). A fascia chiusa si deve sempre vedere un occhio: il suo punto sta in `FASCE` di `sito.js`, con titolo, domanda, lezione e slide di partenza (ogni fascia apre la propria lezione dall’inizio). Il nome sta dentro la foto, bianco, su un’ombra sfumata nera solo alla base (CSS). Le fasce sopra e sotto hanno la stessa altezza. Sul telefono e in verticale le fasce sono orizzontali. Niente «Riprendi» nella home. «Strumenti» apre da destra una tendina del colore dello sfondo che stringe le fasce; la scritta «Strumenti» della barra le fa da titolo ed è allineata alle voci; sotto 1000 px o in verticale scorre sopra le fasce. Home e classi sono la stessa pagina e la stessa striscia di fasce: `prima/`, `seconda/`, `terza/` hanno lo stesso corpo di `index.html` con `data-classe` (se cambi l’uno, cambia tutti e quattro). Le classi si scelgono nella barra in basso, che resta sempre: le fasce delle altre classi escono solo scorrendo di lato, quelle della classe si allargano e si aggiunge «Laboratori»; un secondo tocco sulla classe, o Home, le mostra di nuovo tutte. La barra in alto è sempre uguale: a sinistra un solo tasto Home (la mano arancione e «Lezioni di arte»). La mano è la stessa e sta nello stesso punto in tutte le pagine: `#limHome` nelle lezioni, `body .top .logo` in `editoriale.css` altrove; non deve mai spostarsi né sparire. La sezione sta in basso a destra. I nomi delle fasce non cambiano tra home e classi. Stile in fondo a `editoriale.css` (`.classe`).
- `dati/` contiene i dati delle lezioni, del catalogo, dell’indice e dei percorsi.
- Tutte le pagine interne (Atlante, Studio, Laboratori, Domande, Fonti, Offline, Prepara, 404…) hanno la stessa cornice della home: `<html class="interna">`, stesso `header.top`, tendina «Strumenti» e barra delle classi in basso (`nav.cls`). La costruisce `cornice.js`; l’elenco degli strumenti è uno solo, `STRUMENTI` in `dati/sezioni.js` (home compresa). `VOLTO(id)` dà il volto di una lezione; `.fotonome` in `editoriale.css` è la foto a tutto riquadro col nome bianco. Titoli in Source Serif 4, resto in Jost (`--fut`), angoli vivi, un solo accento (`--och`).
- La scelta della lingua è una sola striscia blu su una riga (fondo di `lezioni/comune/lim.css`), uguale nel testo e nelle domande: non farla andare a capo.
- `studio/confronto.js` e `confronto.css` gestiscono «Confronta opere». La scala reale usa solo le schede di `dati/catalogo.json` con `dimensioni` e `scala`, cioè una foto verificata dell’opera intera e la sua porzione verticale.
- `atlante/operazioni.html` e `operazioni.js` formano l’«Atlante delle operazioni artistiche». I dati sono in `dati/operazioni.js`: ogni esempio cita una frase già presente nella slide e le associazioni dubbie hanno `verifica`. Dopo le modifiche esegui `node verifiche/operazioni.mjs`.
- `domande/` è «Le grandi domande»: percorsi visivi che attraversano epoche e culture. I dati sono in `dati/domande.js`: ogni tappa cita una frase già presente nella slide, gli spunti restano aperti e non chiedono confessioni personali, le opere religiose si presentano come testimonianze culturali. I percorsi in preparazione hanno `stato: "in-preparazione"`. Dopo le modifiche esegui `node verifiche/domande.mjs`.
- `laboratori/fasce/` mostra i laboratori interattivi come fasce, una per laboratorio (blocco in fondo a `sito.js`, stile `.labo` in fondo a `editoriale.css`). Classi e ordine stanno in `dati/fasce-laboratori.js`; titoli, consegne e anteprime restano nel catalogo. I laboratori dei due siti si aprono da `/lab/prime/` e `/lab/seconde/` premendo da soli il riquadro con lo stesso titolo, così restano «Invia» e guida: se cambia un titolo nel sito, cambialo anche nel catalogo.
- `laboratori/trova.html` e `trova.js` sono «Trova un laboratorio», solo per il docente. Usano solo `laboratori/laboratori.js`. Ogni condizione dà sì, forse con un motivo dichiarato, non indicato o no. Non inventare dati: si confermano con `tempo`, `materiali`, `lavoro` o `condizioni`.
- `prepara/` è «Prepara lezione», solo in modalità Docente: lezioni personalizzate salvate in localStorage `arte-mie-lezioni`, con esportazione e importazione. Le presentazioni le seguono tramite `?percorso=` e `lezioni/comune/percorso.js`, caricato da `museo.js`. Le slide originali non cambiano.
- `offline/` è «Lezioni senza connessione»: salva una lezione sul dispositivo (cache `la-lez-<id>`) dagli elenchi `dati/offline/<id>.json`. `sw.js` usa la copia solo se la rete manca, sbaglia o tarda più di 6 s; altrimenti va sempre alla rete. Dopo modifiche a lezioni o file comuni esegui `node verifiche/offline.mjs --aggiorna`. File pesanti caricati solo quando servono: `<script type="text/plain" data-dopo="gruppo">` con `caricaDopo()` (Etruschi e Romani).
- `fonti/` è «Crediti e fonti»: dati in `dati/fonti.json` (opere, fonti consultate, immagini, rubrica «Le cose stanno proprio così?», registro `daVerificare`), componente `fonti/fonti.js` (pannello nell’Atlante, tasto «Fonti» nelle presentazioni tramite `museo.js`), registro interno `fonti/registro.html`. Regole in `fonti/LEGGIMI.md`: non inventare fonti, licenze, date o misure; un dato senza fonte letta resta «dalla lezione». Dopo le modifiche esegui `node verifiche/fonti.mjs`. Il registro di tutte le immagini è in `dati/immagini/<lezione>.json`: se cambi le immagini o le didascalie di una lezione esegui `node verifiche/immagini.mjs --aggiorna`.
- `lezioni/comune/lingue.js` gestisce le lingue di tutte le presentazioni (it, en, fr, es, bn, ary, ar, zh, wo). Le traduzioni nuove stanno in `lezioni/<lezione>/lingue/<lingua>.json`, con il testo italiano esatto come chiave: se cambi una frase italiana, aggiorna anche la chiave. Inglese e francese compaiono solo nelle lezioni che hanno il file. Dopo le modifiche esegui `node verifiche/traduzioni.mjs`; `--elenco` e `--scrivi` servono a completarle.
- In `lezioni/comune/` controlla `lim.css` e `lim.js` per layout e barra laterale, `lettore.js` per navigazione e contenuti interattivi, `ingrandisci.js` per lo schermo intero, `comandi.js` e `domande.js` per i relativi comandi, `museo.js` per Solo opera, comandi che si ritirano, zoom fluido, tastiera, capitoli e ritorno all’ultima slide. `indice.js` trasforma l’indice generato dai motori in righe, una per capitolo (stile in fondo a `lim.css`): la riga chiusa mostra le slide che ci stanno e «+N», quella aperta tutte con i titoli; materiali, tema e tastiera stanno in «Strumenti».
- Ottocento e Novecento sono divisi in cinque lezioni: `neoclassicismo` (Neoclassicismo e Romanticismo), `ottocento` (Realismo e Impressionismo), `postimpressionismo` (Postimpressionismo e Decadentismo), `novecento` (Avanguardie), `dopoguerra` (Dopoguerra e oggi). I vecchi segnalibri e indirizzi si convertono con `RINUMERATE` in `dati/lezioni.js`: non toglierla.
- Deviazioni (slide laterali 2.1, 2.2…, tasto giallo): Sumeri in `LESSON.deviazioni`, Barocco in `window.DEVIAZIONI` di `data.js` (motore `lezioni/preistoria/app.js`); vanno ripetute uguali in `dati/lezioni.js`. Arte paleocristiana segue l’ordine del libro (unità 5, pp. 101-117) e ha dodici deviazioni (`window.DEVIAZIONI` in `data.js`, motore proprio in `app.js`); le carte da girare (`W.carte`, elenchi `PAROLE`, `SIMBOLI`, `INDIZI`) e la Cappella Palatina in tre passi (`W.passi3`) sono in `widgets-lezione.js`; le slide nuove hanno le traduzioni solo in `lingue/`; linea del tempo e pianta della basilica sono `W.tempo` e `W.basilica` con i dati in `data.js`; i modelli di Santa Costanza, Galla Placidia e Cappella Palatina sono fatti in Blender e usano il visore comune `edificio-3d.js` (lo stesso di Santa Sofia): ogni `<nome>-3d.js` descrive viste, etichette, misure e note in `window.EDIFICIO`, i solidi con la luce calcolata sono in `modelli/<nome>.bin` (se cambia il file aumenta `v`), crediti in `img/3d/crediti.txt`. L’Egitto segue l’ordine del libro (unità 2) e ha sette deviazioni (`window.DEVIAZIONI` in `data.js`): animazioni in `widgets-lezione.js` con i testi in `data.js`, mappa in `mappa.js` (luoghi in `window.PL`), illustrazione delle slide di solo testo nel campo `art`, traduzioni in `tr.js` per posizione e in `lingue/`; `fianco` in una slide mette l’animazione da un lato e le immagini in colonna; i modelli Blender (`karnak`, `piramidi`, `cheope`, `altezze`, `nefertari`) sono `<nome>-3d.html` con `modelli/<nome>.*` e il visore dei Sumeri `riquadro-modello.js`. I Romani seguono l’ordine del libro (unità 4, pp. 74-95) e hanno undici deviazioni: in fondo a `data.js` ci sono `PERCORSO` (ordine dei titoli per capitolo, 104 slide con «Entra nel Pantheon» alla 66), `NUOVE`, `RITOCCHI` e `DEVIAZIONI`; le attività (linea del tempo, parole, domus, Colosseo in tre passi, colonna, colori) sono in `widgets-lezione.js`. Il Gioco reale di Ur (Sumeri 24.1) è `lezioni/sumeri/app-gioco-ur.html`, un file unico fornito dal docente; si gioca in italiano. La pianta animata di Torino usa `lezioni/barocco/mappa-torino.js` e `W.growth` in `widgets-lezione.js`. Le slide su Borromini, natura morta, Medusa, Artemisia Gentileschi e Rosalba Carriera (58-60, 62, 63, 72, 111) non seguono il libro. Le altre animazioni del Barocco sono in `widgets-scena.js`; le mappe delle chiese usano `W.worldmap` con `citta: "Torino"|"Roma"` (strade in `piante.js`, OpenStreetMap).
- In `lezioni/<lezione>/` verifica come la singola presentazione carica dati e widget. Alcune lezioni, come i Sumeri, includono codice e dati direttamente in `index.html`. Evita di riformattare interi file con risorse incorporate.

## Criteri grafici e didattici

- Conserva i temi chiaro e scuro, la tipografia e lo stile essenziale di un catalogo d’arte. Sulla LIM la home deve permettere di scegliere le sezioni senza scorrere verso il basso.
- Mantieni le copertine a tutta finestra e il pulsante Home in alto a sinistra. Mostra sempre i dipinti per intero. Puoi ritagliare foto e mappe quando i dettagli utili alla lezione restano visibili.
- Offri due viste per slide. Il tasto T passa dalle sole immagini alle immagini con testo e viceversa. Il testo è un elemento della composizione, senza bordo né sfondo. Allinea immagini, mappe, testo e didascalie entro un rettangolo ideale centrato. Le didascalie sono più piccole della spiegazione.
- Conserva la breve dissolvenza tra slide e il movimento morbido delle immagini quando cambia la disposizione. Rispetta le preferenze di movimento ridotto. Evita scorrimenti e spostamenti inutili.
- Mantieni traduzioni, scritture da destra a sinistra, domande, mappe apribili e richiudibili, rimandi al libro e strumenti interattivi.

## Comandi e modelli 3D

- Sul lato destro mantieni, in ordine, indietro, avanti, testo, domande se disponibili, cambio tema, schermo intero e Solo opera. Usa frecce orizzontali e un solo tasto sole/luna. Mantieni icone piccole, a tratto e semitrasparenti, con aree di tocco comode e focus visibile.
- «Prova tu» è un cerchio arancione con la matita, sopra la barra e allineato con gli altri tasti (`provatu.js`, stile in `lim.css`). Compare solo nelle slide con un laboratorio e non sposta gli altri comandi.
- Il cubo compare soltanto nelle slide 3D, sotto il tasto schermo intero. Rimane fuori dal calcolo dell’altezza della barra centrata. Gli altri tasti devono mantenere le stesse coordinate quando il cubo appare o scompare.
- Lo zoom 3D raggiunge i bordi della finestra anche nella slide normale. Mantieni foto e comandi utilizzabili in sovrimpressione. Nella vista 3D a schermo intero il testo si può nascondere e ripristinare.
- I modelli 3D non hanno sfondo: si vede quello della scheda, resta solo l’ombra. Le pagine dei modelli caricano `lezioni/comune/scheda3d.css` e `scheda3d.js` (tema, caratteri, tasti uguali alla lezione); sopra il disegno 3D usa `--velo`, mai basi del tutto opache.
- Il visore `lezioni/arte-paleocristiana/edificio-3d.js` serve anche Stonehenge (Preistoria), la piramide di Cheope (Egitto) e il Pantheon (Romani): `<nome>-3d.html`, `<nome>-3d.js` con `window.EDIFICIO`, solidi Blender in `modelli/*.bin` (se cambia il file aggiorna `v`), crediti in `img/3d/crediti.txt`. Nelle lezioni il riquadro lo crea `pagina3D()` di `lezioni/comune/pagina3d.js`. Per camminare all’interno le frecce stanno solo in basso a destra. Per la fluidità: un solo programma grafico per tutte le viste, tutto preparato durante il caricamento, qualità ridotta solo mentre l’immagine si muove; Santa Sofia ha lo stesso codice dentro la sua pagina. Le versioni «In origine» sono ricostruzioni e devono dirlo.
- Un elemento con posizione CSS fissa può essere visibile anche se `offsetParent` è nullo. Tienine conto nel caricamento dei modelli.

## Verifiche dalla radice

Dopo modifiche a CSS o JavaScript esegui `node verifiche/versioni.mjs --aggiorna` e controlla i riferimenti aggiornati. Dopo modifiche a lezioni, Atlante, laboratori o `dati/voci.js` esegui `node verifiche/ricerca.mjs --aggiorna`, che ricostruisce l’indice della ricerca. Prima della pubblicazione esegui i controlli pertinenti.

```powershell
node verifiche/versioni.mjs
node verifiche/lettore.mjs
node verifiche/catalogo.mjs
node verifiche/lezioni.mjs
node verifiche/unita.mjs
node verifiche/laboratori.mjs
node verifiche/ricerca.mjs
node verifiche/operazioni.mjs
node verifiche/domande.mjs
node verifiche/offline.mjs
node verifiche/fonti.mjs
node verifiche/immagini.mjs
node verifiche/traduzioni.mjs
git diff --check
python verifiche/lim.py
```

Il test Python richiede Playwright e Chromium. Verifica anche il risultato a 1366 × 768, nei due temi e con i comandi touch. Per i cambiamenti condivisi prova sia una presentazione recente sia una con lettore precedente.

## Pubblicazione

Pubblica su Netlify solo su richiesta esplicita del docente. Il progetto è `lezioniarte`. Il sito è statico e `netlify.toml` indica la radice come cartella pubblica. Prima di pubblicare controlla il progetto collegato con `netlify.cmd status` e verifica quali file saranno inclusi. Dopo la pubblicazione prova sul dominio pubblico la funzione modificata. Riferisci i controlli eseguiti e gli eventuali limiti.

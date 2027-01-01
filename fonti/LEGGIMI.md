# Fonti e crediti

Sistema centrale per documentare da dove vengono le informazioni e le immagini delle lezioni.

- **Dati:** `dati/fonti.json`, l'unico file da modificare.
- **Componente comune:** `fonti/fonti.js` e `fonti.css`.
- **Pagine:** «Crediti e fonti» (`fonti/index.html`) e il registro interno (`fonti/registro.html`, solo per il docente, `noindex`).
- **Controllo:** `node verifiche/fonti.mjs`.

## Dove si vede

- **Presentazioni:** `museo.js` carica `fonti.js`. Nelle slide comprese nell'intervallo `slide` di un'opera compare il tasto «Fonti» in basso a sinistra. Il tasto si ritira con gli altri comandi, si nasconde in Solo opera, con lo zoom e con l'indice. Apre un foglio laterale. Nelle lezioni senza opere documentate non compare nulla.
- **Atlante:** la scheda di un'opera mostra il pannello «Fonti e crediti». Se l'opera manca in `fonti.json`, il pannello mostra i campi già presenti nel catalogo, con lo stato «Dal catalogo, non ancora verificato».
- **Crediti e fonti:** si apre sull’archivio delle immagini; il tasto «Opere e fonti» mostra tutte le opere documentate, le fonti consultate e i crediti di caratteri e programmi. È collegata dalla barra degli strumenti e dal piè di pagina.

## Struttura di `dati/fonti.json`

- `fonti`: identificativo → `ente`, `titolo`, `url` (https), `consultata` (`AAAA-MM-GG` oppure `null` se non ancora letta), `nota`.
- `opere`: una voce per opera, con questi campi:
  - `id`.
  - `catalogo`: id in `dati/catalogo.json`, oppure `null`.
  - `lezione` e `slide`: `[prima, ultima]`. `anche` (facoltativo): altre slide isolate, per esempio `[31]`.
  - `verificata`: data dell'ultima verifica.
  - `dati`: per `titolo`, `autore`, `datazione`, `tecnica`, `materiali`, `dimensioni`, `collocazione` e `provenienza` indica `valore`, `fonti` (elenco di id), `stato` e `nota`.
  - `immagini`: per ciascuna `file`, `slide`, `descrizione`, `provenienza`, `autore`, `url`, `licenza`, `condizioni`, `verificata` e `stato`.
  - `rubrica`: le quattro sezioni di «Le cose stanno proprio così?»:
    - `osservare`: frasi semplici su ciò che si vede.
    - `fonti`: ciò che dicono le fonti.
    - `interpretazioni`: le ipotesi proposte, sempre con la fonte che le attribuisce.
    - `incerto`: ciò che resta da chiarire.
- `daVerificare`: registro interno. Ogni voce ha `id`, `opera`, `lezione`, `slide`, `testo` (la frase della lezione), `problema`, `fonti`, `priorita` (`alta`, `media` o `bassa`) e `aperto`. Il registro aggiunge da solo le lacune: campi senza fonte, immagini non documentate, rubriche mancanti e fonti non consultate.

## Stati

- **Dati:**
  - `verificato`: coincide con una fonte consultata.
  - `incerto`: le fonti non concordano.
  - `discordante`: la lezione dice altro.
  - `dalla-lezione`: c'è un valore ma nessuna fonte.
  - `da-verificare`: manca il valore.
- **Immagini:**
  - `documentata`: richiede provenienza, url, licenza e data.
  - `dichiarata`: c'è un credito, ma senza collegamento alla fonte originale.
  - `non-documentata`.

## Regole

1. Non inventare fonti, licenze, date, misure o bibliografia. Senza una fonte letta davvero, lo stato resta `dalla-lezione` o `da-verificare`.
2. `consultata` è la data in cui la pagina è stata letta davvero. Se una pagina non si apre, scrivi `null` e spiega il motivo in `nota`.
3. Gli stati `verificato`, `incerto` e `discordante` richiedono almeno una fonte consultata. Lo controlla `verifiche/fonti.mjs`.
4. Se la lezione e la fonte non coincidono, non correggere la slide di nascosto. Aggiungi una voce in `daVerificare`: decide il docente.
5. Se l'opera ha una scheda nel catalogo, i campi `tecnica`, `materiali`, `dimensioni` e `conservazione` del catalogo devono coincidere con i dati verificati.
6. Procedi una lezione alla volta. Il caso pilota è la Mesopotamia (`sumeri`). Per una nuova lezione aggiungi le opere della sua slide «Le opere» e poi le altre.
7. Una voce risolta non si cancella: si aggiungono `chiuso` (data) ed `esito` (che cosa è stato deciso e da chi). Il registro non la mostra più.
8. Un libro di testo si cita con `"tipo": "libro di testo"` e `url: null`. Serve a sapere da dove viene una frase; se un museo dice altro, resta la voce in `daVerificare`.
9. Dopo ogni modifica esegui `node verifiche/fonti.mjs`. Se cambi `fonti.js` o `fonti.css`, esegui anche `node verifiche/versioni.mjs --aggiorna` e `node verifiche/offline.mjs --aggiorna`.

## Registro delle immagini

`dati/immagini/<lezione>.json` elenca tutte le immagini di tutte le slide, una riga per immagine: `slide`, `didascalia`, `stato` e, quando ci sono, `titolo`, `url`, `autore`, `licenza`, `licenzaUrl`, `nota` e `verificata`. Il tasto «Fonti» le mostra slide per slide; la pagina «Crediti e fonti» le mostra tutte nell’archivio, una griglia con i crediti sotto ogni immagine (`archivio.js`, `archivio.css`). La griglia legge `dati/archivio.json`, scritto da `immagini.mjs --aggiorna`: non si modifica a mano. I segnaposto `n_L_` non vi entrano.

- `commons`: un confronto automatico ha trovato la stessa immagine su Wikimedia Commons. Autore e licenza sono quelli scritti in quella pagina. Non prova che la foto della lezione venga da lì.
- `documentata`: scritta a mano, dopo aver letto la fonte. L'aggiornamento automatico non la modifica.
- `dichiarata`: l'autore è indicato nella didascalia della lezione.
- `non-documentata`: tutte le altre.

Dopo ogni modifica alle immagini di una lezione esegui `node verifiche/ricerca.mjs --aggiorna`, poi `node verifiche/immagini.mjs --aggiorna`.

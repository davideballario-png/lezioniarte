# LezioniArte · Registro condiviso

## Ultima pubblicazione confermata

22 dicembre 2026 · Netlify (push su GitHub, commit `34ea25e`) · deploy `6b2a269fd0f0f0bce8f328b0` · [Sito pubblico](https://lezioniarte.netlify.app)

Pubblicati: catalogo unico dei laboratori con «Prova tu» nelle lezioni e pagina /laboratori/; ricerca del sito unificata con indice dati/ricerca.json e suggerimenti nell’Atlante. Controllato online (Playwright, 1366 × 768): Egitto 147 → «Prova tu» → app «Il cielo di Nefertari» caricata nella finestra → ritorno alla slide 147; catalogo con 72 laboratori; ricerche Giotto, Romanico, David, Michelangelo, «prospetiva», Botticelli; Atlante «Botticelli» con suggerimenti; Studio laboratorio Preistoria; nessun errore JavaScript.

## Cronologia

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

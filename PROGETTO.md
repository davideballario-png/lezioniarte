# LezioniArte · Mappa del progetto

Mappa sintetica da leggere prima di intervenire, per non rianalizzare tutto. Aggiornala quando cambiano struttura, convenzioni o problemi noti.
Lo stato del lavoro e le pubblicazioni sono in `REGISTRO.md`. Le regole stabili sono in `CLAUDE.md`, `AGENTS.md` e `.claude/CLAUDE.md`. Il piano è in `ROADMAP.md`.

Ultimo aggiornamento: 22 dicembre 2026 (uso senza connessione, revisione accessibilità, crediti e fonti).

## 1. Che cos'è

È un sito statico di Arte e Immagine per la secondaria di primo grado (11-14 anni), pensato per l'uso sulla LIM: il docente sta in piedi a destra e usa il tocco.
Si pubblica su Netlify (progetto `lezioniarte`) dalla radice del repository, senza build. Il repository GitHub è pubblico.

## 2. Tecnologie e dipendenze

- HTML, CSS e JavaScript (ES2022 al massimo), senza framework né build. Font locali in `/fonts`: ArcWide (Archivo largo) per titoli, titoletti e numeri, Instrument Serif corsivo per seguito dei titoli, frasi grandi, didascalie e copertine, Archivo per i testi. `lezioni/comune/titoli.js` divide i titoli in due voci. I file Jost e Source Serif 4 non sono più usati.
- three.js è copiato in tre cartelle `vendor/` e serve per i modelli GLB (vedi § 7).
- `lezioni/comune/geo.js` (1 MB) contiene i contorni del mondo per le mappe SVG.
- Servizi esterni:
  - video YouTube (`youtube-nocookie`) e contenuti Sketchfab in iframe;
  - siti dei laboratori su altri progetti Netlify, raggiunti con il proxy `/lab/...` di `_redirects`;
  - laboratorio della terza in iframe esterno.
- Netlify:
  - `netlify.toml` pubblica `.` senza comando;
  - `_headers` gestisce la cache: le immagini delle lezioni si riconvalidano sempre, i font e il vendor restano in cache a lungo;
  - `_redirects` gestisce il proxy dei laboratori e i vecchi indirizzi `/preistoria`;
  - `manifest.webmanifest` e `icone/` permettono l'installazione come app. `sw.js` (registrato dalla pagina `/offline/`) usa le lezioni salvate solo quando la rete manca o è lenta.
- Verifiche: Node (`verifiche/*.mjs`) e Python con Playwright e Chromium (`verifiche/lim.py`).
- Browser da supportare: Chrome 108 sul pannello Promethean (Android 8), Chrome 109 (Windows 7/8), tablet, smartphone.
  - `light-dark()` e `color-mix()` sono permessi perché li traduce `comune/compat.js`, che ogni pagina deve caricare.
  - Niente nesting CSS, `@scope`, `oklch()`, `popover` né `zoom` sulla pagina.

## 3. Struttura delle cartelle

| Percorso | Contenuto |
| --- | --- |
| `index.html`, `sito.js`, `sito.css`, `editoriale.css` | Home con tre classi, linea del tempo rapida e link agli strumenti. `sito.js` disegna anche le pagine delle classi |
| `prima/`, `seconda/`, `terza/` | Pagine delle classi (lezioni e laboratori), generate da `sito.js` |
| `dati/lezioni.js` | `CLASSI` e `LEZIONI` (id, classe, `anche`, titolo, domanda, testo, `linea`, cartella, copertina, info). Unica fonte per home, classi, Studio e Atlante |
| `dati/catalogo.json` + `catalogo.js` | Catalogo dell'Atlante: 111 schede (opere, artisti, periodi, eventi) con id permanenti e `lezione`/`slide` |
| `dati/indice.json` | Testi, immagini e domande di tutte le slide per Studio, generati dai dati delle lezioni (`LezioniArte-indice.py` è fuori dal progetto) |
| `dati/percorsi.json`, `dati/unita.json` | Percorsi di ripasso di Studio e unità didattiche (Preistoria, Egitto, Arte greca) |
| `lezioni/<id>/` | Le 16 presentazioni (§ 4) |
| `lezioni/comune/` | Lettore e comandi condivisi (§ 5) |
| `atlante/` | Atlante del tempo (`index.html`), Mappa delle opere (`opere.html`), verifica del catalogo (`gestione.html`) |
| `studio/` | Ricerca nelle slide, lettura, ripassi e stampa (legge `indice.json` e `percorsi.json`) |
| `approfondimenti/` | Percorsi tematici sul catalogo |
| `lezioni/comune/kora.js` + `dati/kora.js` + `img/kora/` | Interfaccia **Kora** delle slide (metodo del docente), alternativa ad **AM** (il sito di sempre): percorso della tappa in quattro passaggi e slide in tre tempi. Menu in `museo.js`, scelta in `dati/sezioni.js` (`arte-interfaccia`). Controllo: `verifiche/kora.mjs`. |
| `registro/`, `verifica/`, `libro/`, `museo-classe/`, `regia/` | Strumenti del docente: registro per classe, verifiche, libro in PDF, museo della classe, doppio schermo. Dati solo nel browser |
| `viaggi/` + `dati/viaggi.js` + `img/viaggi/` | «Viaggi nel tempo»: dal presente al passato, nello stesso tempo |
| `galleria/scala`, `sappiamo`, `mostra` | Attività coi modellini: in scala, resti e ricostruzioni, mostra in tre oggetti |
| `fonti/` + `dati/fonti.json` | «Crediti e fonti»: fonti consultate, provenienza e licenza delle immagini, data di verifica, rubrica «Le cose stanno proprio così?», registro interno dei contenuti da verificare (`registro.html`). Pannello nell'Atlante e tasto «Fonti» nelle presentazioni (via `museo.js`). Regole in `fonti/LEGGIMI.md`; caso pilota la Mesopotamia |
| `laboratori/` | `laboratori.js` (elenco) e due attività locali: `kiki-bouba`, `tre-video` (28 MB di video) |
| `img/home`, `icone`, `fonts`, `favicon.ico`, `firma.webp` (originale `firma.png`), `404.html` | Risorse del sito |
| `lezioni/comune/ingresso.js` | PIN di sei cifre all’ingresso, una volta per dispositivo; nel sito c’è solo l’impronta. Controllo e cambio: `verifiche/ingresso.mjs` |
| `verifiche/` | Controlli automatici (§ 9) |

## 4. Le lezioni: tre famiglie di motore

| Famiglia | Lezioni | File | Indirizzo slide |
| --- | --- | --- | --- |
| A · Motore della Preistoria (`S`, `CH`, `W`) | preistoria, barocco, neoclassicismo, ottocento, postimpressionismo, novecento, dopoguerra, gotico (con `../preistoria/app.js` e `widgets.js`); quattrocento (`../preistoria/app.js` senza i widget comuni) | `data.js`, `immagini.js` (chiave → `img/…webp`, `I()`), `ratios.js` (`R`), `tr.js` (`TR[lingua][titolo]`), `domande.js`, `widgets-lezione.js` | `#slide-N` |
| B · Motori propri derivati | egitto, arte-greca, arte-paleocristiana (`app.js`, `widgets.js`, `viewer3d.js`), etruschi-e-romani (`tdict.js`, `worldmap.js`, `geo-hi.js`, `immagini2.js`, `widgets-lezione.js`) | `data.js`, `ratios.js`, `tr.js`, `domande.js`; paleocristiana anche `testi.js`, `en.js`, `widgets-lezione.js` e `libro/` | `#slide-N` |
| C · Motore incorporato (`window.LESSON`) | sumeri, etruschi, cinquecento | Codice e dati dentro `index.html` (776 KB, 423 KB, 512 KB). Comandi da `comune/comandi.js` | `#N` |

- Formato di una slide (famiglia A):
  - campi base `{ch, h, p, m:[{c, f, i?, pa?, w?}]}`;
  - opzioni `cover`, `sec`, `chip`, `kick`, `rows`/`rh`/`just`, `nocap`, `gcap`, `mid`, `bleed`, `lead`, `lib` (pagine del libro).
- Le prime slide di capitolo (`sec:1`) servono anche al widget riassunto.
- Widget disponibili:
  - in `preistoria/widgets.js`: mappa del mondo, linea del tempo, glossario, quiz, riassunto, YouTube, iframe, modelli 3D e altri widget specifici;
  - in `widgets-lezione.js`, propri di ciascuna lezione: compare, timeline, glossary, quiz, summary e altri.
- Le app autonome si aprono dalle lezioni:
  - Preistoria: `app-pareti.html`, `app-sasso.html`, `mappa.html`;
  - Sumeri: `app-ishtar.html`, `app-mattone.html`, `app-sigillo.html` (filmati da Blender in `video/`), `app-ziqqurat-ur.html`, `app-ziqqurat-babilonia.html` (modelli in `modelli/`, three.js di Preistoria); parti comuni `riquadro*.js` e `riquadro.css`;
  - Arte greca: `vaso-francois.html`; `partenone-3d.html`, `ordini-3d.html`, `atreo-3d.html`, `epidauro-3d.html` con il visore comune.
  - Arte paleocristiana: `santa-sofia-3d.html` (file unico); `santa-costanza-3d.html`, `galla-placidia-3d.html`, `cappella-palatina-3d.html` con il visore comune `edificio-3d.js` e i solidi di Blender in `modelli/*.bin` (il visore serve anche `arte-greca/partenone-3d.html`, `arte-greca/ordini-3d.html`, `etruschi/tempio-etrusco-3d.html`, `preistoria/stonehenge-3d.html`, `egitto/cheope-3d.html`, `etruschi-e-romani/pantheon-3d.html`);
- Media pesanti:
  - modelli GLB nella Preistoria (6, 20 MB) e nell'Egitto (1);
  - video in Cinquecento (31 MB), Quattrocento e Dopoguerra;
  - circa 600 MB di lezioni in tutto, quasi solo WebP.
- Traduzioni: `lingue.js`, 9 lingue; inglese e francese dove c'è `lingue/en.json` e `fr.json`. Copertura: `node verifiche/traduzioni.mjs`. Le 7 lingue originali (it, bn, ary, ar, zh, es, wo), con arabo e darija da destra a sinistra. Le lezioni non sono uniformi: «Testi in 7 lingue» compare in `info` solo dove c'è.

## 5. Componenti comuni (`lezioni/comune/`)

| File | Ruolo |
| --- | --- |
| `pagina3d.js` | `pagina3D(file, titolo)`: riquadro a tutta finestra con la pagina di un modello 3D; usato da Preistoria, Egitto, Arte greca, Etruschi e Romani |
| `richiami.js` | Tasto tondo blu che porta alla slide di un’opera citata e torna indietro; elenco in `dati/richiami.js`, controllo `verifiche/richiami.mjs` |
| `scheda3d.css` + `scheda3d.js` | Tema, caratteri, tasti e frecce di tutte le pagine dei modelli 3D |
| `lettore.js` | `window.Lettore`: dissolvenza tra le slide, caricamento differito delle immagini, widget, `fitRows`, avvisi. Modelli 3D: smontati 10 s dopo l'uscita dalla slide; se non si caricano (rete, WebGL assente, attesa oltre 20 s) compare una foto con «Riprova»: quella indicata con `poster` nell'elemento del modello, altrimenti la prima della slide, collocata nello spazio `data-cx/cy/rw/rh` (o `gw`, spazio libero vero) che la lezione riserva al modello. Va caricato nel `<head>` (lo controlla `verifiche/lettore.mjs`) |
| `lim.js` + `lim.css` | Vista LIM con la barra destra in quest'ordine: indietro, avanti, T, domande, tema, schermo intero (+ cubo solo nelle slide 3D, fuori dal calcolo dell'altezza); tasto Home in alto a sinistra; animazione del cambio di vista con T |
| `domande.js` | Tasto «?» e carta delle domande in 7 lingue (legge `domande.js` della lezione) |
| `comandi.js` | Barre, indice e tasto T per la famiglia C |
| `ingrandisci.js` | Schermo intero di iframe, video e 3D dentro la pagina, con «✕ Chiudi» |
| `schermo.js` | Tasto schermo intero della pagina |
| `ripresa.js` | Ricorda la posizione (`arte-pos-*`, `arte-ultima`) e il gruppo classe (`?gruppo=`) e aggiunge gli strumenti all'indice |
| `compat.js` | Polyfill di `light-dark()` e `color-mix()` per Chrome 108/109 |
| `geo.js`, `mappe.css` | Base geografica; stile delle mappe delle lezioni della famiglia C |
| `uniforme.js` | Comandi della Preistoria per lezioni con grafica diversa. **Oggi non lo carica nessuna pagina** |

## 6. Convenzioni

- Tasto T: alterna le sole immagini alle immagini con testo. Il testo è parte della composizione, senza bordo né sfondo. Le didascalie sono più piccole della spiegazione.
- I dipinti si mostrano sempre interi; foto e mappe si possono ritagliare. Copertine a tutta finestra.
- Due temi, chiaro e scuro, con un solo tasto sole/luna. C'è una breve dissolvenza tra le slide e si rispetta `prefers-reduced-motion`. I tasti a schermo misurano almeno 34 px.
- Versioni dei file: ogni `<script>`/`<link>` locale ha `?v=<hash di 8 caratteri>`. Dopo modifiche a CSS o JS esegui `node verifiche/versioni.mjs --aggiorna`. `catalogo.js` è importato con un `?v=2` fisso.
- Nomi delle immagini: `img/<prefisso><n>_<hash>.webp`, con mappa nel file `immagini.js` (per esempio `p/s12_0.webp` → `img/g031_ab12cd.webp`). Lunghezza massima circa 1800-2000 px.
- Salvataggi in `localStorage`:

  | Gruppo | Chiavi |
  | --- | --- |
  | Tema | `lez-theme` (e il vecchio `prei-theme`) |
  | Lingua | `prei-lang`, `lez-lang`, `egi-lang`, `sasso-lang`, `prima_lang`, `kb-lang` |
  | Domande | `lez-qon` |
  | Posizione e gruppo classe | `arte-pos-*`, `arte-ultima`, `arte-gruppo-*` |
  | Home e Studio | `arte-modo`, `studio-*` |
  | Studenti da link | `arte-studente-<sezione>`, `studio-<sezione>-*`; `sessionStorage` `arte-visita` |

  Non rinominarle senza migrare i valori salvati.
- Sezioni: l’elenco è solo in `dati/sezioni.js` (`SEZIONI`); il resto del sito usa `window.ARTE`. Link studente: `?sezione=2B&modo=studente` (o `?classe=seconda&modo=studente`) più l’eventuale `#slide`. Docente/Studente cambia solo ciò che si vede: non è un accesso protetto.
- Ogni nuova lezione richiede:
  1. la voce in `dati/lezioni.js`;
  2. la cache delle immagini in `_headers`;
  3. la voce in `dati/indice.json`;
  4. almeno una scheda in `dati/catalogo.json`, con un rimando valido a `lezione` e `slide`;
  5. il numero delle lezioni aggiornato in `verifiche/lim.py`.
- Non mettere nel repository `.zip`, `.pptx` (esclusi in `.gitignore`), originali pesanti o dati personali: tutto quello che è nel repository va online.

## 7. Problemi e incongruenze noti

1. **Istruzioni di pubblicazione in conflitto.**
   - `.claude/CLAUDE.md` dice di pubblicare solo con `git push`, mai con `netlify deploy --prod`.
   - `CLAUDE.md` e `REGISTRO.md` descrivono pubblicazioni Netlify dirette (l'ultima confermata è del 20/12 e ha un ID di deploy).
   - Ci sono molte modifiche locali non salvate in un commit, quindi il sito online può differire dal repository. Va chiarito con il docente prima di pubblicare.
2. **Barocco:** errore `byTitle` della linea del tempo risolto il 27/12/2026.
3. **Due formati di indirizzo** (`#N` per la famiglia C, `#slide-N` per le altre). Dal 21/12/2026 la regola è solo in `dati/lezioni.js` (campo «indirizzo», funzione `INDIRIZZO_SLIDE`); `ripresa.js` e `verifiche/lim.py` accettano ancora i due formati.
4. **Chiavi della lingua** (risolto il 23/12/2026: `lezioni/comune/lingue.js` le tiene uguali) tra le lezioni (§ 6) e due chiavi per il tema: la lingua scelta non sempre passa da una lezione all'altra.
5. **Codice duplicato:**
   - three.js in tre copie (`egitto`, `preistoria`, `etruschi-e-romani`), con versioni diverse;
   - due `worldmap.js` diversi;
   - due `viewer3d.js` diversi;
   - i font Jost copiati anche in `cinquecento/fonts` e `quattrocento/fonts`.
6. **Famiglia C:** codice e dati dentro `index.html` molto grandi. Non riformattarli: si modificano solo con sostituzioni mirate.
7. **File orfani o fissi:** `comune/uniforme.js` non è usato; `catalogo.js?v=2` non è gestito da `versioni.mjs`; lo script dell'indice è fuori dal progetto.
8. **Gotico** (nuovo, solo in locale):
   - testi, didascalie e domande scritti da Claude, da rivedere;
   - solo italiano;
   - `GOTICA 2025.pptx.pptx` (177 MB) è nella cartella ma ignorato da git.
9. **`verifiche/lim.py`** contiene il numero delle lezioni scritto a mano (16).
10. **Intestazione comune** (dal 21/12/2026): home, classi, Atlante, Mappa delle opere, Verifica del catalogo, Studio, Approfondimenti e 404 usano lo stesso `header.top` (stili in `sito.css`) e la stessa riga `nav.strumenti`. Il tasto tema `#thb` è gestito solo da `/tema.js`. Se si aggiunge una sezione, copiare intestazione e riga strumenti da `atlante/index.html` e caricare `compat.js` e `tema.js`; nei CSS delle sezioni non usare selettori generici `header`, `nav`, `svg`, `.logo`. **Dal 29/12/2026** la riga `nav.strumenti` e le schede sono sostituite dalla cornice della home: `cornice.js` (tendina «Strumenti», modalità) e barra delle classi in basso; elenco in `STRUMENTI` di `dati/sezioni.js`.
11. **Organizzazione delle lezioni** (dal 21/12/2026): `dati/lezioni.js` è l'unica configurazione. «classe» = classe principale = tappa di «linea»; «anche» = altre classi con ruolo (ripasso/approfondimento); «indirizzo» = "#" per le presentazioni con window.LESSON; «info[0]» si corregge con `node verifiche/lezioni.mjs --aggiorna`. Dopo aver riordinato le slide di una lezione rigenerare la sua voce in `dati/indice.json` e rinumerare catalogo, percorsi e unità: `catalogo.mjs`/`lezioni.mjs`/`lim.py` segnalano le incongruenze.
12. **Romani** (`lezioni/etruschi-e-romani/`): il file contiene 173 slide di Etruschi, Romani e Paleocristiano; `window.RANGE=[40,113]` in `immagini.js` mostra solo i Romani. Non cancellare le altre. L’ordine segue il libro (unità 4): in fondo a `data.js` ci sono `PERCORSO` (ordine dei titoli), `NUOVE` (slide aggiunte), `RITOCCHI` e `DEVIAZIONI`; le attività nuove sono in `widgets-lezione.js`.
13. **Spostare una slide** nelle lezioni con `const S` (es. Paleocristiano): `data.js`, `testi.js`, `tr.js` (chiavi numeriche), `domande.js` e `dati/indice.json` sono allineati per posizione e vanno spostati insieme; poi rinumerare catalogo, percorsi, unità e aggiungere la corrispondenza in `window.RINUMERATE` (`dati/lezioni.js`) per i segnalibri.
    - **Neoclassicismo, Ottocento e Postimpressionismo** (dal 30/12/2026): ordine del libro, unità 12 (Romanticismo, Realismo) e 13; deviazioni in `data.js` e `dati/lezioni.js`; pagine del libro nel campo `lib`; ritratti di «I protagonisti» da `THUMBS`; Torre Eiffel in `lezioni/ottocento/torre-eiffel-3d.*`.

## 8. Funzioni presenti (anche parziali)

| Area | Funzioni |
| --- | --- |
| Lezioni | Presentazioni con indice, ingrandimento con punti di dettaglio, pannello T in 7 lingue (parziale), domande, pagine del libro (paleocristiana), mappe apribili, linee del tempo, glossari, quiz, riassunti, confronti a cursore, modelli 3D, video, app interattive, ripresa della posizione, gruppi classe |
| Sito | Home e pagine delle classi, modalità Docente, link agli strumenti, pagina 404, installazione come app |
| Atlante | Linea del tempo su sette fasce con zoom e filtri, Mappa delle opere (37 opere per tema, data o colore), verifica del catalogo |
| Studio | Ricerca, lettura, glossario, confronto, ripassi, stampa, percorsi |
| Laboratori | Elenco per classe, attività locali, siti esterni via proxy |
| Unità didattiche | Preistoria, Egitto, Arte greca (`dati/unita.json`) |

## 9. Verifiche dalla radice

```
node verifiche/versioni.mjs [--aggiorna]   # ?v= allineati
node verifiche/lettore.mjs                 # lettore comune su tutte le lezioni
node verifiche/catalogo.mjs                # catalogo, indice, date
node verifiche/lezioni.mjs                 # classi, linea del tempo, indirizzi, n. slide (--aggiorna corregge)
node verifiche/unita.mjs                   # unità didattiche
git diff --check
python verifiche/lim.py                    # Playwright: home senza scorrimento, comandi LIM, tutte le lezioni
```

Prova anche a 1366 × 768, nei due temi e con il tocco, su una lezione recente e su una della famiglia C.
Per vedere il sito in locale: `netlify.cmd dev --dir .` → http://localhost:8888

## 10. Dove intervenire (scorciatoie)

| Esigenza | File |
| --- | --- |
| Comandi e aspetto di tutte le lezioni | `comune/lim.js`, `lim.css` (+ `comandi.js` per la famiglia C) |
| Navigazione, dissolvenza, caricamento delle immagini | `comune/lettore.js`; famiglia A in `preistoria/app.js` |
| Testi e immagini di una lezione | `lezioni/<id>/data.js` (A/B) o `index.html` (C, con sostituzioni mirate) |
| Elenco delle lezioni, home e classi | `dati/lezioni.js`, `sito.js`, `sito.css` |
| Atlante, Studio, Approfondimenti | Cartelle omonime + `dati/` |
| Sezioni delle classi, link studente, QR | `dati/sezioni.js`, `condividi.js` |
| Intestazione, tendina «Strumenti» e tasto tema di tutte le pagine di navigazione | `cornice.js`, `dati/sezioni.js` (`STRUMENTI`), `editoriale.css` («Pagine interne»), `tema.js` |

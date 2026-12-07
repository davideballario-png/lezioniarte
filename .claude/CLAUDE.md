# lezioniarte

Sito statico (HTML/CSS/JS, nessuna build) pubblicato su Netlify: https://lezioniarte.netlify.app

- La radice del repository è la cartella pubblicata (`index.html`, `sito.css`, `sito.js`, `404.html`, ...).
- `_redirects` e `_headers` sono regole Netlify (redirect, proxy `/lab/...` verso altri siti Netlify, cache).
- `netlify.toml`: nessun comando di build, si pubblica `.`.
- Sito Netlify esistente **lezioniarte** (site ID `d1b0f054-720a-4594-abc1-42d5acd3142c`).
  Non creare un nuovo sito e non lanciare `netlify init`.

## Unica fonte: il repository GitHub

Repository **pubblico**: https://github.com/davideballario-png/lezioniarte (branch `main`).
Deve restare pubblico: col piano gratuito Netlify blocca le pubblicazioni da repository privati quando i commit
sono firmati da "Claude" (sessioni cloud). Quindi niente dati personali o file privati nel repository.
Il sito si gestisce da più posti (VS Code sul PC, sessioni Claude Code nel cloud/telefono): tutti lavorano
su questo repository, e Netlify pubblica da solo ogni push su `main`.

Regole, sempre:
1. **Prima di modificare qualunque cosa: `git pull`** per avere le modifiche fatte altrove.
2. Dopo le modifiche: `git add -A`, `git commit -m "<descrizione in italiano>"`, `git push`.
   Il push su `main` pubblica il sito in 1-2 minuti.
3. Non pubblicare con `netlify deploy --prod` o con il connettore Netlify: il sito online non
   corrisponderebbe più al repository e il push successivo cancellerebbe quella pubblicazione.
   Per un'anteprima senza toccare il sito: `netlify deploy --dir .` (URL temporaneo) oppure lavorare
   su un branch e fare push (Netlify crea un deploy preview).

## Strumenti sul PC

- Installati: Node.js LTS, Netlify CLI, Git, GitHub CLI (`gh`, già autenticato come `davideballario-png`).
- In PowerShell usa `netlify.cmd` se `netlify` viene bloccato dalla execution policy.
- Git è configurato con `core.autocrlf false`: non convertire i fine riga dei file.

## Vedere il sito in locale

```powershell
netlify.cmd dev --dir .
```

Apre http://localhost:8888 applicando anche `_redirects` e `_headers` (come in produzione).

## File da non mettere nel sito

Tutto ciò che è nel repository va online. Non aggiungere archivi `.zip` di backup, originali pesanti o file
privati. Le foto da smartphone vanno ridimensionate prima di aggiungerle.

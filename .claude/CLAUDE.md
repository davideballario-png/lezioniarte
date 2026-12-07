# lezioniarte

Sito statico (HTML/CSS/JS, nessuna build) pubblicato su Netlify: https://lezioniarte.netlify.app

- La radice della cartella è la cartella pubblicata (`index.html`, `sito.css`, `sito.js`, `404.html`, ...).
- `_redirects` e `_headers` sono regole Netlify (redirect, proxy `/lab/...` verso altri siti Netlify, cache).
- La cartella è già collegata al sito Netlify esistente **lezioniarte**
  (site ID `d1b0f054-720a-4594-abc1-42d5acd3142c`, in `.netlify/state.json`). Non creare un nuovo sito
  e non rilanciare `netlify init`.

## Strumenti

- Node.js LTS e Netlify CLI (`npm install -g netlify-cli`) sono installati.
- In PowerShell usa `netlify.cmd` se `netlify` viene bloccato dalla execution policy.
- Prima volta su questo PC: `netlify login` (apre il browser per autorizzare). Verifica con `netlify status`.

## Vedere il sito in locale

```powershell
netlify dev --dir .
```

Apre http://localhost:8888 applicando anche `_redirects` e `_headers` (come in produzione).
Alternativa senza regole Netlify: aprire `index.html` nel browser (i redirect e i proxy `/lab/` non funzionano).

## Pubblicare

1. Anteprima (deploy di prova con URL temporaneo, il sito pubblico non cambia):
   ```powershell
   netlify deploy --dir .
   ```
2. Pubblicazione in produzione su lezioniarte.netlify.app:
   ```powershell
   netlify deploy --dir . --prod
   ```

Il deploy carica **tutti** i file della cartella. Prima di pubblicare, togliere dalla cartella file che non
devono andare online (es. archivi `.zip` di backup, file temporanei).

# Alessio Pancella — B2B Film Production (`www.alessiopancella.it`)

Sito statico **zero-build** e **zero-cookie** pensato per essere pubblicato direttamente su **GitHub Pages** e aggiornato senza strumenti di sviluppo.

## Come modificare testi, progetti, P.IVA o link (senza programmare)

1. Apri il file **`content.js`** su GitHub e clicca l'icona della matita (*Edit this file*).
2. Aggiorna i campi che ti servono:
   - **`studio.piva`** — inserisci la Partita IVA (e opzionalmente `studio.pec`).
   - **`studio.privateEventsHref`** — quando il sito separato per Wedding / Eventi Privati sarà online, incolla qui l'URL.
   - **`studio.heroReelYoutubeId`** — ID YouTube dello showreel principale (la parte dopo `v=` nell'URL di YouTube).
   - **`works`** — aggiungi, rimuovi o riordina progetti:
     - `type: "video"` apre il video in lightbox tramite `youtube-nocookie.com`.
     - `type: "link"` apre il sito web del cliente in una nuova scheda.
     - `type: "nda"` mostra una voce riservata / oscurata per tutela IP.
   - **`i18n.it` / `i18n.en`** — tutti i testi in italiano e inglese.
3. Clicca **Commit changes**. GitHub Pages aggiornerà il sito automaticamente in circa 30–60 secondi.

## Pubblicazione su GitHub Pages

1. Carica questi file in un repository GitHub (branch `main`).
2. Vai su **Settings → Pages**.
3. Sotto **Build and deployment**, scegli **Deploy from a branch** → Branch `main` → Folder `/ (root)` → **Save**.
4. Il file `CNAME` (`www.alessiopancella.it`) configura automaticamente il dominio personalizzato (assicurati che i record DNS `CNAME` / `A` puntino a GitHub Pages e abilita **Enforce HTTPS**).

## Zero-Cookie & Privacy

- Nessun cookie tecnico di terze parti, analitico o di profilazione.
- Nessun CDN esterno (zero Google Fonts, zero script di tracciamento, zero iframe Google Maps).
- I video YouTube usano `youtube-nocookie.com` e vengono caricati **solo** dopo un click esplicito dell'utente.

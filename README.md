# Alessio Pancella — B2B Film Production (`www.alessiopancella.it`)

Sito statico **zero-build**, **zero-cookie** e ottimizzato per **motori di ricerca e AI agents**, pensato per essere pubblicato su **GitHub Pages** e aggiornato direttamente dal browser su GitHub tramite semplici file **Markdown (`.md`)** — senza installare nulla e senza conoscere programmazione.

---

## Guida rapida per aggiornare il sito su GitHub

### 1. Quale file aprire
Tutti i testi e le impostazioni si trovano nella cartella **`content/`**:

| File | Cosa contiene |
| --- | --- |
| [`content/studio.md`](content/studio.md) | Contatti, indirizzo, **P.IVA**, PEC, YouTube, LinkedIn, link Eventi Privati, ID Showreel/RED e lista **progetti (`## Works`)**. |
| [`content/it.md`](content/it.md) | Tutti i testi del sito in **Italiano** (titoli, NDA, RED, servizi, biografia, footer). |
| [`content/en.md`](content/en.md) | Tutti i testi del sito in **Inglese**. |
| [`llms.txt`](llms.txt) | Scheda riassuntiva letta dagli agenti AI per il sito B2B. |
| [`eventi/content/studio.md`](eventi/content/studio.md) | Contatti, Instagram, Wedding Film e Galleria Foto del sito **Eventi Privati (`/eventi/`)**. |
| [`eventi/content/it.md`](eventi/content/it.md) / [`en.md`](eventi/content/en.md) | Testi IT/EN del sito **Eventi Privati & Matrimoni in Abruzzo**. |
| `eventi/photos/` | Cartella immagini della galleria fotografica (carica qui nuove `.jpg`/`.webp` e aggiungile in `eventi/content/studio.md`). |

### 2. Come modificare un file dal browser
1. Clicca sul file che vuoi modificare (es. `content/studio.md` o `content/it.md`).
2. Clicca l'icona della **matita** in alto a destra (*Edit this file*).
3. Modifica solo il testo **dopo i due punti (`:`)** oppure i paragrafi sotto i titoli `##`.
   - **Non rinominare** le chiavi prima dei due punti (es. `piva:`, `headline_1:`) né i titoli `##`.
4. Clicca **Commit changes…** → conferma **Commit changes**.
5. GitHub Pages aggiornerà il sito online automaticamente in **30–60 secondi**.

---

### 3. Esempi pratici

#### Inserire la Partita IVA, PEC o il sito Eventi Privati
In [`content/studio.md`](content/studio.md), sotto `## Info`:
```markdown
- piva: IT12345678901
- pec: alessiopancella@pec.it
- private_events_href: https://eventi.alessiopancella.it
```
*(Se lasci `pec:` o `private_events_href:` vuoti, il sito li nasconde o mostra "In arrivo" in automatico.)*

#### Come trovare l'ID di un video YouTube
Se l'URL del video è `https://www.youtube.com/watch?v=GJCEPU8Ogcs`, l'ID è solo la parte dopo `v=`: **`GJCEPU8Ogcs`**.

#### Aggiungere o modificare un progetto (`## Works` in `content/studio.md`)
Ogni riga ha **10 campi separati da `|`**:
```text
codice | tipo | cliente | anno | meta | id_youtube_o_url | categoria_it | categoria_en | titolo_it | titolo_en
```

**Esempio 1 — Video YouTube (si apre nel player lightbox):**
```markdown
- 09 | video | NOME AZIENDA | 2026 | 8K RED RAW | GJCEPU8Ogcs | INDUSTRIALE | INDUSTRIAL | Film Aziendale 2026 | 2026 Corporate Film
```

**Esempio 2 — Link diretto al sito del cliente:**
```markdown
- 10 | link | NOME CLIENTE | 2026 | PARTNER | https://www.esempio.it | COMMERCIALE | COMMERCIAL | Campagna Lancio Prodotto | Product Launch Campaign
```

**Esempio 3 — Progetto riservato sotto NDA (oscurato):**
```markdown
- 11 | nda | ████████████ S.P.A. | 2026 | NDA // IP RESTRICTED | | R&D · AUTOMAZIONE | R&D · AUTOMATION | Linea Prototipale Riservata | Confidential Prototype Line
```

#### Modificare un testo in Italiano o Inglese
Apri [`content/it.md`](content/it.md) (e la voce corrispondente in [`content/en.md`](content/en.md)):
```markdown
## Hero
- headline_1: CINEMA INDUSTRIALE
- headline_2: & COMMERCIALE.

Scrivi qui il paragrafo introduttivo che appare sotto il titolo principale.
```

---

## Pubblicazione su GitHub Pages

1. Apri **Settings → Pages** nel repository GitHub.
2. Sotto **Build and deployment**, imposta **Source: Deploy from a branch** → Branch **`main`** → Folder **`/ (root)`** → **Save**.
3. Il file [`CNAME`](CNAME) (`www.alessiopancella.it`) configura il dominio personalizzato. Dopo aver puntato i record DNS a GitHub Pages, attiva **Enforce HTTPS**.

## Zero-Cookie, Accessibilità & AI Agents

- **Zero-Cookie:** nessun cookie di profilazione, analitico o di terze parti, nessun Google Fonts CDN, nessun iframe Google Maps; i video YouTube usano `youtube-nocookie.com` solo su click esplicito.
- **Accessibilità:** contrasto WCAG AA in modalità Dark e Light (`INVERT`), navigazione da tastiera, dialog nativo `<dialog>` e testi screen-reader localizzati.
- **AI Agents & SEO:** contenuti italiani pre-renderizzati in `index.html`, dati strutturati `schema.org` JSON-LD (`ProfessionalService`, `Person`, `FAQPage`), [`llms.txt`](llms.txt), [`robots.txt`](robots.txt) e [`sitemap.xml`](sitemap.xml).

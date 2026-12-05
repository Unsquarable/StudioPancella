# Pubblicazione su Aruba Hosting Linux (Apache)

Questa cartella contiene la versione pronta per essere caricata direttamente sullo spazio web **Aruba Linux**.

## File inclusi
- `index.html`, `styles.css`, `app.js`
- `content/studio.md`, `content/it.md`, `content/en.md`
- `llms.txt`, `robots.txt`, `sitemap.xml`
- `.htaccess` *(file nascosto con configurazione Apache per Aruba)*

## Cosa include `.htaccess`
- Redirect automatico **HTTPS** + dominio canonico **`https://www.alessiopancella.it`** (compatibile con proxy Aruba).
- Redirect **301** dai vecchi URL WordPress (`/about-me/`, `/videos-grid/`, `/video/*`, `/contattaci/`, `/wp-sitemap.xml`) alle sezioni del nuovo sito.
- Codifica **UTF-8** e MIME type corretti per i file `.md` e `llms.txt`.
- Compressione **Gzip/Deflate**, header di sicurezza (`HSTS`, `X-Content-Type-Options`, `Permissions-Policy`) e disabilitazione directory listing.
- Cache disattivata su `.html` e `.md` così ogni modifica ai testi è visibile subito.

## Procedura di caricamento (FTP / FileZilla o Aruba File Manager)
1. Fai prima un backup del vecchio sito WordPress presente in `/www.alessiopancella.it/`.
2. Svuota la cartella `/www.alessiopancella.it/` (o sposta i vecchi file in una sottocartella di backup).
3. Carica tutto il contenuto di questa cartella `aruba/` all'interno di `/www.alessiopancella.it/`.
   - **Importante:** assicurati che il tuo client FTP mostri i **file nascosti** affinché venga caricato anche **`.htaccess`** (puoi evitare di caricare questo file `DEPLOY_ARUBA.md`).
4. Verifica nel pannello Aruba che il certificato **SSL DV** sia attivo per `www.alessiopancella.it`.

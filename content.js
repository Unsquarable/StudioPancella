/**
 * ============================================================================
 * ALESSIO PANCELLA — B2B FILM PRODUCTION
 * FILE DI CONFIGURAZIONE CONTENUTI / CONTENT CONFIGURATION FILE
 * ============================================================================
 * Puoi modificare testi, progetti, link e dati legali direttamente qui
 * (anche dall'editor web di GitHub) senza toccare il codice del sito.
 *
 * You can edit copy, projects, links, and legal info directly here
 * (even from GitHub's web editor) without touching any site code.
 * ============================================================================
 */

window.SITE_CONTENT = {
  // --------------------------------------------------------------------------
  // 1. STUDIO & CONTATTI / STUDIO & CONTACT DETAILS
  // --------------------------------------------------------------------------
  studio: {
    brand: "ALESSIO PANCELLA",
    email: "info@alessiopancella.it",
    phoneLandline: "+39 0872 66 00 11",
    phoneLandlineHref: "tel:+390872660011",
    phoneMobile: "+39 350 531 1018",
    phoneMobileHref: "tel:+393505311018",
    whatsappHref: "https://wa.me/393505311018",
    addressLine: "Via Mario Bianco, 7 — 66034 Lanciano (CH), Italy",
    coordinates: "42.2266° N, 14.3902° E",
    mapsHref: "https://maps.google.com/?q=Via+Mario+Bianco+7,+66034+Lanciano+CH,+Italy",

    // >>> DA COMPLETARE / TO BE FILLED IN <<<
    piva: "IT00000000000 [INSERIRE P.IVA]",
    pec: "", // Opzionale: es. "alessiopancella@pec.it"

    // Canali social / Social links
    youtubeHref: "https://www.youtube.com/@AlessioPancella",
    linkedinHref: "https://www.linkedin.com/in/alessio-pancella-68681413a/",

    // Sito separato Eventi Privati / Wedding (lascia "" finché non è online)
    privateEventsHref: "",

    // Video Hero Showreel (ID YouTube; attualmente usa lo showcase RED)
    heroReelYoutubeId: "KS73equomm0",
    heroReelDuration: "01:45",

    // Video Partner RED Digital Cinema (ID YouTube dal sito attuale)
    redPartnerYoutubeId: "KS73equomm0",
  },

  // --------------------------------------------------------------------------
  // 2. LAVORI PUBBLICI SELEZIONATI & ARCHIVIO NDA
  //    type: "video" -> apre il player YouTube (no-cookie) al click
  //    type: "link"  -> apre un link esterno (es. sito del cliente)
  //    type: "nda"   -> voce riservata / oscurata per tutela IP
  // --------------------------------------------------------------------------
  works: [
    {
      code: "01",
      type: "video",
      youtubeId: "GJCEPU8Ogcs",
      client: "PEINER SYSTEM",
      year: "2024",
      category: { it: "INDUSTRIALE", en: "INDUSTRIAL" },
      title: {
        it: "Gru a Torre Modello JT50 — Cantiere Lanciano",
        en: "JT50 Tower Crane — Lanciano Industrial Site",
      },
      meta: "4K · AERIAL + GROUND",
    },
    {
      code: "02",
      type: "nda",
      redactedClient: "████████████ S.P.A.",
      year: "2025",
      category: { it: "R&D · AUTOMAZIONE", en: "R&D · AUTOMATION" },
      title: {
        it: "Linea Produttiva Prototipale & Brevetti Industriali",
        en: "Prototype Production Line & Industrial Patents",
      },
      meta: "NDA // IP RESTRICTED",
    },
    {
      code: "03",
      type: "video",
      youtubeId: "uPxGODA93ik",
      client: "GROTTE DEL CAVALLONE",
      year: "2023",
      category: { it: "COMMERCIALE / TURISMO", en: "COMMERCIAL / TOURISM" },
      title: {
        it: "Spot Promozionale Territoriale — Abruzzo",
        en: "Regional Promotional Spot — Abruzzo",
      },
      meta: "CINEMA GRADE · 24 FPS",
    },
    {
      code: "04",
      type: "video",
      youtubeId: "XUumaSl7ISY",
      client: "EUROSERVICE",
      year: "2021",
      category: { it: "SPOT TV / BROADCAST", en: "TV SPOT / BROADCAST" },
      title: {
        it: "Campagna Commerciale TV & Digital",
        en: "Broadcast TV & Digital Commercial Campaign",
      },
      meta: "BROADCAST MASTER",
    },
    {
      code: "05",
      type: "nda",
      redactedClient: "████████ GROUP",
      year: "2025",
      category: { it: "CORPORATE / STRATEGIA", en: "CORPORATE / STRATEGY" },
      title: {
        it: "Lancio Impianto Internazionale & Keynote Interno",
        en: "International Plant Launch & Executive Keynote",
      },
      meta: "NDA // PRIVATE SCREENER",
    },
    {
      code: "06",
      type: "video",
      youtubeId: "h-PeFMCqEKA",
      client: "COMUNE DI LANCIANO",
      year: "2023",
      category: { it: "ISTITUZIONALE", en: "INSTITUTIONAL" },
      title: {
        it: "Servizi Sociali — Reportage Istituzionale",
        en: "Social Services — Institutional Documentary",
      },
      meta: "DOCUMENTARY / REPORTAGE",
    },
    {
      code: "07",
      type: "video",
      youtubeId: "qpvivNT4xDY",
      client: "RE/MAX",
      year: "2022",
      category: { it: "IMMOBILIARE / DRONE", en: "REAL ESTATE / DRONE" },
      title: {
        it: "Produzione Video Immobiliare & Riprese Aeree",
        en: "Architectural Real Estate & Aerial Film",
      },
      meta: "DRONE + STABILIZED",
    },
    {
      code: "08",
      type: "video",
      youtubeId: "b1svLTZBxv8",
      client: "LUIGI FRIOTTO",
      year: "2022",
      category: { it: "VIDEO MUSICALE", en: "MUSIC VIDEO" },
      title: {
        it: "Rosmarì — Videoclip Ufficiale",
        en: "Rosmarì — Official Music Video",
      },
      meta: "MUSIC FILM · 24 FPS",
    },
    /* Esempio di voce con link diretto al sito web di un cliente:
    {
      code: "09",
      type: "link",
      url: "https://www.esempio-cliente.it/",
      client: "NOME CLIENTE",
      year: "2026",
      category: { it: "PARTNER / WEB", en: "PARTNER / WEB" },
      title: {
        it: "Produzione Campagna Corporate",
        en: "Corporate Campaign Production",
      },
      meta: "CLIENT SITE",
    },
    */
  ],

  // --------------------------------------------------------------------------
  // 3. TESTI BILINGUE (ITALIANO / ENGLISH)
  // --------------------------------------------------------------------------
  i18n: {
    it: {
      pageTitle: "Alessio Pancella — Produzione Video B2B & Industriale | RED Partner",
      metaDescription:
        "Studio di produzione video B2B, commerciale e industriale a Lanciano. Partner RED Digital Cinema. Workflow protetto da NDA per la massima tutela di IP e strategie aziendali.",
      skipToContent: "Salta al contenuto principale",
      nav: {
        work: "ARCHIVIO / NDA",
        red: "RED PARTNER",
        protocol: "PROTOCOLLO NDA",
        capabilities: "CAPACITÀ",
        contact: "CONTATTI",
        invert: "INVERT",
        modeDark: "DARK",
        modeLight: "LIGHT",
      },
      hero: {
        recLabel: "REC // RED DIGITAL CINEMA · 8K VV · 24.00 FPS",
        eyebrow: "LANCIANO, IT // STUDIO FONDATO NEL 2017 · B2B FILM PRODUCTION",
        headlineLine1: "CINEMA INDUSTRIALE",
        headlineLine2: "& COMMERCIALE.",
        lead: "Produzione video ad alta riservatezza per aziende, industrie, brand internazionali e istituzioni. Un portfolio pubblico volutamente essenziale: proteggiamo proprietà intellettuale, prototipi e strategie industriali sotto stretto NDA.",
        ctaReel: "GUARDA REEL",
        ctaScreener: "RICHIEDI SCREENER NDA",
        ctaScreenerSubject: "Richiesta Screener Privato NDA — Produzione Video B2B",
      },
      work: {
        index: "01 // ARCHIVIO SELEZIONATO & NDA",
        heading: "POCHI LAVORI PUBBLICI. MASSIMA RISERVATEZZA.",
        ndaBannerTitle: "PERCHÉ IL NOSTRO PORTFOLIO PUBBLICO È LIMITATO",
        ndaBannerBody:
          "Oltre l'80% delle nostre produzioni B2B documenta linee produttive proprietarie, prototipi R&D, impianti e strategie commerciali riservate. Non pubblicare questi progetti è una scelta precisa e un valore fondante dello studio: tutelare il vantaggio competitivo e la proprietà intellettuale dei nostri clienti. Su richiesta qualificata condividiamo uno screener privato protetto.",
        actionVideo: "PLAY VIDEO ↗",
        actionLink: "SITO CLIENTE ↗",
        actionNda: "NDA // RISERVATO",
        screenerStripText: "Vuoi visionare case study industriali rilevanti per il tuo settore?",
        screenerStripCta: "RICHIEDI ACCESSO SCREENER PRIVATO →",
      },
      red: {
        index: "02 // HARDWARE & PARTNERSHIP",
        badge: "PARTNER UFFICIALE",
        heading: "RED DIGITAL CINEMA.",
        lead: "La qualità cinematografica non è un esercizio estetico: è lo standard con cui un'azienda comunica solidità ingegneristica, precisione industriale e autorevolezza sui mercati internazionali. Lavoriamo con ecosistemi RED Digital Cinema per garantire gamma dinamica, fedeltà cromatica e longevità d'archivio 8K RAW.",
        specs: [
          { label: "SENSORE", value: "8K VV / LARGE FORMAT" },
          { label: "CODEC", value: "REDCODE RAW 16-BIT" },
          { label: "GAMMA DINAMICA", value: "17+ STOPS" },
          { label: "WORKFLOW", value: "CINEMA & BROADCAST" },
        ],
        videoCaption: "PARTNER RED DIGITAL CAMERA — SHOWCASE",
        videoPlayLabel: "AVVIA SHOWCASE RED (YOUTUBE NO-COOKIE)",
        videoCookieNote: "Nessun cookie caricato fino al click.",
      },
      protocol: {
        index: "03 // PROTOCOLLO DI RISERVATEZZA",
        heading: "PROGETTATO PER TUTELARE LA TUA IP.",
        pillars: [
          {
            num: "01",
            title: "NDA PREVENTIVO",
            body: "Sottoscriviamo accordi di non divulgazione prima ancora del sopralluogo tecnico o della condivisione dei brief industriali.",
          },
          {
            num: "02",
            title: "ARCHIVIAZIONE & CONSEGNA SICURA",
            body: "Gestione controllata dei girati RAW su supporti dedicati e consegna cifrata o fisica off-line su richiesta dell'azienda.",
          },
          {
            num: "03",
            title: "ZERO DIVULGAZIONE NON AUTORIZZATA",
            body: "Nessun frame, backstage o nome cliente viene pubblicato su web o social senza autorizzazione scritta esplicita.",
          },
        ],
      },
      capabilities: {
        index: "04 // CAPACITÀ & STUDIO",
        heading: "PRODUZIONE B2B END-TO-END.",
        servicesTitle: "AMBITI DI PRODUZIONE",
        services: [
          {
            code: "A",
            name: "Film Industriali & Corporate",
            desc: "Racconto di processi produttivi, impianti, R&D, bilanci di sostenibilità e identità aziendale.",
          },
          {
            code: "B",
            name: "Spot Commerciali & Broadcast",
            desc: "Campagne TV, digital e social ad alto impatto visivo per brand nazionali e internazionali.",
          },
          {
            code: "C",
            name: "Riprese Aeree, Drone & Immobiliare",
            desc: "Documentazione di cantieri, infrastrutture, poli logistici e architetture complesse.",
          },
          {
            code: "D",
            name: "Istituzioni, Eventi & Live Streaming",
            desc: "Copertura congressuale, keynote, documentari istituzionali e regie multicamera.",
          },
          {
            code: "E",
            name: "Videoclip Musicali & Motion",
            desc: "Direzione cinematografica per artisti, produzioni musicali e animazioni brand.",
          },
        ],
        bioTitle: "LO STUDIO — ALESSIO PANCELLA",
        bioParagraphs: [
          "Nato a Lanciano nel 1984, sono un direttore della fotografia e videomaker con una solida esperienza nella comunicazione visiva. Dal 2017 guido il mio studio a Lanciano (CH), affiancando imprese, industrie e istituzioni nella produzione di contenuti cinematografici su misura.",
          "In costante aggiornamento tecnologico e cinematografico, collaboro con brand internazionali, amministrazioni comunali, università, enti e fondazioni, trasformando processi complessi e identità aziendali in immagini rigorose e riconoscibili.",
        ],
        stats: [
          { value: "2017", label: "STUDIO FONDATO" },
          { value: "RED 8K", label: "STANDARD CINEMA" },
          { value: "NDA", label: "APPROCCIO IP-FIRST" },
        ],
      },
      contact: {
        index: "05 // CONTATTO DIRETTO",
        heading: "NESSUN FORM. PARLIAMO SUBITO.",
        lead: "Nessun modulo di tracciamento, nessun intermediario. Contattaci direttamente via email, telefono o WhatsApp per discutere una produzione B2B o richiedere l'accesso allo screener privato NDA.",
        copyEmail: "COPIA EMAIL",
        copied: "COPIATA ✓",
        mailtoProject: "NUOVO PROGETTO B2B ↗",
        mailtoProjectSubject: "Richiesta Produzione Video B2B",
        mailtoScreener: "RICHIEDI SCREENER NDA ↗",
        phoneLabel: "STUDIO",
        mobileLabel: "CELLULARE / WHATSAPP",
        whatsappCta: "APRI WHATSAPP ↗",
        locationLabel: "SEDE OPERATIVA",
        mapsCta: "APRI SU GOOGLE MAPS ↗",
      },
      footer: {
        legalHeading: "DATI LEGALI & AZIENDALI",
        pivaLabel: "P.IVA",
        cookieHeading: "ZERO-COOKIE & PRIVACY",
        cookieDisclaimer:
          "Questo sito non utilizza cookie di profilazione, analitici né tecnici di terze parti, non impiega strumenti di tracciamento e non salva dati sul dispositivo del visitatore (conforme alle Linee Guida del Garante Privacy). I video YouTube incorporati utilizzano il dominio privacy-enhanced youtube-nocookie.com e vengono caricati esclusivamente dopo un click esplicito dell'utente.",
        channelsHeading: "CANALI",
        privateEventsLabel: "Cerchi Wedding o Eventi Privati?",
        privateEventsSoon: "Sito dedicato Eventi Privati — In arrivo",
        privateEventsLink: "Vai al sito Eventi Privati ↗",
        copyright: "© 2026 Alessio Pancella — Tutti i diritti riservati.",
      },
      modal: {
        close: "CHIUDI [ESC]",
        openYoutube: "APRI SU YOUTUBE ↗",
        notice: "Riproduzione via youtube-nocookie.com avviata su tua richiesta.",
      },
    },

    en: {
      pageTitle: "Alessio Pancella — B2B & Industrial Film Production | RED Partner",
      metaDescription:
        "B2B, commercial, and industrial video production studio based in Lanciano, Italy. RED Digital Cinema Partner. NDA-first workflow safeguarding client IP and strategy.",
      skipToContent: "Skip to main content",
      nav: {
        work: "WORK / NDA",
        red: "RED PARTNER",
        protocol: "NDA PROTOCOL",
        capabilities: "CAPABILITIES",
        contact: "CONTACT",
        invert: "INVERT",
        modeDark: "DARK",
        modeLight: "LIGHT",
      },
      hero: {
        recLabel: "REC // RED DIGITAL CINEMA · 8K VV · 24.00 FPS",
        eyebrow: "LANCIANO, ITALY // EST. 2017 · B2B FILM PRODUCTION",
        headlineLine1: "INDUSTRIAL &",
        headlineLine2: "COMMERCIAL FILM.",
        lead: "High-confidentiality B2B video production for industrial leaders, international brands, and institutions. Our public reel is deliberately lean: we protect client intellectual property, prototypes, and industrial strategy under strict NDA.",
        ctaReel: "PLAY REEL",
        ctaScreener: "REQUEST NDA SCREENER",
        ctaScreenerSubject: "Private NDA Screener Request — B2B Film Production",
      },
      work: {
        index: "01 // SELECTED WORK & NDA ARCHIVE",
        heading: "LEAN PUBLIC REEL. STRICT CONFIDENTIALITY.",
        ndaBannerTitle: "WHY OUR PUBLIC PORTFOLIO IS INTENTIONALLY LIMITED",
        ndaBannerBody:
          "Over 80% of our B2B productions document proprietary manufacturing lines, R&D prototypes, facilities, and confidential commercial strategies. Keeping those films offline is a core studio value designed to protect our clients' competitive edge and IP. A private, sector-relevant screener is available upon qualified request.",
        actionVideo: "PLAY VIDEO ↗",
        actionLink: "CLIENT SITE ↗",
        actionNda: "NDA // CLASSIFIED",
        screenerStripText: "Need to review industrial case studies relevant to your sector?",
        screenerStripCta: "REQUEST PRIVATE SCREENER ACCESS →",
      },
      red: {
        index: "02 // HARDWARE & PARTNERSHIP",
        badge: "OFFICIAL PARTNER",
        heading: "RED DIGITAL CINEMA.",
        lead: "Cinema-grade imaging is not an aesthetic indulgence—it is how industrial and commercial organizations signal engineering rigor and authority across global markets. We shoot on RED Digital Cinema ecosystems to deliver 8K RAW longevity, dynamic range, and uncompromised color fidelity.",
        specs: [
          { label: "SENSOR", value: "8K VV / LARGE FORMAT" },
          { label: "CODEC", value: "REDCODE RAW 16-BIT" },
          { label: "DYNAMIC RANGE", value: "17+ STOPS" },
          { label: "PIPELINE", value: "CINEMA & BROADCAST" },
        ],
        videoCaption: "RED DIGITAL CAMERA PARTNER — SHOWCASE",
        videoPlayLabel: "LOAD RED SHOWCASE (YOUTUBE NO-COOKIE)",
        videoCookieNote: "Zero cookies loaded until you click play.",
      },
      protocol: {
        index: "03 // CONFIDENTIALITY PROTOCOL",
        heading: "BUILT TO PROTECT YOUR IP.",
        pillars: [
          {
            num: "01",
            title: "NDA FROM DAY ONE",
            body: "We execute mutual non-disclosure agreements prior to technical scouting, facility access, or strategic brief review.",
          },
          {
            num: "02",
            title: "CONTROLLED STORAGE & DELIVERY",
            body: "Dedicated offline RAW media handling with encrypted transfer or physical air-gapped handoff upon client request.",
          },
          {
            num: "03",
            title: "ZERO UNAUTHORIZED DISCLOSURE",
            body: "No frames, behind-the-scenes stills, or client names are ever published online without explicit written clearance.",
          },
        ],
      },
      capabilities: {
        index: "04 // CAPABILITIES & STUDIO",
        heading: "END-TO-END B2B PRODUCTION.",
        servicesTitle: "PRODUCTION CAPABILITIES",
        services: [
          {
            code: "A",
            name: "Industrial & Corporate Films",
            desc: "Manufacturing lines, R&D facilities, ESG reporting, and executive brand storytelling.",
          },
          {
            code: "B",
            name: "Commercial & Broadcast Spots",
            desc: "High-impact TV, digital, and campaign films for national and international brands.",
          },
          {
            code: "C",
            name: "Aerial, Drone & Real Estate",
            desc: "Construction sites, infrastructure, logistics hubs, and architectural cinematography.",
          },
          {
            code: "D",
            name: "Institutions, Events & Live Streaming",
            desc: "Multi-camera live coverage, keynotes, public institutions, and documentary reportage.",
          },
          {
            code: "E",
            name: "Music Videos & Brand Motion",
            desc: "Cinematic direction for recording artists and bespoke brand motion graphics.",
          },
        ],
        bioTitle: "THE STUDIO — ALESSIO PANCELLA",
        bioParagraphs: [
          "Born in Lanciano, Italy in 1984, Alessio Pancella is a cinematographer and filmmaker with deep roots in visual communication. Since 2017 he has led his independent production studio in Lanciano (CH), delivering tailored film production for enterprises, industry, and public institutions.",
          "Driven by continuous technical research, the studio partners with international brands, municipalities, universities, and foundations—turning complex industrial operations and brand narratives into sharp, enduring cinema.",
        ],
        stats: [
          { value: "2017", label: "STUDIO FOUNDED" },
          { value: "RED 8K", label: "CINEMA STANDARD" },
          { value: "NDA", label: "IP-FIRST WORKFLOW" },
        ],
      },
      contact: {
        index: "05 // DIRECT CONTACT",
        heading: "NO FORMS. DIRECT LINE.",
        lead: "No tracking forms, no gatekeepers. Reach out directly via email, phone, or WhatsApp to discuss a B2B production or request access to our private NDA screener.",
        copyEmail: "COPY EMAIL",
        copied: "COPIED ✓",
        mailtoProject: "NEW B2B PROJECT ↗",
        mailtoProjectSubject: "B2B Video Production Inquiry",
        mailtoScreener: "REQUEST NDA SCREENER ↗",
        phoneLabel: "STUDIO LINE",
        mobileLabel: "MOBILE / WHATSAPP",
        whatsappCta: "OPEN WHATSAPP ↗",
        locationLabel: "STUDIO LOCATION",
        mapsCta: "OPEN IN GOOGLE MAPS ↗",
      },
      footer: {
        legalHeading: "LEGAL & BUSINESS INFO",
        pivaLabel: "VAT / P.IVA",
        cookieHeading: "ZERO-COOKIE & PRIVACY",
        cookieDisclaimer:
          "This website sets zero cookies (no profiling, analytics, or third-party tracking cookies), uses no analytics scripts, and stores no data on your device. Embedded YouTube videos use the privacy-enhanced youtube-nocookie.com domain and are loaded exclusively after an explicit user click.",
        channelsHeading: "CHANNELS",
        privateEventsLabel: "Looking for Weddings or Private Events?",
        privateEventsSoon: "Dedicated Private Events Site — Coming Soon",
        privateEventsLink: "Visit Private Events Site ↗",
        copyright: "© 2026 Alessio Pancella — All Rights Reserved.",
      },
      modal: {
        close: "CLOSE [ESC]",
        openYoutube: "OPEN ON YOUTUBE ↗",
        notice: "Streaming via youtube-nocookie.com loaded on your explicit request.",
      },
    },
  },
};

(() => {
  "use strict";

  let currentLang = "it";
  let selectedEventType = "";
  let selectedService = "";

  const state = {
    studio: null,
    films: [],
    photos: [],
    i18n: { it: null, en: null },
  };

  const langButtons = document.querySelectorAll("[data-lang]");
  const modal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("video-modal-title");
  const modalMeta = document.getElementById("video-modal-meta");
  const modalExternal = document.getElementById("video-modal-external");
  const modalFrameHost = document.getElementById("video-modal-frame-host");
  const copyStatusSr = document.getElementById("copy-status-sr");

  // --------------------------------------------------------------------------
  // ZERO-DEPENDENCY MARKDOWN SECTION PARSER (content/*.md)
  // --------------------------------------------------------------------------
  function parseMarkdownSections(md) {
    const clean = md.replace(/<!--[\s\S]*?-->/g, "");
    const sections = {};
    let currentKey = null;
    let paraBuf = [];

    const flushPara = () => {
      if (currentKey && paraBuf.length) {
        sections[currentKey].paragraphs.push(paraBuf.join(" ").trim());
        paraBuf = [];
      }
    };

    for (const rawLine of clean.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (line.startsWith("# ") && !line.startsWith("## ")) continue;

      if (line.startsWith("## ")) {
        flushPara();
        currentKey = line.slice(3).trim().toLowerCase().replace(/\s+/g, "_");
        sections[currentKey] = { kv: {}, list: [], paragraphs: [] };
        continue;
      }

      if (!currentKey) continue;
      if (!line) {
        flushPara();
        continue;
      }

      if (line.startsWith("- ")) {
        flushPara();
        const body = line.slice(2).trim();
        const kvMatch = body.match(/^([a-z0-9_]+):(?:\s*(.*))?$/i);
        if (kvMatch) {
          sections[currentKey].kv[kvMatch[1].trim()] = (kvMatch[2] || "").trim();
        } else if (body.includes("|")) {
          sections[currentKey].list.push(body.split("|").map((s) => s.trim()));
        }
      } else {
        paraBuf.push(line);
      }
    }
    flushPara();
    return sections;
  }

  async function loadMarkdown(path) {
    const res = await fetch(path, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
    return parseMarkdownSections(await res.text());
  }

  function buildYoutubeEmbedUrl(id) {
    const safeId = encodeURIComponent(id);
    return `https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&controls=0&rel=0&iv_load_policy=3&playsinline=1&loop=1&playlist=${safeId}`;
  }

  function buildYoutubeWatchUrl(id) {
    return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  }

  // --------------------------------------------------------------------------
  // HYDRATE STUDIO INFO
  // --------------------------------------------------------------------------
  function hydrateStudio() {
    const s = state.studio;
    if (!s) return;

    document.getElementById("brand-name").textContent = s.brand;
    document.getElementById("contact-landline").textContent = s.phone_landline;
    document.getElementById("contact-landline").href = s.phone_landline_href;
    document.getElementById("contact-mobile").textContent = s.phone_mobile;
    document.getElementById("contact-mobile").href = s.phone_mobile_href;
    document.getElementById("contact-address").textContent = s.address;
    document.getElementById("contact-maps").href = s.maps_href;

    document.getElementById("instagram-cta").href = s.instagram_href;
    document.getElementById("footer-instagram").href = s.instagram_href;
    document.getElementById("footer-youtube").href = s.youtube_href;
    document.getElementById("footer-b2b").href = s.b2b_href || "../";

    document.getElementById("footer-brand").textContent = s.brand;
    document.getElementById("footer-address").textContent = s.address;
    document.getElementById("footer-piva").textContent = s.piva;

    const pecWrap = document.getElementById("footer-pec-wrap");
    if (s.pec && s.pec.trim()) {
      document.getElementById("footer-pec").textContent = s.pec;
      pecWrap.hidden = false;
    } else {
      pecWrap.hidden = true;
    }
  }

  function getField(secMap, path) {
    const [section, key] = path.split(".");
    const sec = secMap[section];
    if (!sec) return undefined;
    if (key === "body") return sec.paragraphs.join(" ");
    return sec.kv[key];
  }

  // --------------------------------------------------------------------------
  // RENDER LANGUAGE
  // --------------------------------------------------------------------------
  function renderLanguage(lang) {
    const t = state.i18n[lang];
    if (!t) return;

    currentLang = lang;
    document.documentElement.lang = lang;
    if (t.meta?.kv.page_title) document.title = t.meta.kv.page_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t.meta?.kv.meta_description) {
      metaDesc.setAttribute("content", t.meta.kv.meta_description);
    }

    if (t.nav?.kv.aria_primary) {
      document.getElementById("primary-nav").setAttribute("aria-label", t.nav.kv.aria_primary);
    }
    if (t.nav?.kv.aria_language) {
      document.getElementById("lang-group").setAttribute("aria-label", t.nav.kv.aria_language);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getField(t, el.dataset.i18n);
      if (typeof value === "string" && value.length > 0) {
        el.textContent = value;
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Highlights
    const hlEl = document.getElementById("highlights-strip");
    const hlClasses = ["highlight-card--rose", "highlight-card--champagne", "highlight-card--blush"];
    hlEl.innerHTML = "";
    (t.highlights?.list || []).forEach(([title, sub], idx) => {
      const div = document.createElement("div");
      div.className = `highlight-card ${hlClasses[idx % hlClasses.length]}`;
      div.innerHTML = `<strong>${escapeHtml(title)}</strong><span>${escapeHtml(sub)}</span>`;
      hlEl.appendChild(div);
    });

    // Films
    renderFilms(t);

    // Photos
    renderPhotos();

    // Abruzzo services
    const abrEl = document.getElementById("abruzzo-grid");
    abrEl.innerHTML = "";
    (t.abruzzo_services?.list || []).forEach(([num, title, desc]) => {
      const art = document.createElement("article");
      art.className = "soft-card";
      art.innerHTML = `<span class="soft-num">${escapeHtml(num)}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(desc)}</p>`;
      abrEl.appendChild(art);
    });

    // Family list
    const famEl = document.getElementById("family-grid");
    famEl.innerHTML = "";
    (t.family_list?.list || []).forEach(([title, desc]) => {
      const art = document.createElement("article");
      art.className = "soft-card soft-card--rose";
      art.innerHTML = `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(desc)}</p>`;
      famEl.appendChild(art);
    });

    // Quote chips
    renderQuoteBuilder(t);
  }

  function renderFilms(t) {
    const grid = document.getElementById("films-grid");
    grid.innerHTML = "";
    state.films.forEach((film) => {
      const category = currentLang === "en" ? film.categoryEn : film.categoryIt;
      const title = currentLang === "en" ? film.titleEn : film.titleIt;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "film-card";
      btn.setAttribute("aria-label", `${t.films?.kv.play_label || "Play"}: ${title}`);
      btn.innerHTML = `
        <div class="film-card-top">
          <span class="film-badge">${escapeHtml(category)}</span>
          <span class="film-play-circle" aria-hidden="true">▶</span>
        </div>
        <h3 class="film-title">${escapeHtml(title)}</h3>
        <p class="film-meta">${escapeHtml(film.location)} · ${escapeHtml(film.year)}</p>
      `;
      btn.addEventListener("click", () => {
        openVideoModal({
          youtubeId: film.youtubeId,
          title,
          meta: `${category} · ${film.location}`,
        });
      });
      grid.appendChild(btn);
    });
  }

  function renderPhotos() {
    const grid = document.getElementById("photos-grid");
    grid.innerHTML = "";
    state.photos.forEach((p) => {
      const tag = currentLang === "en" ? p.tagEn : p.tagIt;
      const caption = currentLang === "en" ? p.captionEn : p.captionIt;
      const fig = document.createElement("figure");
      fig.className = "photo-card";
      fig.innerHTML = `
        <a href="${escapeAttr(p.instagramUrl)}" target="_blank" rel="noopener noreferrer">
          <img src="photos/${escapeAttr(p.filename)}" alt="${escapeAttr(caption)}" loading="lazy" />
          <figcaption>
            <span class="photo-tag">${escapeHtml(tag)}</span>
            <span class="photo-caption">${escapeHtml(caption)}</span>
          </figcaption>
        </a>
      `;
      grid.appendChild(fig);
    });
  }

  // --------------------------------------------------------------------------
  // GUIDED QUOTE TEMPLATE BUILDER (Zero CRM, Zero Cookies)
  // --------------------------------------------------------------------------
  function renderQuoteBuilder(t) {
    const q = t.quote?.kv || {};
    const eventTypes = (q.event_types || "").split(",").map((s) => s.trim()).filter(Boolean);
    const services = (q.services_options || "").split(",").map((s) => s.trim()).filter(Boolean);

    selectedEventType = eventTypes[0] || "";
    selectedService = services[0] || "";

    const typeHost = document.getElementById("event-type-chips");
    typeHost.setAttribute("aria-label", q.event_type_label || "Event type");
    typeHost.innerHTML = "";
    eventTypes.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip${label === selectedEventType ? " is-selected" : ""}`;
      btn.textContent = label;
      btn.setAttribute("aria-pressed", String(label === selectedEventType));
      btn.addEventListener("click", () => {
        selectedEventType = label;
        typeHost.querySelectorAll(".chip").forEach((c) => {
          const on = c.textContent === selectedEventType;
          c.classList.toggle("is-selected", on);
          c.setAttribute("aria-pressed", String(on));
        });
        updateQuoteTemplate();
      });
      typeHost.appendChild(btn);
    });

    const srvHost = document.getElementById("service-chips");
    srvHost.setAttribute("aria-label", q.services_label || "Services");
    srvHost.innerHTML = "";
    services.forEach((label) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip${label === selectedService ? " is-selected" : ""}`;
      btn.textContent = label;
      btn.setAttribute("aria-pressed", String(label === selectedService));
      btn.addEventListener("click", () => {
        selectedService = label;
        srvHost.querySelectorAll(".chip").forEach((c) => {
          const on = c.textContent === selectedService;
          c.classList.toggle("is-selected", on);
          c.setAttribute("aria-pressed", String(on));
        });
        updateQuoteTemplate();
      });
      srvHost.appendChild(btn);
    });

    updateQuoteTemplate();
  }

  function buildQuoteBody() {
    if (currentLang === "en") {
      return [
        "Hello Alessio,",
        "",
        "We would love to check your availability and receive a quote:",
        `- Event type: ${selectedEventType}`,
        `- Services: ${selectedService}`,
        "- Preferred date (or month/year): [insert date]",
        "- Location / Area in Abruzzo: [e.g. Costa dei Trabocchi / Lanciano / TBD]",
        "- Approximate guest count: [insert number]",
        "- Notes or ideas: [tell us about your vision]",
        "",
        "Thank you!",
      ].join("\n");
    }
    return [
      "Ciao Alessio,",
      "",
      "Vorremmo verificare la tua disponibilità e ricevere un preventivo:",
      `- Tipo di evento: ${selectedEventType}`,
      `- Servizi richiesti: ${selectedService}`,
      "- Data prevista (o mese/anno): [inserisci data]",
      "- Location / Zona in Abruzzo: [es. Costa dei Trabocchi / Lanciano / Da definire]",
      "- Numero indicativo di ospiti: [inserisci numero]",
      "- Note o idee: [raccontaci cosa immagini]",
      "",
      "Grazie!",
    ].join("\n");
  }

  function updateQuoteTemplate() {
    const body = buildQuoteBody();
    const email = state.studio?.email || "info@alessiopancella.it";
    const waNum = state.studio?.whatsapp_number || "393505311018";
    const subject =
      state.i18n[currentLang]?.quote?.kv.mail_subject ||
      "Richiesta Preventivo Evento — Alessio Pancella";

    document.getElementById("quote-template-preview").textContent = body;
    document.getElementById("quote-email-btn").href =
      `mailto:${email}?subject=${encodeURIComponent(`${subject} (${selectedEventType})`)}&body=${encodeURIComponent(body)}`;
    document.getElementById("quote-whatsapp-btn").href =
      `https://wa.me/${waNum}?text=${encodeURIComponent(body)}`;
  }

  // Copy template button
  const copyBtn = document.getElementById("quote-copy-btn");
  copyBtn.addEventListener("click", async () => {
    const q = state.i18n[currentLang]?.quote?.kv;
    const span = copyBtn.querySelector("span");
    try {
      await navigator.clipboard.writeText(buildQuoteBody());
      span.textContent = q?.copied || "Copiato ✓";
      copyStatusSr.textContent = q?.copied_sr || "Modello copiato";
      setTimeout(() => {
        span.textContent = state.i18n[currentLang]?.quote?.kv.copy_cta || "Copia Modello";
        copyStatusSr.textContent = "";
      }, 1800);
    } catch {
      window.location.href = document.getElementById("quote-email-btn").href;
    }
  });

  // --------------------------------------------------------------------------
  // VIDEO MODAL
  // --------------------------------------------------------------------------
  function openVideoModal({ youtubeId, title, meta }) {
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalExternal.href = buildYoutubeWatchUrl(youtubeId);

    modalFrameHost.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = buildYoutubeEmbedUrl(youtubeId);
    iframe.title = title;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    modalFrameHost.appendChild(iframe);

    modal.showModal();
  }

  modal.addEventListener("close", () => {
    modalFrameHost.innerHTML = "";
    modal.returnValue = "";
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    modal.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e, modal);
    });
    modal.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e, modal)) {
        modal.close();
      }
    });
  }

  document.getElementById("hero-film-btn").addEventListener("click", () => {
    const id = state.studio?.hero_film_youtube_id || "n7niC-Kxykw";
    openVideoModal({
      youtubeId: id,
      title: "Aurélie & Christophe — Costa dei Trabocchi",
      meta: "WEDDING CINEMA · ABRUZZO",
    });
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) {
        renderLanguage(btn.dataset.lang);
      }
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  async function init() {
    try {
      const [studioSec, itSec, enSec] = await Promise.all([
        loadMarkdown("content/studio.md"),
        loadMarkdown("content/it.md"),
        loadMarkdown("content/en.md"),
      ]);

      state.studio = studioSec.info?.kv || {};
      state.films = (studioSec.films?.list || []).map((row) => ({
        code: row[0] || "",
        youtubeId: row[1] || "",
        categoryIt: row[2] || "",
        categoryEn: row[3] || row[2] || "",
        location: row[4] || "",
        titleIt: row[5] || "",
        titleEn: row[6] || row[5] || "",
        year: row[7] || "",
      }));
      state.photos = (studioSec.photos?.list || []).map((row) => ({
        filename: row[0] || "",
        instagramUrl: row[1] || state.studio.instagram_href || "#",
        tagIt: row[2] || "",
        tagEn: row[3] || row[2] || "",
        captionIt: row[4] || "",
        captionEn: row[5] || row[4] || "",
      }));
      state.i18n.it = itSec;
      state.i18n.en = enSec;

      hydrateStudio();
      renderLanguage("it");
    } catch (err) {
      console.error("Failed to load Private Events Markdown content:", err);
    }
  }

  init();
})();

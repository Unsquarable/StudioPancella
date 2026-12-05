(() => {
  "use strict";

  // Strictly in-memory state (zero cookies, zero localStorage)
  let currentLang = "it";
  let currentScheme = "dark";
  let redVideoLoaded = false;

  const state = {
    studio: null,
    works: [],
    i18n: { it: null, en: null },
  };

  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const invertBtn = document.getElementById("invert-btn");
  const langButtons = document.querySelectorAll("[data-lang]");
  const modal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("video-modal-title");
  const modalMeta = document.getElementById("video-modal-meta");
  const modalExternal = document.getElementById("video-modal-external");
  const modalFrameHost = document.getElementById("video-modal-frame-host");
  const copyStatusSr = document.getElementById("copy-status-sr");

  // --------------------------------------------------------------------------
  // ZERO-DEPENDENCY MARKDOWN SECTION PARSER (content/*.md)
  // Parses ## Heading sections into { kv: {}, list: [], paragraphs: [] }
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
        currentKey = line
          .slice(3)
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "_");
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

  function buildMailto(subject) {
    const email = state.studio?.email || "info@alessiopancella.it";
    return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  }

  function buildYoutubeEmbedUrl(id) {
    const safeId = encodeURIComponent(id);
    return `https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&controls=0&rel=0&iv_load_policy=3&playsinline=1&loop=1&playlist=${safeId}`;
  }

  function buildYoutubeWatchUrl(id) {
    return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  }

  // --------------------------------------------------------------------------
  // HYDRATE STUDIO SETTINGS FROM content/studio.md
  // --------------------------------------------------------------------------
  function hydrateStudioFields() {
    const s = state.studio;
    if (!s) return;

    document.getElementById("brand-name").textContent = s.brand;
    document.getElementById("hero-coords").textContent = s.coordinates;
    document.getElementById("hero-reel-duration").textContent = `[${s.hero_reel_duration}]`;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = s.email;
    emailLink.href = `mailto:${s.email}`;

    const landline = document.getElementById("contact-landline");
    landline.textContent = s.phone_landline;
    landline.href = s.phone_landline_href;

    const mobile = document.getElementById("contact-mobile");
    mobile.textContent = s.phone_mobile;
    mobile.href = s.phone_mobile_href;

    document.getElementById("contact-whatsapp").href = s.whatsapp_href;
    document.getElementById("contact-address").textContent = s.address;
    document.getElementById("contact-maps").href = s.maps_href;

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

    document.getElementById("footer-youtube").href = s.youtube_href;
    document.getElementById("footer-linkedin").href = s.linkedin_href;

    const peHref = s.private_events_href || "eventi/";
    const navPe = document.getElementById("nav-private-events");
    if (navPe) navPe.href = peHref;
    const footerMenuPe = document.getElementById("footer-menu-private-events");
    if (footerMenuPe) footerMenuPe.href = peHref;
  }

  // --------------------------------------------------------------------------
  // RENDER LANGUAGE FROM content/{lang}.md
  // --------------------------------------------------------------------------
  function getField(secMap, path) {
    const [section, key] = path.split(".");
    const sec = secMap[section];
    if (!sec) return undefined;
    if (key === "body") return sec.paragraphs.join(" ");
    return sec.kv[key];
  }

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

    // Localized ARIA labels
    if (t.nav?.kv.aria_primary) {
      document.getElementById("primary-nav").setAttribute("aria-label", t.nav.kv.aria_primary);
    }
    if (t.nav?.kv.aria_language) {
      document.getElementById("lang-group").setAttribute("aria-label", t.nav.kv.aria_language);
    }
    const redPlayBtn = document.getElementById("red-play-btn");
    if (redPlayBtn && t.red?.kv.aria_play) {
      redPlayBtn.setAttribute("aria-label", t.red.kv.aria_play);
    }

    // Simple text bindings
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getField(t, el.dataset.i18n);
      if (typeof value === "string" && value.length > 0) {
        el.textContent = value;
      }
    });

    // Update language buttons
    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Localized mailto links
    const screenerMailto = buildMailto(t.hero.kv.cta_screener_subject);
    document.getElementById("hero-screener-link").href = screenerMailto;
    document.getElementById("work-screener-link").href = screenerMailto;
    document.getElementById("mailto-screener-btn").href = screenerMailto;
    document.getElementById("mailto-project-btn").href = buildMailto(
      t.contact.kv.mailto_project_subject
    );

    // Render works
    renderWorks(t);

    // Render RED specs
    const specsEl = document.getElementById("red-specs");
    specsEl.innerHTML = "";
    (t.red_specs?.list || []).forEach(([label, value]) => {
      const cell = document.createElement("div");
      cell.className = "spec-cell";
      cell.innerHTML = `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`;
      specsEl.appendChild(cell);
    });

    // Render NDA protocol pillars
    const protoEl = document.getElementById("protocol-grid");
    protoEl.innerHTML = "";
    (t.protocol_pillars?.list || []).forEach(([num, title, body]) => {
      const card = document.createElement("article");
      card.className = "protocol-card";
      card.innerHTML = `
        <div class="protocol-num">${escapeHtml(num)} // PROTOCOL</div>
        <h3 class="protocol-title">${escapeHtml(title)}</h3>
        <p class="protocol-body">${escapeHtml(body)}</p>
      `;
      protoEl.appendChild(card);
    });

    // Render services
    const servicesEl = document.getElementById("services-list");
    servicesEl.innerHTML = "";
    (t.services?.list || []).forEach(([code, name, desc]) => {
      const li = document.createElement("li");
      li.className = "service-item";
      li.innerHTML = `
        <span class="service-code">${escapeHtml(code)}/</span>
        <div>
          <h4 class="service-name">${escapeHtml(name)}</h4>
          <p class="service-desc">${escapeHtml(desc)}</p>
        </div>
      `;
      servicesEl.appendChild(li);
    });

    // Render bio paragraphs
    const bioEl = document.getElementById("bio-paragraphs");
    bioEl.innerHTML = "";
    (t.bio?.paragraphs || []).forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      bioEl.appendChild(p);
    });

    // Render studio stats
    const statsEl = document.getElementById("studio-stats");
    statsEl.innerHTML = "";
    (t.stats?.list || []).forEach(([value, label]) => {
      const cell = document.createElement("div");
      cell.className = "stat-cell";
      cell.innerHTML = `<dt>${escapeHtml(value)}</dt><dd>${escapeHtml(label)}</dd>`;
      statsEl.appendChild(cell);
    });

    // Render private events footer slot
    const peTarget = document.getElementById("private-events-target");
    if (state.studio?.private_events_href) {
      peTarget.innerHTML = `<a href="${escapeAttr(state.studio.private_events_href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.kv.private_events_link)}</a>`;
    } else {
      peTarget.innerHTML = `<span class="mono-dim">${escapeHtml(t.footer.kv.private_events_soon)}</span>`;
    }
  }

  function renderWorks(t) {
    const list = document.getElementById("works-list");
    list.innerHTML = "";

    state.works.forEach((item) => {
      const title = currentLang === "en" ? item.titleEn : item.titleIt;
      const category = currentLang === "en" ? item.categoryEn : item.categoryIt;

      if (item.type === "nda") {
        const row = document.createElement("div");
        row.className = "work-row work-row--nda";
        row.innerHTML = `
          <span class="work-code">${escapeHtml(item.code)}</span>
          <div class="work-main">
            <div class="work-kicker">
              <span class="redacted-bar" aria-hidden="true">${escapeHtml(item.client)}</span>
              <span class="sr-only">${escapeHtml(t.work.kv.redacted_sr)}</span>
              <span>·</span>
              <span>${escapeHtml(category)}</span>
              <span>·</span>
              <span>${escapeHtml(item.year)}</span>
            </div>
            <div class="work-title">${escapeHtml(title)}</div>
          </div>
          <span class="work-action">${escapeHtml(t.work.kv.action_nda)}</span>
        `;
        list.appendChild(row);
        return;
      }

      if (item.type === "link") {
        const a = document.createElement("a");
        a.className = "work-row work-row--interactive";
        a.href = item.target;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <span class="work-code">${escapeHtml(item.code)}</span>
          <div class="work-main">
            <div class="work-kicker">
              <span class="work-client">${escapeHtml(item.client)}</span>
              <span>·</span>
              <span>${escapeHtml(category)}</span>
              <span>·</span>
              <span>${escapeHtml(item.year)}</span>
              <span>·</span>
              <span>${escapeHtml(item.meta)}</span>
            </div>
            <div class="work-title">${escapeHtml(title)}</div>
          </div>
          <span class="work-action">${escapeHtml(t.work.kv.action_link)}</span>
        `;
        list.appendChild(a);
        return;
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-row work-row--interactive";
      btn.innerHTML = `
        <span class="work-code">${escapeHtml(item.code)}</span>
        <div class="work-main">
          <div class="work-kicker">
            <span class="work-client">${escapeHtml(item.client)}</span>
            <span>·</span>
            <span>${escapeHtml(category)}</span>
            <span>·</span>
            <span>${escapeHtml(item.year)}</span>
            <span>·</span>
            <span>${escapeHtml(item.meta)}</span>
          </div>
          <div class="work-title">${escapeHtml(title)}</div>
        </div>
        <span class="work-action">${escapeHtml(t.work.kv.action_video)}</span>
      `;
      btn.addEventListener("click", () => {
        openVideoModal({
          youtubeId: item.target,
          title: `${item.client} — ${title}`,
          meta: `${item.code} // ${category} · ${item.year}`,
        });
      });
      list.appendChild(btn);
    });
  }

  // --------------------------------------------------------------------------
  // VIDEO MODAL (Native <dialog> + youtube-nocookie click-to-load)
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

  document.getElementById("hero-reel-btn").addEventListener("click", () => {
    const id = state.studio?.hero_reel_youtube_id || "KS73equomm0";
    const brand = state.studio?.brand || "ALESSIO PANCELLA";
    const label = state.i18n[currentLang]?.hero?.kv.cta_reel || "REEL";
    openVideoModal({
      youtubeId: id,
      title: `${brand} — ${label}`,
      meta: "SHOWREEL // RED DIGITAL CINEMA",
    });
  });

  document.getElementById("red-play-btn").addEventListener("click", () => {
    if (redVideoLoaded) return;
    redVideoLoaded = true;
    const id = state.studio?.red_partner_youtube_id || "KS73equomm0";
    const slot = document.getElementById("red-player-slot");
    slot.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = buildYoutubeEmbedUrl(id);
    iframe.title = "Partner RED Digital Cinema Showcase";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    slot.appendChild(iframe);
  });

  // --------------------------------------------------------------------------
  // MONOCHROME INVERT TOGGLE (Zero cookies / zero localStorage)
  // --------------------------------------------------------------------------
  invertBtn.addEventListener("click", () => {
    currentScheme = currentScheme === "dark" ? "light" : "dark";
    metaColorScheme.setAttribute("content", currentScheme);
    invertBtn.setAttribute("aria-pressed", String(currentScheme === "light"));
  });

  // --------------------------------------------------------------------------
  // LANGUAGE SWITCHER
  // --------------------------------------------------------------------------
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== currentLang) {
        renderLanguage(btn.dataset.lang);
      }
    });
  });

  // --------------------------------------------------------------------------
  // ONE-CLICK EMAIL COPY (with screen-reader status announcement)
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn.addEventListener("click", async () => {
    const email = state.studio?.email || "info@alessiopancella.it";
    const t = state.i18n[currentLang]?.contact?.kv;
    const span = copyEmailBtn.querySelector("span");
    try {
      await navigator.clipboard.writeText(email);
      span.textContent = t?.copied || "COPIATA ✓";
      copyStatusSr.textContent = t?.copied_sr || "Email copiata";
      setTimeout(() => {
        span.textContent = state.i18n[currentLang]?.contact?.kv.copy_email || "COPIA EMAIL";
        copyStatusSr.textContent = "";
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // --------------------------------------------------------------------------
  // LIVE 24FPS TIMECODE TICKER (Decorative; respects prefers-reduced-motion)
  // --------------------------------------------------------------------------
  const tcEl = document.getElementById("timecode");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (tcEl && !reducedMotion) {
    let frame = 8;
    let sec = 12;
    let min = 4;
    const pad = (n) => String(n).padStart(2, "0");
    setInterval(() => {
      frame = (frame + 1) % 24;
      if (frame === 0) {
        sec = (sec + 1) % 60;
        if (sec === 0) min = (min + 1) % 60;
      }
      tcEl.textContent = `TC 01:${pad(min)}:${pad(sec)}:${pad(frame)}`;
    }, 125);
  }

  // --------------------------------------------------------------------------
  // HELPERS & BOOT
  // --------------------------------------------------------------------------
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
      state.works = (studioSec.works?.list || []).map((row) => ({
        code: row[0] || "",
        type: (row[1] || "video").toLowerCase(),
        client: row[2] || "",
        year: row[3] || "",
        meta: row[4] || "",
        target: row[5] || "",
        categoryIt: row[6] || "",
        categoryEn: row[7] || row[6] || "",
        titleIt: row[8] || "",
        titleEn: row[9] || row[8] || "",
      }));
      state.i18n.it = itSec;
      state.i18n.en = enSec;

      hydrateStudioFields();
      renderLanguage("it");
    } catch (err) {
      // Pre-rendered Italian HTML in index.html remains intact as fallback
      console.error("Failed to load Markdown content:", err);
    }
  }

  init();
})();

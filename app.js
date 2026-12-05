(() => {
  "use strict";

  const data = window.SITE_CONTENT;
  if (!data) return;

  // Strictly in-memory state (zero cookies, zero localStorage)
  let currentLang = "it";
  let currentScheme = "dark";
  let redVideoLoaded = false;

  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const invertBtn = document.getElementById("invert-btn");
  const langButtons = document.querySelectorAll("[data-lang]");
  const modal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("video-modal-title");
  const modalMeta = document.getElementById("video-modal-meta");
  const modalExternal = document.getElementById("video-modal-external");
  const modalFrameHost = document.getElementById("video-modal-frame-host");

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), obj);
  }

  function buildMailto(subject) {
    return `mailto:${data.studio.email}?subject=${encodeURIComponent(subject)}`;
  }

  function buildYoutubeEmbedUrl(id) {
    const safeId = encodeURIComponent(id);
    return `https://www.youtube-nocookie.com/embed/${safeId}?autoplay=1&controls=0&rel=0&iv_load_policy=3&playsinline=1&loop=1&playlist=${safeId}`;
  }

  function buildYoutubeWatchUrl(id) {
    return `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  }

  // --------------------------------------------------------------------------
  // RENDER STATIC STUDIO FIELDS
  // --------------------------------------------------------------------------
  function hydrateStudioFields() {
    const s = data.studio;
    document.getElementById("brand-name").textContent = s.brand;
    document.getElementById("hero-coords").textContent = s.coordinates;
    document.getElementById("hero-reel-duration").textContent = `[${s.heroReelDuration}]`;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = s.email;
    emailLink.href = `mailto:${s.email}`;

    const landline = document.getElementById("contact-landline");
    landline.textContent = s.phoneLandline;
    landline.href = s.phoneLandlineHref;

    const mobile = document.getElementById("contact-mobile");
    mobile.textContent = s.phoneMobile;
    mobile.href = s.phoneMobileHref;

    document.getElementById("contact-whatsapp").href = s.whatsappHref;
    document.getElementById("contact-address").textContent = s.addressLine;
    document.getElementById("contact-maps").href = s.mapsHref;

    document.getElementById("footer-brand").textContent = s.brand;
    document.getElementById("footer-address").textContent = s.addressLine;
    document.getElementById("footer-piva").textContent = s.piva;

    const pecWrap = document.getElementById("footer-pec-wrap");
    if (s.pec && s.pec.trim()) {
      document.getElementById("footer-pec").textContent = s.pec;
      pecWrap.hidden = false;
    }

    document.getElementById("footer-youtube").href = s.youtubeHref;
    document.getElementById("footer-linkedin").href = s.linkedinHref;
  }

  // --------------------------------------------------------------------------
  // RENDER LANGUAGE-DEPENDENT CONTENT
  // --------------------------------------------------------------------------
  function renderLanguage(lang) {
    currentLang = lang;
    const t = data.i18n[lang];
    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

    // Simple text bindings
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNested(t, el.dataset.i18n);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    // Update language buttons
    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Mailto links with localized subject lines
    const screenerMailto = buildMailto(t.hero.ctaScreenerSubject);
    document.getElementById("hero-screener-link").href = screenerMailto;
    document.getElementById("work-screener-link").href = screenerMailto;
    document.getElementById("mailto-screener-btn").href = screenerMailto;
    document.getElementById("mailto-project-btn").href = buildMailto(t.contact.mailtoProjectSubject);

    // Render works list
    renderWorks(t);

    // Render RED specs
    const specsEl = document.getElementById("red-specs");
    specsEl.innerHTML = "";
    t.red.specs.forEach((spec) => {
      const cell = document.createElement("div");
      cell.className = "spec-cell";
      cell.innerHTML = `<dt>${escapeHtml(spec.label)}</dt><dd>${escapeHtml(spec.value)}</dd>`;
      specsEl.appendChild(cell);
    });

    // Render NDA protocol pillars
    const protoEl = document.getElementById("protocol-grid");
    protoEl.innerHTML = "";
    t.protocol.pillars.forEach((p) => {
      const card = document.createElement("article");
      card.className = "protocol-card";
      card.innerHTML = `
        <div class="protocol-num">${escapeHtml(p.num)} // PROTOCOL</div>
        <h3 class="protocol-title">${escapeHtml(p.title)}</h3>
        <p class="protocol-body">${escapeHtml(p.body)}</p>
      `;
      protoEl.appendChild(card);
    });

    // Render services
    const servicesEl = document.getElementById("services-list");
    servicesEl.innerHTML = "";
    t.capabilities.services.forEach((srv) => {
      const li = document.createElement("li");
      li.className = "service-item";
      li.innerHTML = `
        <span class="service-code">${escapeHtml(srv.code)}/</span>
        <div>
          <h4 class="service-name">${escapeHtml(srv.name)}</h4>
          <p class="service-desc">${escapeHtml(srv.desc)}</p>
        </div>
      `;
      servicesEl.appendChild(li);
    });

    // Render bio paragraphs
    const bioEl = document.getElementById("bio-paragraphs");
    bioEl.innerHTML = "";
    t.capabilities.bioParagraphs.forEach((para) => {
      const p = document.createElement("p");
      p.textContent = para;
      bioEl.appendChild(p);
    });

    // Render studio stats
    const statsEl = document.getElementById("studio-stats");
    statsEl.innerHTML = "";
    t.capabilities.stats.forEach((st) => {
      const cell = document.createElement("div");
      cell.className = "stat-cell";
      cell.innerHTML = `<dt>${escapeHtml(st.value)}</dt><dd>${escapeHtml(st.label)}</dd>`;
      statsEl.appendChild(cell);
    });

    // Render private events footer slot
    const peTarget = document.getElementById("private-events-target");
    if (data.studio.privateEventsHref) {
      peTarget.innerHTML = `<a href="${escapeAttr(data.studio.privateEventsHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.footer.privateEventsLink)}</a>`;
    } else {
      peTarget.innerHTML = `<span class="mono-dim">${escapeHtml(t.footer.privateEventsSoon)}</span>`;
    }
  }

  function renderWorks(t) {
    const list = document.getElementById("works-list");
    list.innerHTML = "";

    data.works.forEach((item) => {
      const title = item.title[currentLang] || item.title.it;
      const category = item.category[currentLang] || item.category.it;

      if (item.type === "nda") {
        const row = document.createElement("div");
        row.className = "work-row work-row--nda";
        row.innerHTML = `
          <span class="work-code">${escapeHtml(item.code)}</span>
          <div class="work-main">
            <div class="work-kicker">
              <span class="redacted-bar" aria-label="Redacted client">${escapeHtml(item.redactedClient)}</span>
              <span>·</span>
              <span>${escapeHtml(category)}</span>
              <span>·</span>
              <span>${escapeHtml(item.year)}</span>
            </div>
            <div class="work-title">${escapeHtml(title)}</div>
          </div>
          <span class="work-action">${escapeHtml(t.work.actionNda)}</span>
        `;
        list.appendChild(row);
        return;
      }

      if (item.type === "link") {
        const a = document.createElement("a");
        a.className = "work-row work-row--interactive";
        a.href = item.url;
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
          <span class="work-action">${escapeHtml(t.work.actionLink)}</span>
        `;
        list.appendChild(a);
        return;
      }

      // Default: click-to-load video modal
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
        <span class="work-action">${escapeHtml(t.work.actionVideo)}</span>
      `;
      btn.addEventListener("click", () => {
        openVideoModal({
          youtubeId: item.youtubeId,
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

  // Stop playback and clear iframe on close
  modal.addEventListener("close", () => {
    modalFrameHost.innerHTML = "";
    modal.returnValue = "";
  });

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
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

  // Hero reel button
  document.getElementById("hero-reel-btn").addEventListener("click", () => {
    const t = data.i18n[currentLang];
    openVideoModal({
      youtubeId: data.studio.heroReelYoutubeId,
      title: `${data.studio.brand} — ${t.hero.ctaReel}`,
      meta: "SHOWREEL // RED DIGITAL CINEMA",
    });
  });

  // Inline RED partner click-to-load showcase
  document.getElementById("red-play-btn").addEventListener("click", () => {
    if (redVideoLoaded) return;
    redVideoLoaded = true;
    const slot = document.getElementById("red-player-slot");
    slot.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = buildYoutubeEmbedUrl(data.studio.redPartnerYoutubeId);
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
  // ONE-CLICK EMAIL COPY
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn.addEventListener("click", async () => {
    const t = data.i18n[currentLang];
    const span = copyEmailBtn.querySelector("span");
    try {
      await navigator.clipboard.writeText(data.studio.email);
      span.textContent = t.contact.copied;
      setTimeout(() => {
        span.textContent = data.i18n[currentLang].contact.copyEmail;
      }, 1800);
    } catch {
      window.location.href = `mailto:${data.studio.email}`;
    }
  });

  // --------------------------------------------------------------------------
  // LIVE 24FPS TIMECODE TICKER (Respects prefers-reduced-motion)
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
  // HELPERS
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

  // Boot
  hydrateStudioFields();
  renderLanguage("it");
})();

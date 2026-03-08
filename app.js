
(function () {
  const SITE = window.SITE_CONTENT;
  const pageId = document.body.dataset.page;
  let currentLang = localStorage.getItem("thailandProgramLang") || SITE.settings.defaultLanguage;

  function t(key) {
    return SITE.translations[currentLang][key] || SITE.translations.en[key] || key;
  }

  function localized(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[currentLang] || value.en || "";
  }

  function buildHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navLinks = SITE.navigation.map(item => {
      const isActive = (pageId === "home" && item.slug === "index") || pageId === item.slug;
      return `<a class="nav-link ${isActive ? "active" : ""}" href="${item.file}">${t(item.labelKey)}</a>`;
    }).join("");

    header.innerHTML = `
      <header class="site-header">
        <div class="top-strip">
          <div class="container top-strip-inner">
            <div>${t("heroEyebrow")}</div>
            <div>${localized(SITE.settings.headerNote)}</div>
          </div>
        </div>
        <div class="container topbar">
          <a class="brand" href="index.html" aria-label="${SITE.settings.siteName}">
            <div class="brand-mark">${SITE.settings.brandInitials || 'TP'}</div>
            <div class="brand-copy">
              <strong>${localized(SITE.settings.logoText)}</strong>
              <span>${SITE.settings.domain}</span>
            </div>
          </a>
          <div class="header-tools desktop-only">
            <div class="lang-switch">
              <span>${t("changeLanguage")}</span>
              <button class="lang-btn ${currentLang === "en" ? "active" : ""}" data-lang="en">${t("english")}</button>
              <button class="lang-btn ${currentLang === "th" ? "active" : ""}" data-lang="th">${t("thai")}</button>
            </div>
          </div>
          <button class="menu-toggle" id="menuToggle" aria-label="Open menu">☰</button>
        </div>
        <nav class="nav-wrap" id="navWrap">
          <div class="container nav-inner">
            <div class="nav-links">${navLinks}</div>
            <div class="lang-switch mobile-only">
              <span>${t("changeLanguage")}</span>
              <button class="lang-btn ${currentLang === "en" ? "active" : ""}" data-lang="en">${t("english")}</button>
              <button class="lang-btn ${currentLang === "th" ? "active" : ""}" data-lang="th">${t("thai")}</button>
            </div>
          </div>
        </nav>
      </header>
    `;
  }

  function buildFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-block">
            <strong>${localized(SITE.settings.logoText)}</strong>
            <p>${t("footerNote")}</p>
          </div>
          <div class="footer-block">
            <strong>${t("editNoticeTitle")}</strong>
            <p>${t("editNoticeBody")}</p>
          </div>
          <div class="footer-block">
            <strong>${t("navContact")}</strong>
            <p>${SITE.settings.domain}</p>
            <p>${t("copyright")}</p>
          </div>
        </div>
      </footer>
    `;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
  }

  function buildHomeCards() {
    const wrap = document.getElementById("home-cards");
    if (!wrap) return;
    wrap.innerHTML = SITE.homeCards.map(card => `
      <a class="card card-link" href="${card.file}">
        <h3>${t(card.titleKey)}</h3>
        <p>${localized(card.text)}</p>
        <span class="card-arrow">→</span>
      </a>
    `).join("");
  }

  function renderSection(section) {
    if (section.type === "text") {
      return `
        <section class="card content-card">
          <h2>${localized(section.title)}</h2>
          ${(section.paragraphs[currentLang] || section.paragraphs.en).map(p => `<p>${p}</p>`).join("")}
        </section>
      `;
    }
    if (section.type === "bullet") {
      return `
        <section class="card content-card">
          <h2>${localized(section.title)}</h2>
          <ul class="bullet-list">${(section.items[currentLang] || section.items.en).map(i => `<li>${i}</li>`).join("")}</ul>
        </section>
      `;
    }
    if (section.type === "note") {
      return `
        <section class="card content-card note-card">
          <h2>${localized(section.title)}</h2>
          <p>${localized(section.body)}</p>
        </section>
      `;
    }
    if (section.type === "updates") {
      return `
        <section class="card content-card">
          <h2>${localized(section.title)}</h2>
          <div class="updates-list">${(section.items[currentLang] || section.items.en).map(i => `<div class="update-item">${i}</div>`).join("")}</div>
        </section>
      `;
    }
    if (section.type === "table") {
      return `
        <section class="card content-card">
          <h2>${localized(section.title)}</h2>
          <div class="info-table">
            ${section.rows.map(row => `<div class="info-row"><span>${localized(row.label)}</span><strong>${localized(row.value)}</strong></div>`).join("")}
          </div>
        </section>
      `;
    }
    if (section.type === "contact") {
      return `
        <section class="card content-card">
          <h2>${t("navContact")}</h2>
          <div class="contact-list">
            ${section.entries.map(entry => `<div class="contact-item"><span>${localized(entry.label)}</span><strong>${entry.value}</strong></div>`).join("")}
          </div>
        </section>
      `;
    }
    return "";
  }

  function buildPage() {
    if (pageId === "home") return;
    const page = SITE.pages[pageId];
    if (!page) return;

    document.querySelectorAll("[data-page-title]").forEach((el, index) => {
      el.textContent = index === 0 ? t("subpageEyebrow") : localized(page.title);
    });
    const lead = document.querySelector("[data-page-lead]");
    if (lead) lead.textContent = localized(page.lead);

    const content = document.getElementById("page-content");
    if (content) content.innerHTML = page.sections.map(renderSection).join("");
    document.title = `${localized(page.title)} | ${SITE.settings.siteName}`;
  }

  function bindUi() {
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        localStorage.setItem("thailandProgramLang", currentLang);
        refresh();
      });
    });

    const menuToggle = document.getElementById("menuToggle");
    const navWrap = document.getElementById("navWrap");
    if (menuToggle && navWrap) {
      menuToggle.addEventListener("click", () => navWrap.classList.toggle("open"));
    }
  }

  function refresh() {
    buildHeader();
    buildFooter();
    applyTranslations();
    buildHomeCards();
    buildPage();
    bindUi();
  }

  refresh();
})();

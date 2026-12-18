(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const htmlEl = document.documentElement;
  const scrollProgressEl = document.getElementById("scroll-progress");
  const themeButtons = document.querySelectorAll("[data-set-theme]");
  const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const printBtn = document.getElementById("print-resume");
  const heroDownloadBtn = document.getElementById("hero-download-cv");
  const yearEl = document.getElementById("current-year");
  const toastEl = document.getElementById("toast");

  const skillFiltersEl = document.getElementById("skill-filters");
  const skillsContainerEl = document.getElementById("skills-container");
  const experienceContainerEl = document.getElementById("experience-container");
  const projectFiltersEl = document.getElementById("project-filters");
  const projectsContainerEl = document.getElementById("projects-container");
  const educationContainerEl = document.getElementById("education-container");

  const modalEl = document.getElementById("project-modal");
  const modalContentEl = document.getElementById("modal-content");
  const modalCloseBtn = document.getElementById("modal-close");

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  let activeSkillFilter = "all";
  let activeProjectFilter = "all";
  let toastTimer = null;
  let lastFocusedTrigger = null;

  const SKILL_BADGES = {
    languages: "</>",
    backend: "API",
    frontend: "UI",
    databases: "SQL",
    cloud: "AWS",
    engineering: "SYS"
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* Scroll Progress Bar */
  function initScrollProgress() {
    if (!scrollProgressEl) return;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgressEl.style.width = `${pct.toFixed(1)}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  /* Spotlight Hover Glow */
  function bindSpotlights(root = document) {
    root.querySelectorAll(".spotlight").forEach((el) => {
      if (el.dataset.spotlightBound) return;
      el.dataset.spotlightBound = "1";
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  /* Dual Theme Switcher */
  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", resolved);
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-theme") === resolved));
    });
    try {
      localStorage.setItem("portfolio-theme", resolved);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function initTheme() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("portfolio-theme");
    } catch (_) {
      savedTheme = null;
    }

    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      applyTheme("light");
    } else {
      applyTheme("dark");
    }

    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-set-theme");
        applyTheme(chosen);
      });
    });
  }

  /* Navigation & Resume Print */
  function initNavigation() {
    if (mobileMenuBtn && primaryNav) {
      mobileMenuBtn.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      });

      primaryNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          primaryNav.classList.remove("open");
          mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    if (printBtn) printBtn.addEventListener("click", () => window.print());
    if (heroDownloadBtn) heroDownloadBtn.addEventListener("click", () => window.print());

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = primaryNav ? Array.from(primaryNav.querySelectorAll("a")) : [];
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* 02 / Technical Stack */
  function renderSkillFilters() {
    if (!skillFiltersEl) return;
    const filters = [
      { id: "all", label: "All" },
      ...data.skillCategories.map((c) => ({ id: c.id, label: c.label }))
    ];

    skillFiltersEl.innerHTML = filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${f.id === activeSkillFilter ? "active" : ""}"
          data-skill-filter="${escapeHtml(f.id)}"
          role="tab"
          aria-selected="${f.id === activeSkillFilter}"
        >
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");

    skillFiltersEl.querySelectorAll("[data-skill-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillFilter = btn.getAttribute("data-skill-filter") || "all";
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function renderSkills() {
    if (!skillsContainerEl) return;
    const categories =
      activeSkillFilter === "all"
        ? data.skillCategories
        : data.skillCategories.filter((c) => c.id === activeSkillFilter);

    skillsContainerEl.innerHTML = categories
      .map(
        (cat) => `
        <article class="skill-card card spotlight">
          <h3 class="skill-card-title">
            <span class="skill-title-left">
              <span class="skill-icon">${escapeHtml(SKILL_BADGES[cat.id] || "•")}</span>
              <span>${escapeHtml(cat.label)}</span>
            </span>
            <span class="skill-count">${cat.items.length}</span>
          </h3>
          <div class="tag-list">
            ${cat.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    bindSpotlights(skillsContainerEl);
  }

  /* 03 / Career */
  function renderExperience() {
    if (!experienceContainerEl) return;
    experienceContainerEl.innerHTML = data.experience
      .map(
        (exp) => `
        <article class="career-item card spotlight ${exp.current ? "current" : ""}">
          <div class="career-top">
            <div class="career-heading">
              <span class="career-dot" aria-hidden="true"></span>
              <div>
                <h3 class="career-role">${escapeHtml(exp.role)}</h3>
                <p class="career-company">${escapeHtml(exp.company)}</p>
              </div>
            </div>
            <span class="career-period">${escapeHtml(exp.period)}</span>
          </div>
          <ul class="career-bullets">
            ${exp.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
          <div class="tag-list career-tags">
            ${exp.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    bindSpotlights(experienceContainerEl);
  }

  /* Unique Domain Vector Illustrations for Each Project */
  const PROJECT_SVGS = {
    "paddock-one": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="14" width="134" height="88" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.4" />
        <rect x="30" y="26" width="54" height="7" rx="3" fill="#38bdf8" opacity="0.7" />
        <path d="M36 74 H134 L126 56 C123 50 118 47 111 47 H67 C60 47 54 50 51 56 L42 74" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round" fill="rgba(245,158,11,0.12)" />
        <circle cx="62" cy="76" r="9" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
        <circle cx="114" cy="76" r="9" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
        <rect x="166" y="20" width="76" height="76" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4" />
        <path d="M180 38 H228 M180 50 H218 M180 62 H224" stroke="rgba(148,163,184,0.55)" stroke-width="2.2" stroke-linecap="round" />
        <rect x="180" y="72" width="48" height="12" rx="6" fill="#10b981" opacity="0.55" />
        <path d="M152 58 H166" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3 2" />
      </svg>`,
    "smart-ticketing": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="20" width="128" height="76" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.4" />
        <path d="M20 42 H148" stroke="rgba(245,158,11,0.28)" stroke-width="1.2" />
        <circle cx="34" cy="31" r="4" fill="#f59e0b" />
        <rect x="44" y="28" width="52" height="6" rx="3" fill="rgba(148,163,184,0.5)" />
        <rect x="32" y="54" width="104" height="8" rx="3" fill="rgba(56,189,248,0.28)" />
        <rect x="32" y="68" width="76" height="6" rx="3" fill="rgba(148,163,184,0.35)" />
        <rect x="32" y="80" width="44" height="6" rx="3" fill="#10b981" opacity="0.6" />
        <circle cx="204" cy="58" r="32" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.28)" stroke-width="1.4" />
        <path d="M204 26 A32 32 0 1 1 174 70" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
        <path d="M204 42 V58 L215 64" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M148 58 H172" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" />
      </svg>`,
    "nool360": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="16" width="84" height="84" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.4" />
        <path d="M36 32 V84 M54 32 V84 M72 32 V84 M90 32 V84" stroke="#f59e0b" stroke-width="2" opacity="0.55" />
        <path d="M30 42 H94 M30 58 H94 M30 74 H94" stroke="#38bdf8" stroke-width="2" opacity="0.7" />
        <rect x="128" y="16" width="112" height="24" rx="6" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.3" />
        <rect x="128" y="46" width="112" height="24" rx="6" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.3" />
        <rect x="128" y="76" width="112" height="24" rx="6" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.3" />
        <circle cx="144" cy="28" r="4" fill="#38bdf8" />
        <circle cx="144" cy="58" r="4" fill="#10b981" />
        <circle cx="144" cy="88" r="4" fill="#f59e0b" />
        <rect x="156" y="25" width="66" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
        <rect x="156" y="55" width="54" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
        <rect x="156" y="85" width="70" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
        <path d="M104 58 H128" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" />
      </svg>`,
    "telthcare": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="18" width="96" height="80" rx="12" fill="rgba(16,185,129,0.09)" stroke="#10b981" stroke-width="1.4" />
        <path d="M68 36 V78 M47 57 H89" stroke="#10b981" stroke-width="6" stroke-linecap="round" opacity="0.8" />
        <rect x="134" y="18" width="106" height="80" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.4" />
        <path d="M144 52 H160 L168 36 L178 68 L188 46 L196 52 H228" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="146" y="76" width="38" height="8" rx="4" fill="#38bdf8" opacity="0.55" />
        <rect x="190" y="76" width="38" height="8" rx="4" fill="#10b981" opacity="0.55" />
        <path d="M116 58 H134" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" />
      </svg>`,
    "textile-management": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="18" y="24" width="58" height="68" rx="8" fill="rgba(245,158,11,0.09)" stroke="#f59e0b" stroke-width="1.4" />
        <ellipse cx="47" cy="40" rx="18" ry="6" fill="rgba(245,158,11,0.28)" stroke="#f59e0b" stroke-width="1.3" />
        <path d="M29 40 V74 C29 77 37 80 47 80 C57 80 65 77 65 74 V40" stroke="#f59e0b" stroke-width="1.3" />
        <rect x="100" y="24" width="60" height="68" rx="8" fill="rgba(56,189,248,0.09)" stroke="#38bdf8" stroke-width="1.4" />
        <path d="M114 58 L124 68 L146 46" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="184" y="24" width="58" height="68" rx="8" fill="rgba(16,185,129,0.09)" stroke="#10b981" stroke-width="1.4" />
        <rect x="195" y="64" width="9" height="16" rx="2" fill="#10b981" opacity="0.6" />
        <rect x="208" y="52" width="9" height="28" rx="2" fill="#10b981" opacity="0.8" />
        <rect x="221" y="40" width="9" height="40" rx="2" fill="#38bdf8" opacity="0.75" />
        <path d="M76 58 H100 M160 58 H184" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3 2" />
      </svg>`,
    "msme": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="22" y="16" width="216" height="84" rx="10" fill="rgba(56,189,248,0.06)" stroke="rgba(148,163,184,0.28)" stroke-width="1.3" />
        <rect x="38" y="64" width="18" height="24" rx="4" fill="#f59e0b" opacity="0.6" />
        <rect x="64" y="52" width="18" height="36" rx="4" fill="#f59e0b" opacity="0.85" />
        <rect x="90" y="38" width="18" height="50" rx="4" fill="#38bdf8" opacity="0.8" />
        <rect x="116" y="28" width="18" height="60" rx="4" fill="#10b981" opacity="0.85" />
        <path d="M188 30 L216 40 V58 C216 74 203 84 188 89 C173 84 160 74 160 58 V40 L188 30 Z" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.6" />
        <path d="M177 58 L185 66 L200 49" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`,
    "broadcasting": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="22" y="18" width="144" height="80" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.4" />
        <circle cx="94" cy="58" r="20" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.5" />
        <polygon points="88,48 106,58 88,68" fill="#f59e0b" />
        <circle cx="40" cy="32" r="4" fill="#ef4444" />
        <rect x="50" y="29" width="24" height="6" rx="3" fill="rgba(239,68,68,0.45)" />
        <path d="M184 44 C194 50 194 66 184 72 M198 34 C214 46 214 70 198 82 M212 24 C234 42 234 74 212 92" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" />
      </svg>`,
    "homezy": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M30 56 L72 22 L114 56 V94 H30 V56 Z" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round" />
        <rect x="61" y="64" width="22" height="30" rx="3" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.3" />
        <rect x="134" y="22" width="104" height="72" rx="10" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.4" />
        <path d="M148 40 L153 45 L162 36 M148 58 L153 63 L162 54 M148 76 L153 81 L162 72" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="170" y="38" width="54" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
        <rect x="170" y="56" width="42" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
        <rect x="170" y="74" width="50" height="6" rx="3" fill="rgba(148,163,184,0.45)" />
      </svg>`,
    "home-automation": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="98" y="32" width="64" height="52" rx="8" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5" />
        <rect x="114" y="46" width="32" height="24" rx="4" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2" />
        <path d="M98 44 H84 M98 58 H84 M98 72 H84 M162 44 H176 M162 58 H176 M162 72 H176" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
        <circle cx="48" cy="58" r="22" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="1.4" />
        <path d="M48 44 V56 M40 52 C40 62 56 62 56 52" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" />
        <circle cx="212" cy="58" r="22" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.4" />
        <path d="M202 58 C207 50 217 50 222 58 M206 64 C209 59 215 59 218 64" stroke="#10b981" stroke-width="2" stroke-linecap="round" />
      </svg>`,
    "digital-factory": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 92 V48 L56 64 V48 L88 64 V48 L120 64 V92 H24 Z" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.5" stroke-linejoin="round" />
        <rect x="40" y="72" width="14" height="20" rx="2" fill="#38bdf8" opacity="0.4" />
        <rect x="72" y="72" width="14" height="20" rx="2" fill="#38bdf8" opacity="0.4" />
        <rect x="166" y="18" width="44" height="20" rx="5" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.3" />
        <rect x="140" y="74" width="40" height="20" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.3" />
        <rect x="194" y="74" width="40" height="20" rx="5" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="1.3" />
        <path d="M188 38 V56 M160 56 H214 M160 56 V74 M214 56 V74" stroke="#64748b" stroke-width="1.5" />
        <path d="M120 72 H140" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2" />
      </svg>`,
    "jewellery-management": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="48,26 96,26 114,50 72,94 30,50" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M30 50 H114 M48 26 L60 50 L72 94 M96 26 L84 50 L72 94" stroke="#f59e0b" stroke-width="1.2" opacity="0.7" />
        <rect x="134" y="22" width="104" height="72" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.4" />
        <rect x="148" y="36" width="46" height="7" rx="3" fill="#38bdf8" opacity="0.65" />
        <rect x="148" y="52" width="76" height="5" rx="2.5" fill="rgba(148,163,184,0.4)" />
        <rect x="148" y="64" width="60" height="5" rx="2.5" fill="rgba(148,163,184,0.3)" />
        <rect x="148" y="76" width="38" height="8" rx="4" fill="#10b981" opacity="0.6" />
      </svg>`,
    "speed24-agency": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="24" y="20" width="124" height="76" rx="10" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.4" />
        <path d="M46 42 H60 L68 72 H114 L122 50 H64" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="74" cy="82" r="4.5" fill="#f59e0b" />
        <circle cx="108" cy="82" r="4.5" fill="#f59e0b" />
        <rect x="166" y="20" width="72" height="34" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.3" />
        <path d="M178 44 L192 34 L204 39 L224 27" stroke="#10b981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <rect x="166" y="62" width="72" height="34" rx="8" fill="rgba(245,158,11,0.09)" stroke="#f59e0b" stroke-width="1.3" />
        <rect x="178" y="74" width="48" height="6" rx="3" fill="#f59e0b" opacity="0.6" />
        <rect x="178" y="84" width="32" height="4" rx="2" fill="rgba(148,163,184,0.4)" />
      </svg>`
  };

  function getProjectPreviewSvg(project) {
    return PROJECT_SVGS[project.id] || PROJECT_SVGS["nool360"];
  }

  /* 04 / Projects */
  function renderProjectFilters() {
    if (!projectFiltersEl) return;
    const counts = {
      all: data.projects.length,
      enterprise: data.projects.filter((p) => p.category === "enterprise").length,
      fullstack: data.projects.filter((p) => p.category === "fullstack").length,
      backend: data.projects.filter((p) => p.category === "backend").length
    };

    const filters = [
      { id: "all", label: `All (${counts.all})` },
      { id: "enterprise", label: `Enterprise (${counts.enterprise})` },
      { id: "fullstack", label: `Full Stack (${counts.fullstack})` },
      { id: "backend", label: `Backend & IoT (${counts.backend})` }
    ];

    projectFiltersEl.innerHTML = filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${f.id === activeProjectFilter ? "active" : ""}"
          data-project-filter="${escapeHtml(f.id)}"
          role="tab"
          aria-selected="${f.id === activeProjectFilter}"
        >
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");

    projectFiltersEl.querySelectorAll("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectFilter = btn.getAttribute("data-project-filter") || "all";
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    if (!projectsContainerEl) return;
    const list =
      activeProjectFilter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === activeProjectFilter);

    projectsContainerEl.innerHTML = list
      .map(
        (proj) => `
        <article class="project-card card spotlight">
          <div class="project-preview">
            ${getProjectPreviewSvg(proj)}
          </div>
          <div>
            <div class="project-title-row">
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <span class="project-badge">${escapeHtml(proj.categoryLabel)}</span>
            </div>
            <p class="project-stack-line">${escapeHtml(proj.stack.slice(0, 4).join(" • "))}</p>
            <p class="project-desc">${escapeHtml(proj.shortDescription)}</p>
          </div>
          <div class="project-footer">
            <span class="project-role-label">${escapeHtml(proj.subtitle)}</span>
            <button type="button" class="project-action" data-project-id="${escapeHtml(proj.id)}">
              Details &rarr;
            </button>
          </div>
        </article>`
      )
      .join("");

    projectsContainerEl.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project, btn);
      });
    });

    bindSpotlights(projectsContainerEl);
  }

  function openProjectModal(project, triggerEl) {
    if (!modalEl || !modalContentEl) return;
    lastFocusedTrigger = triggerEl || null;

    modalContentEl.innerHTML = `
      <div class="modal-meta">
        <span class="project-badge">${escapeHtml(project.categoryLabel)}</span>
        <span class="tag">${escapeHtml(project.role)}</span>
      </div>
      <h3 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h3>
      <p class="modal-subtitle">${escapeHtml(project.subtitle)}</p>
      <p class="modal-desc">${escapeHtml(project.shortDescription)}</p>

      <p class="modal-section-label">Key Contributions</p>
      <ul class="modal-list">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <p class="modal-section-label">Technologies &amp; Scope</p>
      <div class="tag-list">
        ${project.stack.map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`).join("")}
      </div>
    `;

    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function initModal() {
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
    if (modalEl) {
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) closeProjectModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* 05 / Education & Credentials (4 Balanced Columns) */
  function renderEducation() {
    if (!educationContainerEl) return;
    const cards = [
      ...data.education.map((edu, idx) => ({
        badge: idx === 0 ? "B.E." : idx === 1 ? "HSC" : "SSLC",
        title: edu.degree,
        subtitle: edu.institution,
        meta: `${edu.period} • ${edu.score}`,
        primary: edu.primary
      })),
      {
        badge: "LANG",
        title: "Languages & Base",
        subtitle: "Tamil & English (Fluent)",
        meta: "Coimbatore, Tamil Nadu, IN",
        primary: false
      }
    ];

    educationContainerEl.innerHTML = cards
      .map(
        (c) => `
        <article class="edu-card card spotlight ${c.primary ? "primary" : ""}">
          <span class="edu-icon">${escapeHtml(c.badge)}</span>
          <h3 class="edu-degree">${escapeHtml(c.title)}</h3>
          <p class="edu-institution">${escapeHtml(c.subtitle)}</p>
          <span class="edu-meta">${escapeHtml(c.meta)}</span>
        </article>`
      )
      .join("");

    bindSpotlights(educationContainerEl);
  }

  /* Copy Buttons */
  function initCopyActions() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.getAttribute("data-copy");
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied "${text}" — looking forward to connecting!`);
        } catch (_) {
          showToast(`Contact: ${text}`);
        }
      });
    });
  }

  /* Contact Form */
  function initContactForm() {
    if (!contactForm || !formFeedback) return;
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const email = (document.getElementById("sender-email")?.value || "").trim();
      const subject = (document.getElementById("message-subject")?.value || "").trim();
      const message = (document.getElementById("message-body")?.value || "").trim();

      if (!name || !email || !subject || !message) {
        formFeedback.className = "form-note error";
        formFeedback.textContent = "Please fill in all fields before sending.";
        return;
      }

      const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
      const mailtoBody = encodeURIComponent(
        `Hi Mohanraj,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
      );

      formFeedback.className = "form-note";
      formFeedback.textContent = "Opening your default email client...";
      window.location.href = `mailto:smohanrajcse94@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    });
  }

  /* Boot */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initScrollProgress();
  initNavigation();
  renderSkillFilters();
  renderSkills();
  renderExperience();
  renderProjectFilters();
  renderProjects();
  renderEducation();
  initModal();
  initCopyActions();
  initContactForm();
  bindSpotlights(document);
})();

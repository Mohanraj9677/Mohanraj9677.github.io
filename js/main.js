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

  /* Human-Centered Illustrations for Each Project */
  const PROJECT_IMAGE_ALT = {
    "paddock-one": "Service advisor holding a tablet beside a car in a bright workshop",
    "smart-ticketing": "Support specialist resolving a ticket card at a desk",
    "nool360": "Textile operations manager with tablet beside yarn cones and loom",
    "telthcare": "Doctor discussing an appointment calendar tablet with a patient",
    "textile-management": "Supply-chain teammates inspecting fabric rolls with a tablet",
    "msme": "Business founders collaborating over a laptop with growth charts",
    "broadcasting": "Creator smiling at a studio desk with microphone and camera",
    "digital-factory": "Factory team lead coordinating with floor engineers",
    "jewellery-management": "Boutique jeweller presenting a necklace beside a billing tablet",
    "speed24-agency": "Online store owner packing an order beside a laptop"
  };

  const PROJECT_FALLBACK_SVGS = {
    "homezy": `
      <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="hzBg" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f6eadb"/>
            <stop offset="100%" stop-color="#e9dfd0"/>
          </linearGradient>
          <linearGradient id="hzShirt1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
          <linearGradient id="hzShirt2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#14b8a6"/>
            <stop offset="100%" stop-color="#0d9488"/>
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#hzBg)"/>
        <rect x="20" y="18" width="90" height="90" rx="45" fill="#fff7ed" opacity="0.7"/>
        <rect x="18" y="126" width="284" height="54" rx="14" fill="#d6c5b3"/>
        <rect x="44" y="108" width="232" height="36" rx="12" fill="#e5d5c3"/>
        <!-- Person 1 -->
        <circle cx="108" cy="76" r="18" fill="#d99b78"/>
        <path d="M90 74 C90 58 126 58 126 74 C122 66 94 66 90 74 Z" fill="#3f2e26"/>
        <circle cx="102" cy="77" r="2" fill="#292524"/>
        <circle cx="114" cy="77" r="2" fill="#292524"/>
        <path d="M103 84 Q108 88 113 84" stroke="#7c2d12" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M84 128 C84 102 132 102 132 128 Z" fill="url(#hzShirt1)"/>
        <!-- Person 2 -->
        <circle cx="176" cy="79" r="17" fill="#e2a885"/>
        <path d="M158 80 C158 58 196 58 196 82 C192 68 164 68 158 80 Z" fill="#29201b"/>
        <circle cx="170" cy="80" r="2" fill="#292524"/>
        <circle cx="182" cy="80" r="2" fill="#292524"/>
        <path d="M171 87 Q176 91 181 87" stroke="#7c2d12" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M152 128 C152 104 200 104 200 128 Z" fill="url(#hzShirt2)"/>
        <!-- Shared Tablet -->
        <rect x="116" y="106" width="52" height="34" rx="5" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="121" y="111" width="42" height="24" rx="3" fill="#f8fafc"/>
        <rect x="125" y="115" width="18" height="4" rx="2" fill="#f59e0b"/>
        <rect x="125" y="122" width="32" height="3" rx="1.5" fill="#94a3b8"/>
        <rect x="125" y="128" width="24" height="3" rx="1.5" fill="#10b981"/>
        <!-- Floating Checklist Card -->
        <rect x="216" y="30" width="78" height="58" rx="10" fill="rgba(255,255,255,0.88)" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M228 48 L233 53 L241 44" stroke="#10b981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="248" y="46" width="34" height="5" rx="2.5" fill="#cbd5e1"/>
        <path d="M228 66 L233 71 L241 62" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="248" y="64" width="28" height="5" rx="2.5" fill="#cbd5e1"/>
      </svg>`,
    "home-automation": `
      <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="haBg" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f3eadc"/>
            <stop offset="100%" stop-color="#dfecea"/>
          </linearGradient>
          <linearGradient id="haHoodie" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#haBg)"/>
        <!-- Cozy Lamp & Warm Glow -->
        <circle cx="248" cy="54" r="34" fill="#fde68a" opacity="0.45"/>
        <path d="M232 62 L240 36 H256 L264 62 Z" fill="#f59e0b"/>
        <rect x="246" y="62" width="4" height="62" fill="#78716c"/>
        <rect x="234" y="124" width="28" height="6" rx="3" fill="#57534e"/>
        <!-- Desk / Counter -->
        <rect x="0" y="130" width="320" height="50" fill="#d6c5b3"/>
        <!-- Friendly Engineer -->
        <circle cx="114" cy="70" r="20" fill="#d99b78"/>
        <path d="M94 68 C94 50 134 50 134 68 C128 58 100 58 94 68 Z" fill="#29201b"/>
        <circle cx="107" cy="71" r="2.2" fill="#1c1917"/>
        <circle cx="121" cy="71" r="2.2" fill="#1c1917"/>
        <path d="M108 79 Q114 84 120 79" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
        <path d="M84 130 C84 96 144 96 144 130 Z" fill="url(#haHoodie)"/>
        <!-- Smartphone Control -->
        <rect x="136" y="88" width="24" height="40" rx="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="140" y="93" width="16" height="28" rx="2" fill="#e0f2fe"/>
        <circle cx="148" cy="107" r="4" fill="#f59e0b"/>
        <!-- Floating Smart Home Nodes -->
        <rect x="174" y="34" width="54" height="38" rx="9" fill="rgba(255,255,255,0.88)" stroke="#ffffff"/>
        <path d="M201 44 V52 M195 49 C195 57 207 57 207 49" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="174" y="84" width="54" height="38" rx="9" fill="rgba(255,255,255,0.88)" stroke="#ffffff"/>
        <path d="M191 105 C197 96 205 96 211 105 M195 110 C198 105 204 105 207 110" stroke="#10b981" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M160 98 L174 54 M160 106 L174 103" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 3"/>
      </svg>`
  };

  function getProjectPreviewMarkup(project) {
    if (PROJECT_IMAGE_ALT[project.id]) {
      const alt = escapeHtml(PROJECT_IMAGE_ALT[project.id]);
      return `<img src="assets/projects/${escapeHtml(project.id)}.jpg?v=8" alt="${alt}" loading="lazy" />`;
    }
    return PROJECT_FALLBACK_SVGS[project.id] || "";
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
            ${getProjectPreviewMarkup(proj)}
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

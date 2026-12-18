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
    "msme": "Business founders collaborating over a laptop with growth charts",
    "broadcasting": "Creator smiling at a studio desk with microphone and camera",
    "digital-factory": "Factory team lead coordinating with floor engineers",
    "jewellery-management": "Boutique jeweller presenting a necklace beside a billing tablet",
    "speed24-agency": "Online store owner packing an order beside a laptop"
  };

  const PROJECT_FALLBACK_SVGS = {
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
    "textile-management": `
      <svg viewBox="0 0 260 116" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Textile factory with yarn cones feeding a weaving loom" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
        <g stroke="#38bdf8" fill="#38bdf8" fill-opacity=".09">
          <path d="M30 96V22H44L46 47L76 29V47L108 29V96Z"/>
          <path d="M30 29H44M42 59H55V70H42ZM63 59H76V70H63ZM84 59H97V70H84Z"/>
          <path d="M56 96V79H82V96M56 85H82M56 90H82"/>
        </g>
        <path d="M20 96H240" stroke="#94a3b8" opacity=".55"/>
        <g stroke="#f59e0b" fill="#f59e0b" fill-opacity=".14">
          <path d="M124 95L128 66H138L142 95ZM127 74H139M126 81H140M125 88H141"/>
          <path d="M133 66V42Q133 36 139 36H165"/>
          <path d="M164 28H214V44H164ZM171 28V44M178 28V44M185 28V44M192 28V44M199 28V44M206 28V44"/>
        </g>
        <g stroke="#10b981" fill="#10b981" fill-opacity=".12">
          <path d="M154 96V24H162V96ZM216 96V24H224V96ZM162 53H216V60H162Z"/>
          <path d="M168 44V53M175 44V53M182 44V53M189 44V53M196 44V53M203 44V53M210 44V53"/>
          <path d="M168 60H210V78H168ZM168 67L175 72L182 67L189 72L196 67L203 72L210 67"/>
          <rect x="162" y="78" width="54" height="11" rx="5.5"/>
        </g>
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

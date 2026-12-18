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

  /* Miniature UI / Architecture Previews for Project Cards */
  function getProjectPreviewSvg(project, index) {
    const variant = index % 3;
    if (variant === 0) {
      // Analytics / Dashboard UI wireframe
      return `
        <svg viewBox="0 0 260 104" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="248" height="92" rx="8" stroke="rgba(148,163,184,0.22)" />
          <rect x="16" y="16" width="44" height="72" rx="4" fill="rgba(245,158,11,0.09)" />
          <rect x="22" y="24" width="32" height="5" rx="2" fill="#f59e0b" opacity="0.7" />
          <rect x="22" y="35" width="26" height="4" rx="2" fill="rgba(148,163,184,0.35)" />
          <rect x="22" y="44" width="30" height="4" rx="2" fill="rgba(148,163,184,0.25)" />
          <rect x="70" y="16" width="84" height="34" rx="5" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.25)" />
          <path d="M78 40 L94 30 L110 35 L126 23 L146 28" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" />
          <rect x="162" y="16" width="82" height="34" rx="5" fill="rgba(16,185,129,0.09)" stroke="rgba(16,185,129,0.25)" />
          <rect x="172" y="25" width="24" height="16" rx="3" fill="#10b981" opacity="0.5" />
          <rect x="202" y="27" width="32" height="5" rx="2" fill="rgba(148,163,184,0.4)" />
          <rect x="202" y="35" width="22" height="4" rx="2" fill="rgba(148,163,184,0.25)" />
          <rect x="70" y="58" width="174" height="30" rx="5" fill="rgba(148,163,184,0.06)" />
          <rect x="80" y="67" width="50" height="4" rx="2" fill="rgba(148,163,184,0.35)" />
          <rect x="80" y="76" width="140" height="4" rx="2" fill="rgba(148,163,184,0.2)" />
        </svg>
      `;
    }
    if (variant === 1) {
      // Multi-tenant / SaaS Table + Metrics wireframe
      return `
        <svg viewBox="0 0 260 104" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="6" y="6" width="248" height="92" rx="8" stroke="rgba(148,163,184,0.22)" />
          <rect x="16" y="16" width="70" height="24" rx="4" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.3)" />
          <rect x="94" y="16" width="70" height="24" rx="4" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.25)" />
          <rect x="172" y="16" width="72" height="24" rx="4" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.25)" />
          <rect x="16" y="48" width="228" height="40" rx="5" fill="rgba(148,163,184,0.06)" />
          <rect x="26" y="58" width="60" height="5" rx="2" fill="#f59e0b" opacity="0.65" />
          <rect x="100" y="58" width="48" height="5" rx="2" fill="rgba(148,163,184,0.35)" />
          <rect x="176" y="58" width="54" height="5" rx="2" fill="#10b981" opacity="0.55" />
          <rect x="26" y="72" width="190" height="4" rx="2" fill="rgba(148,163,184,0.22)" />
        </svg>
      `;
    }
    // Architecture Flow Nodes wireframe
    return `
      <svg viewBox="0 0 260 104" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="6" width="248" height="92" rx="8" stroke="rgba(148,163,184,0.22)" />
        <rect x="20" y="34" width="56" height="36" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.2" />
        <rect x="102" y="34" width="56" height="36" rx="6" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.2" />
        <rect x="184" y="20" width="56" height="26" rx="5" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.2" />
        <rect x="184" y="58" width="56" height="26" rx="5" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.2" />
        <path d="M76 52 H102 M158 52 L184 33 M158 52 L184 71" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2" />
        <circle cx="48" cy="52" r="5" fill="#f59e0b" opacity="0.75" />
        <circle cx="130" cy="52" r="5" fill="#38bdf8" opacity="0.75" />
      </svg>
    `;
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
        (proj, idx) => `
        <article class="project-card card spotlight">
          <div class="project-preview">
            ${getProjectPreviewSvg(proj, idx)}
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

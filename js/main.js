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

  const servicesContainerEl = document.getElementById("services-container");
  const processContainerEl = document.getElementById("process-container");
  const proficiencyContainerEl = document.getElementById("proficiency-container");
  const skillFiltersEl = document.getElementById("skill-filters");
  const skillsContainerEl = document.getElementById("skills-container");
  const projectFiltersEl = document.getElementById("project-filters");
  const projectsContainerEl = document.getElementById("projects-container");
  const milestonesContainerEl = document.getElementById("milestones-container");
  const experienceContainerEl = document.getElementById("experience-container");
  const educationContainerEl = document.getElementById("education-container");
  const faqContainerEl = document.getElementById("faq-container");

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

  const PROJECT_IMAGE_ALT = {
    "paddock-one": "Service advisor holding a tablet beside a car in a bright workshop",
    "smart-ticketing": "Support specialist resolving a ticket card at a desk",
    "nool360": "Textile operations manager with tablet beside yarn cones and loom",
    "telthcare": "Doctor discussing an appointment calendar tablet with a patient",
    "textile-management": "Supervisor inspecting patterned fabric on an industrial loom in a textile mill",
    "homezy": "Couple planning household tasks together on a tablet",
    "home-automation": "Woman controlling lights, temperature and home security from her phone",
    "msme": "Business founders collaborating over a laptop with growth charts",
    "broadcasting": "Creator smiling at a studio desk with microphone and camera",
    "digital-factory": "Factory team lead coordinating with floor engineers",
    "jewellery-management": "Boutique jeweller presenting a necklace beside a billing tablet",
    "speed24-agency": "Online store owner packing an order beside a laptop"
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

  /* Scroll Progress */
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

  /* Dual Theme Switcher (Default Dark matching the references) */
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
    } else {
      applyTheme("dark");
    }

    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-set-theme"));
      });
    });
  }

  /* Navigation, Smooth Back-to-Top & Print */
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

    document.querySelectorAll('a[href="#top"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const reducedMotion =
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        if (window.location.hash === "#top" && window.history && window.history.replaceState) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      });
    });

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

  /* Services & Work Process */
  function renderServices() {
    if (servicesContainerEl && Array.isArray(data.services)) {
      servicesContainerEl.innerHTML = data.services
        .map(
          (svc) => `
          <article class="service-card card spotlight">
            <span class="service-icon">${escapeHtml(svc.icon)}</span>
            <h3>${escapeHtml(svc.title)}</h3>
            <p>${escapeHtml(svc.description)}</p>
          </article>`
        )
        .join("");
      bindSpotlights(servicesContainerEl);
    }

    if (processContainerEl && Array.isArray(data.processSteps)) {
      processContainerEl.innerHTML = data.processSteps
        .map(
          (st) => `
          <div class="process-step">
            <span class="process-num">${escapeHtml(st.step)}</span>
            <h4>${escapeHtml(st.title)}</h4>
            <p>${escapeHtml(st.detail)}</p>
          </div>`
        )
        .join("");
    }
  }

  /* Core Proficiency Bars */
  function renderProficiencies() {
    if (!proficiencyContainerEl || !Array.isArray(data.proficiencies)) return;
    proficiencyContainerEl.innerHTML = data.proficiencies
      .map(
        (prof) => `
        <article class="prof-card card spotlight">
          <div class="prof-top">
            <div class="prof-title-wrap">
              <span class="prof-badge" style="color: ${escapeHtml(prof.color)}; background: ${escapeHtml(prof.color)}1a;">
                ${escapeHtml(prof.badge)}
              </span>
              <div>
                <span class="prof-name">${escapeHtml(prof.name)}</span>
                <span class="prof-tag">${escapeHtml(prof.tag)}</span>
              </div>
            </div>
          </div>
          <div class="prof-bar-track" aria-hidden="true">
            <div class="prof-bar-fill" style="width: ${Number(prof.level)}%; background: ${escapeHtml(prof.color)};"></div>
          </div>
        </article>`
      )
      .join("");

    bindSpotlights(proficiencyContainerEl);
  }

  /* Technical Stack Categories */
  function renderSkillFilters() {
    if (!skillFiltersEl) return;
    const filters = [
      { id: "all", label: "All Categories" },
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

  /* Projects */
  function getProjectPreviewMarkup(project) {
    if (PROJECT_IMAGE_ALT[project.id]) {
      const alt = escapeHtml(PROJECT_IMAGE_ALT[project.id]);
      return `<img src="assets/projects/${escapeHtml(project.id)}.jpg?v=14" alt="${alt}" loading="lazy" />`;
    }
    return "";
  }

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
            <span class="project-badge">${escapeHtml(proj.categoryLabel)}</span>
          </div>
          <div>
            <div class="project-title-row">
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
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

  /* Milestones & Experience */
  function renderMilestones() {
    if (!milestonesContainerEl || !Array.isArray(data.milestones)) return;
    milestonesContainerEl.innerHTML = data.milestones
      .map(
        (ms, idx) => `
        <div class="milestone-node">
          <div class="milestone-circle">0${idx + 1}</div>
          <span class="milestone-year">${escapeHtml(ms.year)}</span>
          <h4>${escapeHtml(ms.title)}</h4>
          <p>${escapeHtml(ms.subtitle)}</p>
        </div>`
      )
      .join("");
  }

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

  /* Education & Credentials */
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
        meta: "Salem & Coimbatore, TN",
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

  /* FAQ Accordion */
  function renderFaqs() {
    if (!faqContainerEl || !Array.isArray(data.faqs)) return;
    faqContainerEl.innerHTML = data.faqs
      .map(
        (item, idx) => `
        <div class="faq-item card ${idx === 0 ? "open" : ""}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${idx === 0}"
          >
            <span>${escapeHtml(item.question)}</span>
            <span class="faq-chevron" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>
            ${escapeHtml(item.answer)}
          </div>
        </div>`
      )
      .join("");

    faqContainerEl.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".faq-item");
        const answer = parent ? parent.querySelector(".faq-answer") : null;
        if (!parent || !answer) return;
        const isOpen = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
        answer.hidden = !isOpen;
      });
    });
  }

  /* Copy Actions */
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
  renderServices();
  renderProficiencies();
  renderSkillFilters();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderMilestones();
  renderExperience();
  renderEducation();
  renderFaqs();
  initModal();
  initCopyActions();
  initContactForm();
  bindSpotlights(document);
})();

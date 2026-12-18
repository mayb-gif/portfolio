/* ==========================================================================
   Personal Portfolio Interactivity
   ========================================================================== */

(() => {
  "use strict";

  const PROJECT_DETAILS = {
    taskflow: {
      category: "Web App",
      title: "TaskFlow Kanban Workspace",
      description:
        "A responsive sprint and personal productivity board engineered with semantic HTML, CSS Grid, and modular JavaScript. Built to handle smooth task organization across desktop and mobile viewports without heavy frameworks.",
      highlights: [
        "Drag-and-drop workflow across To Do, In Progress, and Done columns.",
        "Real-time keyword search and priority badge filtering.",
        "Automatic persistence via localStorage with undo toast feedback."
      ],
      tech: ["HTML5", "CSS Grid", "JavaScript (ES6+)", "localStorage"],
      repo: "https://github.com/"
    },
    pulsemetrics: {
      category: "API & Tool",
      title: "PulseMetrics API Monitor",
      description:
        "A lightweight endpoint health and latency monitor designed for small engineering teams. Periodically checks REST APIs, tracks p95 response times, and surfaces downtime alerts in a clean dashboard.",
      highlights: [
        "Configurable polling intervals with timeout and retry handling.",
        "Express backend endpoints for health-check history and CSV export.",
        "Responsive status cards with color-blind friendly indicators."
      ],
      tech: ["Node.js", "Express", "Fetch API", "REST"],
      repo: "https://github.com/"
    },
    aether: {
      category: "UI & Design",
      title: "Aether Design Token Kit",
      description:
        "A reusable UI foundation featuring CSS custom property tokens, fluid typography scales, accessible form controls, and dual dark/light color palettes calibrated for WCAG AA contrast.",
      highlights: [
        "Zero-dependency CSS architecture with predictable naming.",
        "Keyboard-first navigation and visible focus rings on all controls.",
        "Adaptive grid patterns tested from 320px mobile up to 1440px desktop."
      ],
      tech: ["CSS Custom Properties", "WCAG AA", "Flexbox & Grid"],
      repo: "https://github.com/"
    },
    fintrack: {
      category: "Web App",
      title: "FinTrack Expense Planner",
      description:
        "A personal finance and monthly budget tracker that helps users categorize spending, set savings targets, and review trends with clean interactive summaries.",
      highlights: [
        "Instant category totals and monthly budget progress indicators.",
        "Client-side CSV export for spreadsheet backups.",
        "Touch-friendly mobile entry form with strict input validation."
      ],
      tech: ["JavaScript", "PostgreSQL", "Responsive Charts", "SQL"],
      repo: "https://github.com/"
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (Dark / Light)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const THEME_KEY = "portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      const nextLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
      themeToggleBtn.setAttribute("title", nextLabel);
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.contains("open");
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Spy for Active Navigation Link
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", matches);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-38% 0px -52% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Hero Role Typing Animation
     ------------------------------------------------------------------------ */
  const typedRoleEl = document.getElementById("typed-role");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const roles = [
    "Full-Stack Web Developer",
    "Frontend UI Engineer",
    "JavaScript Problem Solver",
    "Responsive Design Advocate"
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 42);
      } else {
        charIndex += 1;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex >= currentRole.length) {
          isDeleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 75);
      }
    };

    setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Skill Bar Animation
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const progressFills = Array.from(document.querySelectorAll(".progress-fill"));

  function fillProgressBar(bar) {
    const targetWidth = bar.getAttribute("data-width");
    if (targetWidth) {
      bar.style.width = targetWidth;
    }
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          entry.target.querySelectorAll(".progress-fill").forEach(fillProgressBar);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
    progressFills.forEach(fillProgressBar);
  }

  /* ------------------------------------------------------------------------
     Category Filter Helpers (Skills & Projects)
     ------------------------------------------------------------------------ */
  function setupFilterGroup(buttonAttr, cardAttr) {
    const buttons = Array.from(document.querySelectorAll(`[${buttonAttr}]`));
    const cards = Array.from(document.querySelectorAll(`[${cardAttr}]`));

    if (buttons.length === 0 || cards.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute(buttonAttr);

        buttons.forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle("active", isActive);
          other.setAttribute("aria-selected", String(isActive));
        });

        cards.forEach((card) => {
          const category = card.getAttribute(cardAttr);
          const show = selected === "all" || category === selected;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            card.classList.add("in-view");
            card.querySelectorAll(".progress-fill").forEach(fillProgressBar);
          }
        });
      });
    });
  }

  setupFilterGroup("data-skill-filter", "data-skill-category");
  setupFilterGroup("data-project-filter", "data-project-category");

  /* ------------------------------------------------------------------------
     Project Details Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTech = document.getElementById("modal-tech");
  const modalRepoLink = document.getElementById("modal-repo-link");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDismissBtn = document.getElementById("modal-dismiss");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalRepoLink.href = data.repo;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = "";
    data.tech.forEach((techName) => {
      const li = document.createElement("li");
      li.textContent = techName;
      modalTech.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project-id");
      openProjectModal(id, btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeProjectModal);

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Toast Notification & Email Copy Button
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailTextEl = document.getElementById("email-text");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  if (copyEmailBtn && emailTextEl) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailTextEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email address copied to clipboard!");
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    inputEl.classList.toggle("invalid", Boolean(message));
  }

  function validateForm() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    let valid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, "Please enter at least 2 characters.");
      valid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    const subjectVal = subjectInput.value.trim();
    if (subjectVal.length < 3) {
      setFieldError(subjectInput, subjectError, "Please enter a short subject.");
      valid = false;
    } else {
      setFieldError(subjectInput, subjectError, "");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 10) {
      setFieldError(messageInput, messageError, "Message should be at least 10 characters.");
      valid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    return valid;
  }

  if (contactForm) {
    ["name", "email", "subject", "message"].forEach((fieldId) => {
      const input = document.getElementById(fieldId);
      const error = document.getElementById(`${fieldId}-error`);
      if (input && error) {
        input.addEventListener("input", () => {
          if (input.classList.contains("invalid")) {
            setFieldError(input, error, "");
          }
        });
      }
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm()) {
        formStatus.textContent = "Please fix the highlighted fields.";
        formStatus.className = "form-status error";
        return;
      }

      const senderName = document.getElementById("name").value.trim();
      formStatus.textContent = `Thanks, ${senderName}! Your message has been validated and recorded.`;
      formStatus.className = "form-status success";
      showToast("Message sent successfully!");
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Back to Top & Dynamic Year
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById("back-to-top");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (backToTopBtn) {
    window.addEventListener(
      "scroll",
      () => {
        backToTopBtn.classList.toggle("visible", window.scrollY > 360);
      },
      { passive: true }
    );

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();

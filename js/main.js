/* ==========================================================================
   MAIN APPLICATION LOGIC — Rohan Bhandari Portfolio
   Handles unified project rendering, owner-only Add-Project modal + export,
   sticky nav, mobile drawer, and copy-email action.
   ========================================================================== */

(function () {
  'use strict';

  // EDIT: update your direct email address here (and in index.html + js/chatbot.js)
  const CONTACT_EMAIL = 'bhandarirohan379@gmail.com';
  const STORAGE_KEY = 'rb_custom_projects_v1';
  const OWNER_KEY = 'rb_owner_mode_v1';

  /* ---------- Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = $('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url) return '';
    try {
      const parsed = new URL(url, window.location.origin);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  /* ---------- Owner Mode (Hides "+ Add Project" from Public Visitors) ---------- */
  function isOwnerMode() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === '1') {
      try { localStorage.setItem(OWNER_KEY, '1'); } catch {}
      return true;
    }
    if (params.get('admin') === '0') {
      try { localStorage.removeItem(OWNER_KEY); } catch {}
      return false;
    }
    try {
      return localStorage.getItem(OWNER_KEY) === '1';
    } catch {
      return false;
    }
  }

  function applyOwnerMode(enabled) {
    const addBtn = $('[data-add-project-open]');
    if (addBtn) addBtn.hidden = !enabled;
  }

  function initOwnerShortcut() {
    applyOwnerMode(isOwnerMode());

    // Keyboard shortcut: Ctrl + Shift + P toggles Owner Mode on/off
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        const next = !isOwnerMode();
        try {
          if (next) localStorage.setItem(OWNER_KEY, '1');
          else localStorage.removeItem(OWNER_KEY);
        } catch {}
        applyOwnerMode(next);
        renderProjects();
        showToast(next ? 'Owner mode enabled (+ Add Project visible).' : 'Owner mode hidden (public view).');
      }
    });
  }

  /* ---------- Projects Storage & Rendering ---------- */
  function loadCustomProjects() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomProjects(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      showToast('Could not save to localStorage in this browser.');
    }
  }

  function getAllProjects() {
    const base = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    const custom = loadCustomProjects().map((p) => ({ ...p, _local: true }));
    return [...base, ...custom];
  }

  function buildChartSvg(featured, category) {
    if (category === 'Web & APIs') {
      return `
        <svg class="project-card__chart" viewBox="0 0 360 110" fill="none" aria-hidden="true">
          <rect x="20" y="14" width="320" height="82" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)"/>
          <rect x="36" y="28" width="90" height="10" rx="5" fill="rgba(61,123,255,0.45)"/>
          <rect x="268" y="28" width="56" height="10" rx="5" fill="rgba(47,227,154,0.5)"/>
          <rect x="36" y="50" width="288" height="1" fill="rgba(255,255,255,0.08)"/>
          <rect x="36" y="62" width="128" height="8" rx="4" fill="rgba(255,255,255,0.18)"/>
          <rect x="36" y="76" width="88" height="8" rx="4" fill="rgba(255,255,255,0.1)"/>
          <rect x="252" y="62" width="72" height="22" rx="6" fill="rgba(61,123,255,0.28)" stroke="rgba(61,123,255,0.5)"/>
        </svg>`;
    }
    if (featured) {
      return `
        <svg class="project-card__chart" viewBox="0 0 360 110" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="regFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3d7bff" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#3d7bff" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M12 96 H348" stroke="rgba(255,255,255,0.1)" stroke-dasharray="3 4"/>
          <path d="M12 58 H348" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4"/>
          <path d="M16 90 C78 82, 128 66, 184 50 C240 34, 288 22, 344 12 L344 96 L16 96 Z" fill="url(#regFill)"/>
          <path d="M16 90 C78 82, 128 66, 184 50 C240 34, 288 22, 344 12" stroke="#3d7bff" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="52" cy="84" r="3.5" fill="#2fe39a"/>
          <circle cx="104" cy="70" r="3.5" fill="#2fe39a"/>
          <circle cx="152" cy="61" r="3.5" fill="#2fe39a"/>
          <circle cx="206" cy="43" r="3.5" fill="#2fe39a"/>
          <circle cx="264" cy="30" r="3.5" fill="#2fe39a"/>
          <circle cx="318" cy="18" r="4" fill="#2fe39a"/>
        </svg>`;
    }
    return `
      <svg class="project-card__chart" viewBox="0 0 320 96" fill="none" aria-hidden="true">
        <rect x="20" y="54" width="34" height="34" rx="6" fill="rgba(61,123,255,0.25)"/>
        <rect x="70" y="38" width="34" height="50" rx="6" fill="rgba(61,123,255,0.4)"/>
        <rect x="120" y="26" width="34" height="62" rx="6" fill="rgba(61,123,255,0.55)"/>
        <rect x="170" y="44" width="34" height="44" rx="6" fill="rgba(109,77,255,0.45)"/>
        <rect x="220" y="16" width="34" height="72" rx="6" fill="rgba(47,227,154,0.55)"/>
        <rect x="270" y="28" width="34" height="60" rx="6" fill="rgba(61,123,255,0.35)"/>
      </svg>`;
  }

  function renderProjects() {
    const grid = $('[data-projects-grid]');
    if (!grid) return;

    const projects = getAllProjects();
    const owner = isOwnerMode();

    if (!projects.length) {
      grid.innerHTML = `<div class="projects__empty"><p>No projects added yet.</p></div>`;
      return;
    }

    grid.innerHTML = projects
      .map((project) => {
        const isFeatured = Boolean(project.featured);
        const gh = safeUrl(project.githubUrl);
        const live = safeUrl(project.liveDemoUrl);

        const metricsHtml =
          Array.isArray(project.metrics) && project.metrics.length
            ? `<div class="project-card__metrics">
                ${project.metrics
                  .map(
                    (m) => `
                    <div class="project-metric">
                      <span class="project-metric__val">${escapeHtml(m.value)}</span>
                      <span class="project-metric__lbl">${escapeHtml(m.label)}</span>
                    </div>`
                  )
                  .join('')}
              </div>`
            : '';

        const highlightsHtml =
          Array.isArray(project.highlights) && project.highlights.length
            ? `<ul class="project-card__highlights">
                ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>`
            : '';

        const techHtml =
          Array.isArray(project.techStack) && project.techStack.length
            ? `<ul class="tag-list">
                ${project.techStack.map((t) => `<li class="tag">${escapeHtml(t)}</li>`).join('')}
              </ul>`
            : '';

        return `
          <article class="project-card card ${isFeatured ? 'project-card--featured' : ''}">
            <div class="project-card__visual">
              <div class="project-card__visual-top">
                <span class="pill ${isFeatured ? 'pill--green' : 'pill--blue'}">${escapeHtml(project.category || 'Machine Learning')}</span>
                ${isFeatured ? '<span class="mono-label">Featured</span>' : ''}
                ${project._local && owner ? '<span class="pill pill--violet">Local Preview</span>' : ''}
              </div>
              ${buildChartSvg(isFeatured, project.category)}
            </div>

            <div class="project-card__body">
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__desc">${escapeHtml(project.description)}</p>
              ${metricsHtml}
              ${highlightsHtml}
              ${techHtml}

              <div class="project-card__footer">
                <div class="project-card__links">
                  ${
                    gh
                      ? `<a class="btn btn--ghost btn--sm" href="${gh}" target="_blank" rel="noopener noreferrer">
                          <svg class="icon" aria-hidden="true"><use href="#i-github"/></svg>
                          Source Code
                        </a>`
                      : ''
                  }
                  ${
                    live
                      ? `<a class="btn btn--primary btn--sm" href="${live}" target="_blank" rel="noopener noreferrer">
                          Live Demo
                          <svg class="icon" aria-hidden="true"><use href="#i-arrow-ur"/></svg>
                        </a>`
                      : ''
                  }
                </div>
                ${
                  project._local && owner
                    ? `<button class="icon-btn" type="button" aria-label="Remove local project" data-remove-project="${escapeHtml(project.id)}">
                        <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
                      </button>`
                    : ''
                }
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  /* ---------- Owner Add-Project Modal & JSON Export ---------- */
  function initAddProjectModal() {
    const dialog = $('[data-add-project-dialog]');
    const openBtn = $('[data-add-project-open]');
    const closeBtn = $('[data-modal-close]');
    const form = $('[data-add-project-form]');
    const exportBtn = $('[data-export-projects]');
    const exportPanel = $('[data-export-panel]');
    const exportCode = $('[data-export-code]');
    const copyExportBtn = $('[data-copy-export]');
    const grid = $('[data-projects-grid]');

    if (grid) {
      grid.addEventListener('click', (e) => {
        const rm = e.target.closest('[data-remove-project]');
        if (!rm) return;
        const id = rm.dataset.removeProject;
        const updated = loadCustomProjects().filter((p) => p.id !== id);
        saveCustomProjects(updated);
        renderProjects();
        showToast('Local preview project removed.');
      });
    }

    if (!dialog || !openBtn || !form) return;

    openBtn.addEventListener('click', () => {
      if (exportPanel) exportPanel.hidden = true;
      dialog.showModal();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = $('#ap-title');
      const descInput = $('#ap-description');
      let valid = true;

      [titleInput, descInput].forEach((input) => {
        const field = input.closest('.field');
        const err = $('.field__error', field);
        if (!input.value.trim()) {
          field.classList.add('is-invalid');
          err.textContent = 'This field is required.';
          valid = false;
        } else {
          field.classList.remove('is-invalid');
          err.textContent = '';
        }
      });

      if (!valid) return;

      const title = titleInput.value.trim();
      const slug =
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString(36);

      const techStack = ($('#ap-tech').value || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const metrics = ($('#ap-metrics').value || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [label, ...rest] = line.split(':');
          return {
            label: (label || 'Metric').trim(),
            value: rest.join(':').trim() || '—'
          };
        });

      const newProject = {
        id: slug,
        title,
        category: $('#ap-category').value || 'Machine Learning',
        description: descInput.value.trim(),
        highlights: [],
        techStack: techStack.length ? techStack : ['Python'],
        metrics,
        githubUrl: $('#ap-github').value.trim(),
        liveDemoUrl: $('#ap-live').value.trim(),
        featured: Boolean($('#ap-featured').checked)
      };

      const existing = loadCustomProjects();
      existing.push(newProject);
      saveCustomProjects(existing);

      form.reset();
      renderProjects();

      if (exportPanel && exportCode) {
        exportCode.textContent = JSON.stringify(newProject, null, 2);
        exportPanel.hidden = false;
      }
      showToast('Project added to local preview!');
    });

    if (exportBtn && exportPanel && exportCode) {
      exportBtn.addEventListener('click', () => {
        const custom = loadCustomProjects();
        const data = custom.length ? custom : getAllProjects();
        exportCode.textContent = JSON.stringify(data, null, 2);
        exportPanel.hidden = false;
      });
    }

    if (copyExportBtn && exportCode) {
      copyExportBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(exportCode.textContent || '');
          showToast('JSON snippet copied to clipboard.');
        } catch {
          showToast('Select and copy the snippet manually.');
        }
      });
    }
  }

  /* ---------- Navigation & Mobile Drawer ---------- */
  function initNavigation() {
    const nav = $('[data-nav]');
    const toggle = $('[data-nav-toggle]');
    const menu = $('[data-mobile-menu]');

    if (nav) {
      let scrolled = false;
      const onScroll = () => {
        const next = window.scrollY > 18;
        if (next !== scrolled) {
          scrolled = next;
          nav.classList.toggle('is-scrolled', next);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (toggle && menu) {
      const closeMenu = () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        menu.hidden = true;
      };

      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
        menu.hidden = open;
      });

      $$('a', menu).forEach((link) => link.addEventListener('click', closeMenu));
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.hidden) closeMenu();
      });
    }

    const navLinks = $$('.nav__link');
    const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = '#' + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          });
        },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      sections.forEach((s) => observer.observe(s));
    }

    const backTop = $('[data-back-top]');
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------- Copy Email ---------- */
  function initCopyEmail() {
    const copyBtn = $('[data-copy-email]');
    const copyLabel = $('[data-copy-label]');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        if (copyLabel) copyLabel.textContent = 'Copied!';
        showToast(`Copied ${CONTACT_EMAIL}`);
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy email';
        }, 2200);
      } catch {
        showToast(`Email: ${CONTACT_EMAIL}`);
      }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initOwnerShortcut();
    renderProjects();
    initAddProjectModal();
    initNavigation();
    initCopyEmail();
  });
})();

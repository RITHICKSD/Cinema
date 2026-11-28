/* ============================================================
   CINEMAX - Main JavaScript
   Theme, RTL, Navigation, Reveal, FAQ, Forms
   ============================================================ */

(function () {
  'use strict';

  /* ---- Constants ---- */
  const STORAGE_KEYS = {
    theme: 'cinemax-theme',
    direction: 'cinemax-direction'
  };

  /* ============================================================
     THEME SWITCHING
     ============================================================ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
    updateThemeIcon(next);

    // Smooth transition
    document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 500);
  }

  function updateThemeIcon(theme) {
    const buttons = document.querySelectorAll('[data-theme-toggle] i');
    buttons.forEach(btn => {
      btn.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    });
  }

  /* ============================================================
     RTL / LTR SWITCHING
     ============================================================ */
  function initDirection() {
    const saved = localStorage.getItem(STORAGE_KEYS.direction) || 'ltr';
    if (saved === 'rtl') {
      document.documentElement.setAttribute('dir', 'rtl');
      document.body.classList.add('rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
      document.body.classList.remove('rtl');
    }
  }

  function toggleDirection() {
    const isRtl = document.body.classList.contains('rtl');
    if (isRtl) {
      document.body.classList.remove('rtl');
      document.documentElement.setAttribute('dir', 'ltr');
      localStorage.setItem(STORAGE_KEYS.direction, 'ltr');
    } else {
      document.body.classList.add('rtl');
      document.documentElement.setAttribute('dir', 'rtl');
      localStorage.setItem(STORAGE_KEYS.direction, 'rtl');
    }
  }

  /* ============================================================
     HEADER SCROLL EFFECT
     ============================================================ */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     MOBILE NAVIGATION
     ============================================================ */
  function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const overlay = document.querySelector('.nav-overlay');

    if (!navToggle || !navMenu) return;

    // Inject mobile controls inside drawer if not already present
    if (!navMenu.querySelector('.mobile-menu-controls')) {
      const divider = document.createElement('div');
      divider.className = 'mobile-menu-divider';

      const controlsWrap = document.createElement('div');
      controlsWrap.className = 'mobile-menu-controls';
      controlsWrap.innerHTML = `
        <div class="mobile-ctrl-row">
          <button type="button" class="mobile-ctrl-btn" data-theme-toggle title="Toggle Dark/Light Mode">
            <i class="fas fa-sun"></i> <span>Theme</span>
          </button>
          <button type="button" class="mobile-ctrl-btn" data-direction-toggle title="Toggle RTL/LTR">
            <i class="fas fa-exchange-alt"></i> <span>Direction</span>
          </button>
        </div>
        <a href="login.html" class="mobile-login-btn">
          <i class="fas fa-sign-in-alt"></i> <span>Sign In / Login</span>
        </a>
      `;

      navMenu.appendChild(divider);
      navMenu.appendChild(controlsWrap);

      // Bind click handlers for the newly injected buttons
      const themeBtn = controlsWrap.querySelector('[data-theme-toggle]');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          toggleTheme();
        });
      }
      const dirBtn = controlsWrap.querySelector('[data-direction-toggle]');
      if (dirBtn) {
        dirBtn.addEventListener('click', () => {
          toggleDirection();
        });
      }
    }

    const closeNav = () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
      if (overlay) overlay.classList.remove('show');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', closeNav);
    }

    // Mobile dropdown toggles (effective at <= 1024px)
    const navItemsWithDropdown = document.querySelectorAll('.nav-item');
    navItemsWithDropdown.forEach(item => {
      const link = item.querySelector('.nav-link');
      const dropdown = item.querySelector('.nav-dropdown');
      if (link && dropdown) {
        link.addEventListener('click', (e) => {
          if (window.innerWidth <= 1024) {
            // Only handle dropdown items on mobile/tablet
            if (dropdown) {
              e.preventDefault();
              item.classList.toggle('mob-open');
            }
          }
        });
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
        closeNav();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    // Close on resize above 1024px
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) {
        closeNav();
        document.querySelectorAll('.nav-item.mob-open').forEach(i => i.classList.remove('mob-open'));
      }
    });
  }

  /* ============================================================
     SCROLL REVEAL
     ============================================================ */
  function initReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  /* ============================================================
     COUNTERS
     ============================================================ */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          const target = parseInt(entry.target.getAttribute('data-counter'), 10);
          const duration = 2000;
          const start = performance.now();

          const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            entry.target.textContent = Math.floor(eased * target).toLocaleString() + '+';
            if (progress < 1) {
              requestAnimationFrame(update);
            }
          };
          requestAnimationFrame(update);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  /* ============================================================
     FAQ ACCORDION
     ============================================================ */
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close others in same group
        const group = item.closest('.faq-group') || document;
        group.querySelectorAll('.faq-item.open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('open');
          }
        });

        item.classList.toggle('open', !isOpen);
      });
    });
  }

  /* ============================================================
     CONTACT FORM VALIDATION
     ============================================================ */
  function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    const showError = (input, message) => {
      const errorEl = input.parentElement.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
        input.style.borderColor = '#e50914';
      }
    };

    const clearError = (input) => {
      const errorEl = input.parentElement.querySelector('.form-error');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
        input.style.borderColor = '';
      }
    };

    const validators = {
      required: (v) => v.trim() !== '' || 'This field is required',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address',
      phone: (v) => !v || /^[+]?[\d\s\-()]{7,15}$/.test(v) || 'Please enter a valid phone number'
    };

    form.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => clearError(input));
      input.addEventListener('blur', () => {
        const val = input.value;
        if (input.hasAttribute('required') && !val.trim()) {
          showError(input, 'This field is required');
        } else if (input.type === 'email' && val) {
          if (typeof validators.email(val) === 'string') {
            showError(input, 'Please enter a valid email address');
          }
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      let firstInvalid = null;

      form.querySelectorAll('.form-control').forEach(input => {
        const val = input.value;
        if (input.hasAttribute('required')) {
          const check = validators.required(val);
          if (check !== true) {
            showError(input, check);
            valid = false;
            if (!firstInvalid) firstInvalid = input;
          }
        }
        if (input.type === 'email' && val) {
          const check = validators.email(val);
          if (check !== true) {
            showError(input, check);
            valid = false;
            if (!firstInvalid) firstInvalid = input;
          }
        }
        if (input.name === 'phone' && val) {
          const check = validators.phone(val);
          if (check !== true) {
            showError(input, check);
            valid = false;
            if (!firstInvalid) firstInvalid = input;
          }
        }
      });

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        showToast('Please fix the highlighted fields.', 'error');
        return;
      }

      // Simulate success (no real backend)
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        form.reset();
        showToast('Thank you! Your message has been sent. We will respond within 24 hours.', 'success');
      }, 1500);
    });
  }

  /* ============================================================
     NEWSLETTER FORM
     ============================================================ */
  function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const val = input.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        showToast('Please enter a valid email address.', 'error');
        input.focus();
        return;
      }
      input.value = '';
      showToast('You have been subscribed to our newsletter! 🎬', 'success');
    });
  }

  /* ============================================================
     TOAST
     ============================================================ */
  let toastTimer;
  function showToast(message, type) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<i class="${type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle'}"></i><p></p>`;
      document.body.appendChild(toast);
    }
    const icon = toast.querySelector('i');
    icon.className = type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-check-circle';
    icon.style.color = type === 'error' ? '#e50914' : '#10b981';
    toast.querySelector('p').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
  }

  /* ============================================================
     BACK TO TOP
     ============================================================ */
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     ACTIVE NAV LINK
     ============================================================ */
  function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('[data-page]').forEach(link => {
      const page = link.getAttribute('data-page');
      if (page === currentPath || (currentPath === '' && page === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ============================================================
     PAGE LOADER
     ============================================================ */
  function initLoader() {
    const loader = document.querySelector('#page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 600);
    });
    // Fallback in case load already fired
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }

  /* ============================================================
     PARTICLES
     ============================================================ */
  function initParticles() {
    const container = document.querySelector('.particles-bg');
    if (!container) return;

    const colors = ['#E50914', '#F5A623', '#FFD700'];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 4 + 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.opacity = Math.random() * 0.4 + 0.1;
      p.style.animationDuration = `${Math.random() * 15 + 10}s`;
      p.style.animationDelay = `${Math.random() * 10}s`;
      container.appendChild(p);
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    initTheme();
    initDirection();
    initHeaderScroll();
    initMobileNav();
    initReveal();
    initCounters();
    initFAQ();
    initContactForm();
    initNewsletter();
    initBackToTop();
    initActiveNav();
    initLoader();
    initParticles();

    // Theme toggle buttons
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });

    // Direction toggle buttons
    document.querySelectorAll('[data-direction-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleDirection);
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

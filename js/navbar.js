/**
 * TradeAxis Shared Navbar Loader & Controller
 * Loads components/navbar.html across all pages, manages active links,
 * Light/Dark theme toggle, RTL/LTR toggle, and profile menu actions.
 * Strictly static document-flow navbar (scrolls naturally with page).
 */
(function () {
  const BOOTSTRAP_LTR = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
  const BOOTSTRAP_RTL = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';

  const NAVBAR_FALLBACK = `
<header class="ta-header" role="banner">
  <nav class="navbar navbar-expand-xl ta-navbar" aria-label="Primary Navigation">
    <div class="container-fluid ta-container px-0">
      <a class="navbar-brand ta-brand d-flex align-items-center gap-2" href="index.html" aria-label="TradeAxis Home">
        <span class="ta-brand-mark" aria-hidden="true">
          <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs><linearGradient id="taLogoGradNavFb" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F47B20"/><stop offset="100%" stop-color="#FFAC55"/></linearGradient></defs>
            <rect width="44" height="44" rx="12" fill="url(#taLogoGradNavFb)"/>
            <path d="M22 9.5L32.5 15.5V28.5L22 34.5L11.5 28.5V15.5L22 9.5Z" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M22 22L32.5 15.5M22 22L11.5 15.5M22 22V34.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M16.75 12.5L27.25 18.5" stroke="#FFF1E0" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="ta-brand-text">
          <span class="ta-brand-name">TradeAxis</span>
          <span class="ta-brand-tagline">Wholesale. Supply. Scale.</span>
        </span>
      </a>
      <div class="d-flex align-items-center gap-2 d-xl-none">
        <button class="navbar-toggler ta-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#tradeAxisNavbar" aria-controls="tradeAxisNavbar" aria-expanded="false" aria-label="Toggle navigation">
          <i class="bi bi-list" aria-hidden="true"></i>
        </button>
      </div>
      <div class="collapse navbar-collapse" id="tradeAxisNavbar">
        <ul class="navbar-nav mx-auto ta-nav-list">
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="index.html" href="index.html">Home 1</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="home2.html" href="home2.html">Home 2</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="about.html" href="about.html">About</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="catalogue.html" href="catalogue.html">Catalogue</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="services.html" href="services.html">Services</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="partners.html" href="partners.html">Partners</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="blog.html" href="blog.html">Blog</a></li>
          <li class="nav-item"><a class="nav-link ta-nav-link" data-page="contact.html" href="contact.html">Contact</a></li>
        </ul>
        <div class="ta-nav-actions d-flex align-items-center gap-2 mt-3 mt-xl-0">
          <button type="button" class="ta-icon-pill ta-rtl-toggle" id="rtlToggleBtn" aria-label="Switch text direction between LTR and RTL" title="Toggle RTL / LTR">
            <i class="bi bi-arrow-left-right" aria-hidden="true"></i>
            <span class="ta-rtl-label">LTR</span>
          </button>
          <button type="button" class="ta-icon-btn ta-theme-toggle" id="themeToggleBtn" aria-label="Toggle Light or Dark mode" title="Toggle Light / Dark Mode">
            <i class="bi bi-moon ta-theme-icon-dark" aria-hidden="true"></i>
            <i class="bi bi-sun ta-theme-icon-light d-none" aria-hidden="true"></i>
          </button>
          <div class="dropdown">
            <button type="button" class="ta-icon-btn dropdown-toggle ta-profile-btn" id="profileDropdownBtn" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu" title="Account">
              <i class="bi bi-person" aria-hidden="true"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end ta-dropdown-menu" aria-labelledby="profileDropdownBtn">
              <li class="ta-dropdown-header px-3 py-2">
                <span class="d-block fw-semibold">Trade Account</span>
                <small>B2B Buyer &amp; Partner Portal</small>
              </li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item ta-dropdown-item" href="login.html"><i class="bi bi-box-arrow-in-right" aria-hidden="true"></i><span>Login</span></a></li>
              <li><a class="dropdown-item ta-dropdown-item" href="signup.html"><i class="bi bi-person-plus" aria-hidden="true"></i><span>Signup</span></a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </nav>
</header>`;

  function getCurrentPageName() {
    const raw = window.location.pathname.split('/').pop();
    return raw && raw.length > 0 ? raw.toLowerCase() : 'index.html';
  }

  function applyDirection(dir) {
    const normalized = dir === 'rtl' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', normalized);
    localStorage.setItem('ta_dir', normalized);

    const bootstrapLink = document.getElementById('bootstrapStylesheet');
    if (bootstrapLink) {
      const targetHref = normalized === 'rtl' ? BOOTSTRAP_RTL : BOOTSTRAP_LTR;
      if (bootstrapLink.getAttribute('href') !== targetHref) {
        bootstrapLink.setAttribute('href', targetHref);
      }
    }

    const label = document.querySelector('.ta-rtl-label');
    if (label) {
      label.textContent = normalized.toUpperCase();
    }
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    localStorage.setItem('ta_theme', normalized);

    const darkIcon = document.querySelector('.ta-theme-icon-dark');
    const lightIcon = document.querySelector('.ta-theme-icon-light');
    if (darkIcon && lightIcon) {
      darkIcon.classList.toggle('d-none', normalized === 'dark');
      lightIcon.classList.toggle('d-none', normalized !== 'dark');
    }
  }

  function syncNavbarSpacer() {
    const placeholder = document.getElementById('navbar-placeholder');
    const header = placeholder ? placeholder.querySelector('.ta-header') : null;
    if (placeholder && header) {
      placeholder.style.height = `${header.offsetHeight}px`;
    }
  }

  function initNavbarBehaviors() {
    syncNavbarSpacer();
    window.addEventListener('resize', syncNavbarSpacer);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncNavbarSpacer);
    }

    const currentPage = getCurrentPageName();
    document.querySelectorAll('.ta-nav-link').forEach((link) => {
      const targetPage = (link.getAttribute('data-page') || '').toLowerCase();
      const isActive = targetPage === currentPage;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    const savedDir = localStorage.getItem('ta_dir') || 'ltr';
    const savedTheme = localStorage.getItem('ta_theme') || 'light';
    applyDirection(savedDir);
    applyTheme(savedTheme);

    const rtlBtn = document.getElementById('rtlToggleBtn');
    if (rtlBtn) {
      rtlBtn.addEventListener('click', () => {
        const nextDir = document.documentElement.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
        applyDirection(nextDir);
      });
    }

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
      });
    }

    document.querySelectorAll('[data-auth-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-auth-mode') || 'login';
        if (typeof window.openTradeAuthModal === 'function') {
          window.openTradeAuthModal(mode);
        }
      });
    });
  }

  async function mountNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('components/navbar.html');
        if (res.ok) {
          placeholder.innerHTML = await res.text();
          initNavbarBehaviors();
          return;
        }
      } catch (err) {
        // Fallback handles file:// preview cleanly
      }
    }

    placeholder.innerHTML = NAVBAR_FALLBACK;
    initNavbarBehaviors();
  }

  document.addEventListener('DOMContentLoaded', mountNavbar);
})();

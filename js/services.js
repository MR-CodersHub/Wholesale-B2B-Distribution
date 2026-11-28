/**
 * TradeAxis Services Listing Controller (js/services.js)
 * Depends on js/service-data.js (TRADEAXIS_SERVICES, TRADEAXIS_SERVICE_CATEGORIES).
 * - Category tab rendering & filtering
 * - Dynamic service card grid with full-card clickable navigation to service-details.html?service=<id>
 * - Animated workflow timeline + subtle mouse parallax
 */
(function () {
  const categories = window.TRADEAXIS_SERVICE_CATEGORIES || [];
  const services = window.TRADEAXIS_SERVICES || [];
  let activeCategory = 'all';

  function renderCategoryTabs() {
    const wrap = document.getElementById('taSrvTabs');
    if (!wrap) return;

    wrap.innerHTML = categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? services.length
            : services.filter((s) => s.category === cat.id).length;
        const activeClass = activeCategory === cat.id ? ' is-active' : '';
        return `
          <button
            type="button"
            class="ta-srv-tab-btn${activeClass}"
            data-srv-cat="${cat.id}"
            aria-pressed="${activeCategory === cat.id}"
          >
            <span>${cat.label}</span>
            <span class="ta-srv-tab-count">${count}</span>
          </button>
        `;
      })
      .join('');

    wrap.querySelectorAll('[data-srv-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-srv-cat') || 'all';
        syncTabButtons();
        renderServiceGrid();
      });
    });
  }

  function syncTabButtons() {
    document.querySelectorAll('[data-srv-cat]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-srv-cat') === activeCategory;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function renderServiceGrid() {
    const grid = document.getElementById('taSrvGrid');
    const countEl = document.getElementById('taSrvCountText');
    if (!grid) return;

    const filtered =
      activeCategory === 'all'
        ? services
        : services.filter((s) => s.category === activeCategory);

    if (countEl) {
      countEl.textContent =
        activeCategory === 'all'
          ? `Showing all ${filtered.length} B2B services`
          : `Showing ${filtered.length} service${filtered.length === 1 ? '' : 's'} in ${activeCategory}`;
    }

    grid.innerHTML = filtered
      .map((srv, idx) => {
        const detailsHref = `service-details.html?service=${encodeURIComponent(srv.id)}`;
        const surfaceMod = idx % 2 === 1 ? ' ta-srv-card--cream' : '';
        return `
          <div class="col-12 col-md-6 col-xl-3">
            <article class="ta-srv-card${surfaceMod}" data-srv-href="${detailsHref}" tabindex="0" role="link" aria-label="${srv.title} – View Details">
              <div class="ta-srv-card-media">
                <img src="${srv.thumbnail}" alt="${srv.title}" loading="lazy">
                <div class="ta-srv-card-scrim" aria-hidden="true"></div>
                <span class="ta-srv-card-num">${srv.number}</span>
                <span class="ta-srv-card-cat">${srv.category}</span>
                <span class="ta-srv-card-icon" aria-hidden="true">${srv.icon}</span>
              </div>
              <div class="ta-srv-card-body">
                <div class="ta-srv-card-corner" aria-hidden="true"></div>
                <h3 class="ta-srv-card-title">${srv.title}</h3>
                <p class="ta-srv-card-desc">${srv.shortDescription}</p>
                <a href="${detailsHref}" class="ta-srv-card-link">
                  <span>View Details</span>
                  <i class="bi bi-arrow-right ta-dir-arrow" aria-hidden="true"></i>
                </a>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-srv-href]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        window.location.href = card.getAttribute('data-srv-href');
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.href = card.getAttribute('data-srv-href');
        }
      });
    });
  }

  function initWorkflowTimeline() {
    const wrap = document.getElementById('taSrvFlowWrap');
    const nodes = Array.from(document.querySelectorAll('[data-srv-step]'));
    if (!wrap || !nodes.length) return;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      wrap.classList.add('is-active');
      nodes.forEach((n) => n.classList.add('is-lit'));
      return;
    }

    let triggered = false;
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || triggered) return;
          triggered = true;
          wrap.classList.add('is-active');
          nodes.forEach((node, idx) => {
            setTimeout(() => node.classList.add('is-lit'), idx * 240);
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    obs.observe(wrap);
  }

  function initServicesParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const zones = document.querySelectorAll('.ta-srv-hero, .ta-srv-spotlight, .ta-srv-cta-banner');
    zones.forEach((zone) => {
      const els = zone.querySelectorAll('[data-srv-parallax]');
      if (!els.length) return;

      let rafId = null;
      zone.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = zone.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          els.forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-srv-parallax') || '12');
            el.style.transform = `translate3d(${(rx * depth).toFixed(1)}px, ${(ry * depth).toFixed(1)}px, 0)`;
          });
        });
      });

      zone.addEventListener('mouseleave', () => {
        els.forEach((el) => {
          el.style.transform = 'translate3d(0, 0, 0)';
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderCategoryTabs();
    renderServiceGrid();
    initWorkflowTimeline();
    initServicesParallax();
  });
})();

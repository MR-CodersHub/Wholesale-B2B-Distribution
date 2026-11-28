/**
 * TradeAxis Reusable Service Details Page Renderer (js/service-details.js)
 * Reads ?service=<id> via URLSearchParams from window.TRADEAXIS_SERVICES.
 * Dynamically populates hero, editorial narrative, features, workflow, plans,
 * interactive accessible FAQs, business use cases, CTA links, and related services.
 */
(function () {
  const services = window.TRADEAXIS_SERVICES || [];

  function saveServicePrefill(srv) {
    try {
      sessionStorage.setItem(
        'ta_service_prefill',
        JSON.stringify({ serviceId: srv.id, serviceTitle: srv.title, timestamp: Date.now() })
      );
    } catch (_) {
      // Ignore storage errors cleanly
    }
  }

  function buildContactUrl(srv, planName) {
    const params = new URLSearchParams();
    params.set('service', srv.title);
    params.set('serviceId', srv.id);
    if (planName) params.set('plan', planName);
    return `contact.html?${params.toString()}`;
  }

  function renderNotFound() {
    const nf = document.getElementById('taSdNotFound');
    const mainWrap = document.getElementById('taSdContent');
    if (mainWrap) mainWrap.classList.add('d-none');
    if (nf) nf.classList.remove('d-none');
    document.title = 'Service Not Found | TradeAxis';
  }

  function renderService(srv) {
    document.title = `${srv.title} | TradeAxis Services`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', srv.shortDescription);

    const crumbEl = document.getElementById('taSdBreadcrumbCurrent');
    const catEl = document.getElementById('taSdCategoryBadge');
    const titleEl = document.getElementById('taSdHeroTitle');
    const descEl = document.getElementById('taSdHeroDesc');
    const heroImg = document.getElementById('taSdHeroImg');
    const heroPill = document.getElementById('taSdHeroNumPill');
    const heroCta = document.getElementById('taSdHeroCta');

    if (crumbEl) crumbEl.textContent = srv.title;
    if (catEl) catEl.textContent = srv.category;
    if (titleEl) titleEl.textContent = srv.title;
    if (descEl) descEl.textContent = srv.shortDescription;
    if (heroImg) {
      heroImg.src = srv.heroImage;
      heroImg.alt = `${srv.title} – TradeAxis Wholesale & B2B Distribution`;
    }
    if (heroPill) heroPill.textContent = `Service ${srv.number} · ${srv.category}`;

    const primaryContactHref = buildContactUrl(srv);
    if (heroCta) {
      heroCta.href = primaryContactHref;
      heroCta.addEventListener('click', () => saveServicePrefill(srv));
    }

    // Full editorial description
    const fullDescEl = document.getElementById('taSdFullDesc');
    const edImg = document.getElementById('taSdEditorialImg');
    if (fullDescEl) {
      fullDescEl.innerHTML = srv.fullDescription
        .map((para) => `<p>${para}</p>`)
        .join('');
    }
    if (edImg) {
      edImg.src = srv.thumbnail;
      edImg.alt = `${srv.title} overview image`;
    }

    // Features Grid
    const featGrid = document.getElementById('taSdFeaturesGrid');
    if (featGrid) {
      featGrid.innerHTML = srv.features
        .map(
          (f) => `
          <div class="col-md-6 col-lg-3">
            <article class="ta-sd-feat-card">
              <div class="ta-sd-feat-icon" aria-hidden="true">${f.icon}</div>
              <h3 class="h5 fw-bold text-white mb-2">${f.title}</h3>
              <p class="mb-0" style="color: rgba(243, 245, 246, 0.8); font-size: 0.93rem; line-height: 1.65;">${f.description}</p>
            </article>
          </div>`
        )
        .join('');
    }

    // Workflow Steps
    const wfWrap = document.getElementById('taSdWorkflowGrid');
    if (wfWrap) {
      const colClass = srv.workflow.length >= 5 ? 'col-lg' : 'col-lg-3';
      wfWrap.innerHTML = srv.workflow
        .map(
          (step, idx) => `
          <div class="${colClass}">
            <article class="ta-sd-wf-step" data-sd-step="${idx}">
              <div class="ta-sd-wf-node" aria-hidden="true">
                ${step.icon}
                <span>STEP ${step.step}</span>
              </div>
              <div class="ta-sd-wf-card">
                <h3 class="h5 fw-bold mb-2">${step.title}</h3>
                <p class="mb-0" style="color: var(--ta-muted-text); font-size: 0.92rem; line-height: 1.6;">${step.description}</p>
              </div>
            </article>
          </div>`
        )
        .join('');
    }

    // Service Plans (Non-fabricated labels only)
    const plansGrid = document.getElementById('taSdPlansGrid');
    if (plansGrid) {
      plansGrid.innerHTML = srv.pricingPlans
        .map((plan) => {
          const highlightCls = plan.recommended ? ' ta-sd-plan--highlight' : '';
          const planHref = buildContactUrl(srv, plan.name);
          const titleCls = plan.recommended ? 'text-white' : '';
          const descColor = plan.recommended ? 'rgba(243,245,246,0.8)' : 'var(--ta-muted-text)';
          const btnCls = plan.recommended ? 'ta-btn-grad w-100' : 'ta-btn-navy w-100';
          return `
            <div class="col-lg-4">
              <article class="ta-sd-plan${highlightCls}">
                <span class="ta-sd-plan-badge">${plan.tier}</span>
                <h3 class="h4 fw-bold mb-2 ${titleCls}">${plan.name}</h3>
                <p class="mb-3" style="color: ${descColor}; font-size: 0.93rem;">${plan.description}</p>
                <div class="ta-sd-plan-price">${plan.priceLabel}</div>
                <ul class="ta-sd-plan-list">
                  ${plan.items.map((item) => `<li><i class="bi bi-check-circle-fill" aria-hidden="true"></i><span>${item}</span></li>`).join('')}
                </ul>
                <a href="${planHref}" class="${btnCls}" data-plan-cta="${plan.name}">
                  <span>${plan.ctaText}</span>
                  <i class="bi bi-arrow-right ta-dir-arrow" aria-hidden="true"></i>
                </a>
              </article>
            </div>`;
        })
        .join('');

      plansGrid.querySelectorAll('[data-plan-cta]').forEach((a) => {
        a.addEventListener('click', () => saveServicePrefill(srv));
      });
    }

    // Dynamic FAQ Accordion (Accessible + Smooth height transition)
    const faqWrap = document.getElementById('taSdFaqAccordion');
    if (faqWrap) {
      faqWrap.innerHTML = srv.faqs
        .map(
          (faq, idx) => `
          <div class="ta-sd-faq-item${idx === 0 ? ' is-open' : ''}">
            <h3 class="m-0">
              <button
                type="button"
                class="ta-sd-faq-trigger"
                aria-expanded="${idx === 0}"
                aria-controls="taSdFaqPanel${idx}"
                data-faq-btn="${idx}"
              >
                <span>${faq.question}</span>
                <span class="ta-sd-faq-plus" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <line class="ta-sd-faq-plus-v" x1="12" y1="5" x2="12" y2="19"></line>
                  </svg>
                </span>
              </button>
            </h3>
            <div id="taSdFaqPanel${idx}" class="ta-sd-faq-panel" role="region">
              <div class="ta-sd-faq-answer">${faq.answer}</div>
            </div>
          </div>`
        )
        .join('');

      initFaqAccordion(faqWrap);
    }

    // Use Cases
    const useGrid = document.getElementById('taSdUseCasesGrid');
    if (useGrid) {
      useGrid.innerHTML = srv.useCases
        .map(
          (uc) => `
          <div class="col-md-4">
            <article class="ta-sd-use-card">
              <img src="${uc.image}" alt="${uc.title}" loading="lazy">
              <div class="ta-sd-use-scrim" aria-hidden="true"></div>
              <div class="ta-sd-use-content">
                <h3 class="h4 fw-bold text-white mb-2">${uc.title}</h3>
                <p class="mb-0" style="color: rgba(243, 245, 246, 0.84); font-size: 0.93rem;">${uc.description}</p>
              </div>
            </article>
          </div>`
        )
        .join('');
    }

    // Final Dynamic CTA
    const finalTitle = document.getElementById('taSdFinalTitle');
    const finalDesc = document.getElementById('taSdFinalDesc');
    const finalBtn = document.getElementById('taSdFinalBtn');
    if (finalTitle) finalTitle.textContent = srv.ctaTitle || `Ready to Discuss ${srv.title}?`;
    if (finalDesc) {
      finalDesc.textContent =
        srv.ctaDescription ||
        'Tell us about your business requirements and connect with TradeAxis to explore suitable options.';
    }
    if (finalBtn) {
      const span = finalBtn.querySelector('span');
      if (span) span.textContent = srv.ctaButtonText || 'Enquire About This Service';
      finalBtn.href = primaryContactHref;
      finalBtn.addEventListener('click', () => saveServicePrefill(srv));
    }

    // 3 Related Services (excluding active service)
    const relGrid = document.getElementById('taSdRelatedGrid');
    if (relGrid) {
      const others = services.filter((s) => s.id !== srv.id).slice(0, 3);
      relGrid.innerHTML = others
        .map((rel) => {
          const href = `service-details.html?service=${encodeURIComponent(rel.id)}`;
          return `
            <div class="col-md-4">
              <a href="${href}" class="ta-sd-rel-card">
                <div class="ta-sd-rel-img">
                  <img src="${rel.thumbnail}" alt="${rel.title}" loading="lazy">
                </div>
                <div class="ta-sd-rel-body">
                  <span class="small fw-bold text-uppercase mb-2" style="color: var(--ta-orange); letter-spacing: 0.06em;">${rel.category}</span>
                  <h3 class="h5 fw-bold mb-2">${rel.title}</h3>
                  <p class="mb-3" style="color: var(--ta-muted-text); font-size: 0.91rem; flex-grow: 1;">${rel.shortDescription}</p>
                  <span class="fw-bold d-inline-flex align-items-center gap-2" style="color: var(--ta-orange); font-size: 0.9rem;">
                    <span>View Service Details</span>
                    <i class="bi bi-arrow-right ta-dir-arrow" aria-hidden="true"></i>
                  </span>
                </div>
              </a>
            </div>`;
        })
        .join('');
    }
  }

  function initFaqAccordion(container) {
    const items = Array.from(container.querySelectorAll('.ta-sd-faq-item'));

    function syncHeights() {
      items.forEach((item) => {
        const panel = item.querySelector('.ta-sd-faq-panel');
        if (!panel) return;
        panel.style.maxHeight = item.classList.contains('is-open') ? `${panel.scrollHeight}px` : '0px';
      });
    }

    // Event delegation for accordion triggers
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-faq-btn]');
      if (!btn) return;
      const parentItem = btn.closest('.ta-sd-faq-item');
      const wasOpen = parentItem.classList.contains('is-open');

      items.forEach((item) => {
        item.classList.remove('is-open');
        const trigger = item.querySelector('[data-faq-btn]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        parentItem.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }

      syncHeights();
    });

    syncHeights();
    window.addEventListener('resize', syncHeights);
  }

  function initWorkflowAnimation() {
    const wrap = document.getElementById('taSdWorkflowWrap');
    const nodes = Array.from(document.querySelectorAll('[data-sd-step]'));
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
          nodes.forEach((n, idx) => {
            setTimeout(() => n.classList.add('is-lit'), idx * 240);
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    obs.observe(wrap);
  }

  function initHeroParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const zone = document.querySelector('.ta-sd-hero');
    const el = document.querySelector('[data-sd-parallax]');
    if (reduced || !zone || !el || window.innerWidth < 992) return;

    let rafId = null;
    zone.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = zone.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width - 0.5;
        const ry = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `translate3d(${(rx * 10).toFixed(1)}px, ${(ry * 10).toFixed(1)}px, 0)`;
      });
    });

    zone.addEventListener('mouseleave', () => {
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const serviceId = (params.get('service') || '').trim();
    const matched = serviceId ? services.find((s) => s.id === serviceId) : null;

    if (!matched) {
      renderNotFound();
      return;
    }

    renderService(matched);
    initWorkflowAnimation();
    initHeroParallax();
  });
})();

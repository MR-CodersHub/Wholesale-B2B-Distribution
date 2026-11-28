/**
 * TradeAxis Home Page 2 Interactive Controller
 * - Sequential Business Journey progress reveal (distinct from Home 1)
 * - Hero & Partnership Banner subtle mouse parallax
 * - Illustrative Customer Feedback highlight & carousel controls
 */
(function () {
  function initHome2Journey() {
    const board = document.getElementById('taH2JourneyBoard');
    const nodes = Array.from(document.querySelectorAll('[data-journey-stage]'));
    if (!board || !nodes.length) return;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      board.classList.add('is-active');
      nodes.forEach((n) => n.classList.add('is-lit'));
      return;
    }

    let triggered = false;
    let stepTimers = [];

    function clearStepTimers() {
      stepTimers.forEach((id) => clearTimeout(id));
      stepTimers = [];
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || triggered) return;
          triggered = true;
          clearStepTimers();
          board.classList.add('is-active');
          nodes.forEach((node, idx) => {
            const tid = setTimeout(() => {
              node.classList.add('is-lit');
            }, idx * 900);
            stepTimers.push(tid);
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.22 }
    );

    observer.observe(board);
  }

  function initHome2Parallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const zones = document.querySelectorAll('.ta-h2-hero, .ta-partner-banner, .ta-support-dome');
    zones.forEach((zone) => {
      const els = zone.querySelectorAll('[data-h2-parallax]');
      if (!els.length) return;

      let rafId = null;
      zone.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = zone.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          els.forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-h2-parallax') || '12');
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

  function initReviewSwitcher() {
    const cards = Array.from(document.querySelectorAll('[data-review-card]'));
    const dots = Array.from(document.querySelectorAll('[data-review-dot]'));
    const prevBtn = document.getElementById('taReviewPrev');
    const nextBtn = document.getElementById('taReviewNext');

    if (!cards.length) return;
    let activeIdx = 0;

    function setActive(index) {
      activeIdx = (index + cards.length) % cards.length;
      cards.forEach((card, i) => card.classList.toggle('is-highlighted', i === activeIdx));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => setActive(idx));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => setActive(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setActive(activeIdx + 1));

    setActive(0);
  }

  function initWhoWeSupportShowcase() {
    const section = document.getElementById('whoWeSupportSection');
    const dome = document.getElementById('taSupportDome');
    const items = Array.from(document.querySelectorAll('[data-support-item]'));
    const dots = Array.from(document.querySelectorAll('[data-support-dot]'));
    const prevBtn = document.getElementById('taSupportPrev');
    const nextBtn = document.getElementById('taSupportNext');
    const infoCard = document.getElementById('taSupportInfoCard');
    const numEl = document.getElementById('taSupportNum');
    const titleEl = document.getElementById('taSupportTitle');
    const descEl = document.getElementById('taSupportDesc');
    const highlightsEl = document.getElementById('taSupportHighlights');
    const ctaEl = document.getElementById('taSupportCta');

    if (!section || !items.length || !infoCard) return;

    const CATEGORIES = [
      {
        num: '01 – RETAIL STORES',
        title: 'RETAIL STORES',
        desc: 'Support retail inventory requirements through wholesale product sourcing and bulk purchasing enquiries.',
        highlights: ['Storefront Replenishment', 'Multi-Category Sourcing', 'Bulk Carton Enquiries'],
        ctaText: 'Explore Retail Supply',
        ctaHref: 'partners.html#retailers'
      },
      {
        num: '02 – DEALERS & RESELLERS',
        title: 'DEALERS & RESELLERS',
        desc: 'Explore supply relationships and dealer-oriented opportunities for product distribution.',
        highlights: ['Dealer Supply Programs', 'Regional Distribution', 'Long-Term Collaboration'],
        ctaText: 'Explore Dealer Supply',
        ctaHref: 'partners.html#dealers'
      },
      {
        num: '03 – COMMERCIAL BUSINESSES',
        title: 'COMMERCIAL BUSINESSES',
        desc: 'Discuss product sourcing and bulk supply requirements for commercial operations.',
        highlights: ['Commercial Procurement', 'Consolidated Volumes', 'Coordinated Fulfillment'],
        ctaText: 'Discuss Commercial Orders',
        ctaHref: 'catalogue.html'
      },
      {
        num: '04 – SMALL & GROWING BUSINESSES',
        title: 'SMALL & GROWING BUSINESSES',
        desc: 'Explore flexible sourcing opportunities as your business develops and expands.',
        highlights: ['Flexible Bulk Enquiries', 'Guided Product Discovery', 'Dedicated Trade Support'],
        ctaText: 'Start an Enquiry',
        ctaHref: 'contact.html'
      }
    ];

    let activeIndex = 0;
    let autoTimer = null;
    let isInView = false;
    const total = items.length;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updatePositions(idx) {
      const leftIdx = (idx - 1 + total) % total;
      const rightIdx = (idx + 1) % total;

      items.forEach((el, i) => {
        el.classList.remove('is-center', 'is-left', 'is-right', 'is-hidden');
        if (i === idx) {
          el.classList.add('is-center');
        } else if (i === leftIdx) {
          el.classList.add('is-left');
        } else if (i === rightIdx) {
          el.classList.add('is-right');
        } else {
          el.classList.add('is-hidden');
        }
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === idx);
      });
    }

    function updateCategoryInfo(idx) {
      const data = CATEGORIES[idx];
      if (!data) return;

      infoCard.classList.add('is-switching');
      setTimeout(() => {
        if (numEl) numEl.textContent = data.num;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (highlightsEl) {
          highlightsEl.innerHTML = data.highlights
            .map((h) => `<span class="ta-support-chip">${h}</span>`)
            .join('');
        }
        if (ctaEl) {
          const span = ctaEl.querySelector('span');
          if (span) span.textContent = data.ctaText;
          ctaEl.setAttribute('href', data.ctaHref);
        }
        infoCard.classList.remove('is-switching');
      }, reduced ? 0 : 240);
    }

    function goTo(nextIdx) {
      activeIndex = (nextIdx + total) % total;
      updatePositions(activeIndex);
      updateCategoryInfo(activeIndex);
    }

    const AUTOPLAY_INTERVAL_MS = 2000;

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAuto() {
      if (reduced || !isInView) return;
      stopAuto();
      autoTimer = setInterval(() => {
        goTo(activeIndex + 1);
      }, AUTOPLAY_INTERVAL_MS);
    }

    function restartAuto() {
      if (reduced || !isInView) return;
      startAuto();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(activeIndex - 1);
        restartAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(activeIndex + 1);
        restartAuto();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        restartAuto();
      });
    });

    items.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (i !== activeIndex) {
          goTo(i);
          restartAuto();
        }
      });
    });

    // Initialize state
    updatePositions(0);

    const observeTarget = dome || section;

    function checkVisibilityFallback() {
      if (!observeTarget) return false;
      const rect = observeTarget.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.bottom > 40 && rect.top < vh - 40;
    }

    if (!reduced) {
      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isInView = entry.isIntersecting;
              if (isInView) {
                if (!autoTimer) startAuto();
              } else {
                stopAuto();
              }
            });
          },
          { threshold: 0.05 }
        );
        obs.observe(observeTarget);
      } else {
        isInView = checkVisibilityFallback();
        if (isInView) startAuto();
        window.addEventListener('scroll', () => {
          const visibleNow = checkVisibilityFallback();
          if (visibleNow && !isInView) {
            isInView = true;
            startAuto();
          } else if (!visibleNow && isInView) {
            isInView = false;
            stopAuto();
          }
        }, { passive: true });
      }

      if (checkVisibilityFallback()) {
        isInView = true;
        startAuto();
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHome2Journey();
    initHome2Parallax();
    initReviewSwitcher();
    initWhoWeSupportShowcase();
  });
})();

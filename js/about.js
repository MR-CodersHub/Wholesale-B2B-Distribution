/**
 * TradeAxis About Us Page Interactive Controller
 * - Interactive Curved Supply-Chain Milestone Journey with animated SVG route & shipment marker
 * - Subtle parallax for About Hero, Company Story, and Partnership Banner
 * - Client Feedback highlight & carousel switcher
 */
(function () {
  const MILESTONES = [
    {
      stage: 'STAGE 01 · CONCEPT STAGE',
      counter: 'Stage 01 of 04 · Concept Stage',
      title: 'Building the B2B Idea',
      desc: 'Creating a clear, reliable platform focused on structured wholesale product visibility and transparent B2B dialogue.',
      img: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=900&q=85',
      alt: 'Foundation warehouse concept and B2B wholesale framework',
    },
    {
      stage: 'STAGE 02 · CATEGORY FOCUS',
      counter: 'Stage 02 of 04 · Category Focus',
      title: 'Expanding Product Solutions',
      desc: 'Organizing core wholesale categories across packaging, commercial supplies, storage essentials, and industrial goods.',
      img: 'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=900&q=85',
      alt: 'Wholesale category organization and storage readiness',
    },
    {
      stage: 'STAGE 03 · BUYER FLOW',
      counter: 'Stage 03 of 04 · Buyer Flow',
      title: 'Customer-Focused Connection',
      desc: 'Refining direct enquiry workflows and product showcase clarity so buyers move easily from exploration to consultation.',
      img: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=85',
      alt: 'Commercial wholesale transport and customer enquiry workflow',
    },
    {
      stage: 'STAGE 04 · GROWTH FOCUS',
      counter: 'Stage 04 of 04 · Growth Focus',
      title: 'Growing With Partners',
      desc: 'Continuing to build meaningful, responsive distribution connections as partner businesses expand into new territories.',
      img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85',
      alt: 'Collaborative business team planning future wholesale partnerships',
    },
  ];

  function initAboutTimeline() {
    const shell = document.getElementById('taAboutTimeline');
    if (!shell) return;

    const pathEl = document.getElementById('taRoutePathProgress');
    const markerDesktop = document.getElementById('taRouteMarkerDesktop');
    const mobileFill = document.getElementById('taMsMobileFill');
    const mobileMarker = document.getElementById('taMsMobileMarker');

    const stations = Array.from(shell.querySelectorAll('[data-ab-station]'));
    const cards = Array.from(shell.querySelectorAll('[data-ab-milestone]'));

    const spotlight = document.getElementById('taMsSpotlight');
    const spotImg = document.getElementById('taMsSpotImg');
    const spotStage = document.getElementById('taMsSpotStage');
    const spotTitle = document.getElementById('taMsSpotTitle');
    const spotDesc = document.getElementById('taMsSpotDesc');
    const completeBadge = document.getElementById('taMsCompleteBadge');

    const counterEl = document.getElementById('taMsCounter');
    const progressFill = document.getElementById('taMsProgressFill');
    const prevBtn = document.getElementById('taMsPrevBtn');
    const nextBtn = document.getElementById('taMsNextBtn');
    const playBtn = document.getElementById('taMsPlayBtn');
    const playLabel = document.getElementById('taMsPlayLabel');

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = MILESTONES.length;

    let currentIdx = 0;
    let isPlaying = !reduced;
    let isInView = false;
    let dwellTimer = null;
    let travelRaf = null;
    let pathTotalLen = 0;
    let stationLengths = [0, 0, 0, 0];

    function computeStationLengths() {
      if (!pathEl || typeof pathEl.getTotalLength !== 'function') return;
      pathTotalLen = pathEl.getTotalLength();
      if (!pathTotalLen) return;

      pathEl.style.strokeDasharray = `${pathTotalLen}`;
      const anchors = [
        { x: 120, y: 135 },
        { x: 440, y: 72 },
        { x: 760, y: 148 },
        { x: 1080, y: 76 },
      ];

      stationLengths = anchors.map((target) => {
        let bestLen = 0;
        let bestDist = Infinity;
        const samples = 240;
        for (let i = 0; i <= samples; i++) {
          const l = (i / samples) * pathTotalLen;
          const pt = pathEl.getPointAtLength(l);
          const d = (pt.x - target.x) ** 2 + (pt.y - target.y) ** 2;
          if (d < bestDist) {
            bestDist = d;
            bestLen = l;
          }
        }
        return bestLen;
      });
    }

    function renderAtLength(len) {
      if (!pathEl || !pathTotalLen) return;
      const clamped = Math.max(0, Math.min(pathTotalLen, len));
      pathEl.style.strokeDashoffset = `${pathTotalLen - clamped}`;

      if (markerDesktop) {
        const pt = pathEl.getPointAtLength(clamped);
        const ahead = pathEl.getPointAtLength(Math.min(pathTotalLen, clamped + 4));
        const angle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
        markerDesktop.style.left = `${(pt.x / 1200) * 100}%`;
        markerDesktop.style.top = `${((pt.y + 42) / 310) * 100}%`;
        markerDesktop.style.transform = `translate(-50%, -94%) rotate(${angle.toFixed(1)}deg)`;
      }
    }

    function updateSpotlight(idx) {
      const data = MILESTONES[idx];
      if (!data) return;

      if (spotlight) spotlight.classList.add('is-updating');
      setTimeout(() => {
        if (spotImg) {
          spotImg.src = data.img;
          spotImg.alt = data.alt;
        }
        if (spotStage) spotStage.textContent = data.stage;
        if (spotTitle) spotTitle.textContent = data.title;
        if (spotDesc) spotDesc.textContent = data.desc;
        if (completeBadge) completeBadge.classList.toggle('d-none', idx !== total - 1);
        if (spotlight) spotlight.classList.remove('is-updating');
      }, reduced ? 0 : 120);

      if (counterEl) counterEl.textContent = data.counter;
      if (progressFill) progressFill.style.width = `${((idx + 1) / total) * 100}%`;

      const mobPct = total > 1 ? (idx / (total - 1)) * 100 : 100;
      if (mobileFill) mobileFill.style.height = `${mobPct}%`;
      if (mobileMarker) mobileMarker.style.top = `${mobPct}%`;
    }

    function applyActiveStates(idx) {
      stations.forEach((st, i) => {
        st.classList.toggle('is-completed', i < idx);
        st.classList.toggle('is-active', i === idx);
      });
      cards.forEach((card, i) => {
        card.classList.toggle('is-completed', i < idx);
        card.classList.toggle('is-active', i === idx);
      });
    }

    function stopTimers() {
      if (dwellTimer) {
        clearTimeout(dwellTimer);
        dwellTimer = null;
      }
      if (travelRaf) {
        cancelAnimationFrame(travelRaf);
        travelRaf = null;
      }
    }

    function syncPlayButton() {
      if (!playBtn) return;
      const pauseSvg = playBtn.querySelector('.ta-ms-ico-pause');
      const playSvg = playBtn.querySelector('.ta-ms-ico-play');
      playBtn.setAttribute('aria-pressed', String(!isPlaying));
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause journey animation' : 'Play journey animation');
      if (playLabel) playLabel.textContent = isPlaying ? 'Pause' : 'Play';
      if (pauseSvg) pauseSvg.classList.toggle('d-none', !isPlaying);
      if (playSvg) playSvg.classList.toggle('d-none', isPlaying);
    }

    function animateRouteSegment(fromLen, toLen, durationMs, onComplete) {
      if (reduced || !pathTotalLen) {
        renderAtLength(toLen);
        if (onComplete) onComplete();
        return;
      }

      const startTime = performance.now();
      function step(now) {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const curr = fromLen + (toLen - fromLen) * eased;
        renderAtLength(curr);

        if (t < 1) {
          travelRaf = requestAnimationFrame(step);
        } else {
          travelRaf = null;
          if (onComplete) onComplete();
        }
      }
      travelRaf = requestAnimationFrame(step);
    }

    function goToMilestone(targetIdx, animateTravel) {
      stopTimers();
      const prevIdx = currentIdx;
      currentIdx = (targetIdx + total) % total;

      const fromLen = stationLengths[prevIdx] || 0;
      const toLen = stationLengths[currentIdx] || 0;

      if (animateTravel && !reduced && targetIdx > 0 && pathTotalLen) {
        animateRouteSegment(fromLen, toLen, 1300, () => {
          applyActiveStates(currentIdx);
          updateSpotlight(currentIdx);
          scheduleNext();
        });
      } else {
        renderAtLength(toLen);
        applyActiveStates(currentIdx);
        updateSpotlight(currentIdx);
        scheduleNext();
      }
    }

    function scheduleNext() {
      if (!isPlaying || !isInView || reduced) return;
      const dwellMs = currentIdx === total - 1 ? 2600 : 2400;
      dwellTimer = setTimeout(() => {
        if (currentIdx === total - 1) {
          // Smooth restart from station 01
          goToMilestone(0, false);
        } else {
          goToMilestone(currentIdx + 1, true);
        }
      }, dwellMs);
    }

    function pauseByUser() {
      isPlaying = false;
      stopTimers();
      syncPlayButton();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        pauseByUser();
        goToMilestone(currentIdx - 1, false);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        pauseByUser();
        goToMilestone(currentIdx + 1, false);
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        syncPlayButton();
        if (isPlaying) {
          isInView = true;
          scheduleNext();
        } else {
          stopTimers();
        }
      });
    }

    stations.forEach((st, i) => {
      st.addEventListener('click', () => {
        pauseByUser();
        goToMilestone(i, false);
      });
    });

    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        pauseByUser();
        goToMilestone(i, false);
      });
    });

    computeStationLengths();
    renderAtLength(stationLengths[0] || 0);
    applyActiveStates(0);
    updateSpotlight(0);
    syncPlayButton();

    if (!reduced && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView && isPlaying) {
              scheduleNext();
            } else if (!isInView) {
              stopTimers();
            }
          });
        },
        { threshold: 0.15 }
      );
      obs.observe(shell);
    }
  }

  function initAboutParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const zones = document.querySelectorAll('.ta-ab-hero, .ta-ab-story, .ta-partner-banner');
    zones.forEach((zone) => {
      const els = zone.querySelectorAll('[data-ab-parallax]');
      if (!els.length) return;

      let rafId = null;
      zone.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = zone.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          els.forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-ab-parallax') || '12');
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

  function initAboutTestimonials() {
    const cards = Array.from(document.querySelectorAll('[data-ab-testi]'));
    const dots = Array.from(document.querySelectorAll('[data-ab-dot]'));
    const prevBtn = document.getElementById('taAbTestiPrev');
    const nextBtn = document.getElementById('taAbTestiNext');

    if (!cards.length) return;
    let activeIdx = 0;

    function setActive(index) {
      activeIdx = (index + cards.length) % cards.length;
      cards.forEach((card, i) => card.classList.toggle('is-highlighted', i === activeIdx));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => setActive(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => setActive(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setActive(activeIdx + 1));

    setActive(0);
  }

  function initCorePrinciplesHighlight() {
    const flow = document.getElementById('taCorePrinciplesFlow');
    if (!flow) return;
    const steps = Array.from(flow.querySelectorAll('[data-cp-step]'));
    if (!steps.length) return;

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      steps.forEach((s) => s.classList.add('is-step-active'));
      return;
    }

    let triggered = false;
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || triggered) return;
          triggered = true;
          steps.forEach((step, idx) => {
            setTimeout(() => {
              steps.forEach((s) => s.classList.remove('is-step-active'));
              step.classList.add('is-step-active');
            }, idx * 700);
          });
          setTimeout(() => {
            steps.forEach((s) => s.classList.remove('is-step-active'));
          }, steps.length * 700 + 800);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(flow);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCorePrinciplesHighlight();
    initAboutTimeline();
    initAboutParallax();
    initAboutTestimonials();
  });
})();

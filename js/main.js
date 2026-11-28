/**
 * TradeAxis Home 1 Interactive Controller
 * - IntersectionObserver scroll reveals (fade-up, slide-left/right) & timeline progress
 * - Subtle mouse/scroll parallax for hero overlapping composition
 * - Account Auth Modal, Business Insights Reader Modal & Legal Modal
 */
(function () {
  const INSIGHT_ARTICLES = {
    'wholesale-purchasing': {
      tag: 'Procurement Guide',
      title: 'Understanding Wholesale Purchasing',
      body: `
        <p>Structured wholesale purchasing allows retailers and commercial buyers to align product inventory with steady replenishment cycles instead of unpredictable spot orders.</p>
        <p>Grouping recurring items into consolidated bulk orders streamlines receiving docks, keeps fast-moving shelves stocked, and simplifies vendor coordination across categories.</p>
        <p class="mb-0">Explore TradeAxis wholesale categories on the Catalogue page or submit a bulk enquiry through our Contact team.</p>
      `
    },
    'supply-network': {
      tag: 'Supply Chain',
      title: 'Building a Reliable Supply Network',
      body: `
        <p>Consistent product availability relies on clear order planning, dependable communication, and structured distribution scheduling before stock runs low.</p>
        <p>By working with a single wholesale distribution partner across packaging, industrial, commercial, and retail lines, businesses reduce fragmented sourcing overhead.</p>
        <p class="mb-0">TradeAxis coordinates product availability and dispatch arrangements around your operational schedule.</p>
      `
    },
    'distribution-partner': {
      tag: 'Partner Strategy',
      title: 'Choosing the Right Distribution Partner',
      body: `
        <p>Evaluating a B2B distribution partner involves more than unit pricing—consider product breadth, bulk order flexibility, clear documentation, and responsive partner support.</p>
        <p>A dependable supply relationship adapts seamlessly as your storefront footprint, dealer network, or commercial demand expands.</p>
        <p class="mb-0">Visit the Partners page to learn how TradeAxis collaborates with retailers, regional dealers, and commercial buyers.</p>
      `
    }
  };

  function initScrollAnimations() {
    const targets = document.querySelectorAll('.ta-reveal, .ta-reveal-left, .ta-reveal-right, .ta-reveal-scale, .ta-clip-reveal');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initTruckJourney() {
    const wrap = document.getElementById('taProcessWrap');
    const desktopTruck = document.getElementById('taDesktopTruck');
    const mobileTruck = document.getElementById('taMobileTruck');
    const trail = document.getElementById('taHighwayTrail');
    const vTrail = document.getElementById('taVRoadTrail');
    const completePill = document.getElementById('taJourneyComplete');
    const stepEls = Array.from(document.querySelectorAll('[data-process-step]'));
    const pinEls = Array.from(document.querySelectorAll('[data-step-pin]'));

    if (!wrap || !stepEls.length) return;

    const STOP_POSITIONS = [12.5, 37.5, 62.5, 87.5];
    const V_STOP_POSITIONS = [10, 36.5, 63.5, 90];

    // Exact timing table (ms): pause 800, drive 1800, stop 900, drive 1800, stop 900, drive 1800, complete 1200
    const TIMELINE = [
      { type: 'stop', step: 0, duration: 800 },
      { type: 'drive', from: 0, to: 1, duration: 1800 },
      { type: 'stop', step: 1, duration: 900 },
      { type: 'drive', from: 1, to: 2, duration: 1800 },
      { type: 'stop', step: 2, duration: 900 },
      { type: 'drive', from: 2, to: 3, duration: 1800 },
      { type: 'complete', step: 3, duration: 1200 }
    ];

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function setTruckPosition(normProgress, isDriving) {
      // normProgress goes 0 -> 1 across stops 0..3
      const desktopX = STOP_POSITIONS[0] + (STOP_POSITIONS[3] - STOP_POSITIONS[0]) * normProgress;
      const trailPct = Math.max(0, Math.min(100, normProgress * 100));
      const mobileY = V_STOP_POSITIONS[0] + (V_STOP_POSITIONS[3] - V_STOP_POSITIONS[0]) * normProgress;

      if (desktopTruck) {
        desktopTruck.style.setProperty('--truck-x', `${desktopX.toFixed(3)}%`);
        desktopTruck.classList.toggle('is-driving', isDriving);
      }
      if (trail) {
        trail.style.width = `${(desktopX - STOP_POSITIONS[0]).toFixed(3)}%`;
      }
      if (mobileTruck) {
        mobileTruck.style.setProperty('--truck-y', `${mobileY.toFixed(3)}%`);
        mobileTruck.classList.toggle('is-driving', isDriving);
      }
      if (vTrail) {
        vTrail.style.height = `${trailPct.toFixed(2)}%`;
      }
    }

    function setStepStates(activeIndex, completedAll) {
      stepEls.forEach((el, idx) => {
        const isDone = completedAll || idx < activeIndex;
        const isActive = !completedAll && idx === activeIndex;
        el.classList.toggle('is-done', isDone);
        el.classList.toggle('is-active', isActive);
      });

      pinEls.forEach((pin, idx) => {
        const isDone = completedAll || idx < activeIndex;
        const isActive = !completedAll && idx === activeIndex;
        pin.classList.toggle('is-done', isDone);
        pin.classList.toggle('is-active', isActive);
      });
    }

    function applyFinalCompletedState() {
      setTruckPosition(1, false);
      setStepStates(3, true);
      wrap.classList.add('is-completed');
      if (completePill) {
        completePill.classList.add('is-visible');
      }
    }

    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      applyFinalCompletedState();
      return;
    }

    // Initialize at Step 01
    setTruckPosition(0, false);
    setStepStates(0, false);

    let hasStarted = false;
    let startTime = null;
    const totalDuration = TIMELINE.reduce((acc, seg) => acc + seg.duration, 0);

    function tick(now) {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;

      if (elapsed >= totalDuration) {
        applyFinalCompletedState();
        return;
      }

      let cursor = 0;
      for (let i = 0; i < TIMELINE.length; i++) {
        const seg = TIMELINE[i];
        if (elapsed <= cursor + seg.duration) {
          const localElapsed = elapsed - cursor;
          const t = Math.min(1, localElapsed / seg.duration);

          if (seg.type === 'stop') {
            setTruckPosition(seg.step / 3, false);
            setStepStates(seg.step, false);
          } else if (seg.type === 'drive') {
            const eased = easeInOutCubic(t);
            const norm = (seg.from + (seg.to - seg.from) * eased) / 3;
            setTruckPosition(norm, true);
            setStepStates(seg.from, false);
          } else if (seg.type === 'complete') {
            setTruckPosition(1, false);
            setStepStates(3, t > 0.45);
            if (t > 0.45) {
              wrap.classList.add('is-completed');
              if (completePill) completePill.classList.add('is-visible');
            }
          }
          break;
        }
        cursor += seg.duration;
      }

      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      hasStarted = true;
      requestAnimationFrame(tick);
      return;
    }

    const journeyObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasStarted) return;
          hasStarted = true;
          obs.unobserve(entry.target);
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.25 }
    );

    journeyObserver.observe(wrap);
  }

  function initSubtleHeroParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const hero = document.querySelector('.ta-hero');
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    if (!hero || !parallaxEls.length) return;

    let rafId = null;
    hero.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        parallaxEls.forEach((el) => {
          const depth = parseFloat(el.getAttribute('data-parallax') || '12');
          el.style.transform = `translate3d(${(relX * depth).toFixed(1)}px, ${(relY * depth).toFixed(1)}px, 0)`;
        });
      });
    });

    hero.addEventListener('mouseleave', () => {
      parallaxEls.forEach((el) => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  function initCtaParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const cta = document.querySelector('.ta-final-cta');
    const items = document.querySelectorAll('[data-cta-parallax]');
    if (!cta || !items.length) return;

    let rafId = null;
    cta.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = cta.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        items.forEach((el) => {
          const depth = parseFloat(el.getAttribute('data-cta-parallax') || '12');
          el.style.transform = `translate3d(${(relX * depth).toFixed(1)}px, ${(relY * depth).toFixed(1)}px, 0)`;
        });
      });
    });

    cta.addEventListener('mouseleave', () => {
      items.forEach((el) => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  function setAuthMode(mode) {
    const isSignup = mode === 'signup';
    const loginTab = document.getElementById('authTabLogin');
    const signupTab = document.getElementById('authTabSignup');
    const companyGroup = document.getElementById('authCompanyGroup');
    const companyInput = document.getElementById('authCompany');
    const submitBtn = document.getElementById('authSubmitBtn');
    const titleEl = document.getElementById('tradeAuthModalLabel');
    const feedback = document.getElementById('authFormFeedback');

    if (loginTab && signupTab) {
      loginTab.classList.toggle('active', !isSignup);
      signupTab.classList.toggle('active', isSignup);
    }
    if (companyGroup) {
      companyGroup.classList.toggle('d-none', !isSignup);
    }
    if (companyInput) {
      companyInput.required = isSignup;
    }
    if (submitBtn) {
      submitBtn.textContent = isSignup ? 'Create Trade Account' : 'Sign In';
    }
    if (titleEl) {
      titleEl.textContent = isSignup ? 'Partner & Buyer Signup' : 'TradeAxis Account Login';
    }
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'small mt-2';
    }
  }

  window.openTradeAuthModal = function (mode) {
    const modalEl = document.getElementById('tradeAuthModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;
    setAuthMode(mode || 'login');
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  };

  window.openTradeLegalModal = function (docType) {
    const modalEl = document.getElementById('tradeLegalModal');
    const titleEl = document.getElementById('tradeLegalModalLabel');
    const bodyEl = document.getElementById('tradeLegalBody');
    if (!modalEl || !titleEl || !bodyEl || typeof bootstrap === 'undefined') return;

    if (docType === 'terms') {
      titleEl.textContent = 'Terms & Conditions';
      bodyEl.innerHTML = `
        <p class="mb-2"><strong>1. Wholesale &amp; Trade Enquiries:</strong> All product listings, bulk order enquiries and partner applications submitted through TradeAxis are intended for business and commercial procurement.</p>
        <p class="mb-2"><strong>2. Order Confirmation:</strong> Bulk supply pricing, dispatch schedules and order quantities are confirmed during quotation review.</p>
        <p class="mb-0"><strong>3. Partner Accounts:</strong> Dealers and retail partners are responsible for keeping company and contact details accurate for distribution coordination.</p>
      `;
    } else {
      titleEl.textContent = 'Privacy Policy';
      bodyEl.innerHTML = `
        <p class="mb-2"><strong>1. Business Information:</strong> TradeAxis collects only the contact and company information you provide when requesting wholesale quotes, subscribing to catalogue updates, or registering a partner account.</p>
        <p class="mb-2"><strong>2. Use of Data:</strong> Your details are used solely to respond to B2B enquiries, coordinate wholesale distribution, and share requested supply notices.</p>
        <p class="mb-0"><strong>3. Data Protection:</strong> We do not sell business contact records to third parties.</p>
      `;
    }

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  };

  function initInsightModals() {
    document.querySelectorAll('[data-insight-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-insight-id');
        const article = INSIGHT_ARTICLES[key];
        const modalEl = document.getElementById('tradeInsightModal');
        const tagEl = document.getElementById('tradeInsightTag');
        const titleEl = document.getElementById('tradeInsightModalLabel');
        const bodyEl = document.getElementById('tradeInsightBody');

        if (!article || !modalEl || !tagEl || !titleEl || !bodyEl || typeof bootstrap === 'undefined') return;
        tagEl.textContent = article.tag;
        titleEl.textContent = article.title;
        bodyEl.innerHTML = article.body;
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initTruckJourney();
    initSubtleHeroParallax();
    initCtaParallax();
    initInsightModals();

    const loginTab = document.getElementById('authTabLogin');
    const signupTab = document.getElementById('authTabSignup');
    const authForm = document.getElementById('tradeAuthForm');
    const feedback = document.getElementById('authFormFeedback');

    if (loginTab) loginTab.addEventListener('click', () => setAuthMode('login'));
    if (signupTab) signupTab.addEventListener('click', () => setAuthMode('signup'));

    if (authForm && feedback) {
      authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = (document.getElementById('authEmail')?.value || '').trim();
        const password = (document.getElementById('authPassword')?.value || '').trim();
        const isSignup = signupTab && signupTab.classList.contains('active');
        const company = (document.getElementById('authCompany')?.value || '').trim();

        if (isSignup && company.length < 2) {
          feedback.textContent = 'Please enter your business or company name.';
          feedback.className = 'small mt-2 text-danger';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          feedback.textContent = 'Please enter a valid business email.';
          feedback.className = 'small mt-2 text-danger';
          return;
        }
        if (password.length < 6) {
          feedback.textContent = 'Password must be at least 6 characters.';
          feedback.className = 'small mt-2 text-danger';
          return;
        }

        feedback.textContent = isSignup
          ? `Account request received for ${company}. Check ${email} to continue.`
          : `Signed in as ${email}. Redirecting to your B2B dashboard...`;
        feedback.className = 'small mt-2 text-success';
        authForm.reset();
      });
    }
  });
})();

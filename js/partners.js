/* ==========================================================================
   TradeAxis - Business Partners Page Interactions (js/partners.js)
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Subtle Mouse Parallax ([data-pt-parallax])
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (prefersReducedMotion) return;
    var items = document.querySelectorAll('[data-pt-parallax]');
    if (!items.length) return;

    document.addEventListener('mousemove', function (e) {
      var nx = (e.clientX / window.innerWidth - 0.5) * 2;
      var ny = (e.clientY / window.innerHeight - 0.5) * 2;

      items.forEach(function (el) {
        var depth = parseFloat(el.getAttribute('data-pt-parallax')) || 12;
        el.style.transform = 'translate3d(' + (nx * depth).toFixed(1) + 'px, ' + (ny * depth).toFixed(1) + 'px, 0)';
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Grow Together Overview Hub Network
     ------------------------------------------------------------------------ */
  function initOverviewNetwork() {
    var hub = document.getElementById('taPtOverviewHub');
    if (!hub) return;

    var nodes = hub.querySelectorAll('.ta-pt-ov-node');
    var paths = hub.querySelectorAll('.ta-pt-ov-path');
    var captionTitle = document.getElementById('taPtOvTitle');
    var captionDesc = document.getElementById('taPtOvDesc');

    function activateNode(key) {
      nodes.forEach(function (btn) {
        var active = btn.getAttribute('data-ov-key') === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (active && captionTitle && captionDesc) {
          captionTitle.textContent = btn.getAttribute('data-ov-title') || '';
          captionDesc.textContent = btn.getAttribute('data-ov-desc') || '';
        }
      });

      paths.forEach(function (pathEl) {
        pathEl.classList.toggle('is-active', pathEl.getAttribute('data-ov-path') === key);
      });
    }

    nodes.forEach(function (btn) {
      var key = btn.getAttribute('data-ov-key');
      btn.addEventListener('mouseenter', function () { activateNode(key); });
      btn.addEventListener('focus', function () { activateNode(key); });
      btn.addEventListener('click', function () { activateNode(key); });
    });

    if (typeof window.IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            hub.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      io.observe(hub);
    } else {
      hub.classList.add('is-visible');
    }

    activateNode('wholesale');
  }

  /* ------------------------------------------------------------------------
     3. Animated Global Business Network
     ------------------------------------------------------------------------ */
  function initGlobalNetwork() {
    var stage = document.getElementById('taPtGlobalNet');
    if (!stage) return;

    var allNodes = stage.querySelectorAll('[data-net-key]');
    var paths = stage.querySelectorAll('.ta-pt-net-line');
    var pulses = stage.querySelectorAll('[data-net-pulse]');
    var badgeEl = document.getElementById('taPtNetDetailBadge');
    var titleEl = document.getElementById('taPtNetDetailTitle');
    var descEl = document.getElementById('taPtNetDetailDesc');
    var toggleBtn = document.getElementById('taPtNetToggle');

    var sequence = ['wholesale', 'retailers', 'dealers', 'distributors', 'commercial', 'supply'];
    var activeIdx = 0;
    var isPlaying = !prefersReducedMotion;
    var isInView = false;
    var isHovered = false;
    var cycleTimer = null;

    function updateNetToggleUi() {
      if (!toggleBtn) return;
      var icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = isPlaying ? 'bi bi-pause-fill' : 'bi bi-play-fill';
      }
      toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause network flow animation' : 'Play network flow animation');
    }

    function selectNetworkNode(key, cumulativeIndex) {
      var seqPos = sequence.indexOf(key);
      if (seqPos !== -1) activeIdx = seqPos;
      var cutoff = typeof cumulativeIndex === 'number' ? cumulativeIndex : activeIdx;

      allNodes.forEach(function (node) {
        var nodeKey = node.getAttribute('data-net-key');
        var nodePos = sequence.indexOf(nodeKey);
        var isMatch = nodeKey === key;
        var isVisited = !prefersReducedMotion && nodePos !== -1 && nodePos < cutoff;

        node.classList.toggle('is-active', isMatch);
        node.classList.toggle('is-visited', isVisited);
        node.setAttribute('aria-pressed', isMatch ? 'true' : 'false');

        if (isMatch && badgeEl && titleEl && descEl) {
          badgeEl.textContent = node.getAttribute('data-net-badge') || 'Partner Node';
          titleEl.textContent = node.getAttribute('data-net-title') || '';
          descEl.textContent = node.getAttribute('data-net-desc') || '';
        }
      });

      paths.forEach(function (line) {
        var pKey = line.getAttribute('data-net-path');
        var pPos = sequence.indexOf(pKey);
        var isActivePath = pKey === key;
        var isVisitedPath = prefersReducedMotion ? true : (pPos !== -1 && pPos < cutoff);
        line.classList.toggle('is-active', isActivePath);
        line.classList.toggle('is-visited', !isActivePath && isVisitedPath);
      });

      pulses.forEach(function (dot) {
        var dKey = dot.getAttribute('data-net-pulse');
        var dPos = sequence.indexOf(dKey);
        var isActivePulse = dKey === key;
        var isVisitedPulse = dPos !== -1 && dPos < cutoff;
        dot.classList.toggle('is-active', isActivePulse);
        dot.classList.toggle('is-visited', !isActivePulse && isVisitedPulse);
      });
    }

    function stopNetworkLoop() {
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
    }

    function startNetworkLoop() {
      stopNetworkLoop();
      if (!isPlaying || !isInView || isHovered || prefersReducedMotion) return;
      cycleTimer = setInterval(function () {
        activeIdx = (activeIdx + 1) % sequence.length;
        selectNetworkNode(sequence[activeIdx], activeIdx);
      }, 2000);
    }

    allNodes.forEach(function (node) {
      var key = node.getAttribute('data-net-key');
      node.addEventListener('mouseenter', function () {
        isHovered = true;
        stopNetworkLoop();
        selectNetworkNode(key);
      });
      node.addEventListener('mouseleave', function () {
        isHovered = false;
        startNetworkLoop();
      });
      node.addEventListener('focus', function () {
        selectNetworkNode(key);
      });
      node.addEventListener('click', function () {
        selectNetworkNode(key);
        if (isPlaying && !isHovered) startNetworkLoop();
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        updateNetToggleUi();
        if (isPlaying) {
          startNetworkLoop();
        } else {
          stopNetworkLoop();
        }
      });
    }

    if (typeof window.IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isInView = entry.isIntersecting;
          if (isInView) {
            stage.classList.add('is-visible');
            startNetworkLoop();
          } else {
            stopNetworkLoop();
          }
        });
      }, { threshold: 0.25 });
      io.observe(stage);
    } else {
      isInView = true;
      stage.classList.add('is-visible');
      startNetworkLoop();
    }

    updateNetToggleUi();
    selectNetworkNode(sequence[0], 0);
  }

  /* ------------------------------------------------------------------------
     4. 5-Step Partnership Journey Interactive Progress & Particle
     ------------------------------------------------------------------------ */
  function initPartnershipJourney() {
    var section = document.getElementById('partnership-journey');
    if (!section) return;

    var stepButtons = Array.prototype.slice.call(section.querySelectorAll('.ta-pt-step-btn'));
    var activeLine = document.getElementById('taPtJourneyActiveLine');
    var marker = document.getElementById('taPtJourneyMarker');
    var stepLabel = document.getElementById('taPtJourneyDetailStep');
    var titleEl = document.getElementById('taPtJourneyDetailTitle');
    var descEl = document.getElementById('taPtJourneyDetailDesc');
    var prevBtn = document.getElementById('taPtJourneyPrev');
    var nextBtn = document.getElementById('taPtJourneyNext');
    var toggleBtn = document.getElementById('taPtJourneyToggle');

    if (!stepButtons.length) return;

    var coords = [
      { x: 40, y: 22 },
      { x: 250, y: 14 },
      { x: 450, y: 26 },
      { x: 650, y: 14 },
      { x: 860, y: 22 }
    ];
    var totalDash = 840;
    var currentIndex = 0;
    var isPlaying = !prefersReducedMotion;
    var isInViewport = false;
    var timerId = null;

    function updateToggleUi() {
      if (!toggleBtn) return;
      var icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = isPlaying ? 'bi bi-pause-fill' : 'bi bi-play-fill';
      }
      toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause partnership journey animation' : 'Play partnership journey animation');
    }

    function setActiveStep(index) {
      currentIndex = (index + stepButtons.length) % stepButtons.length;

      stepButtons.forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === currentIndex);
        btn.classList.toggle('is-passed', idx < currentIndex);
        btn.setAttribute('aria-current', idx === currentIndex ? 'step' : 'false');

        if (idx === currentIndex && stepLabel && titleEl && descEl) {
          stepLabel.textContent = btn.getAttribute('data-step-badge') || ('Step 0' + (idx + 1));
          titleEl.textContent = btn.getAttribute('data-step-title') || '';
          descEl.textContent = btn.getAttribute('data-step-desc') || '';
        }
      });

      if (activeLine) {
        var progress = currentIndex / Math.max(1, stepButtons.length - 1);
        activeLine.style.strokeDasharray = String(totalDash);
        activeLine.style.strokeDashoffset = String(Math.round(totalDash * (1 - progress)));
      }

      if (marker && coords[currentIndex]) {
        marker.setAttribute('cx', String(coords[currentIndex].x));
        marker.setAttribute('cy', String(coords[currentIndex].y));
      }
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (!isPlaying || !isInViewport || prefersReducedMotion) return;
      timerId = setInterval(function () {
        setActiveStep(currentIndex + 1);
      }, 3200);
    }

    stepButtons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        setActiveStep(idx);
        if (isPlaying) startAuto();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        setActiveStep(currentIndex - 1);
        if (isPlaying) startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        setActiveStep(currentIndex + 1);
        if (isPlaying) startAuto();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        updateToggleUi();
        if (isPlaying) {
          startAuto();
        } else {
          stopAuto();
        }
      });
    }

    section.addEventListener('mouseenter', stopAuto);
    section.addEventListener('mouseleave', startAuto);

    if (typeof window.IntersectionObserver === 'function') {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isInViewport = entry.isIntersecting;
          if (isInViewport) {
            startAuto();
          } else {
            stopAuto();
          }
        });
      }, { threshold: 0.25 });
      io.observe(section);
    } else {
      isInViewport = true;
      startAuto();
    }

    updateToggleUi();
    setActiveStep(0);
  }

  /* ------------------------------------------------------------------------
     5. Prefill Enquiry Form From Partner Cards & Models
     ------------------------------------------------------------------------ */
  function initPrefillTriggers() {
    var businessSelect = document.getElementById('ptBusinessType');
    var interestSelect = document.getElementById('ptPartnershipInterest');
    var notice = document.getElementById('ptPrefillNotice');
    var noticeText = document.getElementById('ptPrefillText');
    var enquiryEl = document.getElementById('partner-enquiry');
    var nameInput = document.getElementById('ptFullName');
    var successCard = document.getElementById('ptSuccessCard');
    var form = document.getElementById('taPartnerForm');

    function revealFormIfHidden() {
      if (form) form.style.display = '';
      if (successCard) successCard.classList.remove('is-visible');
    }

    function showNotice(msg) {
      if (!notice || !noticeText) return;
      noticeText.textContent = msg;
      notice.classList.add('is-visible');
    }

    document.querySelectorAll('[data-prefill-type]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var val = trigger.getAttribute('data-prefill-type');
        revealFormIfHidden();
        if (businessSelect && val) {
          businessSelect.value = val;
          businessSelect.classList.remove('is-invalid');
          showNotice('Selected Business Type: ' + val);
        }
        if (enquiryEl && enquiryEl.scrollIntoView) {
          enquiryEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
        if (nameInput && nameInput.focus) {
          nameInput.focus({ preventScroll: true });
        }
      });
    });

    document.querySelectorAll('[data-prefill-interest]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var val = trigger.getAttribute('data-prefill-interest');
        revealFormIfHidden();
        if (interestSelect && val) {
          interestSelect.value = val;
          interestSelect.classList.remove('is-invalid');
          showNotice('Selected Partnership Interest: ' + val);
        }
        if (enquiryEl && enquiryEl.scrollIntoView) {
          enquiryEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
        if (nameInput && nameInput.focus) {
          nameInput.focus({ preventScroll: true });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Partnership Enquiry Form Validation & Demo Submission
     ------------------------------------------------------------------------ */
  function initPartnerForm() {
    var form = document.getElementById('taPartnerForm');
    if (!form) return;

    var submitBtn = document.getElementById('ptSubmitBtn');
    var successCard = document.getElementById('ptSuccessCard');
    var summaryBox = document.getElementById('ptSuccessSummary');
    var resetBtn = document.getElementById('ptResetBtn');
    var prefillNotice = document.getElementById('ptPrefillNotice');
    var isSubmitting = false;

    var fields = [
      {
        el: document.getElementById('ptFullName'),
        validate: function (v) { return v.trim().length >= 2; }
      },
      {
        el: document.getElementById('ptCompanyName'),
        validate: function (v) { return v.trim().length >= 2; }
      },
      {
        el: document.getElementById('ptEmail'),
        validate: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
      },
      {
        el: document.getElementById('ptPhone'),
        validate: function (v) {
          var digits = v.replace(/[^\d]/g, '');
          return digits.length >= 7 && digits.length <= 16;
        }
      },
      {
        el: document.getElementById('ptBusinessType'),
        validate: function (v) { return v.trim().length > 0; }
      },
      {
        el: document.getElementById('ptPartnershipInterest'),
        validate: function (v) { return v.trim().length > 0; }
      },
      {
        el: document.getElementById('ptLocation'),
        validate: function (v) { return v.trim().length >= 2; }
      },
      {
        el: document.getElementById('ptMessage'),
        validate: function (v) { return v.trim().length >= 10; }
      }
    ];

    function validateField(fieldObj) {
      if (!fieldObj || !fieldObj.el) return true;
      var ok = fieldObj.validate(fieldObj.el.value || '');
      fieldObj.el.classList.toggle('is-invalid', !ok);
      fieldObj.el.classList.toggle('is-valid', ok);
      fieldObj.el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }

    fields.forEach(function (fieldObj) {
      if (!fieldObj.el) return;
      var evt = fieldObj.el.tagName === 'SELECT' ? 'change' : 'input';
      fieldObj.el.addEventListener(evt, function () {
        if (fieldObj.el.classList.contains('is-invalid') || fieldObj.el.value.trim() !== '') {
          validateField(fieldObj);
        }
      });
    });

    function appendSummaryLine(label, value) {
      if (!summaryBox) return;
      var row = document.createElement('div');
      var strong = document.createElement('strong');
      strong.textContent = label + ': ';
      var span = document.createElement('span');
      span.textContent = value;
      row.appendChild(strong);
      row.appendChild(span);
      summaryBox.appendChild(row);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      var allValid = true;
      var firstInvalid = null;

      fields.forEach(function (fieldObj) {
        var ok = validateField(fieldObj);
        if (!ok && !firstInvalid) {
          firstInvalid = fieldObj.el;
        }
        if (!ok) allValid = false;
      });

      if (!allValid) {
        if (firstInvalid && firstInvalid.focus) {
          firstInvalid.focus();
        }
        return;
      }

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }

      if (summaryBox) {
        summaryBox.textContent = '';
        appendSummaryLine('Applicant', document.getElementById('ptFullName').value.trim());
        appendSummaryLine('Company', document.getElementById('ptCompanyName').value.trim());
        appendSummaryLine('Business Type', document.getElementById('ptBusinessType').value);
        appendSummaryLine('Interest', document.getElementById('ptPartnershipInterest').value);
        appendSummaryLine('Location', document.getElementById('ptLocation').value.trim());
      }

      form.style.display = 'none';
      if (prefillNotice) prefillNotice.classList.remove('is-visible');
      if (successCard) successCard.classList.add('is-visible');

      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        fields.forEach(function (fieldObj) {
          if (!fieldObj.el) return;
          fieldObj.el.classList.remove('is-invalid', 'is-valid');
          fieldObj.el.removeAttribute('aria-invalid');
        });
        if (successCard) successCard.classList.remove('is-visible');
        form.style.display = '';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initParallax();
    initOverviewNetwork();
    initGlobalNetwork();
    initPartnershipJourney();
    initPrefillTriggers();
    initPartnerForm();
  });
})();

/* ==========================================================================
   TradeAxis - Contact Page Interactive Controller (js/contact.js)
   - Editable Contact Configuration for verified/unverified company details
   - Catalogue & Service Details prefill bridge (URL params + sessionStorage)
   - Full client validation, loading state, duplicate guard & API hook
   - Honest status reporting (no fake success if enquiryApiEndpoint is unset)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Centralized Fictional Demonstration Contact Configuration
     Editable single object for consistent Contact Page details across sections.
     Replace with live verified company details before production deployment.
     ------------------------------------------------------------------------ */
  var CONTACT_CONFIG = {
    companyName: 'TradeAxis Wholesale & Distribution',
    officeAddress: 'TradeAxis Business Centre, Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu \u2013 641004, India.',
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    altPhoneDisplay: '+91 87654 32109',
    altPhoneHref: 'tel:+918765432109',
    email: 'info@tradeaxis.example.com',
    salesEmail: 'sales@tradeaxis.example.com',
    businessHoursSummary: 'Monday \u2013 Friday: 9:00 AM \u2013 6:00 PM \u2022 Saturday: 9:00 AM \u2013 2:00 PM \u2022 Sunday: Closed',
    workingDaysLabel: 'Working Days: Monday to Saturday',
    hoursRows: [
      { day: 'Monday \u2013 Friday', time: '9:00 AM \u2013 6:00 PM', closed: false },
      { day: 'Saturday', time: '9:00 AM \u2013 2:00 PM', closed: false },
      { day: 'Sunday', time: 'Closed', closed: true }
    ],
    mapEmbedUrl: 'https://maps.google.com/maps?q=Peelamedu%2C%20Coimbatore%2C%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Peelamedu%2C+Coimbatore%2C+Tamil+Nadu',
    enquiryApiEndpoint: '' // Set live POST endpoint URL when backend API is connected
  };

  window.TRADEAXIS_CONTACT_CONFIG = CONTACT_CONFIG;

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initParallax() {
    if (prefersReducedMotion) return;
    var items = document.querySelectorAll('[data-ct-parallax]');
    if (!items.length) return;

    document.addEventListener('mousemove', function (e) {
      var nx = (e.clientX / window.innerWidth - 0.5) * 2;
      var ny = (e.clientY / window.innerHeight - 0.5) * 2;
      items.forEach(function (item) {
        var depth = parseFloat(item.getAttribute('data-ct-parallax')) || 10;
        item.style.transform = 'translate3d(' + (nx * depth).toFixed(1) + 'px, ' + (ny * depth).toFixed(1) + 'px, 0)';
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Populate Contact Info Cards & Configurable Map Stage
     ------------------------------------------------------------------------ */
  function initContactDetailsAndMap() {
    var officeEl = document.getElementById('taCtOfficeAddress');
    var phoneLink = document.getElementById('taCtPhoneLink');
    var altPhoneLink = document.getElementById('taCtAltPhoneLink');
    var emailLink = document.getElementById('taCtEmailLink');
    var salesEmailLink = document.getElementById('taCtSalesEmailLink');
    var hoursEl = document.getElementById('taCtHoursDisplay');
    var workingDaysEl = document.getElementById('taCtWorkingDays');
    var hoursTable = document.getElementById('taCtHoursTable');

    var mapAddr = document.getElementById('taCtMapAddress');
    var mapPhone = document.getElementById('taCtMapPhone');
    var mapAltPhone = document.getElementById('taCtMapAltPhone');
    var mapEmail = document.getElementById('taCtMapEmail');
    var mapSalesEmail = document.getElementById('taCtMapSalesEmail');
    var mapHours = document.getElementById('taCtMapHours');
    var dirBtn = document.getElementById('taCtDirectionsBtn');
    var mapStage = document.getElementById('taCtMapStage');

    if (officeEl) officeEl.textContent = CONTACT_CONFIG.officeAddress;
    if (mapAddr) mapAddr.textContent = CONTACT_CONFIG.officeAddress;

    if (phoneLink) {
      phoneLink.textContent = CONTACT_CONFIG.phoneDisplay;
      phoneLink.href = CONTACT_CONFIG.phoneHref || '#contact-enquiry-section';
    }
    if (altPhoneLink) {
      altPhoneLink.textContent = 'Alt: ' + CONTACT_CONFIG.altPhoneDisplay;
      altPhoneLink.href = CONTACT_CONFIG.altPhoneHref || '#contact-enquiry-section';
    }
    if (mapPhone) {
      mapPhone.textContent = CONTACT_CONFIG.phoneDisplay;
      mapPhone.href = CONTACT_CONFIG.phoneHref || '#contact-enquiry-section';
    }
    if (mapAltPhone) {
      mapAltPhone.textContent = CONTACT_CONFIG.altPhoneDisplay;
      mapAltPhone.href = CONTACT_CONFIG.altPhoneHref || '#contact-enquiry-section';
    }

    if (emailLink) {
      emailLink.textContent = CONTACT_CONFIG.email;
      emailLink.href = 'mailto:' + CONTACT_CONFIG.email;
    }
    if (salesEmailLink) {
      salesEmailLink.textContent = 'Business: ' + CONTACT_CONFIG.salesEmail;
      salesEmailLink.href = 'mailto:' + CONTACT_CONFIG.salesEmail;
    }
    if (mapEmail) {
      mapEmail.textContent = CONTACT_CONFIG.email;
      mapEmail.href = 'mailto:' + CONTACT_CONFIG.email;
    }
    if (mapSalesEmail) {
      mapSalesEmail.textContent = CONTACT_CONFIG.salesEmail;
      mapSalesEmail.href = 'mailto:' + CONTACT_CONFIG.salesEmail;
    }

    if (hoursEl) hoursEl.textContent = CONTACT_CONFIG.businessHoursSummary;
    if (mapHours) mapHours.textContent = CONTACT_CONFIG.businessHoursSummary;
    if (workingDaysEl) workingDaysEl.textContent = CONTACT_CONFIG.workingDaysLabel;

    if (hoursTable && Array.isArray(CONTACT_CONFIG.hoursRows)) {
      hoursTable.textContent = '';
      CONTACT_CONFIG.hoursRows.forEach(function (item) {
        var row = document.createElement('div');
        row.className = 'ta-ct-hours-row' + (item.closed ? ' ta-ct-hours-row--closed' : '');
        var day = document.createElement('span');
        day.className = 'ta-ct-hours-day';
        day.textContent = item.day;
        var divider = document.createElement('span');
        divider.className = 'ta-ct-hours-divider';
        divider.setAttribute('aria-hidden', 'true');
        var time = document.createElement('span');
        time.className = 'ta-ct-hours-time';
        time.textContent = item.time;
        row.appendChild(day);
        row.appendChild(divider);
        row.appendChild(time);
        hoursTable.appendChild(row);
      });
    }

    if (dirBtn) {
      dirBtn.href = CONTACT_CONFIG.directionsUrl;
    }

    if (mapStage) {
      mapStage.textContent = '';
      var iframe = document.createElement('iframe');
      iframe.src = CONTACT_CONFIG.mapEmbedUrl;
      iframe.title = 'Sample Location Map: Peelamedu, Coimbatore, Tamil Nadu, India';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.setAttribute('allowfullscreen', '');
      mapStage.appendChild(iframe);
    }
  }

  /* ------------------------------------------------------------------------
     3. Incoming Prefill From Catalogue & Service Details Pages
     ------------------------------------------------------------------------ */
  function mapServiceTitleToSubject(serviceTitle) {
    var low = (serviceTitle || '').toLowerCase();
    if (low.indexOf('bulk') !== -1) return 'Bulk Order Enquiry';
    if (low.indexOf('distribution') !== -1) return 'Distribution Enquiry';
    if (low.indexOf('dealer') !== -1 || low.indexOf('partner') !== -1) return 'Dealer Partnership';
    if (low.indexOf('sourcing') !== -1) return 'Product Sourcing';
    return 'Wholesale Product Enquiry';
  }

  function initIncomingPrefill() {
    var subjectEl = document.getElementById('taCtSubject');
    var msgEl = document.getElementById('taCtMessage');
    var noticeEl = document.getElementById('taCtPrefillNotice');
    var noticeText = document.getElementById('taCtPrefillText');
    if (!subjectEl || !msgEl) return;

    var params = new URLSearchParams(window.location.search || '');
    var service = params.get('service');
    var plan = params.get('plan');
    var product = params.get('product');
    var category = params.get('category');
    var enquiry = params.get('enquiry');

    if (!service && !product) {
      try {
        var srvRaw = sessionStorage.getItem('ta_service_prefill');
        if (srvRaw) {
          var parsedSrv = JSON.parse(srvRaw);
          if (parsedSrv && parsedSrv.serviceTitle) service = parsedSrv.serviceTitle;
        }
      } catch (_) {}
      try {
        var prodRaw = sessionStorage.getItem('ta_quote_prefill');
        if (prodRaw && !service) {
          var parsedProd = JSON.parse(prodRaw);
          if (parsedProd && parsedProd.product) {
            product = parsedProd.product;
            category = parsedProd.category || '';
          }
        }
      } catch (_) {}
    }

    var notes = [];
    if (product) {
      subjectEl.value = 'Wholesale Product Enquiry';
      notes.push('Product interest: ' + product + (category ? ' (' + category + ')' : ''));
    } else if (service) {
      subjectEl.value = mapServiceTitleToSubject(service);
      notes.push('Service interest: ' + service + (plan ? ' - ' + plan : ''));
    } else if (enquiry === 'bulk-quote') {
      subjectEl.value = 'Bulk Order Enquiry';
      notes.push('Enquiry type: Bulk wholesale quotation request');
    }

    if (notes.length) {
      if (msgEl.value.trim() === '') {
        msgEl.value = notes.join('\n') + '\nRequirements: ';
      }
      if (noticeEl && noticeText) {
        noticeText.textContent = 'Pre-filled from your previous selection (' + notes[0] + ').';
        noticeEl.classList.remove('d-none');
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. Form Validation, Loading State & API Submission Hook
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    var form = document.getElementById('taCtEnquiryForm');
    if (!form) return;

    var nameInput = document.getElementById('taCtFullName');
    var emailInput = document.getElementById('taCtEmail');
    var phoneInput = document.getElementById('taCtPhone');
    var subjectSelect = document.getElementById('taCtSubject');
    var messageInput = document.getElementById('taCtMessage');
    var consentCheck = document.getElementById('taCtConsent');
    var submitBtn = document.getElementById('taCtSubmitBtn');
    var statusBox = document.getElementById('taCtFormStatus');
    var statusTitle = document.getElementById('taCtStatusTitle');
    var statusText = document.getElementById('taCtStatusText');
    var statusSummary = document.getElementById('taCtStatusSummary');

    var isSubmitting = false;
    var lastSubmittedSignature = '';

    var rules = [
      { el: nameInput, fn: function (v) { return v.trim().length >= 2; } },
      { el: emailInput, fn: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
      { el: phoneInput, fn: function (v) { var d = v.replace(/[^\d]/g, ''); return d.length >= 7 && d.length <= 16; } },
      { el: subjectSelect, fn: function (v) { return v.trim().length > 0; } },
      { el: messageInput, fn: function (v) { return v.trim().length >= 10; } }
    ];

    function validateField(rule) {
      if (!rule || !rule.el) return true;
      var ok = rule.fn(rule.el.value || '');
      rule.el.classList.toggle('is-invalid', !ok);
      rule.el.classList.toggle('is-valid', ok);
      rule.el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }

    rules.forEach(function (rule) {
      if (!rule.el) return;
      var evt = rule.el.tagName === 'SELECT' ? 'change' : 'input';
      rule.el.addEventListener(evt, function () {
        if (rule.el.classList.contains('is-invalid') || rule.el.value.trim() !== '') {
          validateField(rule);
        }
      });
    });

    function showStatus(isError, title, text, payload) {
      if (!statusBox || !statusTitle || !statusText || !statusSummary) return;
      statusBox.classList.remove('d-none', 'is-error');
      if (isError) statusBox.classList.add('is-error');
      statusTitle.textContent = title;
      statusText.textContent = text;
      statusSummary.textContent = '';

      if (payload) {
        [
          ['Full Name', payload.fullName],
          ['Email', payload.email],
          ['Phone', payload.phone],
          ['Subject', payload.subject]
        ].forEach(function (pair) {
          var row = document.createElement('div');
          var strong = document.createElement('strong');
          strong.textContent = pair[0] + ': ';
          var span = document.createElement('span');
          span.textContent = pair[1];
          row.appendChild(strong);
          row.appendChild(span);
          statusSummary.appendChild(row);
        });
      }
    }

    function setLoading(loading) {
      isSubmitting = loading;
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
      var label = submitBtn.querySelector('span');
      if (label) {
        label.textContent = loading ? 'Processing Enquiry...' : 'Send Business Enquiry';
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      var allOk = true;
      var firstInvalid = null;
      rules.forEach(function (rule) {
        var ok = validateField(rule);
        if (!ok && !firstInvalid) firstInvalid = rule.el;
        if (!ok) allOk = false;
      });

      if (!allOk) {
        if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
        return;
      }

      var payload = {
        fullName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        subject: subjectSelect.value,
        message: messageInput.value.trim(),
        agreedToContact: Boolean(consentCheck && consentCheck.checked)
      };

      var sig = JSON.stringify(payload);
      if (sig === lastSubmittedSignature) {
        showStatus(false, 'Duplicate Submission Prevented', 'This exact enquiry was already checked in this session.', payload);
        return;
      }

      setLoading(true);

      if (CONTACT_CONFIG.enquiryApiEndpoint && typeof window.fetch === 'function') {
        window.fetch(CONTACT_CONFIG.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: sig
        }).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          lastSubmittedSignature = sig;
          showStatus(false, 'Enquiry Submitted Successfully', 'Your business enquiry has been received by TradeAxis.', payload);
          form.reset();
        }).catch(function () {
          showStatus(true, 'Submission Endpoint Error', 'Could not deliver enquiry to the configured endpoint. Please email ' + CONTACT_CONFIG.email + ' directly.', payload);
        }).finally(function () {
          setLoading(false);
        });
      } else {
        lastSubmittedSignature = sig;
        showStatus(
          false,
          'Preview Mode — No Backend API Connected',
          'All form fields were validated cleanly, and no enquiry was transmitted externally because enquiryApiEndpoint is empty in js/contact.js. Direct enquiries can be emailed to ' + CONTACT_CONFIG.email + '.',
          payload
        );
        setLoading(false);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initParallax();
    initContactDetailsAndMap();
    initIncomingPrefill();
    initEnquiryForm();
  });
})();

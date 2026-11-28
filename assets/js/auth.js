/**
 * TradeAxis Shared Authentication Controller (login.html & signup.html)
 * - Syncs with site-wide Light/Dark theme (`ta_theme`) & LTR/RTL (`ta_dir`)
 * - Handles password visibility toggles & password strength evaluation
 * - Performs field validation, loading states & accessible status messages
 * - Isolates API & OAuth provider handlers cleanly under `window.TradeAxisAuth`
 */
(function () {
  const BOOTSTRAP_LTR = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
  const BOOTSTRAP_RTL = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const REMEMBER_EMAIL_KEY = 'ta_remember_email';

  const authConfig = {
    endpoints: {
      login: null,
      signup: null,
      forgotPassword: null
    }
  };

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

  function initUtilityControls() {
    applyDirection(localStorage.getItem('ta_dir') || 'ltr');
    applyTheme(localStorage.getItem('ta_theme') || 'light');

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
  }

  function setFieldError(inputEl, errorEl, message) {
    if (!errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
      if (inputEl) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
      }
    } else {
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
      if (inputEl) {
        inputEl.classList.remove('is-invalid');
        inputEl.removeAttribute('aria-invalid');
      }
    }
  }

  function setStatusBanner(bannerEl, type, message) {
    if (!bannerEl) return;
    bannerEl.className = 'ta-auth-status';
    if (!message) {
      bannerEl.textContent = '';
      return;
    }
    bannerEl.textContent = message;
    bannerEl.classList.add('is-visible', type === 'error' ? 'is-error' : 'is-info');
  }

  function setButtonLoading(btnEl, isLoading, loadingText, defaultText) {
    if (!btnEl) return;
    btnEl.disabled = isLoading;
    btnEl.innerHTML = isLoading
      ? `<span class="ta-auth-spinner" aria-hidden="true"></span><span>${loadingText}</span>`
      : `<span class="ta-submit-label">${defaultText}</span>`;
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-pw-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-pw-toggle');
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;

        const reveal = input.type === 'password';
        input.type = reveal ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(reveal));
        btn.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');

        const openIcon = btn.querySelector('.ta-eye-open');
        const closedIcon = btn.querySelector('.ta-eye-closed');
        if (openIcon && closedIcon) {
          openIcon.classList.toggle('d-none', reveal);
          closedIcon.classList.toggle('d-none', !reveal);
        }
      });
    });
  }

  function evaluatePasswordStrength(pw) {
    if (!pw) {
      return { score: 0, label: 'Not set', hint: 'Use 8+ chars with letters & numbers' };
    }
    let checks = 0;
    if (pw.length >= 8) checks++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) checks++;
    if (/\d/.test(pw)) checks++;
    if (/[^A-Za-z0-9]/.test(pw)) checks++;

    const score = Math.max(1, checks);
    const labels = ['Not set', 'Weak', 'Fair', 'Good', 'Strong'];
    const hints = [
      'Use 8+ chars with letters & numbers',
      'Add uppercase letters and numbers',
      'Add a symbol to strengthen password',
      'Solid password — ready for B2B access',
      'Strong password security'
    ];
    return { score, label: labels[score], hint: hints[score] };
  }

  function handleProviderAction(providerKey, mode) {
    const banner = document.getElementById('authStatusBanner');
    const providerLabels = {
      google: 'Google',
      linkedin: 'LinkedIn',
      microsoft: 'Microsoft'
    };
    const label = providerLabels[providerKey] || providerKey;
    const actionText = mode === 'signup' ? 'sign-up' : 'sign-in';

    setStatusBanner(
      banner,
      'info',
      `${label} OAuth ${actionText} is not connected in this frontend build. Configure TradeAxisAuth.providers.${providerKey} with your OAuth client to enable live authentication.`
    );
  }

  const providers = {
    google: (mode) => handleProviderAction('google', mode),
    linkedin: (mode) => handleProviderAction('linkedin', mode),
    microsoft: (mode) => handleProviderAction('microsoft', mode)
  };

  function initSocialButtons(mode) {
    document.querySelectorAll('[data-social-provider]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-social-provider');
        if (key && typeof providers[key] === 'function') {
          providers[key](mode);
        }
      });
    });
  }

  async function dispatchAuthRequest(endpoint, payload) {
    if (!endpoint) {
      await new Promise((resolve) => setTimeout(resolve, 420));
      return { connected: false, status: 501 };
    }
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return { connected: true, ok: response.ok, status: response.status, data: await response.json().catch(() => ({})) };
  }

  function initLoginPage() {
    const form = document.getElementById('taLoginForm');
    if (!form) return;

    const emailInput = document.getElementById('loginEmail');
    const pwInput = document.getElementById('loginPassword');
    const rememberBox = document.getElementById('loginRemember');
    const emailErr = document.getElementById('loginEmailError');
    const pwErr = document.getElementById('loginPasswordError');
    const submitBtn = document.getElementById('loginSubmitBtn');
    const banner = document.getElementById('authStatusBanner');
    const forgotBtn = document.getElementById('forgotPasswordBtn');
    const forgotModalEl = document.getElementById('taForgotModal');
    const forgotForm = document.getElementById('taForgotForm');
    const forgotEmail = document.getElementById('forgotEmail');
    const forgotEmailErr = document.getElementById('forgotEmailError');
    const forgotSubmitBtn = document.getElementById('forgotSubmitBtn');
    const forgotStatus = document.getElementById('forgotStatusBanner');

    const rememberedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
    if (rememberedEmail && emailInput && rememberBox) {
      emailInput.value = rememberedEmail;
      rememberBox.checked = true;
    }

    emailInput.addEventListener('input', () => setFieldError(emailInput, emailErr, ''));
    pwInput.addEventListener('input', () => setFieldError(pwInput, pwErr, ''));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatusBanner(banner, '', '');

      const email = emailInput.value.trim();
      const password = pwInput.value;
      let valid = true;

      if (!email) {
        setFieldError(emailInput, emailErr, 'Email address is required.');
        valid = false;
      } else if (!EMAIL_PATTERN.test(email)) {
        setFieldError(emailInput, emailErr, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, emailErr, '');
      }

      if (!password.trim()) {
        setFieldError(pwInput, pwErr, 'Password is required.');
        valid = false;
      } else if (password.length < 6) {
        setFieldError(pwInput, pwErr, 'Password must be at least 6 characters.');
        valid = false;
      } else {
        setFieldError(pwInput, pwErr, '');
      }

      if (!valid) return;

      if (rememberBox && rememberBox.checked) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }

      setButtonLoading(submitBtn, true, 'Signing In...', 'Sign In to TradeAxis');
      try {
        const result = await dispatchAuthRequest(authConfig.endpoints.login, { email, remember: Boolean(rememberBox?.checked) });
        if (!result.connected) {
          setStatusBanner(
            banner,
            'info',
            `Credentials validated for ${email}. No live authentication server is configured yet — connect TradeAxisAuth.config.endpoints.login to complete sign-in.`
          );
        }
      } catch (err) {
        setStatusBanner(banner, 'error', 'Unable to reach the authentication service. Please try again later.');
      } finally {
        setButtonLoading(submitBtn, false, 'Signing In...', 'Sign In to TradeAxis');
      }
    });

    if (forgotBtn && forgotModalEl) {
      forgotBtn.addEventListener('click', () => {
        if (forgotEmail && EMAIL_PATTERN.test(emailInput.value.trim())) {
          forgotEmail.value = emailInput.value.trim();
        }
        setFieldError(forgotEmail, forgotEmailErr, '');
        setStatusBanner(forgotStatus, '', '');
        if (typeof bootstrap !== 'undefined') {
          bootstrap.Modal.getOrCreateInstance(forgotModalEl).show();
        }
      });
    }

    if (forgotForm && forgotEmail) {
      forgotEmail.addEventListener('input', () => setFieldError(forgotEmail, forgotEmailErr, ''));
      forgotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setStatusBanner(forgotStatus, '', '');
        const email = forgotEmail.value.trim();

        if (!EMAIL_PATTERN.test(email)) {
          setFieldError(forgotEmail, forgotEmailErr, 'Please enter a valid business email address.');
          return;
        }
        setFieldError(forgotEmail, forgotEmailErr, '');
        setButtonLoading(forgotSubmitBtn, true, 'Processing...', 'Prepare Reset Request');

        try {
          const result = await dispatchAuthRequest(authConfig.endpoints.forgotPassword, { email });
          if (!result.connected) {
            setStatusBanner(
              forgotStatus,
              'info',
              `Reset request validated for ${email}. Connect TradeAxisAuth.config.endpoints.forgotPassword to send password recovery emails.`
            );
          }
        } catch (err) {
          setStatusBanner(forgotStatus, 'error', 'Unable to process reset request right now.');
        } finally {
          setButtonLoading(forgotSubmitBtn, false, 'Processing...', 'Prepare Reset Request');
        }
      });
    }

    initSocialButtons('login');
  }

  function initLegalModal() {
    document.querySelectorAll('[data-auth-legal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const docType = btn.getAttribute('data-auth-legal');
        const modalEl = document.getElementById('tradeLegalModal');
        const titleEl = document.getElementById('tradeLegalModalLabel');
        const bodyEl = document.getElementById('tradeLegalBody');
        if (!modalEl || !titleEl || !bodyEl || typeof bootstrap === 'undefined') return;

        if (docType === 'terms') {
          titleEl.textContent = 'Terms & Conditions';
          bodyEl.innerHTML = `
            <p class="mb-2"><strong>1. Wholesale &amp; Trade Accounts:</strong> TradeAxis portal accounts are intended for verified business buyers, dealers, and commercial distribution partners.</p>
            <p class="mb-2"><strong>2. Order &amp; Pricing Review:</strong> Bulk supply pricing, dispatch timelines, and contract terms are confirmed during quotation review.</p>
            <p class="mb-0"><strong>3. Account Responsibility:</strong> Partner organizations are responsible for maintaining accurate company, contact, and authorized buyer records.</p>
          `;
        } else {
          titleEl.textContent = 'Privacy Policy';
          bodyEl.innerHTML = `
            <p class="mb-2"><strong>1. Business Information:</strong> TradeAxis collects only the name, company, business email, and phone details needed to provision trade portal access and respond to B2B enquiries.</p>
            <p class="mb-2"><strong>2. Purpose of Processing:</strong> Information is used solely for distribution onboarding, quotation support, and wholesale coordination.</p>
            <p class="mb-0"><strong>3. Data Protection:</strong> We do not sell business contact records to third parties.</p>
          `;
        }

        bootstrap.Modal.getOrCreateInstance(modalEl).show();
      });
    });
  }

  function initSignupPage() {
    const form = document.getElementById('taSignupForm');
    if (!form) return;

    const fullName = document.getElementById('signupFullName');
    const email = document.getElementById('signupEmail');
    const company = document.getElementById('signupCompany');
    const countryCode = document.getElementById('signupCountryCode');
    const phone = document.getElementById('signupPhone');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('signupConfirmPassword');
    const terms = document.getElementById('signupTerms');

    const fullNameErr = document.getElementById('signupFullNameError');
    const emailErr = document.getElementById('signupEmailError');
    const companyErr = document.getElementById('signupCompanyError');
    const phoneErr = document.getElementById('signupPhoneError');
    const passwordErr = document.getElementById('signupPasswordError');
    const confirmErr = document.getElementById('signupConfirmError');
    const termsErr = document.getElementById('signupTermsError');

    const strengthWrap = document.getElementById('taPwStrength');
    const strengthLabel = document.getElementById('taPwStrengthLabel');
    const strengthHint = document.getElementById('taPwStrengthHint');
    const submitBtn = document.getElementById('signupSubmitBtn');
    const banner = document.getElementById('authStatusBanner');

    fullName.addEventListener('input', () => setFieldError(fullName, fullNameErr, ''));
    email.addEventListener('input', () => setFieldError(email, emailErr, ''));
    company.addEventListener('input', () => setFieldError(company, companyErr, ''));
    phone.addEventListener('input', () => setFieldError(phone, phoneErr, ''));
    terms.addEventListener('change', () => setFieldError(terms, termsErr, ''));

    password.addEventListener('input', () => {
      setFieldError(password, passwordErr, '');
      const result = evaluatePasswordStrength(password.value);
      if (strengthWrap) strengthWrap.setAttribute('data-score', String(result.score));
      if (strengthLabel) strengthLabel.textContent = result.label;
      if (strengthHint) strengthHint.textContent = result.hint;

      if (confirmPassword.value && confirmPassword.value !== password.value) {
        setFieldError(confirmPassword, confirmErr, 'Passwords do not match.');
      } else {
        setFieldError(confirmPassword, confirmErr, '');
      }
    });

    confirmPassword.addEventListener('input', () => {
      if (confirmPassword.value && confirmPassword.value !== password.value) {
        setFieldError(confirmPassword, confirmErr, 'Passwords do not match.');
      } else {
        setFieldError(confirmPassword, confirmErr, '');
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatusBanner(banner, '', '');
      let valid = true;

      if (fullName.value.trim().length < 2) {
        setFieldError(fullName, fullNameErr, 'Please enter your full name.');
        valid = false;
      } else {
        setFieldError(fullName, fullNameErr, '');
      }

      if (!EMAIL_PATTERN.test(email.value.trim())) {
        setFieldError(email, emailErr, 'Please enter a valid business email address.');
        valid = false;
      } else {
        setFieldError(email, emailErr, '');
      }

      if (company.value.trim().length < 2) {
        setFieldError(company, companyErr, 'Please enter your company name.');
        valid = false;
      } else {
        setFieldError(company, companyErr, '');
      }

      const digitsOnly = phone.value.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        setFieldError(phone, phoneErr, 'Please enter a valid phone number (7–15 digits).');
        valid = false;
      } else {
        setFieldError(phone, phoneErr, '');
      }

      const pwValue = password.value;
      if (pwValue.length < 8 || !/[A-Za-z]/.test(pwValue) || !/\d/.test(pwValue)) {
        setFieldError(password, passwordErr, 'Password must be at least 8 characters and include a letter and a number.');
        valid = false;
      } else {
        setFieldError(password, passwordErr, '');
      }

      if (!confirmPassword.value || confirmPassword.value !== pwValue) {
        setFieldError(confirmPassword, confirmErr, 'Please make sure both passwords match.');
        valid = false;
      } else {
        setFieldError(confirmPassword, confirmErr, '');
      }

      if (!terms.checked) {
        setFieldError(terms, termsErr, 'Please accept the Terms and Conditions and Privacy Policy to continue.');
        valid = false;
      } else {
        setFieldError(terms, termsErr, '');
      }

      if (!valid) return;

      const payload = {
        fullName: fullName.value.trim(),
        email: email.value.trim(),
        company: company.value.trim(),
        phone: `${countryCode ? countryCode.value : ''} ${phone.value.trim()}`.trim()
      };

      setButtonLoading(submitBtn, true, 'Creating Account...', 'Create TradeAxis Account');
      try {
        const result = await dispatchAuthRequest(authConfig.endpoints.signup, payload);
        if (!result.connected) {
          setStatusBanner(
            banner,
            'info',
            `Registration details validated for ${payload.company} (${payload.email}). No live authentication backend is connected yet — configure TradeAxisAuth.config.endpoints.signup to submit partner registrations.`
          );
        }
      } catch (err) {
        setStatusBanner(banner, 'error', 'Unable to reach the registration service. Please try again later.');
      } finally {
        setButtonLoading(submitBtn, false, 'Creating Account...', 'Create TradeAxis Account');
      }
    });

    initSocialButtons('signup');
    initLegalModal();
  }

  window.TradeAxisAuth = {
    config: authConfig,
    providers,
    evaluatePasswordStrength,
    applyTheme,
    applyDirection
  };

  document.addEventListener('DOMContentLoaded', () => {
    initUtilityControls();
    initPasswordToggles();
    initLoginPage();
    initSignupPage();
  });
})();

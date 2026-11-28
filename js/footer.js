/**
 * TradeAxis Shared Footer Loader & Controller
 * Loads components/footer.html across all pages, validates newsletter enquiries,
 * and connects legal policy triggers.
 */
(function () {
  const FOOTER_FALLBACK = `
<footer class="ta-footer" role="contentinfo">
  <div class="ta-footer-accent-line" aria-hidden="true"></div>
  <div class="ta-footer-glow" aria-hidden="true"></div>
  <svg class="ta-footer-curves" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M40 200C92 120 172 86 270 86C316 86 355 66 380 38" stroke="#F47B20" stroke-opacity="0.34" stroke-width="1.6"/>
    <path d="M100 200C145 138 215 110 302 110C340 110 364 96 380 80" stroke="#FF9A38" stroke-opacity="0.22" stroke-width="1.3"/>
    <path d="M168 200C204 156 258 134 330 134C355 134 370 127 380 119" stroke="#F47B20" stroke-opacity="0.14" stroke-width="1.2"/>
  </svg>
  <div class="ta-footer-inner ta-container">
    <div class="row gy-4 gx-lg-5 ta-footer-top">
      <div class="col-12 col-md-6 col-lg-4">
        <a class="ta-footer-brand d-inline-flex align-items-center gap-2 mb-3" href="index.html">
          <span class="ta-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="taLogoGradFootFb" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F47B20"/><stop offset="100%" stop-color="#FFAC55"/></linearGradient></defs>
              <rect width="44" height="44" rx="12" fill="url(#taLogoGradFootFb)"/>
              <path d="M22 9.5L32.5 15.5V28.5L22 34.5L11.5 28.5V15.5L22 9.5Z" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M22 22L32.5 15.5M22 22L11.5 15.5M22 22V34.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16.75 12.5L27.25 18.5" stroke="#FFF1E0" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="ta-footer-brand-text">
            <span class="ta-footer-brand-name">TradeAxis</span>
            <span class="ta-footer-brand-tagline">Wholesale. Supply. Scale.</span>
          </span>
        </a>
        <p class="ta-footer-desc">Your dependable partner for wholesale sourcing, bulk product supply and business-focused B2B distribution solutions.</p>
        <div class="ta-social-row d-flex align-items-center gap-3 mt-4" aria-label="TradeAxis social links">
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" class="ta-social-link" aria-label="TradeAxis on LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" class="ta-social-link" aria-label="TradeAxis on X">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16"/><path d="M20 4L4 20"/></svg>
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="ta-social-link" aria-label="TradeAxis on Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="ta-social-link" aria-label="TradeAxis on Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" class="ta-social-link" aria-label="TradeAxis on YouTube">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
          </a>
        </div>
      </div>
      <div class="col-6 col-md-3 col-lg-2">
        <h3 class="ta-footer-heading">Quick Links</h3>
        <ul class="ta-footer-links">
          <li><a href="index.html">Home 1</a></li>
          <li><a href="home2.html">Home 2</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="catalogue.html">Catalogue</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="partners.html">Partners</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="col-6 col-md-3 col-lg-3">
        <h3 class="ta-footer-heading">Wholesale Services</h3>
        <ul class="ta-footer-links">
          <li><a href="services.html#wholesale-supply">Wholesale Product Supply</a></li>
          <li><a href="services.html#bulk-order-management">Bulk Order Management</a></li>
          <li><a href="services.html#dealer-distribution">Dealer &amp; Distributor Support</a></li>
          <li><a href="services.html#business-partnerships">Business Partnerships</a></li>
        </ul>
      </div>
      <div class="col-12 col-md-6 col-lg-3">
        <h3 class="ta-footer-heading">Business Enquiries</h3>
        <ul class="ta-footer-contact-list mb-3">
          <li><i class="bi bi-envelope" aria-hidden="true"></i><a href="mailto:trade@tradeaxis.com">trade@tradeaxis.com</a></li>
          <li><i class="bi bi-chat-square-text" aria-hidden="true"></i><a href="contact.html">Wholesale Sales Desk</a></li>
        </ul>
        <p class="ta-footer-newsletter-text">Subscribe for wholesale catalogue updates and trade supply notices.</p>
        <form class="ta-newsletter-form" id="footerNewsletterForm" novalidate>
          <div class="ta-newsletter-group">
            <label for="footerNewsletterEmail" class="visually-hidden">Business email address</label>
            <input type="email" id="footerNewsletterEmail" class="ta-newsletter-input" placeholder="Your business email" autocomplete="email" required>
            <button type="submit" class="ta-newsletter-btn" aria-label="Subscribe to wholesale updates">
              <i class="bi bi-arrow-right ta-dir-arrow" aria-hidden="true"></i>
            </button>
          </div>
          <div class="ta-newsletter-feedback" id="footerNewsletterFeedback" role="status" aria-live="polite"></div>
        </form>
      </div>
    </div>
    <div class="ta-footer-divider"></div>
    <div class="ta-footer-bottom d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2">
      <p class="mb-0 ta-footer-copy">Copyright &copy; 2026 TradeAxis. All rights reserved.</p>
      <div class="ta-footer-legal d-flex align-items-center gap-4">
        <button type="button" class="ta-legal-btn" data-legal-doc="privacy">Privacy Policy</button>
        <button type="button" class="ta-legal-btn" data-legal-doc="terms">Terms &amp; Conditions</button>
      </div>
    </div>
  </div>
</footer>`;

  function initFooterBehaviors() {
    const form = document.getElementById('footerNewsletterForm');
    const input = document.getElementById('footerNewsletterEmail');
    const feedback = document.getElementById('footerNewsletterFeedback');

    if (form && input && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = input.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        feedback.classList.remove('is-success', 'is-error');
        if (!emailPattern.test(email)) {
          feedback.textContent = 'Please enter a valid business email address.';
          feedback.classList.add('is-error');
          input.focus();
          return;
        }

        feedback.textContent = `Subscribed ${email} for wholesale updates.`;
        feedback.classList.add('is-success');
        form.reset();
      });
    }

    document.querySelectorAll('[data-legal-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const docType = btn.getAttribute('data-legal-doc') || 'privacy';
        if (typeof window.openTradeLegalModal === 'function') {
          window.openTradeLegalModal(docType);
        }
      });
    });
  }

  async function mountFooter() {
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('components/footer.html');
        if (res.ok) {
          placeholder.innerHTML = await res.text();
          initFooterBehaviors();
          return;
        }
      } catch (err) {
        // Fallback handles file:// preview cleanly
      }
    }

    placeholder.innerHTML = FOOTER_FALLBACK;
    initFooterBehaviors();
  }

  document.addEventListener('DOMContentLoaded', mountFooter);
})();

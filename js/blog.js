/* ==========================================================================
   TradeAxis - Editorial Blog Listing Controller (js/blog.js)
   Handles Featured Picks, Search + Multi-Category Filtering, Load More,
   Parallax, and Honest Static Newsletter Validation
   ========================================================================== */
(function () {
  'use strict';

  var posts = window.TRADEAXIS_BLOG_POSTS || [];
  var categories = window.TRADEAXIS_BLOG_CATEGORIES || ['All Articles'];
  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var BATCH_SIZE = 6;
  var activeCategory = 'All Articles';
  var searchQuery = '';
  var visibleLimit = BATCH_SIZE;

  var CATEGORY_ICONS = {
    'All Articles': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect></svg>',
    'Wholesale Business': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>',
    'Logistics & Supply Chain': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    'Distribution Network': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.59 13.51 6.83 3.98"></path><path d="m15.41 6.51-6.82 3.98"></path></svg>',
    'Shipping & Freight': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"></rect><path d="M16 8h4l3 3v5h-7z"></path></svg>',
    'Inventory Management': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 10h18"></path></svg>',
    'Business Growth': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>',
    'Industry Insights': '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function articleHref(slug) {
    return 'blog-details.html?slug=' + encodeURIComponent(slug);
  }

  /* ------------------------------------------------------------------------
     1. Subtle Mouse Parallax ([data-bl-parallax])
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (prefersReducedMotion) return;
    var items = document.querySelectorAll('[data-bl-parallax]');
    if (!items.length) return;

    document.addEventListener('mousemove', function (e) {
      var nx = (e.clientX / window.innerWidth - 0.5) * 2;
      var ny = (e.clientY / window.innerHeight - 0.5) * 2;
      items.forEach(function (item) {
        var depth = parseFloat(item.getAttribute('data-bl-parallax')) || 10;
        item.style.transform = 'translate3d(' + (nx * depth).toFixed(1) + 'px, ' + (ny * depth).toFixed(1) + 'px, 0)';
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Featured Articles Section
     ------------------------------------------------------------------------ */
  function renderFeaturedSection() {
    var primaryWrap = document.getElementById('taBlFeaturedPrimary');
    var secondaryWrap = document.getElementById('taBlFeaturedSecondary');
    if (!primaryWrap || !secondaryWrap || !posts.length) return;

    var featuredList = posts.filter(function (p) { return p.featured; });
    if (!featuredList.length) featuredList = posts.slice(0, 3);

    var mainPost = featuredList[0];
    var sidePosts = featuredList.slice(1, 3);

    primaryWrap.textContent = '';
    var leadCard = el('a', 'ta-bl-feat-lead-card');
    leadCard.href = articleHref(mainPost.slug);

    var leadImg = el('img', 'ta-bl-feat-bg');
    leadImg.src = mainPost.image;
    leadImg.alt = mainPost.imageAlt || mainPost.title;
    leadImg.loading = 'lazy';
    leadCard.appendChild(leadImg);

    var leadBody = el('div', 'ta-bl-feat-lead-body');
    leadBody.appendChild(el('span', 'ta-bl-cat-pill mb-3', mainPost.category));

    var leadTitle = el('h3', 'h2 fw-bold text-white mb-2', mainPost.title);
    leadBody.appendChild(leadTitle);

    var leadExcerpt = el('p', 'text-white-50 mb-4', mainPost.excerpt);
    leadExcerpt.style.maxWidth = '54ch';
    leadBody.appendChild(leadExcerpt);

    var foot = el('div', 'd-flex flex-wrap align-items-center justify-content-between gap-3');
    var meta = el('div', 'ta-bl-meta-row');

    var authorChip = el('div', 'ta-bl-author-chip');
    var av = el('img');
    av.src = mainPost.author.photo;
    av.alt = mainPost.author.name;
    av.loading = 'lazy';
    authorChip.appendChild(av);
    authorChip.appendChild(el('span', 'fw-semibold text-white', mainPost.author.name));
    meta.appendChild(authorChip);
    meta.appendChild(el('span', 'text-white-50', mainPost.displayDate + ' · ' + mainPost.readingTime));

    var readBtn = el('span', 'ta-btn-grad');
    readBtn.style.padding = '10px 20px';
    readBtn.style.fontSize = '0.84rem';
    readBtn.appendChild(el('span', '', 'Read Article'));
    var readArrow = el('i', 'bi bi-arrow-right ta-dir-arrow');
    readArrow.setAttribute('aria-hidden', 'true');
    readBtn.appendChild(readArrow);

    foot.appendChild(meta);
    foot.appendChild(readBtn);
    leadBody.appendChild(foot);
    leadCard.appendChild(leadBody);
    primaryWrap.appendChild(leadCard);

    secondaryWrap.textContent = '';
    sidePosts.forEach(function (post) {
      var card = el('a', 'ta-bl-feat-side-card');
      card.href = articleHref(post.slug);

      var thumbWrap = el('div', 'ta-bl-feat-side-thumb');
      var thumb = el('img');
      thumb.src = post.image;
      thumb.alt = post.imageAlt || post.title;
      thumb.loading = 'lazy';
      thumbWrap.appendChild(thumb);
      card.appendChild(thumbWrap);

      var body = el('div', 'ta-bl-feat-side-body');
      var top = el('div');
      var catBadge = el('span', 'ta-badge mb-2', post.category);
      catBadge.style.fontSize = '0.66rem';
      catBadge.style.padding = '4px 10px';
      top.appendChild(catBadge);
      top.appendChild(el('h3', 'h5 fw-bold mb-2', post.title));
      body.appendChild(top);

      var bottom = el('div', 'd-flex align-items-center justify-content-between gap-2 pt-2');
      bottom.appendChild(el('small', 'text-muted', post.displayDate + ' · ' + post.readingTime));
      var rLink = el('span', 'ta-bl-read-link');
      rLink.appendChild(el('span', '', 'Read'));
      var rIcon = el('i', 'bi bi-arrow-right ta-dir-arrow');
      rIcon.setAttribute('aria-hidden', 'true');
      rLink.appendChild(rIcon);
      bottom.appendChild(rLink);
      body.appendChild(bottom);

      card.appendChild(body);
      secondaryWrap.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     3. Search & Category Filters + Articles Grid + Load More
     ------------------------------------------------------------------------ */
  function getFilteredPosts() {
    var q = searchQuery.trim().toLowerCase();
    return posts.filter(function (post) {
      var matchesCat = activeCategory === 'All Articles' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      var hay = (post.title + ' ' + post.excerpt + ' ' + post.category).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderCategoryPills() {
    var bar = document.getElementById('taBlCategoryBar');
    if (!bar) return;
    bar.textContent = '';

    categories.forEach(function (cat) {
      var btn = el('button', 'ta-bl-cat-btn' + (cat === activeCategory ? ' is-active' : ''));
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat === activeCategory ? 'true' : 'false');
      btn.setAttribute('data-blog-cat', cat);

      var iconSpan = el('span');
      iconSpan.setAttribute('aria-hidden', 'true');
      iconSpan.innerHTML = CATEGORY_ICONS[cat] || '';
      btn.appendChild(iconSpan);
      btn.appendChild(el('span', '', cat));

      btn.addEventListener('click', function () {
        if (activeCategory === cat) return;
        activeCategory = cat;
        visibleLimit = BATCH_SIZE;
        renderCategoryPills();
        renderArticlesGrid();
      });

      bar.appendChild(btn);
    });
  }

  function renderArticlesGrid() {
    var grid = document.getElementById('taBlArticlesGrid');
    var countEl = document.getElementById('taBlResultCount');
    var resetBtn = document.getElementById('taBlResetFilters');
    var emptyState = document.getElementById('taBlEmptyState');
    var loadMoreWrap = document.getElementById('taBlLoadMoreWrap');
    if (!grid) return;

    var filtered = getFilteredPosts();
    var slice = filtered.slice(0, visibleLimit);

    grid.textContent = '';

    if (countEl) {
      countEl.textContent = 'Showing ' + slice.length + ' of ' + filtered.length + ' matching article' + (filtered.length === 1 ? '' : 's');
    }

    var isDefault = activeCategory === 'All Articles' && searchQuery.trim() === '';
    if (resetBtn) {
      resetBtn.classList.toggle('d-none', isDefault);
    }

    if (!filtered.length) {
      if (emptyState) emptyState.classList.remove('d-none');
      if (loadMoreWrap) loadMoreWrap.classList.add('d-none');
      return;
    }

    if (emptyState) emptyState.classList.add('d-none');

    slice.forEach(function (post, idx) {
      var themeClass = idx % 3 === 1 ? 'ta-bl-card--navy' : 'ta-bl-card--cream';
      var card = el('a', 'ta-bl-card ' + themeClass);
      card.href = articleHref(post.slug);

      var media = el('div', 'ta-bl-card-media');
      var img = el('img');
      img.src = post.image;
      img.alt = post.imageAlt || post.title;
      img.loading = 'lazy';
      media.appendChild(img);
      media.appendChild(el('span', 'ta-bl-card-cat', post.category));
      card.appendChild(media);

      var body = el('div', 'ta-bl-card-body');
      body.appendChild(el('h3', 'ta-bl-card-title', post.title));
      body.appendChild(el('p', 'ta-bl-card-excerpt', post.excerpt));

      var foot = el('div', 'ta-bl-card-foot');
      var authorChip = el('div', 'ta-bl-author-chip');
      var av = el('img');
      av.src = post.author.photo;
      av.alt = post.author.name;
      av.loading = 'lazy';
      authorChip.appendChild(av);

      var metaText = el('div');
      var authorStrong = el('span', 'd-block fw-semibold', post.author.name);
      var dateSub = el('small', 'opacity-75', post.displayDate + ' · ' + post.readingTime);
      metaText.appendChild(authorStrong);
      metaText.appendChild(dateSub);
      authorChip.appendChild(metaText);
      foot.appendChild(authorChip);

      var rLink = el('span', 'ta-bl-read-link');
      rLink.appendChild(el('span', '', 'Read Article'));
      var rArrow = el('i', 'bi bi-arrow-right ta-dir-arrow');
      rArrow.setAttribute('aria-hidden', 'true');
      rLink.appendChild(rArrow);
      foot.appendChild(rLink);

      body.appendChild(foot);
      card.appendChild(body);
      grid.appendChild(card);
    });

    if (loadMoreWrap) {
      loadMoreWrap.classList.toggle('d-none', visibleLimit >= filtered.length);
    }
  }

  function resetAllFilters() {
    var searchInput = document.getElementById('taBlSearchInput');
    var clearSearchBtn = document.getElementById('taBlClearSearch');
    activeCategory = 'All Articles';
    searchQuery = '';
    visibleLimit = BATCH_SIZE;
    if (searchInput) searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.classList.add('d-none');
    renderCategoryPills();
    renderArticlesGrid();
  }

  function initDiscoveryControls() {
    var searchInput = document.getElementById('taBlSearchInput');
    var clearSearchBtn = document.getElementById('taBlClearSearch');
    var resetFiltersBtn = document.getElementById('taBlResetFilters');
    var emptyResetBtn = document.getElementById('taBlEmptyResetBtn');
    var loadMoreBtn = document.getElementById('taBlLoadMoreBtn');

    try {
      var urlCat = new URLSearchParams(window.location.search).get('category');
      if (urlCat && categories.indexOf(urlCat) !== -1) {
        activeCategory = urlCat;
      }
    } catch (_) {}

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value || '';
        visibleLimit = BATCH_SIZE;
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle('d-none', searchQuery.trim() === '');
        }
        renderArticlesGrid();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        searchQuery = '';
        visibleLimit = BATCH_SIZE;
        clearSearchBtn.classList.add('d-none');
        renderArticlesGrid();
        searchInput.focus();
      });
    }

    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', function () {
        visibleLimit += 4;
        renderArticlesGrid();
      });
    }

    renderCategoryPills();
    renderArticlesGrid();
  }

  /* ------------------------------------------------------------------------
     4. Honest Newsletter Subscription Validation (No Fake Success)
     ------------------------------------------------------------------------ */
  function initNewsletterForm() {
    var form = document.getElementById('taBlNewsletterForm');
    if (!form) return;

    var input = document.getElementById('taBlNewsletterEmail');
    var btn = document.getElementById('taBlNewsletterBtn');
    var feedback = document.getElementById('taBlNewsletterFeedback');
    var isSubmitting = false;
    var submittedEmails = {};

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (isSubmitting || !input || !feedback) return;

      var email = (input.value || '').trim();
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      feedback.classList.remove('is-error', 'is-info');

      if (!pattern.test(email)) {
        feedback.textContent = 'Please enter a valid business email address.';
        feedback.classList.add('is-error');
        input.focus();
        return;
      }

      if (submittedEmails[email.toLowerCase()]) {
        feedback.textContent = 'This email has already been checked in the current preview session.';
        feedback.classList.add('is-info');
        return;
      }

      isSubmitting = true;
      if (btn) {
        btn.disabled = true;
        btn.setAttribute('aria-busy', 'true');
      }

      submittedEmails[email.toLowerCase()] = true;
      feedback.textContent = 'Preview mode: Email validated (' + email + '), and no live subscription backend is connected on this static site.';
      feedback.classList.add('is-info');
      form.reset();

      isSubmitting = false;
      if (btn) {
        btn.disabled = false;
        btn.removeAttribute('aria-busy');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initParallax();
    renderFeaturedSection();
    initDiscoveryControls();
    initNewsletterForm();
  });
})();

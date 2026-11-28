/* ==========================================================================
   TradeAxis - Reusable Blog Details Page Renderer (js/blog-details.js)
   Reads ?slug=<slug> from URLSearchParams, safely renders via DOM nodes,
   populates Sticky Sidebar, Reading Progress Bar, Share & Copy Link.
   ========================================================================== */
(function () {
  'use strict';

  var posts = window.TRADEAXIS_BLOG_POSTS || [];
  var categories = window.TRADEAXIS_BLOG_CATEGORIES || [];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function articleHref(slug) {
    return 'blog-details.html?slug=' + encodeURIComponent(slug);
  }

  function syncBlogNavbarHighlight() {
    var placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    function applyActive() {
      var blogLink = placeholder.querySelector('.ta-nav-link[data-page="blog.html"]');
      if (blogLink) {
        blogLink.classList.add('active');
        blogLink.setAttribute('aria-current', 'page');
        return true;
      }
      return false;
    }

    if (!applyActive() && typeof MutationObserver === 'function') {
      var obs = new MutationObserver(function () {
        if (applyActive()) obs.disconnect();
      });
      obs.observe(placeholder, { childList: true, subtree: true });
    }
  }

  function renderNotFound() {
    var nf = document.getElementById('taBdNotFound');
    var main = document.getElementById('taBdMain');
    var suggestions = document.getElementById('taBdNotFoundSuggestions');

    if (main) main.classList.add('d-none');
    if (nf) nf.classList.remove('d-none');
    document.title = 'Article Not Found | TradeAxis Blog';

    if (suggestions && posts.length) {
      suggestions.textContent = '';
      posts.slice(0, 3).forEach(function (post) {
        var col = el('div', 'col-md-4');
        var card = el('a', 'ta-bd-mini-link d-block p-3 rounded-4');
        card.style.background = 'rgba(255,255,255,0.06)';
        card.style.border = '1px solid rgba(255,255,255,0.14)';
        card.style.color = '#FFFFFF';
        card.href = articleHref(post.slug);
        card.appendChild(el('span', 'd-block small text-warning mb-1', post.category));
        card.appendChild(el('strong', 'd-block mb-1', post.title));
        card.appendChild(el('small', 'text-white-50', post.displayDate));
        col.appendChild(card);
        suggestions.appendChild(col);
      });
    }
  }

  function renderMiniPostItem(post, showCategory) {
    var link = el('a', 'ta-bd-mini-link');
    link.href = articleHref(post.slug);

    var thumb = el('div', 'ta-bd-mini-thumb');
    var img = el('img');
    img.src = post.image;
    img.alt = post.imageAlt || post.title;
    img.loading = 'lazy';
    thumb.appendChild(img);
    link.appendChild(thumb);

    var textWrap = el('div');
    if (showCategory) {
      textWrap.appendChild(el('span', 'd-block small text-warning fw-semibold', post.category));
    }
    textWrap.appendChild(el('div', 'ta-bd-mini-title', post.title));
    textWrap.appendChild(el('div', 'ta-bd-mini-meta', post.displayDate + ' · ' + post.readingTime));
    link.appendChild(textWrap);

    return link;
  }

  function renderArticleBlocks(post) {
    var body = document.getElementById('taBdArticleBody');
    if (!body || !Array.isArray(post.content)) return;
    body.textContent = '';

    post.content.forEach(function (block) {
      if (!block || !block.type) return;

      if (block.type === 'heading') {
        body.appendChild(el('h2', '', block.text || ''));
      } else if (block.type === 'paragraph') {
        body.appendChild(el('p', '', block.text || ''));
      } else if (block.type === 'list' && Array.isArray(block.items)) {
        var ul = el('ul');
        block.items.forEach(function (itemText) {
          ul.appendChild(el('li', '', itemText));
        });
        body.appendChild(ul);
      } else if (block.type === 'numbered' && Array.isArray(block.items)) {
        var ol = el('ol');
        block.items.forEach(function (itemText) {
          ol.appendChild(el('li', '', itemText));
        });
        body.appendChild(ol);
      } else if (block.type === 'quote') {
        var quoteBox = el('blockquote', 'ta-bd-quote');
        var qIcon = el('div', 'ta-bd-quote-icon');
        qIcon.setAttribute('aria-hidden', 'true');
        qIcon.innerHTML = '<i class="bi bi-quote"></i>';
        quoteBox.appendChild(qIcon);
        quoteBox.appendChild(el('p', '', block.text || ''));
        body.appendChild(quoteBox);
      } else if (block.type === 'highlight') {
        var hlBox = el('div', 'ta-bd-highlight-box');
        hlBox.appendChild(el('strong', '', block.title || 'Editorial Highlight'));
        hlBox.appendChild(el('p', '', block.text || ''));
        body.appendChild(hlBox);
      }
    });
  }

  function renderArticle(post) {
    document.title = post.title + ' | TradeAxis Blog';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', post.excerpt);

    var bcTitle = document.getElementById('taBdBreadcrumbTitle');
    var catBadge = document.getElementById('taBdCategoryBadge');
    var titleEl = document.getElementById('taBdTitle');
    var excerptEl = document.getElementById('taBdExcerpt');
    var authorPhoto = document.getElementById('taBdAuthorPhoto');
    var authorName = document.getElementById('taBdAuthorName');
    var authorRole = document.getElementById('taBdAuthorRole');
    var dateEl = document.getElementById('taBdDate');
    var readingEl = document.getElementById('taBdReadingTime');
    var coverImg = document.getElementById('taBdCoverImg');

    if (bcTitle) bcTitle.textContent = post.title;
    if (catBadge) {
      catBadge.textContent = post.category;
      catBadge.href = 'blog.html?category=' + encodeURIComponent(post.category);
    }
    if (titleEl) titleEl.textContent = post.title;
    if (excerptEl) excerptEl.textContent = post.excerpt;
    if (authorPhoto) {
      authorPhoto.src = post.author.photo;
      authorPhoto.alt = post.author.name;
    }
    if (authorName) authorName.textContent = post.author.name;
    if (authorRole) authorRole.textContent = post.author.role || '';
    if (dateEl) dateEl.textContent = post.displayDate;
    if (readingEl) readingEl.textContent = post.readingTime;
    if (coverImg) {
      coverImg.src = post.image;
      coverImg.alt = post.imageAlt || post.title;
    }

    renderArticleBlocks(post);

    // Sidebar Author
    var sPhoto = document.getElementById('taBdSideAuthorPhoto');
    var sName = document.getElementById('taBdSideAuthorName');
    var sRole = document.getElementById('taBdSideAuthorRole');
    var sBio = document.getElementById('taBdSideAuthorBio');
    if (sPhoto) {
      sPhoto.src = post.author.photo;
      sPhoto.alt = post.author.name;
    }
    if (sName) sName.textContent = post.author.name;
    if (sRole) sRole.textContent = post.author.role || '';
    if (sBio) sBio.textContent = post.author.bio;

    // Sidebar Categories
    var catList = document.getElementById('taBdSideCategories');
    if (catList) {
      catList.textContent = '';
      categories.filter(function (c) { return c !== 'All Articles'; }).forEach(function (cat) {
        var count = posts.filter(function (p) { return p.category === cat; }).length;
        var li = el('li');
        var a = el('a', 'ta-bd-cat-item');
        a.href = 'blog.html?category=' + encodeURIComponent(cat);
        a.appendChild(el('span', '', cat));
        a.appendChild(el('span', 'ta-bd-cat-count', String(count)));
        li.appendChild(a);
        catList.appendChild(li);
      });
    }

    // Sidebar Recent Posts
    var recentWrap = document.getElementById('taBdRecentPosts');
    if (recentWrap) {
      recentWrap.textContent = '';
      posts.filter(function (p) { return p.slug !== post.slug; }).slice(0, 3).forEach(function (p) {
        recentWrap.appendChild(renderMiniPostItem(p, false));
      });
    }

    // Sidebar Related Articles
    var relatedWrap = document.getElementById('taBdRelatedPosts');
    if (relatedWrap) {
      relatedWrap.textContent = '';
      var relSlugs = Array.isArray(post.relatedPosts) ? post.relatedPosts : [];
      var relPosts = relSlugs.map(function (slug) {
        return posts.find(function (p) { return p.slug === slug; });
      }).filter(Boolean);

      if (!relPosts.length) {
        relPosts = posts.filter(function (p) { return p.slug !== post.slug; }).slice(0, 3);
      }

      relPosts.slice(0, 3).forEach(function (p) {
        relatedWrap.appendChild(renderMiniPostItem(p, true));
      });
    }
  }

  function initReadingProgress() {
    var bar = document.getElementById('taBdProgressBar');
    var article = document.getElementById('taBdArticleBody');
    if (!bar || !article) return;

    function updateProgress() {
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var docHeight = Math.max(1, (document.documentElement.scrollHeight || 1) - (window.innerHeight || 0));
      var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      bar.style.width = pct.toFixed(1) + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initShareControls() {
    var copyBtn = document.getElementById('taBdCopyLinkBtn');
    var copyStatus = document.getElementById('taBdCopyStatus');
    var linkedIn = document.getElementById('taBdShareLinkedIn');
    var xLink = document.getElementById('taBdShareX');

    var shareUrl = (typeof window !== 'undefined' && window.location && window.location.href) ? window.location.href : 'blog-details.html';
    if (linkedIn) {
      linkedIn.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(shareUrl);
    }
    if (xLink) {
      xLink.href = 'https://x.com/intent/tweet?url=' + encodeURIComponent(shareUrl);
    }

    if (copyBtn && copyStatus) {
      copyBtn.addEventListener('click', function () {
        var currentHref = window.location.href || shareUrl;
        if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(currentHref).then(function () {
            copyStatus.textContent = 'Article link copied.';
          }).catch(function () {
            copyStatus.textContent = 'Link ready to copy from browser address bar.';
          });
        } else {
          copyStatus.textContent = 'Link ready: ' + currentHref;
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncBlogNavbarHighlight();

    var params = new URLSearchParams(window.location.search || '');
    var slug = params.get('slug');
    var post = slug ? posts.find(function (p) { return p.slug === slug; }) : null;

    if (!post) {
      renderNotFound();
      return;
    }

    renderArticle(post);
    initReadingProgress();
    initShareControls();
  });
})();

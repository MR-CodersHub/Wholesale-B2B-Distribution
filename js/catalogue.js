/**
 * TradeAxis Product Catalogue Controller & Editable Data Store
 * - Editable category & product structures (illustrative B2B catalogue entries)
 * - Live search, category filtering, A-Z / Z-A alphabetical sorting, clear state
 * - Interactive horizontal category bar + Featured collection deep-filtering
 * - Slide-in Product Details panel & Bulk Quote prefill bridge (sessionStorage + URL query)
 * - Animated Wholesale Product Exhibition carousel + subtle hero/banner parallax
 */
(function () {
  const CATEGORIES = [
    {
      id: 'industrial-storage',
      num: '01',
      name: 'Industrial Storage',
      hint: 'Containers & Racks',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    },
    {
      id: 'packaging-supplies',
      num: '02',
      name: 'Packaging & Supplies',
      hint: 'Cartons & Protective Wrap',
      image: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M9 4v6"/><path d="M15 4v6"/></svg>',
    },
    {
      id: 'hardware-tools',
      num: '03',
      name: 'Hardware & Tools',
      hint: 'Trade & Maintenance Lines',
      image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z"/></svg>',
    },
    {
      id: 'commercial-essentials',
      num: '04',
      name: 'Commercial Essentials',
      hint: 'Operational Staples',
      image: 'https://images.unsplash.com/photo-1776010366242-b093f395f796?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h6"/><path d="M9 12h6"/><path d="M9 17h4"/></svg>',
    },
    {
      id: 'warehouse-supplies',
      num: '05',
      name: 'Warehouse Supplies',
      hint: 'Handling & Dispatch Aids',
      image: 'https://images.unsplash.com/photo-1721937127582-ed331de95a04?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 12 4l9 5v11H3z"/><path d="M8 20v-7h8v7"/></svg>',
    },
    {
      id: 'general-wholesale',
      num: '06',
      name: 'General Wholesale Products',
      hint: 'All Core Supply Lines',
      image: 'https://images.unsplash.com/photo-1779684998897-ce5de594a5ac?auto=format&fit=crop&w=900&q=85',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    },
  ];

  // Editable illustrative product entries (do not contain fabricated pricing, stock or spec claims)
  const PRODUCTS = [
    {
      id: 'prod-01',
      num: '01',
      name: 'Industrial Storage Container',
      category: 'industrial-storage',
      categoryLabel: 'Industrial Storage',
      shortDesc: 'Storage solutions for warehouse and commercial applications.',
      fullDesc:
        'Illustrative wholesale container group structured for warehouse bulk holding, staging zones, and structured commercial transport workflows. Detailed configuration options can be discussed directly during B2B enquiry.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
      alt: 'Industrial storage containers inside an organized wholesale warehouse',
      scopeLabel: 'Bulk Storage Enquiry',
      infoNotes: [
        'Structured under the Industrial Storage product category.',
        'Illustrative catalogue reference; tailored volume terms shared upon enquiry.',
        'Suitable for consolidated warehouse and facility planning.',
      ],
      useCases: [
        'Warehouse bulk inventory holding and staging bays',
        'Commercial distribution hubs and regional depots',
        'Organized facility storage for recurring B2B shipments',
      ],
    },
    {
      id: 'prod-02',
      num: '02',
      name: 'Corrugated Packaging Boxes',
      category: 'packaging-supplies',
      categoryLabel: 'Packaging & Supplies',
      shortDesc: 'Packaging options for business and bulk supply requirements.',
      fullDesc:
        'Illustrative wholesale box line supporting regular order fulfillment, multi-unit pallet dispatch, and organized backroom retail storage. Connect with TradeAxis to outline required box formats and quantities.',
      image: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=1000&q=85',
      alt: 'Stacked wholesale corrugated cardboard packaging boxes',
      scopeLabel: 'Bulk Packaging Enquiry',
      infoNotes: [
        'Categorized under Packaging & Supplies for trade buyers.',
        'Illustrative wholesale entry; dimension and bundle inquiries welcome.',
        'Supports repeatable dispatch schedules and retail restocking.',
      ],
      useCases: [
        'E-commerce and retail distribution centers',
        'Scheduled dealer replenishment cartons',
        'Consolidated commercial product packaging workflows',
      ],
    },
    {
      id: 'prod-03',
      num: '03',
      name: 'Protective Packaging Materials',
      category: 'packaging-supplies',
      categoryLabel: 'Packaging & Supplies',
      shortDesc: 'Packaging essentials for handling and distributing products.',
      fullDesc:
        'Illustrative protective wrap and cushioning category helping wholesale teams secure cartons, palletized loads, and commercial merchandise throughout multi-stage transport.',
      image: 'https://images.unsplash.com/photo-1769355104335-acef3aa4c9b6?auto=format&fit=crop&w=1000&q=85',
      alt: 'Palletized protective packaging wrap and dispatch cartons',
      scopeLabel: 'Dispatch Protection Line',
      infoNotes: [
        'Grouped under Packaging & Supplies.',
        'Illustrative product group editable for client-specific supply specs.',
        'Focused on transit readiness and safe pallet stabilization.',
      ],
      useCases: [
        'Pallet wrapping and edge protection at fulfillment docks',
        'Store-to-store redistribution and wholesale dispatch',
        'Safeguarding sensitive commercial goods in transit',
      ],
    },
    {
      id: 'prod-04',
      num: '04',
      name: 'Industrial Storage Racks',
      category: 'industrial-storage',
      categoryLabel: 'Industrial Storage',
      shortDesc: 'Organized storage solutions for commercial environments.',
      fullDesc:
        'Illustrative heavy-bay shelving and racking category designed around structured warehouse aisles, bulk SKU accessibility, and cleaner commercial stockroom layouts.',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=85',
      alt: 'Industrial storage racks lining a clean wholesale warehouse aisle',
      scopeLabel: 'Warehouse Racking Group',
      infoNotes: [
        'Listed in the Industrial Storage category.',
        'Illustrative entry; bay layouts and volume enquiries handled via team consultation.',
        'Supports organized multi-tier storage planning.',
      ],
      useCases: [
        'Wholesale distribution aisles and high-bay storage areas',
        'Large retail stockrooms and back-of-house organization',
        'Commercial trade supply depots',
      ],
    },
    {
      id: 'prod-05',
      num: '05',
      name: 'Commercial Hardware Supplies',
      category: 'hardware-tools',
      categoryLabel: 'Hardware & Tools',
      shortDesc: 'Hardware products for different trade and business requirements.',
      fullDesc:
        'Illustrative trade hardware category bringing together workshop essentials, maintenance tools, and utility items for dealers, contractors, and commercial buyers.',
      image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1000&q=85',
      alt: 'Organized commercial workshop hand tools and hardware supplies',
      scopeLabel: 'Trade Hardware Enquiry',
      infoNotes: [
        'Part of the Hardware & Tools wholesale collection.',
        'Illustrative B2B listing; category assortment discussed on enquiry.',
        'Tailored for retail hardware shelves and facility maintenance teams.',
      ],
      useCases: [
        'Independent hardware and trade supply stores',
        'Commercial facility upkeep and workshop toolkits',
        'Regional wholesale resellers expanding utility lines',
      ],
    },
    {
      id: 'prod-06',
      num: '06',
      name: 'Warehouse Handling Equipment',
      category: 'warehouse-supplies',
      categoryLabel: 'Warehouse Supplies',
      shortDesc: 'Equipment categories for warehouse and material handling needs.',
      fullDesc:
        'Illustrative material handling category tailored for loading dock flow, pallet movement, and day-to-day warehouse productivity across commercial operations.',
      image: 'https://images.unsplash.com/photo-1586528116493-a0253255523a?auto=format&fit=crop&w=1000&q=85',
      alt: 'Warehouse material handling aisles and freight pallet staging',
      scopeLabel: 'Operations Supply Line',
      infoNotes: [
        'Categorized under Warehouse Supplies.',
        'Illustrative overview entry; specific equipment requests reviewed by our desk.',
        'Built around practical dispatch and floor movement efficiency.',
      ],
      useCases: [
        'Receiving and dispatch bay coordination',
        'Regional wholesale depot operations',
        'Commercial warehouse team workflows',
      ],
    },
    {
      id: 'prod-07',
      num: '07',
      name: 'Bulk Carton Supplies',
      category: 'packaging-supplies',
      categoryLabel: 'Packaging & Supplies',
      shortDesc: 'Wholesale carton solutions for regular business requirements.',
      fullDesc:
        'Illustrative bulk carton assortment focused on recurring high-volume fulfillment for retail chains, packers, and distribution networks seeking steady replenishment.',
      image: 'https://images.unsplash.com/photo-1513672494107-cd9d848a383e?auto=format&fit=crop&w=1000&q=85',
      alt: 'Bulk wholesale shipping cartons arranged for regional dispatch',
      scopeLabel: 'High-Volume Carton Line',
      infoNotes: [
        'Part of Packaging & Supplies.',
        'Illustrative B2B carton range for recurring wholesale planning.',
        'Supports multi-location dispatch consistency.',
      ],
      useCases: [
        'Scheduled monthly packaging replenishment',
        'Manufacturer and packer outbound shipping lines',
        'Multi-branch retail distribution setups',
      ],
    },
    {
      id: 'prod-08',
      num: '08',
      name: 'General Commercial Supplies',
      category: 'commercial-essentials',
      categoryLabel: 'Commercial Essentials',
      shortDesc: 'A selection of essential supplies for business operations.',
      fullDesc:
        'Illustrative everyday commercial essentials covering operational staples, back-office replenishment packs, and general wholesale goods suited for multi-department buyers.',
      image: 'https://images.unsplash.com/photo-1774878488255-5fc29c9edfcb?auto=format&fit=crop&w=1000&q=85',
      alt: 'Commercial essentials and organized office and storefront supplies',
      scopeLabel: 'General Commercial Pack',
      infoNotes: [
        'Filed under Commercial Essentials & General Wholesale Products.',
        'Illustrative entry customizable to exact buyer assortments.',
        'Streamlines consolidated multi-item enquiries.',
      ],
      useCases: [
        'Corporate workplaces and commercial storefronts',
        'Multi-category wholesale resellers',
        'Growing businesses bundling everyday operational supplies',
      ],
    },
  ];

  const SHOWCASE = [
    {
      tag: '01 · INDUSTRIAL STORAGE',
      title: 'Industrial Storage & Containers',
      desc: 'Structured bulk storage containers and commercial warehouse systems engineered for organized facility holding and dispatch readiness.',
      image: 'assets/images/prod-storage.png',
      alt: 'Isometric industrial storage containers and wholesale crates',
      category: 'industrial-storage',
    },
    {
      tag: '02 · PACKAGING & SUPPLIES',
      title: 'Packaging Cartons & Pallet Loads',
      desc: 'Dependable corrugated boxes, palletized bulk cartons, and transit-ready wrapping materials for continuous B2B shipping cycles.',
      image: 'assets/images/prod-packaging.png',
      alt: 'Wholesale corrugated cardboard cartons stacked on a distribution pallet',
      category: 'packaging-supplies',
    },
    {
      tag: '03 · HARDWARE & TOOLS',
      title: 'Hardware & Trade Equipment',
      desc: 'Workshop utilities, commercial maintenance tools, and durable hardware lines ready for retail shelves and trade buyers.',
      image: 'assets/images/prod-hardware.png',
      alt: 'Heavy-duty wholesale hardware tools and utility containers',
      category: 'hardware-tools',
    },
    {
      tag: '04 · COMMERCIAL ESSENTIALS',
      title: 'Commercial & Retail Essentials',
      desc: 'Curated operational packs and general wholesale lines helping retailers and corporate teams streamline consolidated procurement.',
      image: 'assets/images/prod-commercial.png',
      alt: 'Assorted commercial supply boxes and business consumables',
      category: 'commercial-essentials',
    },
  ];

  // Expose editable dataset cleanly for future CMS/inventory expansion
  window.TRADEAXIS_CATALOGUE_DATA = {
    categories: CATEGORIES,
    products: PRODUCTS,
    showcase: SHOWCASE,
  };

  let state = {
    category: 'all',
    search: '',
    sort: 'default',
  };

  function buildQuoteUrl(productName, categoryLabel) {
    const params = new URLSearchParams();
    if (productName) params.set('product', productName);
    if (categoryLabel) params.set('category', categoryLabel);
    return `contact.html?${params.toString()}`;
  }

  function saveQuotePrefill(productName, categoryLabel) {
    try {
      sessionStorage.setItem(
        'ta_quote_prefill',
        JSON.stringify({ product: productName, category: categoryLabel, timestamp: Date.now() })
      );
    } catch (_) {
      // Ignore storage failures safely
    }
  }

  function renderCategoryStrip() {
    const strip = document.getElementById('taCatNavStrip');
    if (!strip) return;

    strip.innerHTML = CATEGORIES.map((cat) => {
      const activeClass = state.category === cat.id ? ' is-active' : '';
      return `
        <button type="button" class="ta-cat-tile${activeClass}" data-cat-btn="${cat.id}" aria-pressed="${state.category === cat.id}">
          <img src="${cat.image}" alt="${cat.name}" class="ta-cat-tile-bg" loading="lazy">
          <div class="ta-cat-tile-scrim" aria-hidden="true"></div>
          <div class="ta-cat-tile-top">
            <span class="ta-cat-tile-icon" aria-hidden="true">${cat.svg}</span>
            <span class="ta-cat-tile-num">${cat.num}</span>
          </div>
          <div class="ta-cat-tile-body">
            <div class="ta-cat-tile-name">${cat.name}</div>
            <div class="ta-cat-tile-hint">${cat.hint}</div>
          </div>
          <span class="ta-cat-tile-bar" aria-hidden="true"></span>
        </button>
      `;
    }).join('');

    strip.querySelectorAll('[data-cat-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const catId = btn.getAttribute('data-cat-btn') || 'all';
        selectCategory(catId, true);
      });
    });
  }

  function syncCategoryTiles() {
    document.querySelectorAll('[data-cat-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-cat-btn') === state.category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function selectCategory(catId, shouldScroll) {
    state.category = catId || 'all';
    const filterSelect = document.getElementById('catFilterSelect');
    if (filterSelect) {
      filterSelect.value = state.category;
    }
    syncCategoryTiles();
    renderProductGrid();

    if (shouldScroll) {
      const target = document.getElementById('catalogue-browse');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch =
        state.category === 'all' ||
        state.category === 'general-wholesale' ||
        p.category === state.category;

      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);

      return catMatch && textMatch;
    });

    if (state.sort === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'za') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }

  function renderProductGrid() {
    const grid = document.getElementById('catProductGrid');
    const emptyEl = document.getElementById('catEmptyState');
    const countEl = document.getElementById('catResultsCount');
    const badgeEl = document.getElementById('catActiveFilterBadge');
    if (!grid) return;

    const list = getFilteredProducts();

    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} illustrative product categories`;
    }

    if (badgeEl) {
      const activeCat = CATEGORIES.find((c) => c.id === state.category);
      const labelParts = [];
      if (activeCat && state.category !== 'all') labelParts.push(activeCat.name);
      if (state.search.trim()) labelParts.push(`"${state.search.trim()}"`);
      badgeEl.textContent = labelParts.length ? labelParts.join(' · ') : 'All Categories';
    }

    if (!list.length) {
      grid.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('d-none');
      return;
    }

    if (emptyEl) emptyEl.classList.add('d-none');

    grid.innerHTML = list
      .map((item) => {
        const quoteHref = buildQuoteUrl(item.name, item.categoryLabel);
        return `
          <div class="col-12 col-sm-6 col-lg-4 col-xl-3">
            <article class="ta-prod-card">
              <div class="ta-prod-media">
                <img src="${item.image}" alt="${item.alt}" loading="lazy">
                <span class="ta-prod-num">${item.num}</span>
                <span class="ta-prod-cat-tag">${item.categoryLabel}</span>
              </div>
              <div class="ta-prod-body">
                <h3 class="ta-prod-title">${item.name}</h3>
                <p class="ta-prod-desc">${item.shortDesc}</p>
                <span class="ta-prod-note">
                  <i class="bi bi-layers" aria-hidden="true"></i>
                  <span>${item.scopeLabel}</span>
                </span>
                <div class="ta-prod-actions">
                  <button type="button" class="ta-prod-btn-view" data-view-id="${item.id}">
                    <i class="bi bi-eye" aria-hidden="true"></i>
                    <span>View Details</span>
                  </button>
                  <a href="${quoteHref}" class="ta-prod-btn-quote" data-quote-product="${item.name}" data-quote-category="${item.categoryLabel}">
                    <span>Request Bulk Quote</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-view-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDetailPanel(btn.getAttribute('data-view-id'));
      });
    });

    grid.querySelectorAll('[data-quote-product]').forEach((link) => {
      link.addEventListener('click', () => {
        saveQuotePrefill(
          link.getAttribute('data-quote-product'),
          link.getAttribute('data-quote-category')
        );
      });
    });
  }

  function clearAllFilters() {
    state = { category: 'all', search: '', sort: 'default' };
    const searchInput = document.getElementById('catSearchInput');
    const filterSelect = document.getElementById('catFilterSelect');
    const sortSelect = document.getElementById('catSortSelect');
    if (searchInput) searchInput.value = '';
    if (filterSelect) filterSelect.value = 'all';
    if (sortSelect) sortSelect.value = 'default';
    syncCategoryTiles();
    renderProductGrid();
  }

  function initToolbar() {
    const searchInput = document.getElementById('catSearchInput');
    const filterSelect = document.getElementById('catFilterSelect');
    const sortSelect = document.getElementById('catSortSelect');
    const clearBtn = document.getElementById('catClearBtn');
    const emptyClearBtn = document.getElementById('catEmptyClearBtn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderProductGrid();
      });
    }

    if (filterSelect) {
      filterSelect.addEventListener('change', (e) => {
        state.category = e.target.value;
        syncCategoryTiles();
        renderProductGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        renderProductGrid();
      });
    }

    if (clearBtn) clearBtn.addEventListener('click', clearAllFilters);
    if (emptyClearBtn) emptyClearBtn.addEventListener('click', clearAllFilters);

    document.querySelectorAll('[data-collection-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetCat = btn.getAttribute('data-collection-cat') || 'all';
        selectCategory(targetCat, true);
      });
    });
  }

  // Slide-in Product Detail Drawer
  let lastTriggerEl = null;

  function openDetailPanel(productId) {
    const item = PRODUCTS.find((p) => p.id === productId);
    const panel = document.getElementById('taProductDetailPanel');
    const backdrop = document.getElementById('taDetailBackdrop');
    if (!item || !panel || !backdrop) return;

    lastTriggerEl = document.activeElement;

    const imgEl = document.getElementById('taDetailImg');
    const catEl = document.getElementById('taDetailCat');
    const nameEl = document.getElementById('taDetailName');
    const descEl = document.getElementById('taDetailDesc');
    const infoList = document.getElementById('taDetailInfoList');
    const useList = document.getElementById('taDetailUseList');
    const quoteBtn = document.getElementById('taDetailQuoteBtn');

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
    }
    if (catEl) catEl.textContent = item.categoryLabel;
    if (nameEl) nameEl.textContent = item.name;
    if (descEl) descEl.textContent = item.fullDesc;

    if (infoList) {
      infoList.innerHTML = item.infoNotes
        .map((n) => `<li><i class="bi bi-info-circle" aria-hidden="true"></i><span>${n}</span></li>`)
        .join('');
    }

    if (useList) {
      useList.innerHTML = item.useCases
        .map((u) => `<li><i class="bi bi-check2-circle" aria-hidden="true"></i><span>${u}</span></li>`)
        .join('');
    }

    if (quoteBtn) {
      quoteBtn.href = buildQuoteUrl(item.name, item.categoryLabel);
      quoteBtn.onclick = () => saveQuotePrefill(item.name, item.categoryLabel);
    }

    backdrop.classList.add('is-open');
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('taDetailCloseBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeDetailPanel() {
    const panel = document.getElementById('taProductDetailPanel');
    const backdrop = document.getElementById('taDetailBackdrop');
    if (!panel || !backdrop) return;
    backdrop.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function initDetailDrawer() {
    const closeBtn = document.getElementById('taDetailCloseBtn');
    const backdrop = document.getElementById('taDetailBackdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeDetailPanel);
    if (backdrop) backdrop.addEventListener('click', closeDetailPanel);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDetailPanel();
    });
  }

  // Animated Exhibition Showcase Carousel
  function initExhibitionCarousel() {
    const section = document.getElementById('taExhibSection');
    const stage = document.getElementById('taExhibStage');
    const dotsWrap = document.getElementById('taExhibDots');
    const card = document.getElementById('taExhibCard');
    const tagEl = document.getElementById('taExhibTag');
    const titleEl = document.getElementById('taExhibTitle');
    const descEl = document.getElementById('taExhibDesc');
    const ctaBtn = document.getElementById('taExhibCta');
    const prevBtn = document.getElementById('taExhibPrev');
    const nextBtn = document.getElementById('taExhibNext');

    if (!section || !stage || !SHOWCASE.length) return;

    const pedestal = stage.querySelector('.ta-exhib-pedestal');
    const itemsHtml = SHOWCASE.map(
      (s, i) => `
      <div class="ta-exhib-item" data-exhib-idx="${i}">
        <img src="${s.image}" alt="${s.alt}" loading="lazy">
      </div>`
    ).join('');

    if (pedestal) {
      pedestal.insertAdjacentHTML('afterend', itemsHtml);
    } else {
      stage.insertAdjacentHTML('beforeend', itemsHtml);
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = SHOWCASE.map(
        (_, i) => `<button type="button" class="ta-exhib-dot${i === 0 ? ' active' : ''}" data-exhib-dot="${i}" aria-label="Show showcase item ${i + 1}"></button>`
      ).join('');
    }

    const itemEls = Array.from(stage.querySelectorAll('[data-exhib-idx]'));
    const dotEls = Array.from(dotsWrap ? dotsWrap.querySelectorAll('[data-exhib-dot]') : []);
    let activeIdx = 0;
    let timer = null;
    let resumeTimer = null;
    let isHovered = false;
    let isInView = false;
    const total = SHOWCASE.length;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updatePositions(idx) {
      const prevIdx = (idx - 1 + total) % total;
      const nextIdx = (idx + 1) % total;

      itemEls.forEach((el, i) => {
        el.classList.remove('is-center', 'is-prev', 'is-next', 'is-off');
        if (i === idx) el.classList.add('is-center');
        else if (i === prevIdx) el.classList.add('is-prev');
        else if (i === nextIdx) el.classList.add('is-next');
        else el.classList.add('is-off');
      });

      dotEls.forEach((d, i) => d.classList.toggle('active', i === idx));
    }

    function updateText(idx) {
      const data = SHOWCASE[idx];
      if (!data) return;
      if (card) card.classList.add('is-fading');
      setTimeout(() => {
        if (tagEl) tagEl.textContent = data.tag;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (ctaBtn) ctaBtn.setAttribute('data-exhib-cat', data.category);
        if (card) card.classList.remove('is-fading');
      }, reduced ? 0 : 180);
    }

    function goTo(idx) {
      activeIdx = (idx + total) % total;
      updatePositions(activeIdx);
      updateText(activeIdx);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      if (reduced || !isInView || isHovered || timer) return;
      timer = setInterval(() => goTo(activeIdx + 1), 3600);
    }

    function pauseBriefly() {
      stopAuto();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(startAuto, 4800);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(activeIdx - 1);
        pauseBriefly();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(activeIdx + 1);
        pauseBriefly();
      });
    }

    dotEls.forEach((d, i) => {
      d.addEventListener('click', () => {
        goTo(i);
        pauseBriefly();
      });
    });

    itemEls.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (i !== activeIdx) {
          goTo(i);
          pauseBriefly();
        }
      });
    });

    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        const cat = ctaBtn.getAttribute('data-exhib-cat') || 'all';
        selectCategory(cat, true);
      });
    }

    stage.addEventListener('mouseenter', () => {
      isHovered = true;
      stopAuto();
    });
    stage.addEventListener('mouseleave', () => {
      isHovered = false;
      startAuto();
    });

    updatePositions(0);

    if (!reduced && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isInView = entry.isIntersecting;
            if (isInView) startAuto();
            else stopAuto();
          });
        },
        { threshold: 0.2 }
      );
      obs.observe(section);
    }
  }

  function initCatalogueParallax() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 992) return;

    const zones = document.querySelectorAll('.ta-cat-hero, .ta-cat-bulk-banner');
    zones.forEach((zone) => {
      const els = zone.querySelectorAll('[data-cat-parallax]');
      if (!els.length) return;

      let rafId = null;
      zone.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = zone.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          els.forEach((el) => {
            const depth = parseFloat(el.getAttribute('data-cat-parallax') || '12');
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

  document.addEventListener('DOMContentLoaded', () => {
    renderCategoryStrip();
    initToolbar();
    renderProductGrid();
    initDetailDrawer();
    initExhibitionCarousel();
    initCatalogueParallax();
  });
})();

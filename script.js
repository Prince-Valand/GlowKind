(() => {
  "use strict";

  const products = Array.isArray(window.GLOWKIND_PRODUCTS)
    ? window.GLOWKIND_PRODUCTS
    : [];

  // DOM Elements
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const categoryFiltersEl = document.getElementById("category-filters");
  const resultsSummaryEl = document.getElementById("results-summary");
  const productGridEl = document.getElementById("product-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const modalOverlay = document.getElementById("product-modal");
  const modalDialog = document.getElementById("modal-dialog");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  const yearEl = document.getElementById("current-year");

  // Application State
  let activeCategory = "All";
  let searchQuery = "";
  let lastFocusedTrigger = null;

  // Format price in Indian Rupees (INR)
  function formatPriceINR(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  }

  // Escape HTML to keep dynamic rendering safe
  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value ?? "");
    return div.innerHTML;
  }

  // Apply per-product accent variables to an element
  function applyProductAccent(el, product) {
    el.style.setProperty("--accent", product.accentColor || "#FF7B6B");
    el.style.setProperty("--accent-soft", product.accentSoft || "#FFE8E4");
    el.style.setProperty("--accent-text", product.accentText || "#9A3412");
  }

  // Sticky Header Shadow on Scroll
  function handleScrollHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  }

  // Mobile Menu Toggle
  function setupMobileNav() {
    if (!navToggle || !navLinks) return;

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Fade-In Observer
  const fadeObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
        )
      : null;

  function observeFadeElements(root = document) {
    const elements = root.querySelectorAll(".fade-in:not(.is-visible)");
    elements.forEach((el) => {
      if (fadeObserver) {
        fadeObserver.observe(el);
      } else {
        el.classList.add("is-visible");
      }
    });
  }

  // Build Category Filter Buttons from product data
  function renderCategoryFilters() {
    if (!categoryFiltersEl) return;

    const categories = [
      "All",
      ...new Set(products.map((product) => product.category).filter(Boolean))
    ];

    categoryFiltersEl.innerHTML = "";

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${category === activeCategory ? " active" : ""}`;
      btn.textContent = category;
      btn.setAttribute("aria-pressed", String(category === activeCategory));

      btn.addEventListener("click", () => {
        activeCategory = category;
        updateFilterButtonStates();
        renderProducts();
      });

      categoryFiltersEl.appendChild(btn);
    });
  }

  function updateFilterButtonStates() {
    if (!categoryFiltersEl) return;
    categoryFiltersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      const isActive = btn.textContent === activeCategory;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  // Filter products by active category and search query
  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const searchableText = [
        product.name,
        product.category,
        product.shortDescription,
        product.fullDescription,
        product.skinType,
        product.size,
        ...(product.ingredients || [])
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }

  // Render Product Cards Grid
  function renderProducts() {
    if (!productGridEl || !emptyStateEl || !resultsSummaryEl) return;

    const filtered = getFilteredProducts();
    productGridEl.innerHTML = "";

    if (filtered.length === 0) {
      emptyStateEl.hidden = false;
      resultsSummaryEl.textContent = "Showing 0 products";
      return;
    }

    emptyStateEl.hidden = true;
    const totalLabel = filtered.length === 1 ? "product" : "products";
    resultsSummaryEl.textContent = `Showing ${filtered.length} ${totalLabel}`;

    filtered.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card fade-in";
      applyProductAccent(card, product);

      const stockClass = product.inStock ? "in-stock" : "out-of-stock";
      const stockLabel = product.inStock ? "In Stock" : "Out of Stock";

      card.innerHTML = `
        <div class="product-image-wrap">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.imageAlt || product.name)}"
            loading="lazy"
          />
          <span class="stock-badge ${stockClass}">${stockLabel}</span>
        </div>

        <div class="product-body">
          <div class="product-meta-row">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <span class="product-size">${escapeHtml(product.size)}</span>
          </div>

          <h3 class="product-name">${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.shortDescription)}</p>

          <div class="product-footer">
            <span class="product-price">${formatPriceINR(product.price)}</span>
            <button
              type="button"
              class="btn-details"
              data-product-id="${escapeHtml(product.id)}"
            >
              View Details
            </button>
          </div>
        </div>
      `;

      const detailsBtn = card.querySelector(".btn-details");
      detailsBtn.addEventListener("click", () => openProductModal(product.id, detailsBtn));

      productGridEl.appendChild(card);
    });

    observeFadeElements(productGridEl);
  }

  // Open Product Details Modal
  function openProductModal(productId, triggerEl) {
    const product = products.find((item) => item.id === productId);
    if (!product || !modalOverlay || !modalDialog || !modalBody) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    applyProductAccent(modalDialog, product);

    const stockClass = product.inStock ? "in-stock" : "out-of-stock";
    const stockLabel = product.inStock ? "In Stock" : "Out of Stock";
    const ingredientTags = (product.ingredients || [])
      .map((ingredient) => `<span class="ingredient-tag">${escapeHtml(ingredient)}</span>`)
      .join("");

    modalBody.innerHTML = `
      <div class="modal-content-grid">
        <div class="modal-image-panel">
          <img
            src="${escapeHtml(product.image)}"
            alt="${escapeHtml(product.imageAlt || product.name)}"
          />
        </div>

        <div class="modal-info-panel">
          <div class="modal-badges">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <span class="modal-stock-inline ${stockClass}">${stockLabel}</span>
          </div>

          <h2 id="modal-title" class="modal-title">${escapeHtml(product.name)}</h2>

          <div class="modal-price-row">
            <span class="modal-price">${formatPriceINR(product.price)}</span>
            <span class="modal-size">Net weight / volume: ${escapeHtml(product.size)}</span>
          </div>

          <p class="modal-description">${escapeHtml(product.fullDescription)}</p>

          <div class="modal-detail-block">
            <div class="modal-detail-label">Key Ingredients</div>
            <div class="ingredient-list">${ingredientTags}</div>
          </div>

          <div class="modal-detail-block">
            <div class="modal-detail-label">How to Use</div>
            <p class="modal-detail-text">${escapeHtml(product.howToUse)}</p>
          </div>

          <div class="modal-detail-block">
            <div class="modal-detail-label">Suitable Skin Type</div>
            <p class="modal-detail-text">${escapeHtml(product.skinType)}</p>
          </div>
        </div>
      </div>
    `;

    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  // Close Product Details Modal
  function closeProductModal() {
    if (!modalOverlay || modalOverlay.hidden) return;
    modalOverlay.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  function setupModalEvents() {
    modalCloseBtn?.addEventListener("click", closeProductModal);

    modalOverlay?.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        closeProductModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeProductModal();
        if (navLinks?.classList.contains("open")) {
          navLinks.classList.remove("open");
          navToggle?.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  // Search & Reset Controls
  function setupSearchControls() {
    if (!searchInput || !clearSearchBtn || !resetFiltersBtn) return;

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      clearSearchBtn.hidden = searchQuery.length === 0;
      renderProducts();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderProducts();
    });

    resetFiltersBtn.addEventListener("click", () => {
      searchQuery = "";
      activeCategory = "All";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      updateFilterButtonStates();
      renderProducts();
    });
  }

  // Initialize Page
  function init() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    handleScrollHeader();
    window.addEventListener("scroll", handleScrollHeader, { passive: true });

    setupMobileNav();
    setupModalEvents();
    setupSearchControls();

    renderCategoryFilters();
    renderProducts();
    observeFadeElements();
  }

  init();
})();

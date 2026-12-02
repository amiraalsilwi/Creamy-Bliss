/* ==========================================================================
   CREAMY BLISS — Editorial Storefront, Quick View, Flavor Atmosphere
   & The Bliss Treat Promotional Experience (Vanilla JavaScript ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Flavor Color Palette & Structured Product Catalog (31 Exact Assets)
     ------------------------------------------------------------------------ */
  const FLAVOR_THEMES = {
    strawberry: {
      label: 'Strawberry',
      accent: '#D8A4A7',
      glow: 'rgba(216, 164, 167, 0.42)',
      wash: 'rgba(216, 164, 167, 0.24)',
      surface: 'rgba(248, 232, 232, 0.92)'
    },
    berry: {
      label: 'Berry',
      accent: '#9A6D88',
      glow: 'rgba(154, 109, 136, 0.38)',
      wash: 'rgba(154, 109, 136, 0.22)',
      surface: 'rgba(242, 230, 237, 0.92)'
    },
    mango: {
      label: 'Mango',
      accent: '#DF9A42',
      glow: 'rgba(223, 154, 66, 0.40)',
      wash: 'rgba(223, 154, 66, 0.22)',
      surface: 'rgba(250, 237, 218, 0.92)'
    },
    peach: {
      label: 'Peach',
      accent: '#D88B68',
      glow: 'rgba(216, 139, 104, 0.40)',
      wash: 'rgba(216, 139, 104, 0.22)',
      surface: 'rgba(249, 234, 224, 0.92)'
    },
    pistachio: {
      label: 'Pistachio',
      accent: '#A6B58A',
      glow: 'rgba(166, 181, 138, 0.42)',
      wash: 'rgba(166, 181, 138, 0.24)',
      surface: 'rgba(239, 242, 229, 0.92)'
    },
    vanilla: {
      label: 'Vanilla',
      accent: '#D6C2A3',
      glow: 'rgba(214, 194, 163, 0.46)',
      wash: 'rgba(232, 216, 195, 0.34)',
      surface: 'rgba(249, 243, 232, 0.94)'
    },
    chocolate: {
      label: 'Chocolate',
      accent: '#654332',
      glow: 'rgba(101, 67, 50, 0.34)',
      wash: 'rgba(101, 67, 50, 0.16)',
      surface: 'rgba(238, 225, 213, 0.92)'
    },
    hazelnut: {
      label: 'Hazelnut',
      accent: '#B79B6C',
      glow: 'rgba(183, 155, 108, 0.40)',
      wash: 'rgba(183, 155, 108, 0.22)',
      surface: 'rgba(244, 234, 218, 0.92)'
    }
  };

  const CATEGORIES = [
    'Classic Scoops',
    'Waffle Cones',
    'Signature Sundaes',
    'Ice Cream Sandwiches',
    'Frozen Pops',
    'Take Home Tubs',
    'Brownie & Ice Cream'
  ];

  const PRODUCTS = [
    // Classic Scoops (7)
    {
      id: 'scoop-hazelnut',
      name: 'Hazelnut Scoop',
      category: 'Classic Scoops',
      price: 5.00,
      image: 'images/ScoopHazelnut.png',
      description: 'Slow-roasted Piedmont hazelnuts folded into velvety sweet cream.',
      tastingNote: 'Toasted praline warmth · Silky dairy finish · Hand-churned daily',
      flavor: 'hazelnut',
      featured: true
    },
    {
      id: 'scoop-peach',
      name: 'Peach Scoop',
      category: 'Classic Scoops',
      price: 4.75,
      image: 'images/ScoopPeach.png',
      description: 'Sun-ripened orchard peaches with a delicate honeyed finish.',
      tastingNote: 'Ripe stone fruit · Soft floral aroma · Velvety sweet cream',
      flavor: 'peach'
    },
    {
      id: 'scoop-berry',
      name: 'Berry Scoop',
      category: 'Classic Scoops',
      price: 4.75,
      image: 'images/ScoopBerry.png',
      description: 'Wild blackberries and blueberries swirled into fresh dairy cream.',
      tastingNote: 'Tangy woodland berries · Deep fruit ribbon · Balanced sweetness',
      flavor: 'berry'
    },
    {
      id: 'scoop-strawberry',
      name: 'Strawberry Scoop',
      category: 'Classic Scoops',
      price: 4.75,
      image: 'images/ScoopStrawberry.png',
      description: 'Fresh strawberry notes, silky cream, and a bright summer finish.',
      tastingNote: 'Sun-ripened berries · Satin texture · Crisp berry lift',
      flavor: 'strawberry'
    },
    {
      id: 'scoop-mango',
      name: 'Mango Scoop',
      category: 'Classic Scoops',
      price: 4.50,
      image: 'images/ScoopMango.png',
      description: 'Golden Alphonso mango blended for pure, sunlit tropical richness.',
      tastingNote: 'Alphonso nectar · Warm golden brightness · Smooth melt',
      flavor: 'mango'
    },
    {
      id: 'scoop-vanilla',
      name: 'Vanilla Scoop',
      category: 'Classic Scoops',
      price: 4.50,
      image: 'images/ScoopVanilla.png',
      description: 'Fragrant Madagascar vanilla bean steeped slowly in rich cream.',
      tastingNote: 'Whole vanilla pods · Warm custard notes · Timeless purity',
      flavor: 'vanilla'
    },
    {
      id: 'scoop-chocolate',
      name: 'Chocolate Scoop',
      category: 'Classic Scoops',
      price: 4.75,
      image: 'images/Scoopchocolate.png',
      description: 'Deep single-origin dark cocoa churned to a lush, lingering finish.',
      tastingNote: 'Single-origin dark cacao · Velvety body · Rich cocoa depth',
      flavor: 'chocolate'
    },

    // Waffle Cones (7)
    {
      id: 'cone-hazelnut',
      name: 'Hazelnut Cone',
      category: 'Waffle Cones',
      price: 4.75,
      image: 'images/WaffleConeshaz.png',
      description: 'Roasted hazelnut cream crowned in a crisp, hand-rolled waffle cone.',
      tastingNote: 'Warm caramelized waffle · Praline cream · Delicate crunch',
      flavor: 'hazelnut',
      featured: true
    },
    {
      id: 'cone-pistachio',
      name: 'Pistachio Cone',
      category: 'Waffle Cones',
      price: 4.50,
      image: 'images/WaffleConesPea.png',
      description: 'Toasted green pistachio cream nestled inside a golden toasted wafer.',
      tastingNote: 'Roasted pistachio · Gentle savory balance · Crisp cone',
      flavor: 'pistachio'
    },
    {
      id: 'cone-berry',
      name: 'Berry Cone',
      category: 'Waffle Cones',
      price: 4.50,
      image: 'images/WaffleConesBerr.png',
      description: 'Bright forest berry scoop balanced by caramelized pastry crunch.',
      tastingNote: 'Woodland berry · Crisp sugar waffle · Refreshing tang',
      flavor: 'berry'
    },
    {
      id: 'cone-strawberry',
      name: 'Strawberry Cone',
      category: 'Waffle Cones',
      price: 4.25,
      image: 'images/WaffleConesStr.png',
      description: 'Sweet strawberry cream paired with a freshly baked vanilla waffle.',
      tastingNote: 'Garden strawberry · Buttery waffle · Light & crisp',
      flavor: 'strawberry'
    },
    {
      id: 'cone-mango',
      name: 'Mango Cone',
      category: 'Waffle Cones',
      price: 4.25,
      image: 'images/WaffleConesMan.png',
      description: 'Ripe golden mango scoop over crisp, delicately toasted waffle pastry.',
      tastingNote: 'Tropical mango · Toasted pastry · Bright contrast',
      flavor: 'mango'
    },
    {
      id: 'cone-vanilla',
      name: 'Vanilla Cone',
      category: 'Waffle Cones',
      price: 4.50,
      image: 'images/WaffleConesVan.png',
      description: 'Madagascar vanilla bean cream meeting warm amber waffle crispness.',
      tastingNote: 'Whole vanilla bean · Caramelized batter · Classic favorite',
      flavor: 'vanilla'
    },
    {
      id: 'cone-chocolate',
      name: 'Chocolate Cone',
      category: 'Waffle Cones',
      price: 4.25,
      image: 'images/WaffleConesChoc.png',
      description: 'Velvety dark chocolate scoop tucked into a rich golden cone.',
      tastingNote: 'Deep dark cocoa · Crisp waffle shell · Smooth melt',
      flavor: 'chocolate'
    },

    // Signature Sundaes (3)
    {
      id: 'sundae-chocolate',
      name: 'Chocolate Sundae',
      category: 'Signature Sundaes',
      price: 6.50,
      image: 'images/SundaesChocolate.png',
      description: 'Silky cream drenched in warm dark chocolate sauce, fudge ribbons, and cocoa crunch.',
      tastingNote: 'Warm dark chocolate pour · Velvet cream · Layered indulgence',
      flavor: 'chocolate',
      featured: true
    },
    {
      id: 'sundae-mango',
      name: 'Mango Sundae',
      category: 'Signature Sundaes',
      price: 6.25,
      image: 'images/SundaesMango.png',
      description: 'Velvety mango ice cream layered with bright mango coulis and whipped cream.',
      tastingNote: 'Alphonso coulis · Silky swirl · Sunlit indulgence',
      flavor: 'mango'
    },
    {
      id: 'sundae-strawberry',
      name: 'Strawberry Sundae',
      category: 'Signature Sundaes',
      price: 6.25,
      image: 'images/SundaesStrawberry.png',
      description: 'Fresh berry compote, strawberry cream, and delicate Chantilly swirls.',
      tastingNote: 'Macerated strawberries · Whipped cream · Summer layers',
      flavor: 'strawberry'
    },

    // Ice Cream Sandwiches (3)
    {
      id: 'sandwich-strawberry',
      name: 'Strawberry Sandwich',
      category: 'Ice Cream Sandwiches',
      price: 5.00,
      image: 'images/SandwichesStrawberry.png',
      description: 'Tender bakery biscuits embracing a generous slab of silky strawberry cream.',
      tastingNote: 'Soft butter biscuit · Berry cream · Hand-pressed',
      flavor: 'strawberry'
    },
    {
      id: 'sandwich-hazelnut',
      name: 'Hazelnut Sandwich',
      category: 'Ice Cream Sandwiches',
      price: 5.00,
      image: 'images/SandwichesHazelnut.png',
      description: 'Nutty praline ice cream pressed between two softly baked golden wafers.',
      tastingNote: 'Roasted hazelnut · Golden cookie · Balanced crunch',
      flavor: 'hazelnut'
    },
    {
      id: 'sandwich-chocolate',
      name: 'Chocolate Sandwich',
      category: 'Ice Cream Sandwiches',
      price: 5.25,
      image: 'images/SandwichesChocolate.png',
      description: 'Rich cocoa cookies layered around decadent dark chocolate ice cream.',
      tastingNote: 'Dutch cocoa biscuit · Fudge-smooth center · Deep roast',
      flavor: 'chocolate'
    },

    // Frozen Pops (3)
    {
      id: 'pop-hazelnut',
      name: 'Hazelnut Pop',
      category: 'Frozen Pops',
      price: 3.75,
      image: 'images/FrozenPopsHaz.png',
      description: 'Creamy roasted hazelnut on a stick, finished with a smooth praline glaze.',
      tastingNote: 'Silky hazelnut bar · Crisp glaze · Artisanal stick',
      flavor: 'hazelnut'
    },
    {
      id: 'pop-strawberry',
      name: 'Strawberry Pop',
      category: 'Frozen Pops',
      price: 3.50,
      image: 'images/FrozenPopsStr.png',
      description: 'Bright, refreshing strawberry cream crafted for sunny afternoons.',
      tastingNote: 'Real berry puree · Velvet freeze · Light sweetness',
      flavor: 'strawberry'
    },
    {
      id: 'pop-chocolate',
      name: 'Chocolate Pop',
      category: 'Frozen Pops',
      price: 3.50,
      image: 'images/FrozenPopsChoc.png',
      description: 'Silky cocoa gelato enrobed in a crisp, snappy dark chocolate shell.',
      tastingNote: 'Snappy cocoa coat · Creamy core · Pure chocolate',
      flavor: 'chocolate'
    },

    // Take Home Tubs (4)
    {
      id: 'tub-berry',
      name: 'Berry Tub',
      category: 'Take Home Tubs',
      price: 9.50,
      image: 'images/BerryTub.png',
      description: 'Full take-home tub bursting with dark woodland berries and sweet cream.',
      tastingNote: 'Shareable tub · Insulated pack · Real fruit ribbons',
      flavor: 'berry'
    },
    {
      id: 'tub-mango',
      name: 'Mango Tub',
      category: 'Take Home Tubs',
      price: 9.50,
      image: 'images/MangoTub.png',
      description: 'Generous shareable tub of luscious, sun-drenched mango ice cream.',
      tastingNote: 'Golden Alphonso · Velvet scoop · Family portion',
      flavor: 'mango'
    },
    {
      id: 'tub-strawberry',
      name: 'Strawberry Tub',
      category: 'Take Home Tubs',
      price: 9.50,
      image: 'images/StrawberryTub.png',
      description: 'Small-batch strawberry cream packed ready for evening gatherings.',
      tastingNote: 'Fresh strawberry swirl · Silky cream · Take-home size',
      flavor: 'strawberry'
    },
    {
      id: 'tub-chocolate',
      name: 'Chocolate Tub',
      category: 'Take Home Tubs',
      price: 10.50,
      image: 'images/ChocolateTub.png',
      description: 'Our deepest dark cocoa recipe crafted for true chocolate purists.',
      tastingNote: 'Single-origin cocoa · Dense texture · Signature tub',
      flavor: 'chocolate'
    },

    // Brownie & Ice Cream (4)
    {
      id: 'brownie-chocolate',
      name: 'Chocolate Brownie',
      category: 'Brownie & Ice Cream',
      price: 6.75,
      image: 'images/BrownieChocolate.png',
      description: 'Warm fudgy dark brownie crowned with slow-melting chocolate ice cream.',
      tastingNote: 'Warm fudge base · Cold dark scoop · Pure contrast',
      flavor: 'chocolate',
      featured: true
    },
    {
      id: 'brownie-strawberry',
      name: 'Strawberry Brownie',
      category: 'Brownie & Ice Cream',
      price: 6.75,
      image: 'images/BrownieStrawberry.png',
      description: 'Decadent cocoa brownie lifted by cool, fragrant strawberry cream.',
      tastingNote: 'Dark chocolate fudge · Bright berry lift · Silky melt',
      flavor: 'strawberry'
    },
    {
      id: 'brownie-hazelnut',
      name: 'Hazelnut Brownie',
      category: 'Brownie & Ice Cream',
      price: 7.00,
      image: 'images/BrownieHazelnut.png',
      description: 'Warm chocolate brownie paired with roasted hazelnut ice cream.',
      tastingNote: 'Roasted praline · Gooey brownie · Caramelized finish',
      flavor: 'hazelnut'
    },
    {
      id: 'brownie-vanilla',
      name: 'Vanilla Brownie',
      category: 'Brownie & Ice Cream',
      price: 6.75,
      image: 'images/BrownieVanilla.png',
      description: 'Classic warm fudge brownie contrasted with Madagascar vanilla bean.',
      tastingNote: 'Warm cocoa crumb · Cool vanilla bean · Timeless duo',
      flavor: 'vanilla'
    }
  ];

  const CART_STORAGE_KEY = 'creamyBlissCart_v2';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     2. Utility Helpers
     ------------------------------------------------------------------------ */
  const formatPrice = (amount) => `$${Number(amount).toFixed(2)}`;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const getByCategory = (category) => PRODUCTS.filter((item) => item.category === category);
  const getById = (id) => PRODUCTS.find((item) => item.id === id);
  const getFlavorTheme = (flavorKey) => FLAVOR_THEMES[flavorKey] || FLAVOR_THEMES.peach;

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function attachImageFallbacks(root = document) {
    root.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', () => {
        img.style.opacity = '0.25';
      });
    });
  }

  const getProductReview = (item) => {
    const map = {
      strawberry: { rating: '4.9', count: 142, quote: '"Bright natural strawberry with a silky cream finish."' },
      berry: { rating: '4.9', count: 118, quote: '"Deep forest berry swirl that feels rich yet refreshing."' },
      mango: { rating: '4.8', count: 96, quote: '"Sunlit golden mango sweetness in every smooth spoonful."' },
      peach: { rating: '4.9', count: 89, quote: '"Delicate orchard peach aroma with velvety dairy texture."' },
      pistachio: { rating: '4.9', count: 124, quote: '"Authentic roasted pistachio paired with crisp golden crunch."' },
      vanilla: { rating: '4.9', count: 164, quote: '"Warm Madagascar vanilla bean flavor—pure comfort."' },
      hazelnut: { rating: '5.0', count: 151, quote: '"Toasted Piedmont hazelnut depth that lingers beautifully."' },
      chocolate: { rating: '5.0', count: 178, quote: '"Lush dark cocoa richness without ever feeling heavy."' }
    };
    return map[item.flavor] || { rating: '4.9', count: 110, quote: '"Crafted with remarkable texture and balanced flavor."' };
  };

  /* ------------------------------------------------------------------------
     3. Unified Product Card Template Builder
     ------------------------------------------------------------------------ */
  function createProductCard(item, options = {}) {
    const {
      variantClass = '',
      revealClass = 'reveal-up',
      stagger = 0,
      badgeText = null,
      prefixContent = ''
    } = options;

    const theme = getFlavorTheme(item.flavor);
    const tagLabel = badgeText || theme.label;
    const review = getProductReview(item);

    return `
      <article
        class="cb-card ${variantClass} ${revealClass}"
        style="--flavor-accent: ${theme.accent}; --flavor-glow: ${theme.glow}; --flavor-wash: ${theme.wash}; --stagger: ${stagger};"
        data-quickview-id="${item.id}"
        tabindex="0"
        role="button"
        aria-label="Inspect ${escapeHtml(item.name)}"
      >
        <span class="cb-card__quick-pill" aria-hidden="true">Quick View</span>

        <div class="cb-card__stage">
          <img
            src="${item.image}"
            alt="${escapeHtml(item.name)}"
            class="cb-card__img"
            loading="lazy"
          >
        </div>

        <div class="cb-card__content">
          <div class="cb-card__meta-row">
            <span class="cb-card__flavor-tag">
              <span class="cb-card__flavor-dot" aria-hidden="true"></span>
              <span>${escapeHtml(tagLabel)}</span>
            </span>
            <span class="cb-card__rating" aria-label="Rated ${review.rating} out of 5">&#9733; ${review.rating} (${review.count})</span>
          </div>

          ${prefixContent}

          <div class="cb-card__top">
            <h3 class="cb-card__name">${escapeHtml(item.name)}</h3>
            <span class="cb-card__price">${formatPrice(item.price)}</span>
          </div>

          <p class="cb-card__desc">${escapeHtml(item.description)}</p>

          <div class="cb-card__tabs-wrap">
            <div class="cb-card__tabs" role="tablist" aria-label="${escapeHtml(item.name)} information">
              <button
                type="button"
                class="cb-card__tab is-active"
                data-card-tab="details"
                role="tab"
                aria-selected="true"
              >Details</button>
              <button
                type="button"
                class="cb-card__tab"
                data-card-tab="reviews"
                role="tab"
                aria-selected="false"
              >Reviews</button>
            </div>
            <div class="cb-card__panel" data-card-panel="details" role="tabpanel">
              ${escapeHtml(item.tastingNote)}
            </div>
            <div class="cb-card__panel" data-card-panel="reviews" role="tabpanel" hidden>
              <span class="cb-card__review-stars">&#9733; ${review.rating}</span>${escapeHtml(review.quote)}
            </div>
          </div>

          <div class="cb-card__footer">
            <div class="card-qty" aria-label="Quantity selector">
              <button type="button" class="card-qty__btn" data-card-qty="dec" aria-label="Decrease quantity">&minus;</button>
              <span class="card-qty__val" data-card-qty-val>1</span>
              <button type="button" class="card-qty__btn" data-card-qty="inc" aria-label="Increase quantity">+</button>
            </div>
            <button
              type="button"
              class="btn btn--primary btn--sm"
              data-add-id="${item.id}"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Shopping Cart (Supports Products + The Bliss Treat Free-Gift Bundles)
     ------------------------------------------------------------------------ */
  class ShoppingCart {
    constructor() {
      this.items = this.load();
      this.overlay = document.getElementById('cart-overlay');
      this.drawer = document.getElementById('cart-drawer');
      this.trigger = document.getElementById('cart-trigger');
      this.closeBtn = document.getElementById('cart-close');
      this.browseBtn = document.getElementById('cart-browse-btn');
      this.continueBtn = document.getElementById('cart-continue-btn');
      this.clearBtn = document.getElementById('cart-clear-btn');
      this.countBadge = document.getElementById('cart-count');
      this.itemsList = document.getElementById('cart-items');
      this.emptyState = document.getElementById('cart-empty');
      this.footer = document.getElementById('cart-drawer-footer');
      this.subtotalEl = document.getElementById('cart-subtotal');
      this.totalEl = document.getElementById('cart-total');
      this.toastViewBtn = document.getElementById('toast-view-bag');

      this.bindEvents();
      this.render();
    }

    load() {
      try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            typeof item.price === 'number' &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
      } catch {
        return [];
      }
    }

    save() {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
      } catch {
        // Ignore storage quota errors gracefully
      }
    }

    addItem(product, quantity = 1) {
      if (!product || !product.id) return;
      const qtyToAdd = Math.max(1, Math.min(20, Number(quantity) || 1));
      const existing = this.items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += qtyToAdd;
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          category: product.category || 'Artisanal Treat',
          price: Number(product.price),
          image: product.image || '',
          images: Array.isArray(product.images) ? product.images : null,
          bundleItems: Array.isArray(product.bundleItems) ? product.bundleItems : null,
          giftItem: product.giftItem || null,
          meta: product.meta || '',
          quantity: qtyToAdd
        });
      }
      this.save();
      this.render();
      this.bumpBadge();
      showToast(`${qtyToAdd > 1 ? `${qtyToAdd}× ` : ''}${product.name} added to bag`);
    }

    updateQuantity(id, delta) {
      const target = this.items.find((item) => item.id === id);
      if (!target) return;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        this.removeItem(id);
        return;
      }
      target.quantity = nextQty;
      this.save();
      this.render();
      this.bumpBadge();
    }

    removeItem(id) {
      this.items = this.items.filter((item) => item.id !== id);
      this.save();
      this.render();
    }

    clear() {
      this.items = [];
      this.save();
      this.render();
      showToast('Bag cleared');
    }

    getCount() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    getSubtotal() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    }

    bumpBadge() {
      if (!this.countBadge) return;
      this.countBadge.classList.remove('is-bumping');
      void this.countBadge.offsetWidth;
      this.countBadge.classList.add('is-bumping');
      setTimeout(() => this.countBadge.classList.remove('is-bumping'), 280);
    }

    open() {
      if (!this.drawer || !this.overlay) return;
      this.drawer.classList.add('is-open');
      this.overlay.classList.add('is-open');
      this.drawer.setAttribute('aria-hidden', 'false');
      this.overlay.setAttribute('aria-hidden', 'false');
      if (this.trigger) this.trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      if (this.closeBtn) this.closeBtn.focus();
    }

    close() {
      if (!this.drawer || !this.overlay) return;
      this.drawer.classList.remove('is-open');
      this.overlay.classList.remove('is-open');
      this.drawer.setAttribute('aria-hidden', 'true');
      this.overlay.setAttribute('aria-hidden', 'true');
      if (this.trigger) this.trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    }

    bindEvents() {
      if (this.trigger) this.trigger.addEventListener('click', () => this.open());
      if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
      if (this.overlay) this.overlay.addEventListener('click', () => this.close());
      if (this.browseBtn) this.browseBtn.addEventListener('click', () => this.close());
      if (this.continueBtn) this.continueBtn.addEventListener('click', () => this.close());
      if (this.clearBtn) this.clearBtn.addEventListener('click', () => this.clear());
      if (this.toastViewBtn) {
        this.toastViewBtn.addEventListener('click', () => this.open());
      }

      if (this.itemsList) {
        this.itemsList.addEventListener('click', (event) => {
          const btn = event.target.closest('button[data-action]');
          if (!btn) return;
          const id = btn.dataset.id;
          const action = btn.dataset.action;
          if (action === 'inc') this.updateQuantity(id, 1);
          if (action === 'dec') this.updateQuantity(id, -1);
          if (action === 'remove') this.removeItem(id);
        });
      }
    }

    render() {
      const totalCount = this.getCount();
      const subtotal = this.getSubtotal();

      if (this.countBadge) {
        this.countBadge.textContent = String(totalCount);
        this.countBadge.classList.toggle('is-empty', totalCount === 0);
      }

      if (!this.itemsList || !this.emptyState || !this.footer) return;

      if (this.items.length === 0) {
        this.emptyState.style.display = 'flex';
        this.itemsList.innerHTML = '';
        this.footer.style.display = 'none';
      } else {
        this.emptyState.style.display = 'none';
        this.footer.style.display = 'grid';
        this.itemsList.innerHTML = this.items
          .map((item) => {
            const mediaHtml = item.images
              ? `<div class="cart-item__bundle-thumbs">
                  ${item.images
                    .slice(0, 4)
                    .map((src) => `<img src="${escapeHtml(src)}" alt="" loading="lazy">`)
                    .join('')}
                </div>`
              : `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="cart-item__img" loading="lazy">`;

            let detailsHtml = `<span class="cart-item__meta">${escapeHtml(item.meta || item.category)} · ${formatPrice(item.price)}</span>`;
            if (item.bundleItems && item.giftItem) {
              detailsHtml = `
                <ul class="cart-item__bundle-list">
                  ${item.bundleItems
                    .map((b) => `<li>&bull; ${escapeHtml(b.name)} (${formatPrice(b.price)})</li>`)
                    .join('')}
                  <li class="cart-item__gift-line">
                    &#9733; Gift: ${escapeHtml(item.giftItem.name)}
                    <s>${formatPrice(item.giftItem.originalPrice)}</s> FREE
                  </li>
                </ul>
              `;
            }

            return `
              <li class="cart-item">
                <div class="cart-item__media">${mediaHtml}</div>
                <div class="cart-item__info">
                  <div class="cart-item__top">
                    <span class="cart-item__name">${escapeHtml(item.name)}</span>
                    <button
                      type="button"
                      class="cart-item__remove"
                      data-action="remove"
                      data-id="${escapeHtml(item.id)}"
                      aria-label="Remove ${escapeHtml(item.name)}"
                    >Remove</button>
                  </div>
                  ${detailsHtml}
                  <div class="cart-item__bottom">
                    <div class="qty-control" aria-label="Quantity controls">
                      <button
                        type="button"
                        class="qty-btn"
                        data-action="dec"
                        data-id="${escapeHtml(item.id)}"
                        aria-label="Decrease quantity"
                      >&minus;</button>
                      <span class="qty-value">${item.quantity}</span>
                      <button
                        type="button"
                        class="qty-btn"
                        data-action="inc"
                        data-id="${escapeHtml(item.id)}"
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                    <span class="cart-item__subtotal">${formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </li>
            `;
          })
          .join('');

        attachImageFallbacks(this.itemsList);
      }

      if (this.subtotalEl) this.subtotalEl.textContent = formatPrice(subtotal);
      if (this.totalEl) this.totalEl.textContent = formatPrice(subtotal);
    }
  }

  /* ------------------------------------------------------------------------
     5. Product Quick-View Modal
     ------------------------------------------------------------------------ */
  class QuickViewModal {
    constructor(cart) {
      this.cart = cart;
      this.modal = document.getElementById('quickview-modal');
      this.backdrop = document.getElementById('quickview-backdrop');
      this.dialog = document.getElementById('quickview-dialog');
      this.closeBtn = document.getElementById('quickview-close');
      this.imgEl = document.getElementById('quickview-img');
      this.categoryEl = document.getElementById('quickview-category');
      this.titleEl = document.getElementById('quickview-title');
      this.priceEl = document.getElementById('quickview-price');
      this.descEl = document.getElementById('quickview-desc');
      this.noteEl = document.getElementById('quickview-note');
      this.qtyDecBtn = document.getElementById('quickview-qty-dec');
      this.qtyIncBtn = document.getElementById('quickview-qty-inc');
      this.qtyValEl = document.getElementById('quickview-qty-val');
      this.addBtn = document.getElementById('quickview-add-btn');

      this.activeProduct = null;
      this.quantity = 1;
      this.lastTrigger = null;

      this.bindEvents();
    }

    open(productId, triggerEl = null) {
      const product = getById(productId);
      if (!product || !this.modal || !this.dialog) return;

      this.activeProduct = product;
      this.quantity = 1;
      this.lastTrigger = triggerEl;

      const theme = getFlavorTheme(product.flavor);
      this.dialog.style.setProperty('--modal-accent', theme.accent);
      this.dialog.style.setProperty('--modal-wash', theme.wash);

      if (this.imgEl) {
        this.imgEl.src = product.image;
        this.imgEl.alt = product.name;
      }
      if (this.categoryEl) this.categoryEl.textContent = `${product.category} · ${theme.label}`;
      if (this.titleEl) this.titleEl.textContent = product.name;
      if (this.priceEl) this.priceEl.textContent = formatPrice(product.price);
      if (this.descEl) this.descEl.textContent = product.description;
      if (this.noteEl) this.noteEl.textContent = product.tastingNote;
      if (this.qtyValEl) this.qtyValEl.textContent = '1';

      this.modal.classList.add('is-open');
      if (this.backdrop) this.backdrop.classList.add('is-open');
      this.modal.setAttribute('aria-hidden', 'false');
      if (this.backdrop) this.backdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');

      if (this.closeBtn) this.closeBtn.focus();
    }

    close() {
      if (!this.modal) return;
      this.modal.classList.remove('is-open');
      if (this.backdrop) this.backdrop.classList.remove('is-open');
      this.modal.setAttribute('aria-hidden', 'true');
      if (this.backdrop) this.backdrop.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
      if (this.lastTrigger && typeof this.lastTrigger.focus === 'function') {
        this.lastTrigger.focus();
      }
      this.activeProduct = null;
    }

    setQuantity(next) {
      this.quantity = Math.max(1, Math.min(20, next));
      if (this.qtyValEl) this.qtyValEl.textContent = String(this.quantity);
    }

    bindEvents() {
      if (this.closeBtn) this.closeBtn.addEventListener('click', () => this.close());
      if (this.backdrop) this.backdrop.addEventListener('click', () => this.close());

      if (this.modal) {
        this.modal.addEventListener('click', (event) => {
          if (event.target === this.modal) this.close();
        });
      }

      if (this.qtyDecBtn) {
        this.qtyDecBtn.addEventListener('click', () => this.setQuantity(this.quantity - 1));
      }
      if (this.qtyIncBtn) {
        this.qtyIncBtn.addEventListener('click', () => this.setQuantity(this.quantity + 1));
      }

      if (this.addBtn) {
        this.addBtn.addEventListener('click', () => {
          if (!this.activeProduct) return;
          this.cart.addItem(this.activeProduct, this.quantity);
          this.close();
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Collection Renderers (7 Distinct Editorial Compositions)
     ------------------------------------------------------------------------ */
  function renderAllCollections() {
    // 1. Classic Scoops
    const scoopsGrid = document.getElementById('classic-scoops-grid');
    if (scoopsGrid) {
      const scoops = getByCategory('Classic Scoops');
      scoopsGrid.innerHTML = scoops
        .map((item, idx) =>
          createProductCard(item, {
            variantClass: idx === 0 ? 'cb-card--hero-scoop' : '',
            badgeText: idx === 0 ? 'Signature Scoop' : null,
            stagger: idx % 3
          })
        )
        .join('');
      attachImageFallbacks(scoopsGrid);
    }

    // 2. Waffle Cones
    const coneSlot = document.getElementById('cone-featured-slot');
    const coneTrack = document.getElementById('cones-carousel-track');
    if (coneSlot && coneTrack) {
      const cones = getByCategory('Waffle Cones');
      const featuredCone = cones.find((c) => c.featured) || cones[0];
      const otherCones = cones.filter((c) => c.id !== featuredCone.id);

      coneSlot.innerHTML = createProductCard(featuredCone, {
        variantClass: 'cb-card--cone-spotlight',
        revealClass: '',
        badgeText: 'Featured Cone'
      });

      coneTrack.innerHTML = otherCones
        .map((cone, idx) =>
          createProductCard(cone, {
            revealClass: '',
            stagger: idx
          })
        )
        .join('');

      attachImageFallbacks(coneSlot);
      attachImageFallbacks(coneTrack);
    }

    // 3. Signature Sundaes
    const sundaesEl = document.getElementById('sundaes-layout');
    if (sundaesEl) {
      const sundaes = getByCategory('Signature Sundaes');
      const featured = sundaes.find((s) => s.featured) || sundaes[0];
      const supporting = sundaes.filter((s) => s.id !== featured.id);

      sundaesEl.innerHTML = [
        createProductCard(featured, {
          variantClass: 'cb-card--sundae-featured',
          revealClass: 'reveal-left',
          badgeText: 'House Signature',
          stagger: 0
        }),
        ...supporting.map((item, idx) =>
          createProductCard(item, {
            variantClass: 'cb-card--sundae-side',
            revealClass: 'reveal-right',
            badgeText: 'Layered Delight',
            stagger: idx + 1
          })
        )
      ].join('');
      attachImageFallbacks(sundaesEl);
    }

    // 4. Ice Cream Sandwiches
    const sandwichesEl = document.getElementById('sandwiches-list');
    if (sandwichesEl) {
      const sandwiches = getByCategory('Ice Cream Sandwiches');
      sandwichesEl.innerHTML = sandwiches
        .map((item, idx) =>
          createProductCard(item, {
            variantClass: `cb-card--sandwich ${idx % 2 === 1 ? 'is-reversed' : ''}`,
            revealClass: 'reveal-up',
            stagger: idx,
            prefixContent: `<span class="sandwich-index">0${idx + 1} / Soft-Baked Pairing</span>`
          })
        )
        .join('');
      attachImageFallbacks(sandwichesEl);
    }

    // 5. Frozen Pops
    const popsEl = document.getElementById('pops-asymmetric');
    if (popsEl) {
      const pops = getByCategory('Frozen Pops');
      popsEl.innerHTML = pops
        .map((item, idx) =>
          createProductCard(item, {
            variantClass: 'cb-card--pop',
            revealClass: 'reveal-up',
            stagger: idx
          })
        )
        .join('');
      attachImageFallbacks(popsEl);
    }

    // 6. Take Home Tubs
    const tubsEl = document.getElementById('tubs-grid');
    if (tubsEl) {
      const tubs = getByCategory('Take Home Tubs');
      tubsEl.innerHTML = tubs
        .map((item, idx) =>
          createProductCard(item, {
            variantClass: 'cb-card--tub',
            revealClass: 'reveal-up',
            stagger: idx % 2
          })
        )
        .join('');
      attachImageFallbacks(tubsEl);
    }

    // 7. Brownie & Ice Cream
    const brownieEl = document.getElementById('brownie-layout');
    if (brownieEl) {
      const brownies = getByCategory('Brownie & Ice Cream');
      const featured = brownies.find((b) => b.featured) || brownies[0];
      const others = brownies.filter((b) => b.id !== featured.id);

      brownieEl.innerHTML = `
        ${createProductCard(featured, {
          variantClass: 'cb-card--brownie-hero',
          revealClass: 'reveal-left',
          badgeText: 'Warm & Velvety'
        })}
        <div class="brownie-column">
          ${others
            .map((item, idx) =>
              createProductCard(item, {
                variantClass: 'cb-card--brownie-mini',
                revealClass: 'reveal-right',
                stagger: idx
              })
            )
            .join('')}
        </div>
      `;
      attachImageFallbacks(brownieEl);
    }
  }

  function initConesCarousel() {
    const track = document.getElementById('cones-carousel-track');
    const prevBtn = document.getElementById('cones-prev');
    const nextBtn = document.getElementById('cones-next');
    if (!track || !prevBtn || !nextBtn) return;

    const updateButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 4;
    };

    const getScrollStep = () => {
      const card = track.querySelector('.cb-card');
      return card ? card.getBoundingClientRect().width + 22 : 290;
    };

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  }

  /* ------------------------------------------------------------------------
     7. THE BLISS TREAT — 3 Paid Selections + 1 Free Gift From Another Category
     ------------------------------------------------------------------------ */
  class BlissTreatBuilder {
    constructor(cart) {
      this.cart = cart;
      this.filtersEl = document.getElementById('bliss-filters');
      this.catalogEl = document.getElementById('bliss-catalog');
      this.trayEl = document.getElementById('bliss-tray');
      this.counterEl = document.getElementById('bliss-counter');
      this.slotsEl = document.getElementById('bliss-slots');
      this.statusLineEl = document.getElementById('bliss-status-line');
      this.giftStageEl = document.getElementById('bliss-gift-stage');
      this.giftHeadingEl = document.getElementById('bliss-gift-heading');
      this.giftSubEl = document.getElementById('bliss-gift-sub');
      this.giftGridEl = document.getElementById('bliss-gift-grid');
      this.totalEl = document.getElementById('bliss-total');
      this.addBtn = document.getElementById('bliss-add-btn');

      if (!this.catalogEl || !this.slotsEl || !this.giftGridEl || !this.addBtn) return;

      this.activeFilter = 'All';
      this.selectedIds = [];
      this.giftOptions = [];
      this.selectedGiftId = null;

      this.bindEvents();
      this.renderFilters();
      this.renderAll();
    }

    computeGiftOptions() {
      if (this.selectedIds.length < 3) return [];

      const selectedProducts = this.selectedIds.map((id) => getById(id)).filter(Boolean);
      const usedCategories = new Set(selectedProducts.map((p) => p.category));
      const excludedIds = new Set(this.selectedIds);

      // Candidates strictly from different categories than the 3 selected items
      const otherCategoryCandidates = PRODUCTS.filter(
        (p) => !excludedIds.has(p.id) && !usedCategories.has(p.category)
      );

      // Prefer 1 representative per distinct unused category first for variety
      const picked = [];
      const seenGiftCats = new Set();

      for (const candidate of otherCategoryCandidates) {
        if (!seenGiftCats.has(candidate.category)) {
          picked.push(candidate);
          seenGiftCats.add(candidate.category);
          if (picked.length === 3) break;
        }
      }

      // Fill remaining slots from unused-category candidates if needed
      if (picked.length < 3) {
        for (const candidate of otherCategoryCandidates) {
          if (!picked.some((p) => p.id === candidate.id)) {
            picked.push(candidate);
            if (picked.length === 3) break;
          }
        }
      }

      // Final safeguard fallback (never duplicate any selected paid item)
      if (picked.length < 3) {
        for (const candidate of PRODUCTS) {
          if (!excludedIds.has(candidate.id) && !picked.some((p) => p.id === candidate.id)) {
            picked.push(candidate);
            if (picked.length === 3) break;
          }
        }
      }

      return picked.slice(0, 3);
    }

    renderFilters() {
      if (!this.filtersEl) return;
      const filterNames = ['All', ...CATEGORIES];
      this.filtersEl.innerHTML = filterNames
        .map(
          (cat) => `
          <button
            type="button"
            class="bliss-filter-btn ${cat === this.activeFilter ? 'is-active' : ''}"
            data-bliss-filter="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${cat === this.activeFilter}"
          >${escapeHtml(cat === 'All' ? 'All Treats' : cat)}</button>
        `
        )
        .join('');
    }

    renderCatalog() {
      const filtered =
        this.activeFilter === 'All' ? PRODUCTS : getByCategory(this.activeFilter);
      const isFull = this.selectedIds.length >= 3;

      this.catalogEl.innerHTML = filtered
        .map((item) => {
          const isSelected = this.selectedIds.includes(item.id);
          const isDisabled = !isSelected && isFull;
          const theme = getFlavorTheme(item.flavor);
          return `
            <button
              type="button"
              class="bliss-item ${isSelected ? 'is-selected' : ''}"
              data-bliss-select="${item.id}"
              style="--item-accent: ${theme.accent}; --item-wash: ${theme.wash};"
              ${isDisabled ? 'disabled' : ''}
              aria-pressed="${isSelected}"
            >
              <img src="${item.image}" alt="" class="bliss-item__img" loading="lazy">
              <span class="bliss-item__info">
                <span class="bliss-item__cat">${escapeHtml(item.category)}</span>
                <span class="bliss-item__name">${escapeHtml(item.name)}</span>
                <span class="bliss-item__price">${formatPrice(item.price)}</span>
              </span>
              <span class="bliss-item__badge" aria-hidden="true">${isSelected ? '✓' : '+'}</span>
            </button>
          `;
        })
        .join('');

      attachImageFallbacks(this.catalogEl);
    }

    renderTray() {
      const selectedProducts = this.selectedIds.map((id) => getById(id)).filter(Boolean);
      const count = selectedProducts.length;
      const remaining = 3 - count;
      const isReadyForGift = count === 3;
      const paidTotal = selectedProducts.reduce((sum, item) => sum + item.price, 0);

      if (this.counterEl) {
        this.counterEl.textContent = `${count} / 3 Selected`;
        this.counterEl.classList.toggle('is-complete', isReadyForGift);
      }

      if (this.trayEl) {
        this.trayEl.classList.toggle('is-gift-unlocked', isReadyForGift);
      }

      this.slotsEl.innerHTML = [0, 1, 2]
        .map((idx) => {
          const item = selectedProducts[idx];
          if (!item) {
            return `
              <div class="bliss-slot">
                <span class="bliss-slot__num">0${idx + 1}</span>
                <span class="bliss-slot__hint">Pick a treat</span>
              </div>
            `;
          }
          const theme = getFlavorTheme(item.flavor);
          return `
            <button
              type="button"
              class="bliss-slot is-filled"
              data-bliss-remove="${item.id}"
              style="--slot-accent: ${theme.accent}; --slot-wash: ${theme.wash};"
              aria-label="Remove ${escapeHtml(item.name)}"
            >
              <span class="bliss-slot__remove" aria-hidden="true">&times;</span>
              <img src="${item.image}" alt="${escapeHtml(item.name)}" class="bliss-slot__img">
              <span class="bliss-slot__name">${escapeHtml(item.name)}</span>
              <span class="bliss-slot__price">${formatPrice(item.price)}</span>
            </button>
          `;
        })
        .join('');

      if (this.statusLineEl) {
        if (remaining > 0) {
          this.statusLineEl.textContent = `${remaining} ${remaining === 1 ? 'selection' : 'selections'} remaining to unlock your complimentary gift.`;
        } else if (!this.selectedGiftId) {
          this.statusLineEl.textContent =
            'Three treats selected! Now choose 1 complimentary gift below.';
        } else {
          const gift = getById(this.selectedGiftId);
          this.statusLineEl.textContent = gift
            ? `Bundle complete with complimentary ${gift.name} ($0.00).`
            : 'Bundle complete.';
        }
      }

      if (this.totalEl) {
        this.totalEl.textContent = formatPrice(paidTotal);
      }

      if (isReadyForGift) {
        this.giftHeadingEl.textContent = 'Your Sweet Surprise Unlocked';
        this.giftSubEl.textContent =
          'Select 1 complimentary gift below from a different category ($0.00):';
        this.giftGridEl.hidden = false;
        this.giftGridEl.innerHTML = this.giftOptions
          .map((gift, idx) => {
            const isChosen = this.selectedGiftId === gift.id;
            return `
              <button
                type="button"
                class="bliss-gift-card ${isChosen ? 'is-chosen' : ''}"
                style="--gift-idx: ${idx};"
                data-bliss-gift="${gift.id}"
                aria-pressed="${isChosen}"
              >
                <img src="${gift.image}" alt="${escapeHtml(gift.name)}" class="bliss-gift-card__img">
                <span class="bliss-gift-card__info">
                  <span class="bliss-item__cat">${escapeHtml(gift.category)}</span>
                  <span class="bliss-gift-card__name">${escapeHtml(gift.name)}</span>
                  <span class="bliss-gift-card__pricing">
                    <span class="bliss-gift-card__was">${formatPrice(gift.price)}</span>
                    <span class="bliss-gift-card__free">FREE GIFT</span>
                  </span>
                </span>
                <span class="bliss-item__badge" aria-hidden="true">${isChosen ? '✓' : '+'}</span>
              </button>
            `;
          })
          .join('');
        attachImageFallbacks(this.giftGridEl);
      } else {
        this.giftHeadingEl.textContent = 'Complimentary Gift';
        this.giftSubEl.textContent =
          'Complete your 3 selections above to reveal 3 free gift options from another category.';
        this.giftGridEl.hidden = true;
        this.giftGridEl.innerHTML = '';
      }

      this.addBtn.disabled = !(isReadyForGift && this.selectedGiftId);
    }

    renderAll() {
      this.renderCatalog();
      this.renderTray();
    }

    toggleTreat(productId) {
      if (this.selectedIds.includes(productId)) {
        this.selectedIds = this.selectedIds.filter((id) => id !== productId);
        this.selectedGiftId = null;
        this.giftOptions = [];
      } else if (this.selectedIds.length < 3) {
        this.selectedIds.push(productId);
        if (this.selectedIds.length === 3) {
          this.giftOptions = this.computeGiftOptions();
          if (!this.giftOptions.some((g) => g.id === this.selectedGiftId)) {
            this.selectedGiftId = null;
          }
        }
      }
      this.renderAll();
    }

    bindEvents() {
      if (this.filtersEl) {
        this.filtersEl.addEventListener('click', (event) => {
          const btn = event.target.closest('[data-bliss-filter]');
          if (!btn) return;
          this.activeFilter = btn.dataset.blissFilter;
          this.renderFilters();
          this.renderCatalog();
        });
      }

      this.catalogEl.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-bliss-select]');
        if (!btn) return;
        this.toggleTreat(btn.dataset.blissSelect);
      });

      this.slotsEl.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-bliss-remove]');
        if (!btn) return;
        this.toggleTreat(btn.dataset.blissRemove);
      });

      this.giftGridEl.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-bliss-gift]');
        if (!btn) return;
        this.selectedGiftId = btn.dataset.blissGift;
        if (this.giftStageEl) {
          this.giftStageEl.classList.remove('is-celebrating');
          void this.giftStageEl.offsetWidth;
          this.giftStageEl.classList.add('is-celebrating');
        }
        this.renderTray();
      });

      this.addBtn.addEventListener('click', () => {
        if (this.selectedIds.length !== 3 || !this.selectedGiftId) return;
        const paidProducts = this.selectedIds.map((id) => getById(id)).filter(Boolean);
        const giftProduct = getById(this.selectedGiftId);
        if (paidProducts.length !== 3 || !giftProduct) return;
        if (paidProducts.some((p) => p.id === giftProduct.id)) return;

        const bundleTotal = paidProducts.reduce((sum, p) => sum + p.price, 0);
        const sortedIds = [...this.selectedIds].sort().join('+');
        const bundleId = `bliss::${sortedIds}::gift=${giftProduct.id}`;

        this.cart.addItem({
          id: bundleId,
          name: 'The Bliss Treat Bundle',
          category: 'Promotional Bundle',
          price: bundleTotal,
          images: [...paidProducts.map((p) => p.image), giftProduct.image],
          bundleItems: paidProducts.map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            image: p.image
          })),
          giftItem: {
            id: giftProduct.id,
            name: giftProduct.name,
            originalPrice: giftProduct.price,
            image: giftProduct.image
          }
        });

        this.selectedIds = [];
        this.giftOptions = [];
        this.selectedGiftId = null;
        if (this.giftStageEl) this.giftStageEl.classList.remove('is-celebrating');
        this.renderAll();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Flavor-Reactive Card Tilt, Parallax, Magnetic CTAs & Atmosphere
     ------------------------------------------------------------------------ */
  function initPremiumInteractions() {
    if (!prefersReducedMotion && isFinePointer) {
      document.querySelectorAll('.cb-card').forEach((card) => {
        card.addEventListener('pointermove', (event) => {
          const rect = card.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty('--px', `${(nx * 14).toFixed(2)}px`);
          card.style.setProperty('--py', `${(ny * 12).toFixed(2)}px`);
          card.style.setProperty('--tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
          card.style.setProperty('--tilt-y', `${(nx * 3.5).toFixed(2)}deg`);
        });

        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--px', '0px');
          card.style.setProperty('--py', '0px');
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        });
      });

      document.querySelectorAll('[data-magnetic]').forEach((btn) => {
        btn.addEventListener('pointermove', (event) => {
          const rect = btn.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (event.clientY - rect.top - rect.height / 2) * 0.22;
          btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        });

        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    if ('IntersectionObserver' in window) {
      const atmosphereObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const hue = entry.target.dataset.ambient;
            const secondary = entry.target.dataset.ambientSecondary;
            if (hue) document.documentElement.style.setProperty('--ambient-hue', hue);
            if (secondary) document.documentElement.style.setProperty('--ambient-secondary', secondary);
          });
        },
        { threshold: 0.28 }
      );

      document.querySelectorAll('[data-ambient]').forEach((section) => {
        atmosphereObserver.observe(section);
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Navigation, Direct Video Autoplay + Discreet Fallback Control & Scroll
     ------------------------------------------------------------------------ */
  function initNavigation(cart, quickView) {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileBackdrop = document.getElementById('mobile-backdrop');
    const mobileClose = document.getElementById('mobile-close');

    const updateHeader = () => {
      if (!header) return;
      header.classList.toggle('header--scrolled', window.scrollY > 40);
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    const openMenu = () => {
      if (!mobileMenu || !mobileBackdrop) return;
      mobileMenu.classList.add('is-open');
      mobileBackdrop.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      mobileBackdrop.setAttribute('aria-hidden', 'false');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      if (mobileClose) mobileClose.focus();
    };

    const closeMenu = () => {
      if (!mobileMenu || !mobileBackdrop) return;
      mobileMenu.classList.remove('is-open');
      mobileBackdrop.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileBackdrop.setAttribute('aria-hidden', 'true');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('no-scroll');
    };

    if (menuToggle) menuToggle.addEventListener('click', openMenu);
    if (mobileClose) mobileClose.addEventListener('click', closeMenu);
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMenu);

    if (mobileMenu) {
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (quickView.modal && quickView.modal.classList.contains('is-open')) {
        quickView.close();
        return;
      }
      if (mobileMenu && mobileMenu.classList.contains('is-open')) {
        closeMenu();
        return;
      }
      if (cart.drawer && cart.drawer.classList.contains('is-open')) {
        cart.close();
      }
    });
  }

  function initVideoManagement() {
    const videos = ['hero-video', 'transition-video', 'featured-flavor-video']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const getFallbackButton = (videoEl) =>
      document.querySelector(`[data-play-target="${videoEl.id}"]`);

    const attemptPlay = (videoEl) => {
      const btn = getFallbackButton(videoEl);
      if (prefersReducedMotion) {
        videoEl.pause();
        if (btn) btn.hidden = false;
        return;
      }

      const promise = videoEl.play();
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => {
            if (btn) btn.hidden = true;
          })
          .catch(() => {
            if (btn) btn.hidden = false;
          });
      }
    };

    videos.forEach((video) => {
      const btn = getFallbackButton(video);
      video.muted = true;

      if (btn) {
        btn.addEventListener('click', () => {
          video.play().then(() => {
            btn.hidden = true;
          }).catch(() => {});
        });
      }

      if (video.readyState >= 2) {
        attemptPlay(video);
      } else {
        video.addEventListener('canplay', () => attemptPlay(video), { once: true });
      }
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initStoryAndNewsletter() {
    const storyBtn = document.getElementById('story-cta');
    const storyExpanded = document.getElementById('story-expanded');
    if (storyBtn && storyExpanded) {
      storyBtn.addEventListener('click', () => {
        const isOpen = storyExpanded.classList.toggle('is-visible');
        storyBtn.setAttribute('aria-expanded', String(isOpen));
        storyBtn.textContent = isOpen ? 'Hide Craft Notes' : 'Read Craft Notes';
      });
    }

    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (!form || !emailInput || !feedback) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = emailInput.value.trim();
      feedback.classList.remove('is-error', 'is-success');

      if (!value) {
        feedback.textContent = 'Please enter your email address before subscribing.';
        feedback.classList.add('is-error');
        emailInput.focus();
        return;
      }

      if (!emailRegex.test(value)) {
        feedback.textContent = 'Please enter a valid email address (e.g., name@example.com).';
        feedback.classList.add('is-error');
        emailInput.focus();
        return;
      }

      feedback.textContent =
        'Thank you for joining Creamy Bliss! (Front-end demo — validated locally.)';
      feedback.classList.add('is-success');
      emailInput.value = '';
    });
  }

  /* ------------------------------------------------------------------------
     10. Application Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const cart = new ShoppingCart();
    const quickView = new QuickViewModal(cart);

    renderAllCollections();
    initConesCarousel();
    new BlissTreatBuilder(cart);
    initPremiumInteractions();
    initNavigation(cart, quickView);
    initVideoManagement();
    initScrollReveal();
    initStoryAndNewsletter();
    attachImageFallbacks();

    // Featured Chocolate Pour CTAs (Chocolate Sundae)
    const featuredAddBtn = document.getElementById('featured-add-btn');
    if (featuredAddBtn) {
      featuredAddBtn.addEventListener('click', () => {
        const chocolateSundae = getById('sundae-chocolate');
        if (chocolateSundae) cart.addItem(chocolateSundae);
      });
    }

    const featuredQuickViewBtn = document.getElementById('featured-quickview-btn');
    if (featuredQuickViewBtn) {
      featuredQuickViewBtn.addEventListener('click', () => {
        quickView.open('sundae-chocolate', featuredQuickViewBtn);
      });
    }

    // Unified click delegation: Tabs, Card Qty, Add to Cart, OR Product Quick View
    document.addEventListener('click', (event) => {
      const tabBtn = event.target.closest('button[data-card-tab]');
      if (tabBtn) {
        event.stopPropagation();
        const card = tabBtn.closest('.cb-card');
        if (!card) return;
        const targetTab = tabBtn.dataset.cardTab;
        card.querySelectorAll('button[data-card-tab]').forEach((btn) => {
          const active = btn.dataset.cardTab === targetTab;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', String(active));
        });
        card.querySelectorAll('[data-card-panel]').forEach((panel) => {
          panel.hidden = panel.dataset.cardPanel !== targetTab;
        });
        return;
      }

      const qtyBtn = event.target.closest('button[data-card-qty]');
      if (qtyBtn) {
        event.stopPropagation();
        const card = qtyBtn.closest('.cb-card');
        const valEl = card ? card.querySelector('[data-card-qty-val]') : null;
        if (!valEl) return;
        const current = parseInt(valEl.textContent, 10) || 1;
        const next = qtyBtn.dataset.cardQty === 'inc'
          ? Math.min(20, current + 1)
          : Math.max(1, current - 1);
        valEl.textContent = String(next);
        return;
      }

      const addBtn = event.target.closest('button[data-add-id]');
      if (addBtn) {
        event.stopPropagation();
        const card = addBtn.closest('.cb-card');
        const valEl = card ? card.querySelector('[data-card-qty-val]') : null;
        const qty = valEl ? Math.max(1, Math.min(20, parseInt(valEl.textContent, 10) || 1)) : 1;
        const product = getById(addBtn.dataset.addId);
        if (product) {
          cart.addItem(product, qty);
          if (valEl) valEl.textContent = '1';
          const originalText = addBtn.textContent;
          addBtn.textContent = 'Added ✓';
          setTimeout(() => {
            addBtn.textContent = originalText;
          }, 950);
        }
        return;
      }

      const card = event.target.closest('[data-quickview-id]');
      if (card) {
        quickView.open(card.dataset.quickviewId, card);
      }
    });

    // Keyboard activation on product cards
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('[data-quickview-id]');
      if (!card || event.target.closest('button')) return;
      event.preventDefault();
      quickView.open(card.dataset.quickviewId, card);
    });
  });
})();

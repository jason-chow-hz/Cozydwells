// ============================================================
// Cozydwells — Product Data & Interactions (v3)
// SKU-merged · EU market prices · Real Amazon ASINs
// ============================================================

// ── Product Groups (merged by model, variants as children) ──
const productGroups = [
  {
    id: 'cot-3in1',
    name: '3-in-1 Baby Cot with Mattress',
    category: 'crib',
    catLabel: 'Baby Cots & Bassinets',
    ageLabel: '0–24 months',
    ageIcon: '👶',
    description: 'A versatile 3-in-1 design that functions as a standalone crib, a portable travel bed, and a co-sleeper attached to your bed. Adjustable height and tilt make it perfect from newborn through toddlerhood. Includes a comfortable mattress and lockable wheels for effortless room-to-room mobility.',
    features: [
      'Adjustable height with multiple positions',
      'Tilt function for babies with reflux',
      'Includes a comfortable foam mattress',
      'Co-sleeper mode for safe bedside sleeping',
      'Easy assembly — no tools required',
      'Breathable mesh sides for airflow'
    ],
    specs: { weight: '9.5 kg', folded: '80×60×25 cm', material: 'Aluminum + Oxford Fabric', mattress: 'Included' },
    rating: 4.4,
    reviews: 88,
    badge: 'new',
    variants: [
      { color: 'Pink', colorHex: '#e8c0c0', asin: 'B0F24LPZL3', image: 'https://m.media-amazon.com/images/I/617BA+OSdwL._AC_SL1500_.jpg', priceUK: '£109.99', priceDE: '€129.99', priceFR: '€134.42', wheels: 6 },
      { color: 'Grey', colorHex: '#b8b8b8', asin: 'B0F24LPZL3', image: 'https://m.media-amazon.com/images/I/617BA+OSdwL._AC_SL1500_.jpg', priceUK: '£109.99', priceDE: '€129.99', priceFR: '€134.42', wheels: 4 },
      { color: 'Khaki', colorHex: '#c4b89a', asin: 'B0F24LPZL3', image: 'https://m.media-amazon.com/images/I/617BA+OSdwL._AC_SL1500_.jpg', priceUK: '£109.99', priceDE: '€129.99', priceFR: '€134.42', wheels: 4 }
    ]
  },
  {
    id: 'cot-3in1-bedside',
    name: '3-in-1 Baby Bed — Cot, Travel Bed & Table',
    category: 'crib',
    catLabel: 'Baby Cots & Bassinets',
    ageLabel: 'Birth–20 lbs',
    ageIcon: '👶',
    description: 'Our highest-rated product! This innovative 3-in-1 transforms from a newborn crib to a travel bed to a bedside table. Parents love its premium build quality and versatility. Rated 4.7 stars.',
    features: [
      '3 modes: crib, travel bed, bedside table',
      'Suitable from birth to 20 lbs (9 kg)',
      'Premium powder-coated steel frame',
      'Compact fold for travel',
      'Easy-clean waterproof surfaces',
      'Modern beige finish fits any décor'
    ],
    specs: { weight: '8.2 kg', folded: '75×55×20 cm', material: 'Steel + Polyester', mattress: 'Included' },
    rating: 4.7,
    reviews: 42,
    badge: 'toprated',
    variants: [
      { color: 'Beige', colorHex: '#dcc8a0', asin: 'B0FPGF8W76', image: 'https://m.media-amazon.com/images/I/71S6oB8HTQL._AC_SL1500_.jpg', priceUK: '£99.99', priceDE: '€119.99', priceFR: '€122.10' }
    ]
  },
  {
    id: 'rocker-bt',
    name: 'Electric Baby Rocker with Bluetooth',
    category: 'rocker',
    catLabel: 'Electric Baby Rockers',
    ageLabel: '0–9 kg',
    ageIcon: '🎵',
    description: 'Our best-selling product with 139+ reviews! Bluetooth-enabled electric rocker that soothes your baby with 5 swing speeds and a 3-level timer. Control it via remote or your phone. Folds flat for storage.',
    features: [
      'Bluetooth connectivity — stream your baby\'s favourite tunes',
      '5 adjustable swing speeds',
      '3-level timer (15/30/45 minutes)',
      'Remote control + touch panel',
      'Foldable and lightweight — just 4.5 kg',
      'Soft, removable & washable seat cover'
    ],
    specs: { weight: '4.5 kg', folded: '65×45×18 cm', material: 'Aluminum + Polyester', maxWeight: '9 kg' },
    rating: 4.3,
    reviews: 139,
    badge: 'bestseller',
    variants: [
      { color: 'Grey', colorHex: '#b0b0b0', asin: 'B0F2TKJS7P', image: 'https://m.media-amazon.com/images/I/71nPpeOQYRL._AC_SL1500_.jpg', priceUK: '£89.99', priceDE: '€109.99', priceFR: '€99.99' },
      { color: 'Pink', colorHex: '#f0c0c0', asin: 'B0F2TN46TK', image: 'https://m.media-amazon.com/images/I/71zC4iVD5DL._AC_SL1500_.jpg', priceUK: '£89.99', priceDE: '€109.99', priceFR: '€99.99' }
    ]
  },
  {
    id: 'rocker-bouncer',
    name: 'Electric Baby Bouncer 0–6 Months',
    category: 'rocker',
    catLabel: 'Electric Baby Rockers',
    ageLabel: '0–6 months',
    ageIcon: '🎵',
    description: 'A compact electric bouncer designed specifically for newborns. Features 5 swivel speeds, 3 adjustable angle positions, and intuitive remote + touch panel controls. The soft beige fabric is easy to clean.',
    features: [
      'Designed for 0–6 months, max 9 kg',
      '5 swivel speeds',
      '3 adjustable angle positions',
      'Remote control + touch panel',
      'Compact design for small spaces',
      'Soft beige fabric, easy to clean'
    ],
    specs: { weight: '4.2 kg', folded: '60×42×16 cm', material: 'Steel + Polyester', maxWeight: '9 kg' },
    rating: 3.6,
    reviews: 44,
    badge: 'sale',
    variants: [
      { color: 'Beige', colorHex: '#dcc8a0', asin: 'B0FLDYMRX5', image: 'https://m.media-amazon.com/images/I/71ZLOEtNvcL._AC_SL1500_.jpg', priceUK: '£89.99', priceDE: '€108.20', priceFR: '€108.20' }
    ]
  },
  {
    id: 'rocker-deluxe',
    name: 'Electric Baby Rocker Deluxe',
    category: 'rocker',
    catLabel: 'Electric Baby Rockers',
    ageLabel: '0–9 kg',
    ageIcon: '🎵',
    description: 'The deluxe edition with extra features! Comes with a removable snack tray and mosquito net — perfect for indoor and outdoor use. Bluetooth, touch screen, and remote control all included.',
    features: [
      'Bluetooth + touch screen + remote control',
      'Removable snack tray',
      'Mosquito net included — indoor & outdoor ready',
      '5 swing speeds, 3 angle positions',
      'Suitable from birth',
      'Premium grey fabric, machine washable'
    ],
    specs: { weight: '5.0 kg', folded: '68×48×20 cm', material: 'Aluminum + Polyester', maxWeight: '9 kg' },
    rating: 3.9,
    reviews: 38,
    badge: null,
    variants: [
      { color: 'Grey', colorHex: '#b0b0b0', asin: 'B0FLDVMYPV', image: 'https://m.media-amazon.com/images/I/81BxLFAhiDL._AC_SL1500_.jpg', priceUK: '£79.99', priceDE: '€99.99', priceFR: '€89.99' }
    ]
  },
  {
    id: 'highchair-3in1',
    name: '3-in-1 Convertible Baby High Chair',
    category: 'highchair',
    catLabel: 'Baby Highchairs',
    ageLabel: '6–36 months',
    ageIcon: '🍽️',
    description: 'A smart 3-in-1 high chair that grows with your child. Use as a full high chair, a booster seat, or a toddler chair. Compact and portable — fits any dining table. Dishwasher-safe tray and waterproof PU cushion.',
    features: [
      '3-in-1: high chair, booster, toddler chair',
      'Adjustable height — 2 positions',
      'Dishwasher-safe double tray',
      '5-point safety harness',
      'Compact fold for travel and storage',
      'Waterproof, stain-resistant PU cushion'
    ],
    specs: { weight: '6.8 kg', folded: '55×45×30 cm', material: 'Steel + PU + PP', maxWeight: '15 kg' },
    rating: 4.2,
    reviews: 136,
    badge: 'bestseller',
    variants: [
      { color: 'Dark Grey', colorHex: '#6a6a6a', asin: 'B0DYDY7LPN', image: 'https://m.media-amazon.com/images/I/61pQqaEqaoL._AC_SL1500_.jpg', priceUK: '£49.99', priceDE: '€69.99', priceFR: '€59.99' },
      { color: 'Grey', colorHex: '#b0b0b0', asin: 'B0DYDZLSRZ', image: 'https://m.media-amazon.com/images/I/61ZUIMWLmnL._AC_SL1500_.jpg', priceUK: '£49.99', priceDE: '€69.99', priceFR: '€59.99' },
      { color: 'Black', colorHex: '#444444', asin: 'B0DYF1TF6W', image: 'https://m.media-amazon.com/images/I/61Yc82dzsgL._AC_SL1500_.jpg', priceUK: '£49.99', priceDE: '€69.99', priceFR: '€59.99' }
    ]
  }
];

// Current selected variant per product group (index)
const selectedVariants = {};
productGroups.forEach(g => { selectedVariants[g.id] = 0; });

// ===== Helpers =====
function starStr(rating) { return '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating)); }

function amazonLink(asin, market) {
  const domains = { UK: 'co.uk', DE: 'de', FR: 'fr' };
  return `https://www.amazon.${domains[market]}/dp/${asin}?tag=cozydwells-21`;
}

function badgeHtml(badge) {
  if (!badge) return '';
  const labels = { bestseller: 'Best Seller', toprated: 'Top Rated', sale: 'On Sale', new: 'New' };
  return `<span class="product-badge ${badge}">${labels[badge] || badge}</span>`;
}

// ===== Render Product Cards =====
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productGrid');
  const filtered = filter === 'all' ? productGroups : productGroups.filter(g => g.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#8b7e98;font-size:1rem">No products in this category yet. <a href="#" onclick="filterProducts(\'all\');return false" style="color:#c4956a;text-decoration:underline">View all products</a></div>';
    return;
  }

  grid.innerHTML = filtered.map(g => {
    const v = g.variants[selectedVariants[g.id] || 0];
    const colorSwatches = g.variants.map((v2, i) =>
      `<span class="color-swatch${i === (selectedVariants[g.id]||0) ? ' active' : ''}"
            style="background:${v2.colorHex}" title="${v2.color}"
            onclick="event.stopPropagation();selectVariant('${g.id}',${i})"></span>`
    ).join('');

    return `
    <div class="product-card" data-category="${g.category}">
      <div class="product-img-wrap" onclick="openDetail('${g.id}')">
        <img src="${v.image}" alt="${g.name} - ${v.color}" class="product-image" loading="lazy"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <span class="product-fallback" style="display:none">${g.ageIcon}</span>
        ${badgeHtml(g.badge)}
        <div class="color-switcher">${colorSwatches}</div>
        <button class="quick-view" onclick="event.stopPropagation();openDetail('${g.id}')" title="Quick view">👁</button>
      </div>
      <div class="product-info" onclick="openDetail('${g.id}')">
        <span class="product-cat">${g.catLabel}</span>
        <h3>${g.name}</h3>
        <span class="product-age">${g.ageIcon} ${g.ageLabel}</span>
        <div class="product-rating">
          <span class="stars">${starStr(g.rating)}</span>
          <span class="rating-num">${g.rating} (${g.reviews})</span>
        </div>
        <div class="product-price-row">
          <span class="product-price"><span class="currency">From </span>${v.priceFR}</span>
          <span class="product-price-original" style="${g.badge==='sale'?'':'display:none'}">${v.priceDE}</span>
        </div>
        <div class="product-actions">
          <span class="btn-sm btn-detail" onclick="event.stopPropagation();openDetail('${g.id}')">📋 Details</span>
          <a href="${amazonLink(v.asin, 'FR')}" target="_blank" rel="noopener" class="btn-sm btn-buy" onclick="event.stopPropagation()">🛒 Buy</a>
        </div>
      </div>
    </div>`;
  });
}

// ===== Color Variant Switching =====
function selectVariant(groupId, index) {
  selectedVariants[groupId] = index;
  // Re-render current filter
  const activeBtn = document.querySelector('.filter-btn.active');
  const filter = activeBtn ? activeBtn.getAttribute('onclick').match(/'(.*?)'/)?.[1] || 'all' : 'all';
  renderProducts(filter);
}

// ===== Product Detail Modal =====
function openDetail(groupId) {
  const g = productGroups.find(p => p.id === groupId);
  if (!g) return;

  const vIdx = selectedVariants[g.id] || 0;
  const v = g.variants[vIdx];

  const swatchesHtml = g.variants.map((v2, i) =>
    `<span class="modal-swatch${i === vIdx ? ' active' : ''}"
          style="background:${v2.colorHex}" title="${v2.color}"
          onclick="selectedVariants['${g.id}']=${i};openDetail('${g.id}')"></span>`
  ).join('');

  const featuresHtml = g.features.map(f => `<li>${f}</li>`).join('');
  const specsHtml = Object.entries(g.specs).map(([k, val]) =>
    `<tr><td>${k.replace(/([A-Z])/g,' $1').replace(/^./,c=>c.toUpperCase())}</td><td>${val}</td></tr>`
  ).join('');

  document.getElementById('modalBody').innerHTML = `
    <div class="modal-header">
      <div class="modal-img-wrap">
        <img src="${v.image}" alt="${g.name}" class="modal-product-image"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <span class="product-fallback" style="display:none;font-size:5rem">${g.ageIcon}</span>
      </div>
      <div class="modal-meta">
        <span class="modal-cat">${g.catLabel}</span>
        <h2>${g.name}</h2>
        <p class="variant">${g.variants.length} colour${g.variants.length>1?'s':''} available — selected: <strong>${v.color}</strong></p>
        <div class="modal-swatches">${swatchesHtml}</div>
        <div class="modal-rating">
          <span style="color:#e8a838;font-size:1.1rem">${starStr(g.rating)}</span>
          <span style="font-size:.9rem;color:#8b7e98">${g.rating} · ${g.reviews} reviews</span>
        </div>
        <div class="modal-price-row">
          <span class="modal-price-main">${v.priceFR}</span>
        </div>
      </div>
    </div>
    <div class="modal-desc">
      <h4>About This Product</h4>
      <p>${g.description}</p>
      <h4>Key Features</h4>
      <ul class="modal-features">${featuresHtml}</ul>
      <h4>Specifications</h4>
      <table class="compare-table" style="width:100%"><tbody>${specsHtml}</tbody></table>
    </div>
    <div class="modal-markets">
      <a href="${amazonLink(v.asin, 'UK')}" target="_blank" rel="noopener" class="market-btn uk">
        <span class="market-flag">🇬🇧</span>Amazon UK<span class="market-price">${v.priceUK}</span>
      </a>
      <a href="${amazonLink(v.asin, 'DE')}" target="_blank" rel="noopener" class="market-btn de">
        <span class="market-flag">🇩🇪</span>Amazon DE<span class="market-price">${v.priceDE}</span>
      </a>
      <a href="${amazonLink(v.asin, 'FR')}" target="_blank" rel="noopener" class="market-btn fr">
        <span class="market-flag">🇫🇷</span>Amazon FR<span class="market-price">${v.priceFR}</span>
      </a>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event && event.target !== document.getElementById('modalOverlay')) return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== Comparison Table =====
function renderComparison() {
  const table = document.getElementById('compareTable');
  const headers = ['Feature', ...productGroups.map(g => g.name)];
  const rows = [
    ['Category', ...productGroups.map(g => g.catLabel)],
    ['Age Range', ...productGroups.map(g => g.ageLabel)],
    ['Rating', ...productGroups.map(g => `${g.rating}★ (${g.reviews})`)],
    ['Price (FR)', ...productGroups.map(g => g.variants[0].priceFR)],
    ['Price (DE)', ...productGroups.map(g => g.variants[0].priceDE)],
    ['Price (UK)', ...productGroups.map(g => g.variants[0].priceUK)],
    ['Weight', ...productGroups.map(g => g.specs.weight)],
    ['Folded Size', ...productGroups.map(g => g.specs.folded)],
    ['Material', ...productGroups.map(g => g.specs.material)],
    ['Colours', ...productGroups.map(g => g.variants.length + ' options')],
  ];

  table.innerHTML = `
    <thead><tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  `;
}

// ===== Filter Products =====
function filterProducts(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  const btn = document.querySelector(`[onclick="filterProducts('${category}')"]`);
  if (btn) btn.classList.add('active');
  renderProducts(category);
  document.getElementById('products-list').scrollIntoView({ behavior: 'smooth' });
}

// ===== Language Switch =====
function switchLang(lang) {
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[onclick="switchLang('${lang}')"]`)?.classList.add('active');
  // In a real implementation, this would load translations.
  // For now, we show a toast.
  showToast(`🌐 Language: ${lang === 'en' ? 'English' : lang === 'de' ? 'Deutsch' : 'Français'} — coming soon!`);
}

// ===== Newsletter =====
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast('✅ Thanks for subscribing! We\'ll keep you updated.');
  input.value = '';
}

// ===== Toast =====
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#3a3045;color:#fff;padding:12px 24px;border-radius:12px;font-size:.9rem;font-weight:500;z-index:9999;transition:all .3s;opacity:0;pointer-events:none';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// ===== Mobile Menu =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

// ===== Nav Scroll =====
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
});

// ===== Init =====
renderProducts();
renderComparison();

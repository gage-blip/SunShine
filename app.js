/* ==========================================================
   Sunshine Cafe — Muncie, Indiana
   Menu, Live Hours, Photo Lightbox & Guest Check
   ========================================================== */

const CATEGORIES = [
  { id: 'all', label: 'All Menu' },
  { id: 'boatloads', label: 'Boatloads' },
  { id: 'omelettes', label: '3-Egg Omelettes' },
  { id: 'griddle', label: 'Griddle & Classics' },
  { id: 'sandwiches', label: 'Tenderloin & Sandwiches' },
  { id: 'dinners', label: 'Country Dinners' },
  { id: 'sweets', label: 'Pies & Drinks' },
];

const GALLERY_PHOTOS = [
  {
    src: 'assets/diner-interior.jpg',
    title: 'Chrome Counter, Pie Case & Red Vinyl Booths',
    tag: 'Atmosphere',
    classes: 'tile-wide tile-tall',
  },
  {
    src: 'assets/gravy-boat.jpg',
    title: 'The Famous Gravy Boat',
    tag: 'Boatload',
    classes: '',
  },
  {
    src: 'assets/banana-pancakes.jpg',
    title: 'Banana Pecan Pancakes',
    tag: 'Griddle',
    classes: '',
  },
  {
    src: 'assets/waffles-pie.jpg',
    title: 'Belgian Waffles & Fresh Cherry Pie',
    tag: 'Bakery',
    classes: '',
  },
  {
    src: 'assets/hero-diner.jpg',
    title: 'Morning Coffee, Pancakes & Hash Browns',
    tag: 'All-Day',
    classes: '',
  },
  {
    src: 'assets/tenderloin.jpg',
    title: 'Giant Indiana Breaded Tenderloin',
    tag: 'Midwest Icon',
    classes: 'tile-wide',
  },
  {
    src: 'assets/diner-exterior.jpg',
    title: 'Sunlit Oakwood Ave Neighborhood Diner',
    tag: 'Exterior',
    classes: 'tile-wide',
  },
];

const MENU_ITEMS = [
  // Boatloads
  {
    id: 'gravy-boat',
    category: 'boatloads',
    name: 'The Gravy Boat',
    price: 12.64,
    favorite: true,
    desc: 'Three scrambled eggs with breakfast sausage, smothered in peppered country sausage gravy and topped with melted shredded cheese.',
  },
  {
    id: 'smoked-sausage-boat',
    category: 'boatloads',
    name: 'Smoked Sausage Boat',
    price: 12.64,
    favorite: false,
    desc: 'Three eggs scrambled with diced smoked sausage over crispy golden hash browns, crowned with melted cheese.',
  },
  {
    id: 'western-boat',
    category: 'boatloads',
    name: 'Western Boat',
    price: 12.64,
    favorite: true,
    desc: 'Three eggs scrambled with bacon, green peppers & onions over hash browns, topped with cheddar & Monterey Jack. Salsa on the side.',
  },
  {
    id: 'hawaiian-boat',
    category: 'boatloads',
    name: 'Hawaiian Boat',
    price: 12.06,
    favorite: false,
    desc: 'Sweet-and-savory favorite: scrambled eggs, ham, juicy pineapple, and melted cheese over crispy hash browns.',
  },

  // 3-Egg Omelettes
  {
    id: 'philly-omelette',
    category: 'omelettes',
    name: 'Philly Steak & Cheese Omelette',
    price: 10.98,
    favorite: true,
    desc: 'Thinly sliced steak, sautéed peppers, onions, and melted Swiss folded inside three fluffy eggs. Choice of side.',
  },
  {
    id: 'ranchero-omelette',
    category: 'omelettes',
    name: 'Ranchero Omelette',
    price: 10.45,
    favorite: true,
    desc: 'Spicy beef, salsa, diced tomatoes, cheddar, and Monterey Jack. Sour cream & jalapeños available on request.',
  },
  {
    id: 'meat-lover-omelette',
    category: 'omelettes',
    name: 'Meat Lover Omelette',
    price: 11.49,
    favorite: false,
    desc: 'Loaded with ham, crispy bacon, breakfast sausage, cheddar, and Monterey Jack cheese.',
  },
  {
    id: 'supreme-omelette',
    category: 'omelettes',
    name: 'The Supreme Omelette',
    price: 10.99,
    favorite: false,
    desc: 'Ham, bacon, sautéed peppers and onions, melted cheddar, and Monterey Jack.',
  },
  {
    id: 'vegetarian-omelette',
    category: 'omelettes',
    name: 'Vegetarian Omelette',
    price: 9.95,
    favorite: false,
    desc: 'Mushrooms, onions, peppers, and diced tomatoes with melted cheddar and Monterey Jack.',
  },
  {
    id: 'four-cheese-omelette',
    category: 'omelettes',
    name: '4 Cheese Omelette',
    price: 9.25,
    favorite: false,
    desc: 'A rich blend of Swiss, American, cheddar, and Monterey Jack melted inside three fluffy eggs.',
  },

  // Griddle & Classics
  {
    id: 'sunshine-sampler',
    category: 'griddle',
    name: 'The Sunshine Sampler',
    price: 12.99,
    favorite: true,
    desc: 'Eggs your way, breakfast meat, crispy hash browns, and fluffy biscuits & country gravy.',
  },
  {
    id: 'banana-pancakes',
    category: 'griddle',
    name: 'Banana Pecan Pancakes',
    price: 8.99,
    favorite: true,
    desc: 'Fluffy buttermilk griddle cakes grilled with caramelized banana slices and toasted pecans, served with butter & syrup.',
  },
  {
    id: 'biscuits-gravy',
    category: 'griddle',
    name: 'Biscuits & Country Gravy',
    price: 8.49,
    favorite: true,
    desc: 'Light, fluffy buttermilk biscuits split and smothered in rich peppered sausage gravy.',
  },
  {
    id: 'buttermilk-pancakes',
    category: 'griddle',
    name: 'Golden Buttermilk Pancakes',
    price: 8.29,
    favorite: true,
    desc: 'A tall golden stack fresh off the griddle. Short stack and pecan varieties available.',
  },
  {
    id: 'belgian-waffle',
    category: 'griddle',
    name: 'Strawberry Belgian Waffle',
    price: 9.79,
    favorite: true,
    desc: 'Crisp Belgian waffle piled with fresh sliced strawberries, powdered sugar, and whipped cream.',
  },
  {
    id: 'crispy-hashbrowns',
    category: 'griddle',
    name: 'Crispy Hash Browns',
    price: 3.99,
    favorite: true,
    desc: 'Muncie legend. Griddled golden-crisp on the outside and tender inside.',
  },

  // Sandwiches & Tenderloin
  {
    id: 'indiana-tenderloin',
    category: 'sandwiches',
    name: 'Giant Breaded Tenderloin',
    price: 11.49,
    favorite: true,
    desc: 'Hand-breaded Indiana pork tenderloin fried golden-crisp, overflowing a toasted bun with classic toppings.',
  },
  {
    id: 'reuben-rye',
    category: 'sandwiches',
    name: 'Grilled Rye Reuben',
    price: 10.99,
    favorite: false,
    desc: 'Corned beef, sauerkraut, melted Swiss, and Thousand Island dressing pressed on buttery rye.',
  },
  {
    id: 'chicken-stacker',
    category: 'sandwiches',
    name: 'Grilled Chicken Stacker',
    price: 10.49,
    favorite: false,
    desc: 'Juicy grilled chicken stacked high on toasted Texas toast with melted cheese, lettuce, and tomato.',
  },
  {
    id: 'veggie-wrap',
    category: 'sandwiches',
    name: 'Garden Veggie Wrap',
    price: 9.29,
    favorite: false,
    desc: 'Crisp lettuce, ripe tomatoes, sautéed mushrooms, onions, peppers, and cheese in a soft tortilla.',
  },

  // Country Dinners
  {
    id: 'chicken-fried-steak',
    category: 'dinners',
    name: 'Country Fried Steak & Eggs',
    price: 13.49,
    favorite: true,
    desc: 'Golden-breaded steak smothered in white country gravy with sunny-side-up eggs, crispy hash browns & Texas toast.',
  },
  {
    id: 'beef-manhattan',
    category: 'dinners',
    name: 'Open-Faced Beef Manhattan',
    price: 12.99,
    favorite: true,
    desc: 'Tender roast beef over bread with real mashed potatoes drowned in savory brown gravy.',
  },
  {
    id: 'meatloaf-plate',
    category: 'dinners',
    name: 'Old-Fashioned Meatloaf',
    price: 12.49,
    favorite: false,
    desc: 'Homestyle seasoned meatloaf sliced thick and served hot with mashed potatoes and comfort side.',
  },
  {
    id: 'chicken-tenders',
    category: 'dinners',
    name: 'Golden Chicken Tenders',
    price: 11.29,
    favorite: false,
    desc: 'Crispy white-meat chicken tenders with dipping sauce and golden waffle fries.',
  },
  {
    id: 'waffle-fries',
    category: 'dinners',
    name: 'Crispy Waffle Fries',
    price: 4.49,
    favorite: false,
    desc: 'Crunchy criss-cut golden waffle fries—great alongside any sandwich.',
  },
  {
    id: 'onion-rings',
    category: 'dinners',
    name: 'Basket of Onion Rings',
    price: 5.49,
    favorite: false,
    desc: 'Golden-battered onion rings served piping hot from the fryer.',
  },

  // Pies & Drinks
  {
    id: 'fresh-pie',
    category: 'sweets',
    name: 'Homemade Pie (Slice)',
    price: 4.49,
    favorite: true,
    desc: 'Fresh fruit and cream pies straight from the diner pie case—ask about today’s warm cobbler.',
  },
  {
    id: 'bottomless-coffee',
    category: 'sweets',
    name: 'Bottomless Diner Coffee',
    price: 2.99,
    favorite: true,
    desc: 'Freshly brewed house roast poured piping hot and topped off often.',
  },
  {
    id: 'orange-juice',
    category: 'sweets',
    name: 'Chilled Orange Juice',
    price: 3.29,
    favorite: false,
    desc: 'Classic bright morning orange juice served ice cold.',
  },
  {
    id: 'iced-tea',
    category: 'sweets',
    name: 'Fresh-Brewed Iced Tea',
    price: 2.79,
    favorite: false,
    desc: 'Sweet or unsweetened with a lemon wedge.',
  },
];

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const state = {
  activeCategory: 'all',
  searchQuery: '',
  favoritesOnly: false,
  lightboxIndex: 0,
  cart: loadCart(),
};

function loadCart() {
  try {
    const saved = localStorage.getItem('sunshine_cafe_check');
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem('sunshine_cafe_check', JSON.stringify(state.cart));
  } catch {
    // Ignore storage issues
  }
}

function formatMoney(num) {
  return `$${num.toFixed(2)}`;
}

// ==========================================================
// Live Eastern Time Status & Hours Highlight
// ==========================================================
function updateOpenStatus() {
  const pill = document.getElementById('open-status');
  const text = document.getElementById('open-status-text');
  const list = document.getElementById('hours-list');
  const todayLabel = document.getElementById('today-label');

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Indiana/Indianapolis',
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value || 'Monday';
  const hour = parseInt(parts.find((p) => p.type === 'hour')?.value || '10', 10);
  const minute = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);
  const mins = (hour === 24 ? 0 : hour) * 60 + minute;
  const isOpen = mins >= 7 * 60 && mins < 20 * 60;

  if (pill && text) {
    pill.classList.toggle('closed', !isOpen);
    text.textContent = isOpen ? 'Open Now · Til 8 PM' : 'Opens Daily 7 AM';
  }
  if (todayLabel) todayLabel.textContent = `Today: ${weekday}`;
  if (list) {
    list.innerHTML = DAYS.map((d) => {
      const today = d === weekday;
      return `<li class="${today ? 'today' : ''}"><span>${d}${today ? ' (Today)' : ''}</span><span class="mono">7:00 AM – 8:00 PM</span></li>`;
    }).join('');
  }
}

// ==========================================================
// Bento Gallery & Lightbox Viewer
// ==========================================================
function renderGallery() {
  const el = document.getElementById('bento-gallery');
  if (!el) return;

  el.innerHTML = GALLERY_PHOTOS.map(
    (photo, idx) => `
      <button type="button" class="gallery-tile ${photo.classes}" data-photo-idx="${idx}" aria-label="View photo: ${photo.title}">
        <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        <div class="gallery-tile-cap">
          <strong>${photo.title}</strong>
          <span>${photo.tag}</span>
        </div>
      </button>
    `
  ).join('');

  el.querySelectorAll('[data-photo-idx]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.photoIdx)));
  });
}

function openLightbox(idx) {
  state.lightboxIndex = (idx + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (!box || !img || !cap) return;

  const photo = GALLERY_PHOTOS[state.lightboxIndex];
  img.src = photo.src;
  img.alt = photo.title;
  cap.textContent = `${photo.title} (${state.lightboxIndex + 1} / ${GALLERY_PHOTOS.length})`;
  box.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const box = document.getElementById('lightbox');
  if (box) box.hidden = true;
  document.body.style.overflow = '';
}

// ==========================================================
// Menu Board Rendering
// ==========================================================
function getCategoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label || id;
}

function renderCategoryTabs() {
  const container = document.getElementById('category-tabs');
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const active = cat.id === state.activeCategory;
    return `<button type="button" role="tab" aria-selected="${active}" class="tab-btn ${active ? 'active' : ''}" data-category="${cat.id}">${cat.label}</button>`;
  }).join('');

  container.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenu();
    });
  });
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const empty = document.getElementById('menu-empty');
  if (!grid || !empty) return;

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
    if (state.favoritesOnly && !item.favorite) return false;
    if (q) {
      return `${item.name} ${item.desc} ${getCategoryLabel(item.category)}`.toLowerCase().includes(q);
    }
    return true;
  });

  if (!filtered.length) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      return `
        <article class="menu-item ${item.favorite ? 'is-fav' : ''}">
          <div>
            <div class="menu-item-leader-row">
              <h3>${item.name}</h3>
              <span class="dot-leader" aria-hidden="true"></span>
              <span class="menu-price">~${formatMoney(item.price)}</span>
            </div>
            <p class="menu-desc">${item.desc}</p>
          </div>
          <div class="menu-item-footer">
            <div class="menu-tags">
              <span class="menu-cat-label">${getCategoryLabel(item.category)}</span>
              ${item.favorite ? '<span class="badge-fav">★ Google Fav</span>' : ''}
            </div>
            <button type="button" class="add-btn ${qty > 0 ? 'added' : ''}" data-add-id="${item.id}">
              ${qty > 0 ? `✓ In Check (${qty})` : '+ Add'}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.addId));
  });
}

// ==========================================================
// Guest Check Drawer
// ==========================================================
function addToCart(id) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (!item) return;
  state.cart[id] = (state.cart[id] || 0) + 1;
  saveCart();
  updateTicketUI();
  renderMenu();
  showToast(`Added ${item.name} to Guest Check`);
}

function updateQty(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id];
  else state.cart[id] = next;
  saveCart();
  updateTicketUI();
  renderMenu();
}

function clearCart() {
  state.cart = {};
  saveCart();
  updateTicketUI();
  renderMenu();
  showToast('Guest Check cleared');
}

function updateTicketUI() {
  const countEl = document.getElementById('ticket-count');
  const itemsEl = document.getElementById('ticket-items');
  const subEl = document.getElementById('ticket-subtotal');
  const copyBtn = document.getElementById('copy-order-btn');
  const clearBtn = document.getElementById('clear-ticket-btn');

  const entries = Object.entries(state.cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean);

  const totalCount = entries.reduce((s, e) => s + e.qty, 0);
  const subtotal = entries.reduce((s, e) => s + e.item.price * e.qty, 0);

  if (countEl) countEl.textContent = String(totalCount);
  if (subEl) subEl.textContent = formatMoney(subtotal);
  if (copyBtn) copyBtn.disabled = !entries.length;
  if (clearBtn) clearBtn.hidden = !entries.length;

  if (!itemsEl) return;
  if (!entries.length) {
    itemsEl.innerHTML = '<p class="ticket-empty">Your check is empty. Tap <strong>+ Add</strong> on any dish to build your phone-in order list.</p>';
    return;
  }

  itemsEl.innerHTML = entries
    .map(
      ({ item, qty }) => `
        <div class="ticket-row">
          <div>
            <strong>${item.name}</strong>
            <span class="ticket-row-price">~${formatMoney(item.price)} ea · ${formatMoney(item.price * qty)}</span>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Decrease ${item.name}">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Increase ${item.name}">+</button>
          </div>
        </div>
      `
    )
    .join('');

  itemsEl.querySelectorAll('[data-qty-dec]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyDec, -1)));
  itemsEl.querySelectorAll('[data-qty-inc]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyInc, 1)));
}

function openDrawer() {
  document.getElementById('ticket-drawer').hidden = false;
  document.getElementById('drawer-backdrop').hidden = false;
  document.getElementById('open-ticket-btn')?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  document.getElementById('ticket-drawer').hidden = true;
  document.getElementById('drawer-backdrop').hidden = true;
  document.getElementById('open-ticket-btn')?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function copyText(text, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
  } else {
    fallbackCopy(text, msg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(msg);
  } catch {
    showToast('Unable to copy automatically.');
  }
  ta.remove();
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2500);
}

// ==========================================================
// Init
// ==========================================================
function init() {
  updateOpenStatus();
  renderGallery();
  renderCategoryTabs();
  renderMenu();
  updateTicketUI();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 14), { passive: true });

  // Mobile nav
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      })
    );
  }

  // Quick-add buttons on Signature cards
  document.querySelectorAll('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.quickAdd));
  });

  // Category jump links
  const searchInput = document.getElementById('menu-search');
  const favBtn = document.getElementById('fav-filter-btn');

  document.querySelectorAll('[data-jump-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.jumpCategory;
      state.favoritesOnly = false;
      state.searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (favBtn) favBtn.setAttribute('aria-pressed', 'false');
      renderCategoryTabs();
      renderMenu();
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  favBtn?.addEventListener('click', () => {
    state.favoritesOnly = !state.favoritesOnly;
    favBtn.setAttribute('aria-pressed', String(state.favoritesOnly));
    renderMenu();
  });

  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.favoritesOnly = false;
    if (searchInput) searchInput.value = '';
    if (favBtn) favBtn.setAttribute('aria-pressed', 'false');
    renderCategoryTabs();
    renderMenu();
  });

  // Drawer
  document.getElementById('open-ticket-btn')?.addEventListener('click', openDrawer);
  document.getElementById('close-ticket-btn')?.addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);
  document.getElementById('clear-ticket-btn')?.addEventListener('click', clearCart);

  document.getElementById('copy-order-btn')?.addEventListener('click', () => {
    const lines = ['Sunshine Cafe Order (3113 N Oakwood Ave, Muncie):'];
    let total = 0;
    Object.entries(state.cart).forEach(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (item) {
        lines.push(`- ${qty}x ${item.name} (~${formatMoney(item.price * qty)})`);
        total += item.price * qty;
      }
    });
    lines.push(`Est. Subtotal: ~${formatMoney(total)}`);
    copyText(lines.join('\n'), 'Order list copied!');
  });

  document.getElementById('copy-address-btn')?.addEventListener('click', () => {
    copyText('3113 N Oakwood Ave, Muncie, IN 47304', 'Address copied!');
  });

  // Lightbox controls
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => openLightbox(state.lightboxIndex + 1));
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeLightbox();
    }
    const lb = document.getElementById('lightbox');
    if (lb && !lb.hidden) {
      if (e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
    }
  });
}

document.addEventListener('DOMContentLoaded', init);

// ============================================================
//  KEVAJO – app.js  |  Panier · Recherche · Filtres · Slider
// ============================================================

/* ── DATA : Produits ── */
const PRODUCTS = [
  // ── Montres Homme ──
  {
    id: 1, name: "Fossil Montre Grant Homme – Chronographe Quartz Cuir",
    category: "montres-homme", categoryLabel: "Montres Homme",
    price: 169000, oldPrice: 199000, discount: 15,
    image: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/613HulnJdxL._AC_SX679_.jpg",
    badge: "sale", dubai: true, rating: 4.5, reviews: 42, isNew: false
  },
  {
    id: 2, name: "FOSSIL Coachman Homme – Chronographe Acier Inoxydable 45mm",
    category: "montres-homme", categoryLabel: "Montres Homme",
    price: 169000, oldPrice: 199000, discount: 15,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/613HulnJdxL._AC_SX679_.jpg",
    badge: "sale", dubai: true, rating: 4.8, reviews: 67, isNew: false
  },
  {
    id: 3, name: "Fossil Grant Homme – Quartz Bracelet Cuir & Acier",
    category: "montres-homme", categoryLabel: "Montres Homme",
    price: 169000, oldPrice: 230000, discount: 27,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.6, reviews: 31, isNew: false
  },
  {
    id: 4, name: "Casio G-Shock Homme – Résistant aux Chocs & Étanche",
    category: "montres-homme", categoryLabel: "Montres Homme",
    price: 89000, oldPrice: 120000, discount: 26,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    badge: "new", dubai: false, rating: 4.9, reviews: 114, isNew: true
  },
  // ── Montres Femme ──
  {
    id: 5, name: "Michael Kors Parker Femme – Bracelet en Acier Rosé",
    category: "montres-femme", categoryLabel: "Montres Femme",
    price: 145000, oldPrice: 180000, discount: 19,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.7, reviews: 88, isNew: false
  },
  {
    id: 6, name: "Seiko Femme – Quartz Cadran Blanc Bracelet Cuir",
    category: "montres-femme", categoryLabel: "Montres Femme",
    price: 78000, oldPrice: 99000, discount: 21,
    image: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.4, reviews: 55, isNew: false
  },
  // ── Bagages & Sacs ──
  {
    id: 7, name: "Puma Phase – Sac à Dos Unisexe Noir",
    category: "bagages", categoryLabel: "Bagages & Sacs",
    price: 22000, oldPrice: 26000, discount: 15,
    image: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/06/71E9dnR2KDL._AC_SL1500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.3, reviews: 76, isNew: false
  },
  {
    id: 8, name: "Adidas Classic – Sac à Dos Femme Rose Poudré",
    category: "bagages", categoryLabel: "Bagages & Sacs",
    price: 19500, oldPrice: 24000, discount: 19,
    image: "https://kevajo.com/wp-content/uploads/2022/06/71E9dnR2KDL._AC_SL1500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    badge: "new", dubai: false, rating: 4.6, reviews: 39, isNew: true
  },
  {
    id: 9, name: "Samsonite Valise 4 Roues – Cabine 55 cm",
    category: "bagages", categoryLabel: "Bagages & Sacs",
    price: 115000, oldPrice: 150000, discount: 23,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.8, reviews: 52, isNew: false
  },
  // ── Mode Homme ──
  {
    id: 10, name: "Polo Ralph Lauren – T-Shirt Homme Classic Fit Blanc",
    category: "mode-homme", categoryLabel: "Mode Homme",
    price: 32000, oldPrice: 42000, discount: 24,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.5, reviews: 97, isNew: false
  },
  {
    id: 11, name: "Nike Air Max 270 – Chaussures Running Homme",
    category: "mode-homme", categoryLabel: "Mode Homme",
    price: 98000, oldPrice: 130000, discount: 25,
    image: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    badge: "new", dubai: false, rating: 4.9, reviews: 203, isNew: true
  },
  {
    id: 12, name: "Lacoste Polo Homme – Coton Piqué Manches Courtes",
    category: "mode-homme", categoryLabel: "Mode Homme",
    price: 45000, oldPrice: 62000, discount: 27,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.6, reviews: 63, isNew: false
  },
  // ── Mode Femme ──
  {
    id: 13, name: "Zara – Robe Midi Fleurie Femme Été 2025",
    category: "mode-femme", categoryLabel: "Mode Femme",
    price: 28000, oldPrice: 38000, discount: 26,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    badge: "new", dubai: false, rating: 4.4, reviews: 78, isNew: true
  },
  {
    id: 14, name: "Guess – Sac à Main Femme Cuir Camel",
    category: "mode-femme", categoryLabel: "Mode Femme",
    price: 65000, oldPrice: 88000, discount: 26,
    image: "https://kevajo.com/wp-content/uploads/2022/06/71E9dnR2KDL._AC_SL1500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.7, reviews: 44, isNew: false
  },
  {
    id: 15, name: "Nike Air Force 1 Femme – Blanc/Rose Gold",
    category: "mode-femme", categoryLabel: "Mode Femme",
    price: 85000, oldPrice: 105000, discount: 19,
    image: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.8, reviews: 129, isNew: false
  },
  // ── Électroménager ──
  {
    id: 16, name: "Samsung TV 32\" LED Smart TV – Résolution Full HD",
    category: "electromenager", categoryLabel: "Électroménager",
    price: 189000, oldPrice: 250000, discount: 24,
    image: "https://kevajo.com/wp-content/uploads/2025/10/BON-PLAN-TV-32-POUCES.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.6, reviews: 86, isNew: false
  },
  {
    id: 17, name: "LG Réfrigérateur Double Porte 380L – No Frost",
    category: "electromenager", categoryLabel: "Électroménager",
    price: 420000, oldPrice: 550000, discount: 24,
    image: "https://kevajo.com/wp-content/uploads/2025/12/Plan-de-travail-1-copie-2.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2025/10/BON-PLAN-TV-32-POUCES.jpg",
    badge: "sale", dubai: false, rating: 4.7, reviews: 54, isNew: false
  },
  {
    id: 18, name: "Tefal – Fer à Repasser Vapeur 2800W Anti-Calcaire",
    category: "electromenager", categoryLabel: "Électroménager",
    price: 38000, oldPrice: 50000, discount: 24,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    badge: "new", dubai: false, rating: 4.5, reviews: 71, isNew: true
  },
  {
    id: 19, name: "Hisense Climatiseur 1.5CV Inverter – Froid/Chaud",
    category: "electromenager", categoryLabel: "Électroménager",
    price: 295000, oldPrice: 380000, discount: 22,
    image: "https://kevajo.com/wp-content/uploads/2025/10/BON-PLAN-TV-32-POUCES.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2025/12/Plan-de-travail-1-copie-2.jpg",
    badge: "sale", dubai: false, rating: 4.8, reviews: 32, isNew: false
  },
  // ── Produits Bébé ──
  {
    id: 20, name: "Chicco – Poussette Trio Urban Plus Grise",
    category: "bebe", categoryLabel: "Produits Bébé",
    price: 185000, oldPrice: 240000, discount: 23,
    image: "https://kevajo.com/wp-content/uploads/2025/09/banner-bb.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.9, reviews: 28, isNew: false
  },
  {
    id: 21, name: "Pampers – Couches Premium Protection T4 (9-14 kg) x174",
    category: "bebe", categoryLabel: "Produits Bébé",
    price: 24500, oldPrice: 30000, discount: 18,
    image: "https://kevajo.com/wp-content/uploads/2025/09/banner-bb.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    badge: "new", dubai: false, rating: 4.8, reviews: 145, isNew: true
  },
  {
    id: 22, name: "Philips Avent – Stérilisateur Électrique Vapeur 6 Biberons",
    category: "bebe", categoryLabel: "Produits Bébé",
    price: 58000, oldPrice: 75000, discount: 23,
    image: "https://kevajo.com/wp-content/uploads/2025/09/banner-bb.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.7, reviews: 61, isNew: false
  },
  // ── Accessoires ──
  {
    id: 23, name: "Sony WH-1000XM5 – Casque Bluetooth Réducteur de Bruit",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 245000, oldPrice: 320000, discount: 23,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.9, reviews: 312, isNew: false
  },
  {
    id: 24, name: "Apple AirPods Pro 2 – Écouteurs Sans Fil avec ANC",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 189000, oldPrice: 240000, discount: 21,
    image: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.8, reviews: 267, isNew: false
  },
  {
    id: 25, name: "Xiaomi Mi Band 8 – Bracelet Connecté Sport Fitness",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 25000, oldPrice: 34000, discount: 26,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    badge: "new", dubai: false, rating: 4.5, reviews: 189, isNew: true
  },
  {
    id: 26, name: "Anker PowerCore 20000mAh – Batterie Externe 2 Ports USB",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 22000, oldPrice: 30000, discount: 27,
    image: "https://kevajo.com/wp-content/uploads/2022/06/Nouveau-projet3-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/06/71E9dnR2KDL._AC_SL1500_-600x498.jpg",
    badge: "sale", dubai: false, rating: 4.7, reviews: 94, isNew: false
  },
  {
    id: 27, name: "Ray-Ban Wayfarer – Lunettes de Soleil Classiques",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 76000, oldPrice: 98000, discount: 22,
    image: "https://kevajo.com/wp-content/uploads/2022/07/61wsYmTJOKL._AC_SY500_-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/07/61omlTzpFYL._AC_SY500_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.6, reviews: 58, isNew: false
  },
  {
    id: 28, name: "Parfum Homme – Hugo Boss Bottled EDT 100ml",
    category: "accessoires", categoryLabel: "Accessoires",
    price: 88000, oldPrice: 115000, discount: 23,
    image: "https://kevajo.com/wp-content/uploads/2022/09/Nouveau-projet6-600x498.jpg",
    imageHover: "https://kevajo.com/wp-content/uploads/2022/09/51CyYMcxgLS_AC_SX466_-600x498.jpg",
    badge: "sale", dubai: true, rating: 4.8, reviews: 73, isNew: false
  }
];

// ── Panier ──
let cart = JSON.parse(localStorage.getItem('kevajo_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('kevajo_wishlist') || '[]');

function saveCart() { localStorage.setItem('kevajo_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('kevajo_wishlist', JSON.stringify(wishlist)); }

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${product.name.substring(0, 40)}…" ajouté au panier`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 350);
}

function renderCartItems() {
  const list = document.getElementById('cart-items-list');
  const footer = document.getElementById('cart-footer');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 7M17 13l1.4 7M9 20a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"/></svg>
        <p>Votre panier est vide</p>
        <small>Découvrez nos produits et ajoutez-en !</small>
      </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  list.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${p.id}">
        <img class="cart-item-img" src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/72x72?text=IMG'">
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(p.price)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
            <button class="cart-item-remove" onclick="removeFromCart(${p.id})" title="Supprimer">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  const subtotalEl = document.getElementById('cart-subtotal-price');
  if (subtotalEl) subtotalEl.textContent = formatPrice(getCartTotal());
}

function toggleCart() {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  const isOpen = drawer.classList.contains('open');
  if (!isOpen) {
    renderCartItems();
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ── Wishlist ──
function toggleWishlist(productId) {
  const idx = wishlist.indexOf(productId);
  if (idx > -1) {
    wishlist.splice(idx, 1);
  } else {
    wishlist.push(productId);
  }
  saveWishlist();
  updateWishlistButtons();
}

function updateWishlistButtons() {
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    btn.classList.toggle('active', wishlist.includes(id));
  });
}

// ── Format Prix ──
function formatPrice(n) {
  return n.toLocaleString('fr-FR') + ' CFA';
}

// ── Render Products ──
let currentFilter = 'all';
let currentSort = 'default';
let visibleCount = 12;

function getFilteredProducts() {
  let prods = [...PRODUCTS];
  if (currentFilter !== 'all') {
    prods = prods.filter(p => p.category === currentFilter);
  }
  const q = (document.getElementById('header-search-input')?.value || '').toLowerCase().trim();
  if (q) prods = prods.filter(p => p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q));
  switch (currentSort) {
    case 'price-asc': prods.sort((a, b) => a.price - b.price); break;
    case 'price-desc': prods.sort((a, b) => b.price - a.price); break;
    case 'rating': prods.sort((a, b) => b.rating - a.rating); break;
    case 'new': prods.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    case 'discount': prods.sort((a, b) => b.discount - a.discount); break;
  }
  return prods;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  for (let i = full + (half ? 1 : 0); i < 5; i++) s += '☆';
  return s;
}

function buildProductCard(p) {
  const badgeHTML = p.badge === 'sale'
    ? `<span class="badge badge-sale">-${p.discount}%</span>`
    : `<span class="badge badge-new">Nouveau</span>`;
  const dubaiHTML = p.dubai ? `<span class="badge badge-dubai">Dubai Mall</span>` : '';

  return `
    <div class="product-card animate-on-scroll" data-category="${p.category}" data-id="${p.id}">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/400x300/f3f4f6/9ca3af?text=Kevajo'">
        <div class="product-image-hover">
          <img src="${p.imageHover}" alt="${p.name} hover" loading="lazy" onerror="this.src='https://placehold.co/400x300/f3f4f6/9ca3af?text=Kevajo'">
        </div>
        <div class="product-badges">${badgeHTML}${dubaiHTML}</div>
        <button class="product-wishlist ${wishlist.includes(p.id) ? 'active' : ''}" data-id="${p.id}" onclick="toggleWishlist(${p.id})" title="Wishlist">
          <svg fill="${wishlist.includes(p.id) ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
        <div class="product-actions">
          <button class="btn-add-cart" onclick="addToCart(${p.id})">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 7M17 13l1.4 7M9 20a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"/></svg>
            Ajouter au panier
          </button>
          <button class="btn-quick-view" onclick="openQuickView(${p.id})" title="Aperçu rapide">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${p.categoryLabel}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          <span class="price-current">${formatPrice(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          ${p.discount ? `<span class="price-discount">-${p.discount}%</span>` : ''}
        </div>
        <div class="product-stars">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="review-count">(${p.reviews})</span>
        </div>
      </div>
    </div>`;
}

function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const filtered = getFilteredProducts();
  const toShow = filtered.slice(0, visibleCount);

  grid.innerHTML = toShow.length > 0
    ? toShow.map(buildProductCard).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-light);">
        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="margin:0 auto 12px;opacity:.4"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <p>Aucun produit trouvé pour cette recherche.</p>
      </div>`;

  const loadMoreWrap = document.getElementById('load-more-wrap');
  if (loadMoreWrap) {
    loadMoreWrap.style.display = filtered.length > visibleCount ? 'block' : 'none';
  }

  requestAnimationFrame(() => {
    grid.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
      setTimeout(() => el.classList.add('animated'), i * 60);
    });
  });
  updateWishlistButtons();
}

// ── Filter Tabs ──
function initFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      visibleCount = 12;
      renderProducts();
    });
  });
  const sortEl = document.getElementById('sort-select');
  if (sortEl) {
    sortEl.addEventListener('change', () => { currentSort = sortEl.value; renderProducts(); });
  }
  const loadMoreBtn = document.getElementById('load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 8;
      renderProducts();
    });
  }
}

// ── Quick View ──
function openQuickView(productId) {
  const p = PRODUCTS.find(pr => pr.id === productId);
  if (!p) return;
  const modal = document.getElementById('quick-view-modal');
  modal.innerHTML = `
    <div class="modal-box" style="position:relative;">
      <button class="modal-close" onclick="closeQuickView()">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
      <div class="modal-inner">
        <div class="modal-img"><img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/400x400?text=Kevajo'"></div>
        <div class="modal-body">
          <div class="product-category" style="margin-bottom:6px">${p.categoryLabel}</div>
          <h2 style="font-size:18px;font-weight:700;color:var(--navy);margin-bottom:10px;line-height:1.4">${p.name}</h2>
          <div class="product-stars" style="margin-bottom:14px">
            <span class="stars">${renderStars(p.rating)}</span>
            <span class="review-count">(${p.reviews} avis)</span>
          </div>
          <div class="product-price" style="margin-bottom:16px">
            <span class="price-current" style="font-size:22px">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
            ${p.discount ? `<span class="price-discount">-${p.discount}%</span>` : ''}
          </div>
          <p style="font-size:13.5px;color:var(--text-light);line-height:1.7;margin-bottom:22px">
            ${p.dubai ? '📦 Expédié depuis Dubaï en 10 jours ouvrables.' : '📦 Livraison en 2-3 jours ouvrables en Côte d\'Ivoire.'}
            Paiement à la livraison disponible. Retour accepté sous 14 jours.
          </p>
          <button class="btn-add-cart" style="width:100%;padding:13px;border-radius:10px;font-size:14.5px" onclick="addToCart(${p.id});closeQuickView()">
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 7M17 13l1.4 7M9 20a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2z"/></svg>
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>`;
  const overlay = document.getElementById('quick-view-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  document.getElementById('quick-view-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Live Search ──
function initSearch() {
  const input = document.getElementById('header-search-input');
  const dropdown = document.getElementById('search-results-dropdown');
  if (!input || !dropdown) return;

  let timeout;
  input.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const q = input.value.toLowerCase().trim();
      if (q.length < 2) { dropdown.classList.remove('open'); return; }
      const results = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q)).slice(0, 6);
      if (results.length === 0) { dropdown.classList.remove('open'); return; }
      dropdown.innerHTML = results.map(p => `
        <div class="search-result-item" onclick="handleSearchClick(${p.id})">
          <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/48x48?text=K'">
          <div>
            <div class="search-result-name">${p.name.substring(0, 55)}${p.name.length > 55 ? '…' : ''}</div>
            <div class="search-result-price">${formatPrice(p.price)}</div>
          </div>
        </div>`).join('');
      dropdown.classList.add('open');
      // Also filter products section
      renderProducts();
    }, 250);
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.header-search')) dropdown.classList.remove('open');
  });

  document.getElementById('search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    dropdown.classList.remove('open');
    renderProducts();
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function handleSearchClick(productId) {
  document.getElementById('search-results-dropdown')?.classList.remove('open');
  openQuickView(productId);
}

// ── HERO SLIDER ──
function initSlider() {
  const wrapper = document.querySelector('.slides-wrapper');
  const dots = document.querySelectorAll('.slider-dot');
  if (!wrapper) return;
  const total = document.querySelectorAll('.slide').length;
  let current = 0;
  let timer;

  function goTo(n) {
    current = (n + total) % total;
    wrapper.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    document.querySelectorAll('.slide').forEach((s, i) => s.classList.toggle('active', i === current));
  }

  function start() { timer = setInterval(() => goTo(current + 1), 5500); }
  function stop() { clearInterval(timer); }

  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); goTo(i); start(); }));
  document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => { stop(); goTo(current - 1); start(); });
  document.querySelector('.slider-arrow.next')?.addEventListener('click', () => { stop(); goTo(current + 1); start(); });
  wrapper.addEventListener('touchstart', e => { stop(); wrapper._tx = e.touches[0].clientX; });
  wrapper.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - wrapper._tx;
    if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
    start();
  });

  goTo(0);
  start();
}

// ── STICKY HEADER ──
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── MOBILE MENU ──
function initMobileMenu() {
  const btn = document.getElementById('hamburger-btn');
  const nav = document.getElementById('mobile-nav');
  const close = document.getElementById('mobile-nav-close');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  close?.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('active');
    document.body.style.overflow = '';
  });
}

// ── SCROLL ANIMATIONS ──
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animated'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ── TOAST ──
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('.toast-message').textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ── NEWSLETTER ──
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value;
    if (email) {
      showToast('✓ Merci ! Vous êtes inscrit à la newsletter.');
      form.reset();
    }
  });
}

// ── CATEGORY CLICK FILTER ──
function filterByCategory(cat) {
  currentFilter = cat;
  visibleCount = 12;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === cat));
  renderProducts();
  document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();
  renderProducts();
  initFilterTabs();
  initSlider();
  initStickyHeader();
  initMobileMenu();
  initScrollAnimations();
  initSearch();
  initNewsletter();

  // Cart toggle
  document.getElementById('cart-btn')?.addEventListener('click', toggleCart);
  document.getElementById('cart-overlay')?.addEventListener('click', toggleCart);

  // Quick view overlay close
  document.getElementById('quick-view-overlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeQuickView();
  });
});

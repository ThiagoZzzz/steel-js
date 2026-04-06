// DOM
let productGridEl = null;
let filterBarEl = null;
let activeCategory = 'All';

function createProductCardHTML(product) {
  return `
    <article class="product-card" role="listitem" data-id="${product.id}" data-category="${product.category}">
      <div class="card-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="card-info">
        <div class="card-text">
          <h3 class="card-name">${product.name.toUpperCase()}</h3>
          <p class="card-desc">${product.description}</p>
          <span class="card-category-badge">${product.category}</span>
        </div>
        <div class="card-meta">
          <span class="card-price">$${product.price}</span>
          <button
            class="add-cart-btn"
            data-product-id="${product.id}"
            aria-label="Add ${product.name.toUpperCase()} to cart"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(category = 'All') {
  if (!productGridEl) return;

  const filtered = category === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === category);

  const countEl = document.getElementById('products-count');
  if (countEl) countEl.textContent = `${filtered.length} timepiece${filtered.length !== 1 ? 's' : ''} available`;

  productGridEl.innerHTML = filtered.map(createProductCardHTML).join('');

  productGridEl.querySelectorAll('[data-product-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find((p) => p.id === Number(btn.dataset.productId));
      if (product) addToCart(product);
    });
  });
}

// genera la barra de filtros
function buildFilterBar() {
  if (!filterBarEl) return;

  filterBarEl.innerHTML = PRODUCT_CATEGORIES.map((cat) => `
    <button
      class="filter-btn${cat === activeCategory ? ' active' : ''}"
      data-category="${cat}"
      aria-pressed="${cat === activeCategory}"
    >
      ${cat}
    </button>
  `).join('');

  filterBarEl.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      /* Update aria + active class */
      filterBarEl.querySelectorAll('.filter-btn').forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive);
      });
      renderProducts(activeCategory);
    });
  });
}

// inicializa la lógica de productos
function initProducts() {
  productGridEl = document.getElementById('product-grid');
  filterBarEl = document.getElementById('filter-bar');

  buildFilterBar();
  renderProducts('All');
}

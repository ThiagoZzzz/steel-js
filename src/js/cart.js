const CART_STORAGE_KEY = 'steel_cart';

// DOM
let cartDrawer = null;
let cartOverlay = null;
let cartItemsWrapper = null;
let cartSubtotalEl = null;
let cartTotalEl = null;
let cartBadgeEl = null;
let cartEmptyEl = null;
let cartContentEl = null;
let cartCleanBtn = null;

let toastContainer = null;

// estados
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

// operaciones sobre el carrito
function saveCart(cartItems) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}

function cleanCart() {
  cartCleanBtn = document.getElementById('cart-clean-btn');
  let cart = loadCart();

  if (cart.length < 1) {
    showToast('The cart is empty');
    return;
  }

  cart = [];

  saveCart(cart);
  refreshCartUI();
  showToast('The cart was emptied');
}

function addToCart(product) {
  const cart = loadCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  refreshCartUI();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  const cart = loadCart();
  const updated = cart.filter((item) => item.id !== productId);
  saveCart(updated);
  refreshCartUI();
}

function changeQuantity(productId, delta) {
  const cart = loadCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  refreshCartUI();
}

// sincronizar estados con UI
function refreshCartUI() {
  const cart = loadCart();
  updateCartBadge(cart);
  renderCartItems(cart);
}

function updateCartBadge(cart) {
  if (!cartBadgeEl) return;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadgeEl.textContent = totalItems;
  cartBadgeEl.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCartItems(cart) {
  if (!cartItemsWrapper) return;

  const isEmpty = cart.length === 0;

  if (cartEmptyEl) cartEmptyEl.style.display = isEmpty ? 'flex' : 'none';
  if (cartContentEl) cartContentEl.style.display = isEmpty ? 'none' : 'flex';

  if (isEmpty) {
    cartItemsWrapper.innerHTML = '';
    return;
  }

  // calcular subtotal
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // renderizar cada item como un componente HTML
  cartItemsWrapper.innerHTML = cart.map((item) => createCartItemHTML(item)).join('');

  // botones de eliminar
  cartItemsWrapper.querySelectorAll('[data-remove-id]').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.removeId)));
  });

  // botones de cantidad
  cartItemsWrapper.querySelectorAll('[data-qty-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.qtyId);
      const delta = Number(btn.dataset.delta);
      changeQuantity(id, delta);
    });
  });

  if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal}`;
  if (cartTotalEl) cartTotalEl.textContent = `$${subtotal}`;
}

function createCartItemHTML(item) {
  return `
    <div class="cart-item" data-id="${item.id}">
      <div class="item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="item-info">
        <h4 class="item-name">${item.name}</h4>
        <p class="item-desc">${item.description}</p>
        <div class="item-quantity-row">
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">−</button>
          <span class="qty-value">${item.quantity}</span>
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
        <p class="item-price">$${item.price * item.quantity}</p>
      </div>
      <button class="item-remove" data-remove-id="${item.id}" aria-label="Remove ${item.name} from cart">✕</button>
    </div>
  `;
}

// controles del drawer
function openCartDrawer() {
  cartDrawer?.classList.add('open');
  cartOverlay?.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  cartDrawer?.classList.remove('open');
  cartOverlay?.classList.remove('visible');
  document.body.style.overflow = '';
}

function showToast(message) {
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.setAttribute('role', 'status');
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('toast--visible'));

  setTimeout(() => {
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, 2800);
}


function initCart() {
  cartDrawer = document.getElementById('cart-drawer');
  cartOverlay = document.getElementById('cart-overlay');
  cartItemsWrapper = document.getElementById('cart-items-wrapper');
  cartSubtotalEl = document.getElementById('cart-subtotal');
  cartTotalEl = document.getElementById('cart-total');
  cartBadgeEl = document.getElementById('cart-badge');
  cartEmptyEl = document.getElementById('cart-empty');
  cartContentEl = document.getElementById('cart-content');
  toastContainer = document.getElementById('toast-container');
  cartCleanBtn = document.getElementById('cart-clean-btn');

  // icono del carrito → abrir drawer
  document.getElementById('cart-icon-btn')?.addEventListener('click', openCartDrawer);

  // overlay / botón de cerrar → cerrar drawer
  cartOverlay?.addEventListener('click', closeCartDrawer);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCartDrawer);

  // botón de limpiar carrito
  cartCleanBtn?.addEventListener('click', cleanCart);

  // botón de checkout
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    showToast('Checkout coming soon!');
  });

  refreshCartUI();
}

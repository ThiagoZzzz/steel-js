let isMenuOpen = false;

// DOM
let navEl = null;
let menuBtnEl = null;
let menuListEl = null;
let menuIconEl = null;

function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  applyMenuState();
}

function closeMenu() {
  isMenuOpen = false;
  applyMenuState();
}

// aplica el estado al DOM
function applyMenuState() {
  navEl?.classList.toggle('menu-open', isMenuOpen);
  menuBtnEl?.setAttribute('aria-expanded', String(isMenuOpen));
  menuBtnEl?.setAttribute('aria-label', isMenuOpen ? 'Close menu' : 'Open menu');

  // intercalar icon: ✕ , ≡ 
  if (menuIconEl) {
    menuIconEl.src = isMenuOpen
      ? './src/public/close.svg'
      : './src/public/menu-alt-1.svg';
  }
}

// cierra el menu al hacer click fuera del navbar
function handleOutsideClick(event) {
  if (isMenuOpen && navEl && !navEl.contains(event.target)) {
    closeMenu();
  }
}

// inicializar lógica del menú y eventos
function initMenu() {
  navEl = document.getElementById('main-nav');
  menuBtnEl = document.getElementById('menu-btn');
  menuListEl = document.getElementById('menu-list');
  menuIconEl = document.getElementById('menu-icon');

  if (!navEl || !menuBtnEl) return;

  menuBtnEl.addEventListener('click', toggleMenu);

  // cierra el menu al hacer click en cualquier link del navbar
  menuListEl?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // cierra el menu al hacer click fuera del navbar
  document.addEventListener('click', handleOutsideClick);

  // cierra el menu al presionar el escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) closeMenu();
  });
}

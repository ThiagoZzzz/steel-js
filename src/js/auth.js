// estado
let activePanel = 'login';

// DOM
let authOverlayEl = null;
let loginPanelEl = null;
let signupPanelEl = null;
let successStateEl = null;

// abrir / cerrar
function openAuthModal(panel = 'login') {
  showPanel(panel);
  authOverlayEl?.classList.add('visible');
  document.body.style.overflow = 'hidden';

  const firstInput = authOverlayEl?.querySelector(`#${panel}-panel input`);
  setTimeout(() => firstInput?.focus(), 50);
}

// acciones sobre modal
function closeAuthModal() {
  authOverlayEl?.classList.remove('visible');
  document.body.style.overflow = '';
  resetAuthForms();
}

function showPanel(panel) {
  activePanel = panel;

  loginPanelEl?.classList.toggle('active', panel === 'login');
  signupPanelEl?.classList.toggle('active', panel === 'signup');
  successStateEl?.classList.remove('active');
}

function resetAuthForms() {
  authOverlayEl?.querySelectorAll('.auth-form').forEach((form) => {
    form.reset();
    form.querySelectorAll('.input-invalid, .input-valid').forEach((el) => {
      el.classList.remove('input-invalid', 'input-valid');
    });
    form.querySelectorAll('.input-error').forEach((el) => {
      el.textContent = '';
    });
  });
}

// validaciones
function applyFieldState(inputEl, errorEl, errorMessage) {
  const hasError = errorMessage.length > 0;
  if (errorEl) errorEl.textContent = errorMessage;
  inputEl.classList.toggle('input-invalid', hasError);
  inputEl.classList.toggle('input-valid', !hasError);
}

function validateLoginFields(email, password) {
  return {
    email: !email.trim()
      ? 'Email is required.'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? 'Enter a valid email address.'
        : '',
    password: !password
      ? 'Password is required.'
      : password.length < 6
        ? 'Password must be at least 6 characters.'
        : '',
  };
}

function validateSignupFields(email, password, confirm) {
  const errors = validateLoginFields(email, password);
  errors.confirm = !confirm
    ? 'Please confirm your password.'
    : confirm !== password
      ? 'Passwords do not match.'
      : '';
  return errors;
}

// submit handlers
function handleLoginSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const emailInput = form.querySelector('#login-email');
  const passwordInput = form.querySelector('#login-password');
  const emailError = form.querySelector('[data-error="login-email"]');
  const passwordError = form.querySelector('[data-error="login-password"]');

  const errors = validateLoginFields(emailInput.value, passwordInput.value);

  applyFieldState(emailInput, emailError, errors.email);
  applyFieldState(passwordInput, passwordError, errors.password);

  if (!errors.email && !errors.password) {
    showAuthSuccess('Welcome back!', 'You have signed in successfully.');
  } else {
    form.querySelector('.input-invalid')?.focus();
  }
}

function handleSignupSubmit(event) {
  event.preventDefault();
  const form = event.target;

  const emailInput = form.querySelector('#signup-email');
  const passwordInput = form.querySelector('#signup-password');
  const confirmInput = form.querySelector('#signup-confirm');
  const emailError = form.querySelector('[data-error="signup-email"]');
  const passwordError = form.querySelector('[data-error="signup-password"]');
  const confirmError = form.querySelector('[data-error="signup-confirm"]');

  const errors = validateSignupFields(
    emailInput.value,
    passwordInput.value,
    confirmInput.value,
  );

  applyFieldState(emailInput, emailError, errors.email);
  applyFieldState(passwordInput, passwordError, errors.password);
  applyFieldState(confirmInput, confirmError, errors.confirm);

  if (!errors.email && !errors.password && !errors.confirm) {
    showAuthSuccess('Account created!', 'Welcome to STEEL.');
  } else {
    form.querySelector('.input-invalid')?.focus();
  }
}

// cartel success
function showAuthSuccess(title, message) {
  if (!successStateEl) return;

  successStateEl.querySelector('.auth-success-title').textContent = title;
  successStateEl.querySelector('.auth-success-msg').textContent = message;

  loginPanelEl?.classList.remove('active');
  signupPanelEl?.classList.remove('active');
  successStateEl.classList.add('active');

  setTimeout(closeAuthModal, 2000);
}

function attachLiveValidation(inputEl, errorEl, validatorFn) {
  if (!inputEl) return;
  inputEl.addEventListener('blur', () => applyFieldState(inputEl, errorEl, validatorFn(inputEl.value)));
  inputEl.addEventListener('input', () => {
    if (inputEl.classList.contains('input-invalid')) {
      applyFieldState(inputEl, errorEl, validatorFn(inputEl.value));
    }
  });
}

function initAuth() {
  authOverlayEl = document.getElementById('auth-overlay');
  loginPanelEl = document.getElementById('login-panel');
  signupPanelEl = document.getElementById('signup-panel');
  successStateEl = document.getElementById('auth-success-state');

  if (!authOverlayEl) return;

  // click en overlay
  authOverlayEl.addEventListener('click', (e) => {
    if (e.target === authOverlayEl) closeAuthModal();
  });

  // boton cerrar
  document.getElementById('auth-close-btn')?.addEventListener('click', closeAuthModal);

  // tecla escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && authOverlayEl.classList.contains('visible')) closeAuthModal();
  });

  // switch panels
  document.getElementById('go-to-signup')?.addEventListener('click', () => showPanel('signup'));
  document.getElementById('go-to-login')?.addEventListener('click', () => showPanel('login'));

  // nav access
  document.getElementById('nav-access-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthModal('login');
  });

  // footer access
  document.getElementById('footer-access-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    openAuthModal('login');
  });

  // envío
  document.getElementById('login-form')?.addEventListener('submit', handleLoginSubmit);
  document.getElementById('signup-form')?.addEventListener('submit', handleSignupSubmit);

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    attachLiveValidation(
      loginForm.querySelector('#login-email'),
      loginForm.querySelector('[data-error="login-email"]'),
      (val) => (!val.trim() ? 'Email is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? 'Invalid email.' : ''),
    );
    attachLiveValidation(
      loginForm.querySelector('#login-password'),
      loginForm.querySelector('[data-error="login-password"]'),
      (val) => (!val ? 'Password is required.' : val.length < 6 ? 'At least 6 characters.' : ''),
    );
  }

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    attachLiveValidation(
      signupForm.querySelector('#signup-email'),
      signupForm.querySelector('[data-error="signup-email"]'),
      (val) => (!val.trim() ? 'Email is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? 'Invalid email.' : ''),
    );
    attachLiveValidation(
      signupForm.querySelector('#signup-password'),
      signupForm.querySelector('[data-error="signup-password"]'),
      (val) => (!val ? 'Password is required.' : val.length < 6 ? 'At least 6 characters.' : ''),
    );
    attachLiveValidation(
      signupForm.querySelector('#signup-confirm'),
      signupForm.querySelector('[data-error="signup-confirm"]'),
      (val) => {
        const pwd = signupForm.querySelector('#signup-password')?.value;
        return !val ? 'Please confirm your password.' : val !== pwd ? 'Passwords do not match.' : '';
      },
    );
  }
}

// reglas de validación
const MIN_MESSAGE_LENGTH = 20;

// valida los campos del formulario
function validateContactFields({ name, email, message }) {
  const errors = { name: '', email: '', message: '' };

  if (!name.trim()) {
    errors.name = 'Name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!message.trim()) {
    errors.message = 'Message is required.';
  } else if (message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Message must be at least ${MIN_MESSAGE_LENGTH} characters.`;
  }

  return errors;
}

// muestra o limpia un error inline
function setFieldState(inputEl, errorEl, errorMsg) {
  const hasError = errorMsg.length > 0;
  errorEl.textContent = errorMsg;
  inputEl.classList.toggle('input-invalid', hasError);
  inputEl.classList.toggle('input-valid', !hasError);
}

function resetFormState(formEl) {
  formEl.querySelectorAll('.input-invalid, .input-valid').forEach((el) => {
    el.classList.remove('input-invalid', 'input-valid');
  });
  formEl.querySelectorAll('[data-error]').forEach((el) => {
    el.textContent = '';
  });
}

// maneja el envio del formulario y muestra errores o éxito
function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;

  // valores de los inputs
  const nameInput = form.querySelector('#contact-name');
  const emailInput = form.querySelector('#contact-email');
  const messageInput = form.querySelector('#contact-msg');

  const nameError = form.querySelector('[data-error="name"]');
  const emailError = form.querySelector('[data-error="email"]');
  const messageError = form.querySelector('[data-error="message"]');
  const successBanner = form.querySelector('#contact-success');

  if (successBanner) successBanner.style.display = 'none';

  const errors = validateContactFields({
    name: nameInput.value,
    email: emailInput.value,
    message: messageInput.value,
  });

  setFieldState(nameInput, nameError, errors.name);
  setFieldState(emailInput, emailError, errors.email);
  setFieldState(messageInput, messageError, errors.message);

  const isValid = !errors.name && !errors.email && !errors.message;

  if (isValid) {
    if (successBanner) successBanner.style.display = 'flex';
    form.reset();
    resetFormState(form);
    showToast('Message sent successfully!');
  } else {
    const firstError = form.querySelector('.input-invalid');
    firstError?.focus();
  }
}

function attachRealtimeValidation(inputEl, errorEl, validatorFn) {
  inputEl.addEventListener('blur', () => {
    const error = validatorFn(inputEl.value);
    setFieldState(inputEl, errorEl, error);
  });

  inputEl.addEventListener('input', () => {
    if (inputEl.classList.contains('input-invalid')) {
      const error = validatorFn(inputEl.value);
      setFieldState(inputEl, errorEl, error);
    }
  });
}

// inicializa lógica de validación y formulario
function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', handleContactSubmit);

  attachRealtimeValidation(
    form.querySelector('#contact-name'),
    form.querySelector('[data-error="name"]'),
    (val) => (!val.trim() ? 'Name is required.' : val.trim().length < 2 ? 'At least 2 characters.' : ''),
  );

  attachRealtimeValidation(
    form.querySelector('#contact-email'),
    form.querySelector('[data-error="email"]'),
    (val) => (!val.trim() ? 'Email is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? 'Invalid email.' : ''),
  );

  attachRealtimeValidation(
    form.querySelector('#contact-msg'),
    form.querySelector('[data-error="message"]'),
    (val) => (!val.trim() ? 'Message is required.' : val.trim().length < MIN_MESSAGE_LENGTH ? `Min ${MIN_MESSAGE_LENGTH} characters.` : ''),
  );
}
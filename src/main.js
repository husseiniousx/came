import './styles.css';

function enableSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  for (const link of links) {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nav = document.querySelector('.site-nav');
        if (nav && nav.classList.contains('open')) toggleNav(false);
      }
    });
  }
}

function toggleNav(forceState) {
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.nav-toggle');
  if (!nav || !toggle) return;
  const isOpen = typeof forceState === 'boolean' ? forceState : !nav.classList.contains('open');
  nav.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
}

function bindNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  if (!toggle) return;
  toggle.addEventListener('click', () => toggleNav());
}

function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function validateField(input) {
  const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
  if (!errorEl) return true;
  let valid = true;
  if (input.hasAttribute('required') && !input.value.trim()) {
    errorEl.textContent = 'This field is required';
    valid = false;
  } else if (input.type === 'email') {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
    errorEl.textContent = emailOk ? '' : 'Enter a valid email';
    valid = emailOk;
  } else {
    errorEl.textContent = '';
  }
  input.setAttribute('aria-invalid', String(!valid));
  return valid;
}

function bindForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const inputs = form.querySelectorAll('input[required], textarea[required]');
  inputs.forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => validateField(input));
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let allValid = true;
    inputs.forEach((input) => {
      const ok = validateField(input);
      if (!ok) allValid = false;
    });
    if (!allValid) return;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      const stored = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      stored.push({ ...payload, submittedAt: new Date().toISOString() });
      localStorage.setItem('contactSubmissions', JSON.stringify(stored));
      const success = form.querySelector('.form-success');
      if (success) success.hidden = false;
      form.reset();
    } catch (_) {
      // ignore storage errors in private mode
    }
  });
}

function init() {
  enableSmoothScrolling();
  bindNavToggle();
  bindForm();
  setYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}



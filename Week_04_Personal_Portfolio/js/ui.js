import { getSavedTheme, saveTheme } from './storage.js';

/* ---------- Theme (light / dark) ---------- */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  const button = document.getElementById('theme-toggle');
  if (button) button.setAttribute('aria-pressed', String(isDark));
}

function toggleTheme() {
  const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
  saveTheme(next);
}

function initTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(getSavedTheme() || (prefersDark ? 'dark' : 'light'));
  const button = document.getElementById('theme-toggle');
  if (button) button.addEventListener('click', toggleTheme);
}

/* ---------- Mobile menu ---------- */
function setMenuOpen(open) {
  document.getElementById('site-nav').classList.toggle('hidden', !open);
  document.getElementById('menu-toggle').setAttribute('aria-expanded', String(open));
}

function isMenuOpen() {
  return document.getElementById('menu-toggle').getAttribute('aria-expanded') === 'true';
}

function initMenu() {
  const nav = document.getElementById('site-nav');
  const button = document.getElementById('menu-toggle');
  if (!nav || !button) return;

  button.addEventListener('click', () => setMenuOpen(!isMenuOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      button.focus();
    }
  });
}

/* ---------- Contact form validation ---------- */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getErrorMessage(field) {
  const value = field.value.trim();

  if (field.type === 'checkbox') {
    return field.required && !field.checked ? field.dataset.required : '';
  }
  if (field.required && value === '') return field.dataset.required;
  if (value === '') return '';

  if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
    return 'Enter a valid email address, like name@example.com.';
  }
  if (field.minLength > 0 && value.length < field.minLength) {
    return `Please write at least ${field.minLength} characters.`;
  }
  if (field.validity.patternMismatch) {
    return 'Use only digits, spaces, + or - (7 to 15 characters).';
  }
  return '';
}

function showFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}-error`);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.classList.toggle('hidden', message === '');
  }
  field.setAttribute('aria-invalid', String(message !== ''));
}

function validateField(field) {
  const message = getErrorMessage(field);
  showFieldError(field, message);
  return message === '';
}

function showSuccess(visible) {
  const success = document.getElementById('form-success');
  if (success) success.classList.toggle('hidden', !visible);
}

function handleSubmit(event, form) {
  event.preventDefault();
  const fields = Array.from(form.querySelectorAll('input, select, textarea'));
  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length > 0) {
    showSuccess(false);
    invalidFields[0].focus();
    return;
  }

  form.reset();
  fields.forEach((field) => showFieldError(field, ''));
  showSuccess(true);
}

function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => handleSubmit(event, form));

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      showSuccess(false);
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });
}

/* ---------- Back to top ---------- */
const SCROLL_THRESHOLD = 300;

function updateBackToTop() {
  const button = document.getElementById('back-to-top');
  button.classList.toggle('hidden', window.scrollY < SCROLL_THRESHOLD);
}

function initBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return;

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0 }));
  updateBackToTop();
}

export function initUI() {
  initTheme();
  initMenu();
  initForm();
  initBackToTop();
}

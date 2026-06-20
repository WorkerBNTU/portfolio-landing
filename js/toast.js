import { closePopup } from './popup.js';

let hideTimer = null;

export function showToast(message, duration = 3000) {
  let toast = document.getElementById('toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  clearTimeout(hideTimer);
  toast.textContent = message;
  toast.classList.remove('toast--hide');
  toast.classList.add('toast--show');

  hideTimer = setTimeout(() => {
    toast.classList.add('toast--hide');
    toast.classList.remove('toast--show');
  }, duration);
}

export function initContactForm() {
  const form = document.querySelector('.popup__form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Спасибо! Сообщение получено — отвечу в ближайшее время.');
    form.reset();
    closePopup('popup');
  });
}

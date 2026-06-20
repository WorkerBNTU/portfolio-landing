import { lockScroll, unlockScroll } from './scroll-lock.js';

function closePopupElement(popup) {
  if (!popup) return;
  popup.classList.remove('show');
  popup.setAttribute('aria-hidden', 'true');
  document.querySelectorAll('.popup-blocker').forEach((el) => el.remove());
  unlockScroll();
}

export function closePopup(popupId) {
  const popup = document.getElementById(popupId);
  if (popup?.classList.contains('show')) closePopupElement(popup);
}

export function initPopup(triggerId, popupId, closeSelector) {
  const trigger = document.getElementById(triggerId);
  const popup = document.getElementById(popupId);
  if (!popup) return;

  const closeBtn = popup.querySelector(closeSelector || '.popup__close');
  let blocker = null;

  const close = () => {
    if (blocker) {
      blocker.remove();
      blocker = null;
    }
    closePopupElement(popup);
  };

  const open = () => {
    popup.classList.add('show');
    popup.setAttribute('aria-hidden', 'false');
    lockScroll();

    blocker = document.createElement('div');
    blocker.className = 'popup-blocker';
    document.body.appendChild(blocker);

    const firstInput = popup.querySelector('input, textarea');
    if (firstInput) firstInput.focus();

    blocker.addEventListener('click', close);
  };

  if (trigger) trigger.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  popup.addEventListener('click', (e) => e.stopPropagation());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('show')) close();
  });

  return { open, close };
}

export function initPopups() {
  initPopup('contactBtn', 'popup', '#popupClose');
  initPopup('aboutPopupBtn', 'aboutPopup', '[data-popup-close]');
}

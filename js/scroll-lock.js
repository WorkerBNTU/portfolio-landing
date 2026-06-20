let lockCount = 0;
let scrollY = 0;

export function lockScroll() {
  lockCount += 1;
  if (lockCount > 1) return;

  scrollY = window.scrollY || document.documentElement.scrollTop;
  document.body.classList.add('is-scroll-locked');
  document.body.style.top = `-${scrollY}px`;
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount > 0) return;

  const y = scrollY;
  document.body.classList.remove('is-scroll-locked');
  document.body.style.top = '';

  const html = document.documentElement;
  const prevBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = 'auto';
  window.scrollTo(0, y);
  html.style.scrollBehavior = prevBehavior;
}

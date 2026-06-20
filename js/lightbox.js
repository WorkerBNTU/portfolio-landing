import { lockScroll, unlockScroll } from './scroll-lock.js';
import { applyGifLoop, clearGifLoop } from './gif-loop.js';

export function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const counter = document.getElementById('lightboxCounter');

  const triggers = [...document.querySelectorAll('[data-lightbox], .lightbox-trigger')];

  const resolveSrc = (img) => img.dataset.gif || img.dataset.full || img.src;

  let gallery = [];
  let index = 0;

  const updateNav = () => {
    const multi = gallery.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    counter.hidden = !multi;
    if (multi) counter.textContent = `${index + 1} / ${gallery.length}`;
  };

  const showSlide = (i) => {
    if (!gallery.length) return;
    index = (i + gallery.length) % gallery.length;
    const item = gallery[index];
    const src = resolveSrc(item);
    lightboxImg.src = '';
    lightboxImg.src = src;
    lightboxImg.alt = item.alt || '';
    applyGifLoop(lightboxImg, src, item.dataset.gifDuration);
    updateNav();
  };

  const getGallery = (clicked) => {
    const group = clicked.dataset.gallery || 'projects';
    const items = triggers.filter((t) => (t.dataset.gallery || 'projects') === group);
    const seen = new Set();
    const unique = [];

    for (const item of items) {
      const key = resolveSrc(item);
      if (seen.has(key)) continue;
      seen.add(key);
      unique.push(item);
    }

    return unique.length ? unique : [clicked];
  };

  const open = (clicked) => {
    gallery = getGallery(clicked);
    index = Math.max(0, gallery.indexOf(clicked));
    showSlide(index);
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    lockScroll();
  };

  const close = () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    clearGifLoop(lightboxImg);
    lightboxImg.removeAttribute('src');
    gallery = [];
    unlockScroll();
  };

  const next = () => showSlide(index + 1);
  const prev = () => showSlide(index - 1);

  triggers.forEach((img) => {
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      open(img);
    });
  });

  lightbox.addEventListener('click', close);
  lightboxImg.addEventListener('click', (e) => e.stopPropagation());
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    close();
  });
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prev();
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    next();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
}

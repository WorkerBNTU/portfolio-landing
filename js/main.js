import { initSliders } from './carousel.js';
import { initLightbox } from './lightbox.js';
import { initPopups } from './popup.js';
import { initAccordion } from './accordion.js';

import { initContactForm } from './toast.js';

import { initGifAutoplay } from './gif-autoplay.js';

document.addEventListener('DOMContentLoaded', () => {
  initSliders();
  initLightbox();
  initPopups();
  initContactForm();
  initAccordion('baseKirAccordion');
  initGifAutoplay();

  initRevealAnimations();
  initMobileNav();
});

function initRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initMobileNav() {
  const burger = document.getElementById('burgerBtn');
  const nav = document.getElementById('nav');

  burger?.addEventListener('click', () => {
    nav.classList.toggle('open');
    burger.classList.toggle('active');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      burger?.classList.remove('active');
    });
  });
}

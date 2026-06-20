import { applyGifLoop, clearGifLoop } from './gif-loop.js';

/** Подгружает GIF и обеспечивает бесконечное зацикливание */
export function initGifAutoplay() {
  const images = document.querySelectorAll('[data-gif]');
  if (!images.length) return;

  const loadGif = (img) => {
    const gif = img.dataset.gif;
    if (!gif || img.dataset.loaded === 'true') return;
    img.dataset.loaded = 'true';

    img.addEventListener('load', () => applyGifLoop(img, gif, img.dataset.gifDuration), {
      once: false,
    });

    img.src = gif;
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) loadGif(entry.target);
      });
    },
    { rootMargin: '200px', threshold: 0.01 }
  );

  images.forEach((img) => {
    if (img.dataset.gifImmediate === 'true' || img.closest('.project-media')) {
      loadGif(img);
      return;
    }
    observer.observe(img);
  });
}

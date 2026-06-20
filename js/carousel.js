export function initSliders() {
  document.querySelectorAll('.slider').forEach((slider) => {
    const track = slider.querySelector('.track');
    const viewport = slider.querySelector('.viewport');
    const prevBtn = slider.querySelector('.prev');
    const nextBtn = slider.querySelector('.next');
    const slides = track.querySelectorAll('img');
    const interval = parseInt(slider.dataset.autoplay, 10) || 0;
    const dotsContainer = slider.querySelector('.slider-dots');

    if (!slides.length) return;

    let currentIndex = 0;
    const lastIndex = slides.length - 1;
    let timerId = null;
    let startTime = null;
    let remainingTime = interval;

    const loadSlideGif = (index) => {
      const slide = slides[index];
      if (!slide?.dataset.gif || slide.dataset.loaded === 'true') return;
      slide.dataset.loaded = 'true';
      slide.src = slide.dataset.gif;
    };

    const updatePosition = () => {
      track.style.transform = `translateX(-${currentIndex * viewport.clientWidth}px)`;
      loadSlideGif(currentIndex);
      if (dotsContainer) {
        dotsContainer.querySelectorAll('button').forEach((dot, i) => {
          dot.classList.toggle('active', i === currentIndex);
        });
      }
    };

    const step = () => {
      currentIndex = currentIndex < lastIndex ? currentIndex + 1 : 0;
      updatePosition();
      remainingTime = interval;
      startTimer();
    };

    const startTimer = () => {
      if (!interval) return;
      startTime = Date.now();
      timerId = setTimeout(step, remainingTime);
    };

    const resetTimer = () => {
      clearTimeout(timerId);
      remainingTime = interval;
      startTimer();
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentIndex = currentIndex < lastIndex ? currentIndex + 1 : 0;
        updatePosition();
        if (interval) resetTimer();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : lastIndex;
        updatePosition();
        if (interval) resetTimer();
      });
    }

    if (interval) {
      slider.addEventListener('mouseenter', () => {
        clearTimeout(timerId);
        remainingTime -= Date.now() - startTime;
      });
      slider.addEventListener('mouseleave', startTimer);
      startTimer();
    }

    if (dotsContainer) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `Слайд ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          currentIndex = i;
          updatePosition();
          if (interval) resetTimer();
        });
        dotsContainer.appendChild(dot);
      });
    }

    slides.forEach((slide, i) => {
      if (slide.dataset.gifImmediate === 'true') loadSlideGif(i);
    });

    window.addEventListener('resize', updatePosition);
    updatePosition();
  });
}

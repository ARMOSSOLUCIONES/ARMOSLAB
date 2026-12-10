(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
      mainNav.classList.toggle('is-open', !isOpen);
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  // Carrusel automático. Se pausa al pasar el cursor, al enfocar sus controles
  // o cuando la pestaña no está visible. Respeta la preferencia de movimiento reducido.
  const carousel = document.querySelector('.project-carousel');
  const slides = Array.from(document.querySelectorAll('.project-slide'));
  const indicators = Array.from(document.querySelectorAll('.carousel-indicator'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intervalMs = 6500;
  let activeIndex = 0;
  let timer = null;
  let isPaused = false;

  const showSlide = (index) => {
    if (!slides.length) return;
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });

    indicators.forEach((indicator, i) => {
      const active = i === activeIndex;
      indicator.classList.toggle('is-active', active);
      indicator.setAttribute('aria-pressed', String(active));
    });
  };

  const stopAutoplay = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const startAutoplay = () => {
    stopAutoplay();
    if (reducedMotion || isPaused || slides.length < 2 || document.hidden) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), intervalMs);
  };

  if (carousel && slides.length) {
    indicators.forEach((indicator) => {
      indicator.addEventListener('click', () => {
        const index = Number(indicator.dataset.slide);
        if (Number.isInteger(index)) showSlide(index);
        startAutoplay();
      });
    });

    carousel.addEventListener('mouseenter', () => {
      isPaused = true;
      stopAutoplay();
    });
    carousel.addEventListener('mouseleave', () => {
      isPaused = false;
      startAutoplay();
    });
    carousel.addEventListener('focusin', () => {
      isPaused = true;
      stopAutoplay();
    });
    carousel.addEventListener('focusout', (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        isPaused = false;
        startAutoplay();
      }
    });
    document.addEventListener('visibilitychange', startAutoplay);

    showSlide(0);
    startAutoplay();
  }
})();

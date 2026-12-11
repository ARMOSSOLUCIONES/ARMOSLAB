(() => {
  'use strict';

  // Menú de navegación móvil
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

  // Carrusel automático: utiliza todas las diapositivas .project-slide
  // y conserva las fotografías definidas en los atributos src del HTML.
  const carousel = document.querySelector('.project-carousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.project-slide'));
  const indicators = Array.from(carousel.querySelectorAll('.carousel-indicator'));
  if (slides.length < 2) return;

  const intervalMs = 5000; // Cambia de diapositiva cada 5 segundos
  let activeIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
  if (activeIndex < 0) activeIndex = 0;
  let timer = null;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isActive = i === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    indicators.forEach((indicator, i) => {
      const isActive = i === activeIndex;
      indicator.classList.toggle('is-active', isActive);
      indicator.setAttribute('aria-pressed', String(isActive));
    });
  }

  function stopAutoplay() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (document.hidden) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), intervalMs);
  }

  // Los indicadores permiten elegir una diapositiva manualmente.
  indicators.forEach((indicator) => {
    indicator.addEventListener('click', () => {
      const requestedIndex = Number(indicator.dataset.slide);
      if (Number.isInteger(requestedIndex) && requestedIndex >= 0 && requestedIndex < slides.length) {
        showSlide(requestedIndex);
        startAutoplay();
      }
    });
  });

  // Ahorra recursos en pestañas ocultas y reanuda al volver.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  // Inicia desde la diapositiva marcada como activa en el HTML.
  showSlide(activeIndex);
  startAutoplay();
})();

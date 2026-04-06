(function initCarousel() {
  const track = document.getElementById('carousel-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const indicators = document.getElementById('carousel-indicators');

  if (!track) return;

  const FEATURED_SLIDES = PRODUCTS.filter(product => product.featured);

  // renderizado
  track.innerHTML = FEATURED_SLIDES.map((slide, index) => `
    <div class="carousel-card" role="listitem" tabindex="0" aria-label="${slide.name}">
      <div class="carousel-card-content">
        <img src="${slide.image}" alt="${slide.name}" loading="${index === 0 ? 'eager' : 'lazy'}">
        <h3>${slide.name.toUpperCase()}</h3>
        <p>${slide.price}</p>
      </div>
    </div>
  `).join('');

  if (indicators) {
    indicators.innerHTML = FEATURED_SLIDES.map((_, i) => `
      <button
        class="carousel-dot${i === 0 ? ' active' : ''}"
        data-index="${i}"
        aria-label="Go to slide ${i + 1}"
      ></button>
    `).join('');
  }

  // estado
  let activeIndex = 0;
  const dots = () => indicators?.querySelectorAll('.carousel-dot') ?? [];

  // helper
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function updateActiveDot(index) {
    dots().forEach((dot, i) => dot.classList.toggle('active', i === index));
    activeIndex = index;
  }

  // scroll entre slides
  function goToSlide(index) {
    const clamped = clamp(index, 0, FEATURED_SLIDES.length - 1);
    track.scrollTo({ left: clamped * track.offsetWidth, behavior: 'smooth' });
    updateActiveDot(clamped);
  }

  // scroll por página
  function scrollByPage(direction) {
    track.scrollLeft += direction * track.offsetWidth;
  }

  // botones flecha
  prevBtn?.addEventListener('click', () => scrollByPage(-1));
  nextBtn?.addEventListener('click', () => scrollByPage(1));

  // botones dots
  indicators?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-index]');
    if (dot) goToSlide(Number(dot.dataset.index));
  });

  track.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      let newIndex = 0;
      
      if (maxScroll > 0) {
        const scrollRatio = track.scrollLeft / maxScroll;
        newIndex = Math.round(scrollRatio * (FEATURED_SLIDES.length - 1));
      }
      
      const clamped = clamp(newIndex, 0, FEATURED_SLIDES.length - 1);
      if (clamped !== activeIndex) updateActiveDot(clamped);
    });
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (document.activeElement?.closest('#carousel-track')) {
      if (e.key === 'ArrowLeft') scrollByPage(-1);
      if (e.key === 'ArrowRight') scrollByPage(1);
    }
  });
})();
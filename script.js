const cards = document.querySelectorAll('.card');

if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  cards.forEach(card => card.classList.add('visible'));
} else {
  document.documentElement.classList.add('js');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  });

  cards.forEach(card => observer.observe(card));
}

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle?.addEventListener('click', () => {
  if (!nav) return;
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Abrir menu');
    menuToggle?.focus();
  }
});

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.brand-intro, .featured-services, .featured-gallery, .course-highlight, .cta-section, .section, .page-hero');

revealTargets.forEach((element) => element.classList.add('reveal-ready'));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('reveal-ready');
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

  revealTargets.forEach((element) => observer.observe(element));

  const hero = document.querySelector('.hero');
  const heroOrbit = document.querySelector('.hero-orbit');
  const heroPhoto = document.querySelector('.hero-photo');
  let parallaxFrame = null;

  const updateParallax = () => {
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));

    heroOrbit?.style.setProperty('--parallax-y', `${progress * 16}px`);
    heroPhoto?.style.setProperty('--parallax-y', `${progress * 30}px`);
    parallaxFrame = null;
  };

  window.addEventListener('scroll', () => {
    if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
  }, { passive: true });

  window.addEventListener('resize', updateParallax, { passive: true });
  updateParallax();
} else {
  revealTargets.forEach((element) => element.classList.remove('reveal-ready'));
}

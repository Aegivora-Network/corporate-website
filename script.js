const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
  });
});

document.querySelector('#copyright-year').textContent = `© ${new Date().getFullYear()} Aegivora Network`;

// Progressive reveal: content remains visible if JavaScript or observers are unavailable.
const revealItems = document.querySelectorAll(
  '.section-kicker, .intro-layout, .principles article, .division-heading, .division-card, .approach-layout, .future-content, .contact-layout'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    if (item.classList.contains('division-card') || item.matches('.principles article')) {
      item.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
    }
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealItems.forEach((item) => revealObserver.observe(item));
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 8);
    scrollTicking = false;
  });
}, { passive: true });

// Scroll progress, animated headings, section reveals and current nav link.
(function () {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = $('bar');
  const header = $('hdr');
  const cartDrawer = $('drw');
  const filledHeadings = [...document.querySelectorAll('.fill')];
  let lastScroll = scrollY;

  function updateScrollEffects() {
    const viewportHeight = innerHeight;
    const scrollHeight = document.documentElement.scrollHeight - viewportHeight;
    const currentScroll = scrollY;
    const progress = scrollHeight > 0 ? currentScroll / scrollHeight : 0;
    progressBar.style.transform = `scaleX(${progress})`;

    filledHeadings.forEach((heading) => {
      const top = heading.getBoundingClientRect().top;
      const fill = reduceMotion
        ? 1
        : Math.max(0, Math.min(1, (viewportHeight * 0.95 - top) / (viewportHeight * 0.5)));
      heading.style.setProperty('--p', fill.toFixed(3));
    });

    const hideHeader = currentScroll > lastScroll
      && currentScroll > 200
      && !cartDrawer.classList.contains('on');
    header.classList.toggle('hide', hideHeader);
    lastScroll = currentScroll;
  }

  addEventListener('scroll', updateScrollEffects, { passive: true });
  addEventListener('resize', updateScrollEffects);
  updateScrollEffects();

  const revealItems = [...document.querySelectorAll('.rv')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const navLinks = [...document.querySelectorAll('nav ul a')];
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
          link.setAttribute('aria-current', String(isCurrent));
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main > section[id]')
      .forEach((section) => sectionObserver.observe(section));
  }
})();

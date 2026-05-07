(() => {
  'use strict';

  // Scroll progress bar
  const bar = document.getElementById('progress-bar');
  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const pct = scrollable > 0 ? (h.scrollTop / scrollable) * 100 : 0;
      if (bar) bar.style.width = pct.toFixed(2) + '%';
      raf = 0;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav highlighting
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sectionMap = new Map();
  navLinks.forEach(a => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) sectionMap.set(el, a);
  });

  if (sectionMap.size && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const link = sectionMap.get(entry.target);
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sectionMap.forEach((_, el) => navObserver.observe(el));
  }

  // Reveal on scroll (kept subtle, single transform only)
  const revealTargets = document.querySelectorAll(
    '.chapter h3, .chapter > .wrap > h3, .grid-2, .grid-3, .three-walls, .data-table, ' +
    '.numbered-list, .layer-list, .phase-list, .critical-list, .suggest-grid, ' +
    '.moat-grid, .pitch-grid, .step-grid, .profile-card, .ascii, .verdict, .pull, ' +
    '.toc, .key-figures, .ref-list'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('in'));
  }

  // Smooth-scroll fallback respect for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + id);
    });
  });
})();

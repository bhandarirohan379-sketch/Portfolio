/* ==========================================================================
   LIGHTWEIGHT MOTION ENGINE — Zero Scroll-Hijack, Butter-Smooth Native Scroll
   Uses a single IntersectionObserver for subtle GPU-only fade-in reveals.
   No custom cursor, no heavy scroll-linked loops, respects reduced motion.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', () => {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -48px 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
  });
})();

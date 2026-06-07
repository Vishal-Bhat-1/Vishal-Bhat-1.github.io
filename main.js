/**
 * main.js
 * -------
 * Entry point. Loads last — all other modules are already
 * registered by the time this runs.
 *
 * Responsibilities:
 *   - Verify dependencies loaded
 *   - Register any global event listeners that span modules
 *   - Log build info to console (useful for recruiters inspecting devtools)
 */

(function () {
  'use strict';

  /* ── Dependency guard ────────────────────────────── */
  const required = ['DATA', 'createElement', 'animateCount', 'throttle'];
  const missing  = required.filter((name) => typeof window[name] === 'undefined');

  if (missing.length) {
    console.error('[portfolio] Missing globals:', missing.join(', '));
    return;
  }

  /* ── Console easter egg for curious recruiters ───── */
  console.log(
    '%c👋 Hey, you found the console!',
    'font-size:16px; font-weight:bold; color:#e8d5a3'
  );
  console.log(
    '%cVishal Bhat — Software Engineer & ML Researcher\nvbhat033@uottawa.ca | github.com/Vishal-Bhat-1',
    'color:#888880; font-family:monospace; font-size:12px'
  );
  console.log(
    '%cStack: HTML · CSS · Vanilla JS  —  No frameworks, no bundler, just clean code.',
    'color:#555550; font-size:11px'
  );

  /* ── Smooth scroll for all hash links ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── Re-observe fade-up elements added after initial
        render (renderer.js injects them dynamically) ─── */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  // Use a short delay so renderer.js has finished injecting
  setTimeout(() => {
    document.querySelectorAll('.fade-up:not(.visible)').forEach((el) => {
      observer.observe(el);
    });
  }, 100);

})();
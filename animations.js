/**
 * animations.js
 * -------------
 * Handles:
 *   - Custom cursor tracking
 *   - Scroll-triggered fade-up reveal (IntersectionObserver)
 *   - Stat counter animation (triggered on hero enter)
 *   - Nav scroll shrink + active-link highlight
 */

/** ── Cursor ─────────────────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) {
    // Hide cursor dot on touch devices
    if (cursor) cursor.style.display = 'none';
    return;
  }

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX - 3}px`;
    cursor.style.top  = `${e.clientY - 3}px`;
  });

  // Scale up on clickable elements
  document.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(3)';
      cursor.style.opacity   = '0.5';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.opacity   = '1';
    });
  });
}

/** ── Fade-up on scroll ───────────────────────────────── */
function initFadeUp() {
  const elements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger each element in a batch slightly
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}

/** ── Hero stat counters ──────────────────────────────── */
function initStatCounters() {
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  if (!statNums.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseFloat(el.dataset.target);
          animateCount(el, target, 1200);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach((el) => observer.observe(el));
}

/** ── Nav: shrink on scroll + active link ─────────────── */
function initNavBehavior() {
  const navbar     = document.getElementById('navbar');
  const navLinks   = document.querySelectorAll('.nav-links a');
  const sectionIds = ['about', 'experience', 'projects', 'research', 'contact'];

  const onScroll = throttle(() => {
    // Shrink
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Active link
    const active = getActiveSection(sectionIds);
    navLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === active);
    });
  }, 100);

  window.addEventListener('scroll', onScroll, { passive: true });
}

/** ── Hamburger mobile menu ───────────────────────────── */
function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  menu.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => menu.classList.remove('open'));
  });
}

/** ── Typed text effect ───────────────────────────────── */
function initTypedText() {
  const el      = document.getElementById('typedText');
  if (!el) return;

  const phrases = DATA.typedPhrases;
  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  function type() {
    if (paused) return;

    const current = phrases[phraseIdx];

    if (deleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
    }

    if (!deleting && charIdx === current.length) {
      // Pause before deleting
      paused = true;
      setTimeout(() => { deleting = true; paused = false; type(); }, 1800);
      return;
    }

    if (deleting && charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }

    const speed = deleting ? 45 : 80;
    setTimeout(type, speed);
  }

  setTimeout(type, 800);
}

/** ── Init all ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initFadeUp();
  initStatCounters();
  initNavBehavior();
  initHamburger();
  initTypedText();
});
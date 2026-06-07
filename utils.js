/**
 * utils.js
 * --------
 * Small helper functions shared across modules.
 * No dependencies — safe to import first.
 */

/**
 * Create a DOM element with optional attributes and children.
 * @param {string} tag  - HTML tag name
 * @param {Object} opts - { className, id, html, text, attrs }
 * @param {...Node} children
 * @returns {HTMLElement}
 */
function createElement(tag, opts = {}, ...children) {
  const el = document.createElement(tag);
  if (opts.className) el.className = opts.className;
  if (opts.id)        el.id = opts.id;
  if (opts.html)      el.innerHTML = opts.html;
  if (opts.text)      el.textContent = opts.text;
  if (opts.attrs) {
    Object.entries(opts.attrs).forEach(([k, v]) => el.setAttribute(k, v));
  }
  children.forEach(child => child && el.appendChild(child));
  return el;
}

/**
 * Smoothly count a number from 0 to `target` over `duration` ms.
 * @param {HTMLElement} el
 * @param {number}      target
 * @param {number}      duration  ms
 */
function animateCount(el, target, duration = 1000) {
  const start     = performance.now();
  const isDecimal = !Number.isInteger(target);

  function step(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    const current  = eased * target;
    el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/**
 * Throttle a function to run at most once per `limit` ms.
 */
function throttle(fn, limit) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) {
      last = now;
      fn.apply(this, args);
    }
  };
}

/**
 * Return the active nav section based on scroll position.
 * @param {string[]} ids - ordered section ids
 * @returns {string|null}
 */
function getActiveSection(ids) {
  const scrollY = window.scrollY + 120;
  let active = null;
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) active = id;
  }
  return active;
}
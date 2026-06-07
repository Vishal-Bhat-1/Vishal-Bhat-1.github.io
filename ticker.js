/**
 * ticker.js
 * ---------
 * Builds and injects the infinite scrolling ticker strip
 * from DATA.ticker. Duplicates items so the CSS animation
 * loops seamlessly without a visible jump.
 */

function initTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;

  const items = DATA.ticker;

  // Build one full set, then duplicate for seamless loop
  const buildSet = () =>
    items.map((item) => {
      const span = document.createElement('span');
      span.className = 'ticker-item';
      span.innerHTML = `<span>✦</span> ${item}`;
      return span;
    });

  [...buildSet(), ...buildSet()].forEach((el) => track.appendChild(el));
}

document.addEventListener('DOMContentLoaded', initTicker);
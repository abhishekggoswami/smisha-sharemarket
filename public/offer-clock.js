(() => {
  const dayMs = 24 * 60 * 60 * 1000;
  const indiaOffsetMs = 330 * 60 * 1000;

  function updateOfferClock() {
    const clock = document.querySelector('.home-offer-clock');
    if (!clock) return;
    const remaining = Math.ceil((dayMs - ((Date.now() + indiaOffsetMs) % dayMs)) / 1000);
    const values = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60];
    ['hours', 'minutes', 'seconds'].forEach((unit, index) => {
      const digit = clock.querySelector(`[data-offer-${unit}]`);
      if (digit) digit.textContent = String(values[index]).padStart(2, '0');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateOfferClock, { once: true });
  else updateOfferClock();
  window.setInterval(updateOfferClock, 1000);
})();

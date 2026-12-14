const filters = document.querySelector('.so-filters');
const cards = document.querySelectorAll('[data-kind]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const chosen = event.target.closest('button');
  if (!chosen) return;
  for (const button of filters.children) button.setAttribute('aria-pressed', String(button === chosen));
  for (const card of cards) card.hidden = chosen.textContent !== '전체' && chosen.textContent !== card.dataset.kind;
  window.gtag?.('event', 'test_filter', { category: chosen.textContent });
});

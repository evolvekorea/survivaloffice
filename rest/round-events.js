// These legacy games toggle inline display on the countdown / intro and result.
// Observe only those two transitions, never clicks, scores or player input.
export function trackRounds(contentId, selectors) {
  const gate = document.querySelector(selectors.game_start);
  const result = document.querySelector(selectors.game_complete);
  if (!gate || !result) return;

  const hasCountdown = gate.id === 'countdown-container';
  let phase = 'idle';
  function update() {
    if (result.style.display !== 'none') {
      if (phase !== 'playing') return;
      phase = 'finished';
      window.gtag?.('event', 'game_complete', {content_id: contentId});
      return;
    }
    if (gate.style.display !== 'none') {
      phase = 'ready';
      return;
    }
    // Planet restarts immediately. The other two games run a new countdown.
    if (phase !== 'ready' && !(phase === 'finished' && !hasCountdown)) return;
    phase = 'playing';
    window.gtag?.('event', 'game_start', {content_id: contentId, source: 'page'});
    if (document.referrer && Date.now() < Date.parse("2027-01-02T00:00:00+09:00")) {
      import('/home-cards.mjs').then(m => m.trackHomeStart()).catch(() => {});
    }
  }

  const observer = new MutationObserver(update);
  for (const node of [gate, result]) {
    observer.observe(node, {attributes: true, attributeFilter: ['style']});
  }
  update();
}

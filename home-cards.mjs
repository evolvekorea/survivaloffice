// Seven full KST days (Dec 26–Jan 1). Dec 25 is a separate rollout day.
const until = Date.parse('2027-01-02T00:00:00+09:00');
const key = 'so:home-card';
const path = /^\/(test|rest|work|longplay)\/([a-zA-Z0-9-]{1,48})\/$/;
const home = /^\/(?:index\.html)?$/;
const placements = {hero: 'a.hero-feature', latest: 'a.new-content-card', catalog: 'a.nav-item'};

function record(action, area, route) {
  const match = path.exec(route);
  if (!match || !Object.hasOwn(placements, area) || Date.now() >= until) return;
  // content_group is native to GA4. Never send query strings, titles or user input.
  window.gtag?.('event', 'home_card_' + action, {
    content_id: match[2], card_area: area, content_group: 'home:' + area + route
  });
}

function clearClick() {
  try { sessionStorage.removeItem(key); } catch {}
}

// Called only from a real test/game start. No changes to the original round events.
export function trackHomeStart() {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return;
    clearClick();
    const {area, route, time} = JSON.parse(raw);
    const from = new URL(document.referrer);
    const age = Date.now() - time;
    if (from.origin !== location.origin || !home.test(from.pathname) ||
        route !== location.pathname || location.search || location.hash ||
        performance.getEntriesByType('navigation')[0]?.type !== 'navigate' ||
        !Number.isFinite(age) || age < 0 || age >= 1800000) return;
    record('start', area, route);
  } catch { /* No storage/referrer: keep the ordinary start without attribution. */ }
}

function observeCards() {
  if (Date.now() >= until) return;
  const cards = new Map();
  const viewed = new Set();
  const timers = new Map();
  function cancel(card) {
    clearTimeout(timers.get(card));
    timers.delete(card);
  }
  function expose(card) {
    cancel(card);
    if (document.hidden || viewed.has(card)) return;
    viewed.add(card);
    observer?.unobserve(card);
    record('view', cards.get(card), card.pathname);
  }
  const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const {target, intersectionRatio} of entries) {
      if (document.hidden || intersectionRatio < 0.5) cancel(target);
      else if (!viewed.has(target) && !timers.has(target)) {
        timers.set(target, setTimeout(() => expose(target), 1000));
      }
    }
  }, {threshold: 0.5}) : null;

  function visibility() {
    observer?.disconnect();
    for (const card of timers.keys()) cancel(card);
    if (!document.hidden) {
      for (const card of cards.keys()) if (!viewed.has(card)) observer?.observe(card);
    }
  }
  function activate(event) {
    const card = event.currentTarget;
    if (!event.isTrusted || event.defaultPrevented || document.hidden ||
        event.button !== (event.type === 'auxclick' ? 1 : 0) ||
        card.origin !== location.origin || !path.test(card.pathname) || Date.now() >= until) return;
    // A fast activation is positive evidence of visibility, even before the timer.
    expose(card);
    const area = cards.get(card);
    if (!event.button && !event.metaKey && !event.ctrlKey && !event.shiftKey &&
        !event.altKey && !card.target && !card.search && !card.hash) {
      try {
        sessionStorage.setItem(key, JSON.stringify({area, route:card.pathname, time:Date.now()}));
      } catch {}
    }
    record('click', area, card.pathname);
  }
  clearClick();
  for (const [area, selector] of Object.entries(placements)) {
    for (const card of document.querySelectorAll(selector)) {
      if (card.origin !== location.origin || !path.test(card.pathname)) continue;
      cards.set(card, area);
      card.addEventListener('click', activate);
      card.addEventListener('auxclick', activate);
    }
  }
  visibility();
  document.addEventListener('visibilitychange', visibility);
  window.addEventListener('pageshow', event => {
    if (event.persisted) { clearClick(); visibility(); }
  });
}

// script.js populates the two featured links in its DOMContentLoaded listener first.
if (home.test(location.pathname)) document.addEventListener('DOMContentLoaded', observeCards, {once:true});

// The newest-first publication list is the editorial source. Static links remain
// usable without JS and when the homepage is offline.
(() => {
  const links = [...document.querySelectorAll('a[data-fresh]')];
  if (!links.length) return;
  async function update() {
    const response = await fetch('/', {credentials:'omit', referrerPolicy:'no-referrer'});
    if (!response.ok || response.redirected) return;
    const template = document.createElement('template');
    template.innerHTML = await response.text();
    const used = new Set([location.pathname, ...Array.from(document.querySelectorAll('.so-related a:not([data-fresh])'), a => a.pathname)]);
    const cards = template.content.querySelectorAll('#newContentTrack a.new-content-card');
    for (const link of links) {
      for (const card of cards) {
        const path = card.getAttribute('href');
        const title = card.querySelector('strong')?.textContent.trim();
        if (!title || !/^\/(?:test|rest)\/[a-zA-Z0-9-]{1,48}\/$/.test(path) ||
            !path.startsWith('/' + link.dataset.fresh + '/') || used.has(path)) continue;
        used.add(path);
        link.href = path;
        link.textContent = title;
        break;
      }
    }
  }
  update().catch(() => {});
})();

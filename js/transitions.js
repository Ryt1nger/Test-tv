(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pageDuration = reducedMotion ? 0 : 380;

  const markReady = () => {
    root.classList.add('is-ready');
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markReady, { once: true });
  } else {
    requestAnimationFrame(markReady);
  }

  if (reducedMotion) return;

  const isInternalPageLink = (anchor) => {
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return false;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return false;
    }

    try {
      const url = new URL(anchor.href, window.location.href);
      return url.origin === window.location.origin && /\.html?$/.test(url.pathname);
    } catch {
      return false;
    }
  };

  const leaveTo = (url) => {
    root.classList.add('is-leaving');
    window.setTimeout(() => {
      window.location.href = url;
    }, pageDuration);
  };

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }

    const anchor = event.target.closest('a[href]');
    if (!isInternalPageLink(anchor)) return;

    event.preventDefault();
    leaveTo(anchor.href);
  });
})();

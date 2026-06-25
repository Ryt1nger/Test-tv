(function () {
  const fade = document.querySelector('.bottom-depth-fade');
  if (!fade) return;

  const update = () => {
    const viewportBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const threshold = 32;
    const fitsViewport = docHeight <= window.innerHeight + threshold;
    const atPageBottom = viewportBottom >= docHeight - threshold;

    fade.classList.toggle('is-hidden', fitsViewport || atPageBottom);
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
})();

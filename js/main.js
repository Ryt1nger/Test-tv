(function () {
  const data = window.movieMock || movieMock;
  const assetUrl = window.teboxAssetUrl || ((url) => url);
  const modal = document.querySelector('#reasonModal');
  const modalDialog = modal?.querySelector('.modal__dialog');
  const openReasonButton = document.querySelector('#openReasonModal');
  const openDescriptionButton = document.querySelector('#openDescriptionModal');
  let previousFocus = null;

  const setText = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  };

  const setModalText = (text) => {
    const node = document.querySelector('#reasonText');
    if (!node) return;

    const paragraphs = String(text)
      .split(/\n{2,}/)
      .map((part) => part.trim())
      .filter(Boolean);

    node.innerHTML = paragraphs
      .map((part) => `<p class="modal__text">${part}</p>`)
      .join('');
  };

  const renderMovie = (movie) => {
    const poster = document.querySelector('#moviePoster');
    if (!poster) return;

    poster.src = assetUrl(movie.poster);
    poster.alt = movie.title;
    poster.onerror = () => {
      poster.onerror = null;
      poster.src = './assets/images/poster-placeholder.png';
    };

    setText('#movieTitle', movie.title);
    setText('#movieRating', movie.rating);
    setText('#movieMeta', `${movie.year} ${movie.country} | ${movie.duration} | ${movie.ageRating}`);
    setText('#movieGenres', movie.genres.join(', '));
    setText('#movieDescription', movie.description);

    renderActors(movie.actors);
    renderRecommendations(movie.similar);
  };

  const renderActors = (items) => {
    const list = document.querySelector('#actors');
    if (!list) return;

    list.innerHTML = items
      .map(
        (item) => `
          <button class="actor-card" type="button">
            <span class="actor-card__photo-wrap">
              <img class="actor-card__photo" src="${assetUrl(item.photo)}" alt="${item.name}" onerror="this.onerror=null;this.src='./assets/images/person-placeholder.png';" />
            </span>
            <span class="actor-card__name">${item.name}</span>
            <span class="actor-card__role">${item.role}</span>
          </button>
        `,
      )
      .join('');
  };

  const renderRecommendations = (items) => {
    const list = document.querySelector('#recommendations');
    if (!list) return;

    list.innerHTML = items
      .map(
        (item) => `
          <article class="recommendation-card" tabindex="0">
            <div class="recommendation-card__poster-wrap">
              <img class="recommendation-card__poster" src="${assetUrl(item.poster)}" alt="${item.title}" onerror="this.onerror=null;this.src='./assets/images/poster-placeholder.png';" />
              <span class="recommendation-card__rating">${item.rating}</span>
            </div>
            <h3 class="recommendation-card__title">${item.title}</h3>
            <p class="recommendation-card__meta">${item.year} ${item.country}</p>
            <p class="recommendation-card__genre">${item.genres.join(', ')}</p>
          </article>
        `,
      )
      .join('');
  };

  const openModal = (text, options = {}) => {
    if (!modal || !modalDialog) return;

    previousFocus = document.activeElement;
    setModalText(text);
    modalDialog.classList.toggle('modal__dialog--wide', Boolean(options.wide));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalDialog.focus();
  };

  const closeModal = () => {
    if (!modal) return;

    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (previousFocus) previousFocus.focus();
  };

  if (openReasonButton) {
    openReasonButton.addEventListener('click', () => openModal(data.aiDescription));
  }

  if (openDescriptionButton) {
    openDescriptionButton.addEventListener('click', () =>
      openModal(data.fullDescription || data.description, { wide: true }),
    );
  }

  const watchLaterButton = document.querySelector('#watchLaterButton');
  if (watchLaterButton) {
    const watchLaterKey = `watchLater:${window.TEBOX_DUID || 'default'}:${data.title}`;

    if (localStorage.getItem(watchLaterKey) === 'true') {
      watchLaterButton.classList.add('is-active');
      watchLaterButton.setAttribute('aria-pressed', 'true');
      watchLaterButton.setAttribute('aria-label', 'Убрать из Буду смотреть');
    }

    watchLaterButton.addEventListener('click', () => {
      const isActive = watchLaterButton.classList.toggle('is-active');
      watchLaterButton.setAttribute('aria-pressed', String(isActive));
      watchLaterButton.setAttribute(
        'aria-label',
        isActive ? 'Убрать из Буду смотреть' : 'Добавить в Буду смотреть',
      );
      localStorage.setItem(watchLaterKey, String(isActive));
    });
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeModal();
  });

  renderMovie(data);
})();

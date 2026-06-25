(function () {
  const data = window.movieMock || movieMock;
  const assetUrl = window.teboxAssetUrl || ((url) => url);
  const carousel = document.querySelector('#carousel');
  const watchContainer = document.querySelector('#watch-sources');
  const titleNode = document.querySelector('#series-title');

  if (!carousel || !data.episodesPage) return;

  const { seriesName, episodes, watchSources } = data.episodesPage;
  let activeIndex = 0;

  if (titleNode) {
    titleNode.textContent = seriesName;
  }

  const renderEpisodes = () => {
    carousel.style.opacity = '0.72';
    carousel.innerHTML = '';

    episodes.forEach((episode, index) => {
      const isActive = index === activeIndex;
      const card = document.createElement('div');
      card.className = isActive ? 'episode-card--active' : 'episode-card--compact';

      if (isActive) {
        card.innerHTML = `
          <h2 class="episode-active-title">${episode.episode} серия. ${episode.name}</h2>
          <p class="episode-active-desc">${episode.description}</p>
        `;
      } else {
        card.innerHTML = `
          <img src="${assetUrl(episode.previewUrl)}" alt="${episode.name}" onerror="this.style.background='#1a2332'">
          <div class="episode-card-body">
            <h4 class="episode-card-title">${episode.episode} серия. ${episode.name}</h4>
            <p class="episode-card-desc">${episode.description}</p>
          </div>
        `;
      }

      card.addEventListener('click', () => {
        activeIndex = index;
        renderEpisodes();
      });

      carousel.appendChild(card);
    });

    requestAnimationFrame(() => {
      carousel.style.opacity = '1';
    });
  };

  const renderWatchSources = () => {
    if (!watchContainer) return;

    watchContainer.innerHTML = watchSources
      .map((source) => {
        const subtitle = source.info ? `<div class="btn-subtitle">${source.info}</div>` : '';

        return `
          <button class="watch-btn" type="button">
            <div class="btn-icon ${source.iconClass}">${source.iconText}</div>
            <div class="btn-text-wrapper">
              <div>${source.name}</div>
              ${subtitle}
            </div>
          </button>
        `;
      })
      .join('');
  };

  document.querySelectorAll('.season-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.season-tab').forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  renderEpisodes();
  renderWatchSources();
})();

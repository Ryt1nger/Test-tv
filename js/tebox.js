(function () {
  const appendDuid = (url) => {
    if (!url || !String(url).includes('storage.tebox.eu')) {
      return url;
    }

    try {
      const parsed = new URL(url, window.location.href);
      parsed.searchParams.set('duid', TEBOX_DUID);
      return parsed.toString();
    } catch {
      const separator = String(url).includes('?') ? '&' : '?';
      return `${url}${separator}duid=${TEBOX_DUID}`;
    }
  };

  const teboxHeaders = () => ({
    DUID: TEBOX_DUID,
  });

  window.teboxAssetUrl = appendDuid;
  window.teboxHeaders = teboxHeaders;
  window.TEBOX_DUID = TEBOX_DUID;
})();

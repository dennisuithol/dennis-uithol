// Loaded in <head>, before the page paints. Kept external: the site's CSP blocks inline scripts and styles.
(function () {
  var t;
  try { t = localStorage.getItem('dennis-uithol-theme'); } catch (e) { /* storage unavailable */ }
  document.documentElement.dataset.theme = t || 'dark';
})();

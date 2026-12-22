// Loaded in <head>, before the page paints. Kept external so the pages also work under a strict CSP.
(function () {
  var t;
  try { t = localStorage.getItem('dennis-uithol-theme'); } catch (e) { /* storage unavailable */ }
  document.documentElement.dataset.theme = t || 'dark';
})();

// Saved session check: runs before the page is drawn
(function () {
  var SESSION_KEY = 'busyanalyze-session';
  try {
    // Visiting sign-in?logout=1 clears the saved session (use this link for logout)
    if (new URLSearchParams(window.location.search).get('logout') === '1') {
      localStorage.removeItem(SESSION_KEY);
      history.replaceState(null, '', window.location.pathname);
      return;
    }
    var saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (saved && typeof saved.redirect === 'string' && saved.redirect) {
      window.location.replace(saved.redirect);
    }
  } catch (err) {
    localStorage.removeItem(SESSION_KEY);
  }
})();
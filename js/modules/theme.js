// Light / dark mode. The saved choice wins; otherwise the device setting is used.
(function () {
  const root = document.documentElement;
  const button = document.getElementById('themeB');
  const query = matchMedia('(prefers-color-scheme: dark)');

  function apply(theme) {
    const dark = theme === 'dark';
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  button.onclick = () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', next);
    } catch (error) {
      // The choice still applies until the page is closed.
    }
    apply(next);
  };

  query.addEventListener('change', (event) => {
    try {
      if (localStorage.getItem('theme')) return;
    } catch (error) {
      // Fall through and follow the device setting.
    }
    apply(event.matches ? 'dark' : 'light');
  });

  apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
})();

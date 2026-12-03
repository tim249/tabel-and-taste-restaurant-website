// Load saved data, restore the visitor session and render the page.
(async function init() {
  data = await store.load();
  S = data.site;

  function selectTimeCategory() {
    if (menuChangedByVisitor || !data.cats.length) return;
    const hour = Number(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Kampala',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(new Date()));
    const preferredName = hour >= 5 && hour < 12
      ? 'Breakfast'
      : hour >= 12 && hour < 17
        ? 'Lunch'
        : data.cats[0].name;
    const preferredIndex = data.cats.findIndex((category) =>
      category.name.trim().toLowerCase() === preferredName.toLowerCase());
    cur = preferredIndex < 0 ? 0 : preferredIndex;
  }
  selectTimeCategory();

  try {
    const savedContext = JSON.parse(sessionStorage.getItem('ctx') || 'null');
    if (savedContext) {
      ctx = savedContext;
      $('gate').classList.add('off');
    }
  } catch (error) {
    // Storage may be disabled in the browser.
  }

  try {
    admin = sessionStorage.getItem('admin') === '1';
  } catch (error) {
    // Admin mode stays off when storage is unavailable.
  }

  if (new URLSearchParams(location.search).has('admin')) {
    $('gad').style.display = '';
  }

  site();
  render();
  cartCount();
  renderProducts();
  setInterval(() => {
    const oldCategory = cur;
    selectTimeCategory();
    if (cur !== oldCategory) render();
  }, 60000);
})();

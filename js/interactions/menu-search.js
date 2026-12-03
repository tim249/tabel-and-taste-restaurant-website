// Filter the selected category as the visitor types.
(function () {
  const search = $('q');
  const items = $('items');

  function filterItems() {
    const query = search.value.trim().toLowerCase();

    items.querySelectorAll('.item').forEach((item) => {
      const matches = item.textContent.toLowerCase().includes(query);
      item.hidden = Boolean(query) && !matches;
    });
  }

  search.addEventListener('input', filterItems);
  new MutationObserver(filterItems).observe(items, { childList: true });
})();

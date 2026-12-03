// Render the pastry cards after the site data has loaded.
function renderProducts() {
  const pastries = data?.pastries || SEED.pastries;
  $('pgrid').innerHTML = pastries.map((pastry) => `
    <div class="pcard rv in">
      <b>${E(pastry.name)}</b>
      <p>${E(pastry.desc)}</p>
      <button class="btn sm" data-sample="${E(pastry.name)}">Get a free sample</button>
    </div>
  `).join('');
}

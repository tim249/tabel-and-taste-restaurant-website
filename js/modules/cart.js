// Keep the cart, totals and checkout message in one place.
function cartCount() {
  const count = Object.values(cart).reduce((total, item) => total + item.q, 0);
  $('cc').textContent = count;

  if ($('drw').classList.contains('on')) {
    drawer();
  }
}

function totals() {
  let total = 0;
  let missingPrices = 0;
  let currency = '';

  Object.values(cart).forEach((item) => {
    const price = num(item.p);
    if (price == null) {
      missingPrices += 1;
      return;
    }

    total += price * item.q;
    currency = currency || String(item.p).replace(/[\d.,\s]/g, '');
  });

  return { total, missingPrices, currency };
}

function drawer() {
  const ids = Object.keys(cart);
  const { total, missingPrices, currency } = totals();

  $('dl').innerHTML = ids.length
    ? ids.map((id) => `
      <div class="ci">
        <div><b>${E(cart[id].n)}</b><br><small>${E(cart[id].p)}</small></div>
        <div class="qt">
          <button data-q="${id}" data-v="-1" aria-label="Remove one">−</button>
          <b>${cart[id].q}</b>
          <button data-q="${id}" data-v="1" aria-label="Add one">+</button>
        </div>
      </div>
    `).join('')
    : '<p>Your order is empty. Add dishes from the menu.</p>';

  if (!ids.length) {
    $('df').innerHTML = '';
    return;
  }

  const totalLine = total
    ? `${E(currency)} ${total.toLocaleString()}`
    : '—';
  const missingPriceNote = missingPrices
    ? '<small>Some dishes have no price listed. The restaurant will confirm your total.</small>'
    : '';
  const serviceDetails = ctx.mode === 'online'
    ? `<label>Delivery or pickup
        <select id="dm"><option>Delivery</option><option>Pickup</option></select>
      </label>
      <label>Delivery address<input id="da" placeholder="Where should we deliver?"></label>`
    : `<p>Table <b>${E(ctx.table)}</b>. We will bring your order to your table.</p>`;

  $('df').innerHTML = `
    <div class="tot"><span>Total</span><span>${totalLine}</span></div>
    ${missingPriceNote}
    ${serviceDetails}
    <label>Notes<textarea id="dn" rows="2" placeholder="Allergies, spice level, timing..."></textarea></label>
    <button class="btn" id="sw" style="width:100%;margin-bottom:8px">Send order on WhatsApp</button>
    <button class="btn ghost" id="se" style="width:100%">Send order by email</button>
    <p><small>You pay the restaurant when your order is confirmed.</small></p>`;
}

function orderText() {
  const { total, currency } = totals();
  const lines = [
    `New order from ${ctx.name}`,
    ctx.mode === 'online'
      ? `Type: Online order (${ $('dm').value })`
      : `Type: At the restaurant, table ${ctx.table}`,
  ];

  if (ctx.phone) lines.push(`Phone: ${ctx.phone}`);
  if (ctx.mode === 'online' && $('da').value) lines.push(`Address: ${$('da').value}`);

  lines.push('');
  Object.values(cart).forEach((item) => {
    const price = item.p ? ` (${item.p})` : '';
    lines.push(`${item.q} x ${item.n}${price}`);
  });

  if (total) lines.push('', `Total: ${currency} ${total.toLocaleString()}`);
  if ($('dn').value) lines.push('', `Notes: ${$('dn').value}`);
  return lines.join('\n');
}

$('cartB').onclick = () => {
  drawer();
  $('drw').classList.add('on');
};

$('dx').onclick = () => $('drw').classList.remove('on');

$('drw').onclick = (event) => {
  const target = event.target;

  if (target.dataset.q) {
    const item = cart[target.dataset.q];
    item.q += Number(target.dataset.v);
    if (item.q < 1) delete cart[target.dataset.q];
    cartCount();
  }

  if (target.id === 'sw') {
    const phone = String(S.wa || '').replace(/\D/g, '');
    if (!phone) {
      alert('The restaurant has not added a WhatsApp number yet. Use email instead.');
      return;
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(orderText())}`, '_blank');
  }

  if (target.id === 'se') {
    if (!S.email) {
      alert('The restaurant has not added an email address yet.');
      return;
    }
    const subject = encodeURIComponent(`New order from ${ctx.name}`);
    location.href = `mailto:${S.email}?subject=${subject}&body=${encodeURIComponent(orderText())}`;
  }
};

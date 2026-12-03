// Menu display and admin editing.
function render() {
  if (cur >= data.cats.length) {
    cur = Math.max(0, data.cats.length - 1);
  }

  renderTabs();

  const category = data.cats[cur];
  const canOrder = Boolean(ctx && ctx.mode);
  const isLunch = category && String(category.name).trim().toLowerCase() === 'lunch';
  const appView = Boolean(category && !isLunch);

  $('menu').classList.toggle('menu-app-section', appView);
  $('tabs').classList.toggle('menu-app-tabs', appView);
  $('items').classList.toggle('menu-app-view', appView);
  $('items').classList.toggle('lunch-menu-view', Boolean(isLunch));
  $('items').classList.remove('menu-arrive');
  requestAnimationFrame(() => {
    $('items').classList.add('menu-arrive');
    setTimeout(() => $('items').classList.remove('menu-arrive'), 650);
  });
  $('plateFeature').innerHTML = category?.plateCustomizer
    ? renderPlateFeature(category, isLunch)
    : '';
  $('items').innerHTML = category
    ? category.items.map((item, index) => renderItem(item, index, canOrder)).join('')
      || '<p>No dishes in this category yet.</p>'
    : '<p>No categories yet.</p>';

  $('adm').classList.toggle('on', admin);
  $('admB').style.display = admin ? '' : 'none';
  $('cartB').style.display = canOrder ? '' : 'none';
  renderEditor();
}

function renderTabs() {
  const tabs = $('tabs');
  tabs.innerHTML = '';

  data.cats.forEach((category, index) => {
    const button = document.createElement('button');
    button.className = 'tab';
    button.textContent = category.name;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(index === cur));
    button.onclick = () => {
      cur = index;
      menuChangedByVisitor = true;
      ed = null;
      render();
    };
    tabs.appendChild(button);
  });
}

function renderItem(item, index, canOrder) {
  let photo;

  if (admin) {
    photo = `<div class="ipw">
      ${item.img ? `<img src="${E(item.img)}" alt="">` : 'No photo'}
      <div class="ov">
        <label class="btn sm">${item.img ? 'Replace' : 'Upload'} photo
          <input type="file" accept="image/*" data-ip="${index}" hidden>
        </label>
      </div>
    </div>`;
  } else if (item.img) {
    photo = `<img class="item-photo" src="${E(item.img)}" alt="${E(item.name)}">`;
  } else {
    photo = '';
  }

  const orderButton = canOrder
    ? `<button class="btn sm" data-a="${index}">Add to order</button>`
    : '';
  const adminButtons = admin
    ? `<button class="btn sm ghost" data-e="${index}">Edit</button>
       <button class="btn sm ghost red" data-d="${index}">Delete</button>`
    : '';

  return `<div class="item">
    ${photo}
    <div class="in">
      <div class="row"><b>${E(item.name)}</b><span class="pr">${E(item.price)}</span></div>
      <p>${E(item.desc)}</p>
      <div class="acts">${orderButton}${adminButtons}</div>
    </div>
  </div>`;
}

function renderPlateFeature(category, isLunch) {
  const title = isLunch ? 'Build your lunch plate' : 'Make your own breakfast plate';
  const description = isLunch
    ? 'Tell us what you would like included in your lunch plate.'
    : 'Choose from breads, eggs, sides and drinks to build your plate.';

  return `<aside class="plate-feature ${isLunch ? 'lunch' : 'breakfast'}">
    <div><span class="eyebrow">Your plate, your way</span>
      <h3>${title}</h3><p>${description}</p></div>
    <button class="btn" type="button" data-customize-plate>Customize plate</button>
  </aside>`;
}

function renderEditor() {
  const editor = $('ed');
  editor.classList.toggle('on', Boolean(ed));

  if (ed && ed.k === 'cat') {
    editor.innerHTML = `<label>Category name<input id="cn" value="${E(ed.v)}"></label>
      <button class="btn sm" id="ok">Save</button>
      <button class="btn sm ghost" id="no">Cancel</button>`;
  } else if (ed) {
    const item = ed.it;
    editor.innerHTML = `<div class="two">
        <label>Dish name<input id="fn" value="${E(item.name)}"></label>
        <label>Price<input id="fp" value="${E(item.price)}" placeholder="e.g. UGX 15,000"></label>
      </div>
      <label>Description<textarea id="fd" rows="2">${E(item.desc)}</textarea></label>
      <label>Photo<input type="file" id="ff" accept="image/*"></label>
      ${img ? `<img class="pv" src="${E(img)}" alt=""><button class="btn sm ghost red" id="rp">Remove photo</button>` : ''}
      <div class="editor-actions">
        <button class="btn sm" id="ok">Save dish</button>
        <button class="btn sm ghost" id="no">Cancel</button>
      </div>`;
  }

  if (!ed) return;

  $('no').onclick = () => {
    ed = null;
    render();
  };
  $('ok').onclick = saveEditor;

  const fileInput = $('ff');
  if (fileInput) {
    fileInput.onchange = () => {
      const file = fileInput.files[0];
      if (!file) return;
      busy(async () => {
        keep();
        img = await store.upload(file, true);
        render();
      });
    };
  }

  const removePhoto = $('rp');
  if (removePhoto) {
    removePhoto.onclick = () => {
      keep();
      img = '';
      render();
    };
  }
}

function keep() {
  if (!ed || !ed.it) return;
  ed.it.name = $('fn').value;
  ed.it.price = $('fp').value;
  ed.it.desc = $('fd').value;
}

function saveEditor() {
  if (ed.k === 'cat') {
    const name = $('cn').value.trim();
    if (!name) return;

    if (ed.add) {
      data.cats.push({ name, items: [] });
      cur = data.cats.length - 1;
    } else {
      data.cats[cur].name = name;
    }
  } else {
    keep();
    if (!ed.it.name.trim()) return;

    ed.it.img = img;
    if (ed.add) {
      data.cats[cur].items.push(ed.it);
    } else {
      data.cats[cur].items[ed.i] = ed.it;
    }
  }

  ed = null;
  persist();
  render();
}

$('items').onchange = (event) => {
  const input = event.target;
  const file = input.files && input.files[0];
  if (input.dataset.ip == null || !file) return;

  busy(async () => {
    data.cats[cur].items[Number(input.dataset.ip)].img = await store.upload(file, true);
    persist();
    render();
  });
};

$('items').onclick = (event) => {
  const target = event.target;
  const category = data.cats[cur];

  if (target.dataset.a != null) {
    const item = category.items[Number(target.dataset.a)];
    cart[item.id] = cart[item.id] || { n: item.name, p: item.price, q: 0 };
    cart[item.id].q += 1;
    target.textContent = 'Added';
    setTimeout(() => { target.textContent = 'Add to order'; }, 900);
    cartCount();
  }

  if (target.dataset.e != null) {
    const index = Number(target.dataset.e);
    ed = { k: 'item', i: index, it: { ...category.items[index] } };
    img = category.items[index].img;
    render();
    $('ed').scrollIntoView({ block: 'center' });
  }

  if (target.dataset.d != null) {
    category.items.splice(Number(target.dataset.d), 1);
    persist();
    render();
  }
};

$('plateFeature').addEventListener('click', (event) => {
  if (!event.target.closest('[data-customize-plate]')) return;
  const category = data.cats[cur];
  if (category?.plateCustomizer) openCustomPlate(category.plateCustomizer, category.name);
});

$('addC').onclick = () => {
  ed = { k: 'cat', add: 1, v: '' };
  render();
};

$('renC').onclick = () => {
  if (!data.cats[cur]) return;
  ed = { k: 'cat', v: data.cats[cur].name };
  render();
};

$('delC').onclick = () => {
  if (!data.cats[cur]) return;
  data.cats.splice(cur, 1);
  persist();
  render();
};

$('addI').onclick = () => {
  if (!data.cats[cur]) return;
  ed = {
    k: 'item',
    add: 1,
    it: { id: 'i' + Date.now(), name: '', desc: '', price: '', img: '' },
  };
  img = '';
  render();
  $('ed').scrollIntoView({ block: 'center' });
};

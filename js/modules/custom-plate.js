let customPlateCategory = '';

const FOOD_COLORS = {
  bread: ['#c77b36', '#e4b867'],
  egg: ['#fff1c7', '#eab83e'],
  meat: ['#9d4730', '#c16a3c'],
  fruit: ['#c84338', '#e7a23d'],
  greens: ['#4d8050', '#92a85b'],
  grains: ['#c28a3f', '#e0bd77'],
  dairy: ['#f5e9ce', '#d5c29d'],
  drink: ['#e9b844', '#6f4938'],
  default: ['#be7742', '#e2b967'],
};

function platePhoto(name) {
  const item = name.toLowerCase();
  if (/scrambled/.test(item)) return 'assets/custom-plate/scrambled-eggs.png';
  if (/mixed berries|fresh berries|strawberr/.test(item)) return 'assets/custom-plate/mixed-berries.png';
  if (/toast/.test(item)) return 'assets/custom-plate/toast.png';
  if (/chapati|roti|flatbread/.test(item)) return 'assets/custom-plate/chapati.png';
  if (/samosa/.test(item)) return 'assets/custom-plate/samosa.png';
  if (/sausage/.test(item)) return 'assets/custom-plate/sausage.png';
  if (/egg/.test(item)) return 'assets/custom-plate/egg.png';
  return '';
}

function platePosition(index, total) {
  const layouts = {
    1: [[120, 118, 128]],
    2: [[94, 118, 84], [146, 118, 84]],
    3: [[120, 86, 68], [92, 141, 68], [148, 141, 68]],
    4: [[92, 94, 64], [148, 94, 64], [92, 146, 64], [148, 146, 64]],
    5: [[101, 100, 68], [139, 100, 68], [88, 137, 64], [120, 137, 64], [152, 137, 64]],
    6: [[96, 98, 64], [120, 98, 64], [144, 98, 64], [96, 138, 64], [120, 138, 64], [144, 138, 64]],
    7: [[120, 118, 44], [120, 82, 44], [154, 100, 44], [154, 136, 44], [120, 154, 44], [86, 136, 44], [86, 100, 44]],
    8: [[86, 84, 44], [120, 84, 44], [154, 84, 44], [86, 118, 44], [154, 118, 44], [86, 152, 44], [120, 152, 44], [154, 152, 44]],
    9: [[86, 84, 44], [120, 84, 44], [154, 84, 44], [86, 118, 44], [120, 118, 44], [154, 118, 44], [86, 152, 44], [120, 152, 44], [154, 152, 44]],
  };
  if (layouts[total]) return layouts[total][index];
  const columns = total <= 16 ? 4 : 5;
  const size = columns === 4 ? 34 : 29;
  const spacing = columns === 4 ? 30 : 24;
  const gridSize = columns * spacing;
  const left = 120 - (gridSize - spacing) / 2;
  const top = 118 - (gridSize - spacing) / 2;
  return [left + (index % columns) * spacing, top + Math.floor(index / columns) * spacing, size];
}

function foodType(name) {
  const item = name.toLowerCase();
  if (/coffee|juice|tea|drink|smoothie/.test(item)) return 'drink';
  if (/toast|bread|croissant|chapati|pancake|pastry/.test(item)) return 'bread';
  if (/egg/.test(item)) return 'egg';
  if (/sausage|bacon|chicken|beef|meat|fish/.test(item)) return 'meat';
  if (/fruit|berry|strawberr|mango|banana|orange|pineapple/.test(item)) return 'fruit';
  if (/salad|vegetable|greens|spinach|tomato|avocado/.test(item)) return 'greens';
  if (/rice|granola|beans|potato|matoke|grain/.test(item)) return 'grains';
  if (/butter|cream|cheese|yogurt|milk|jam/.test(item)) return 'dairy';
  return 'default';
}

function plateFood(item, index, total) {
  const photo = platePhoto(item);
  const colors = FOOD_COLORS[foodType(item)];
  const [x, y, size] = platePosition(index, total);
  const rotation = [0, -7, 5, -4, 8, -5, 6, -3][index % 8];
  const type = foodType(item);
  let food;

  if (photo) {
    food = `<image href="${photo}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" style="filter:drop-shadow(0 2px 2px #56382055)"/>`;
  } else if (type === 'bread') {
    food = `<rect x="${x - 19}" y="${y - 11}" width="38" height="22" rx="8" fill="${colors[0]}" stroke="${colors[1]}" stroke-width="4"/>`;
  } else if (type === 'egg') {
    food = `<ellipse cx="${x}" cy="${y}" rx="19" ry="14" fill="${colors[0]}"/><circle cx="${x}" cy="${y}" r="6" fill="${colors[1]}"/>`;
  } else if (type === 'meat') {
    food = `<rect x="${x - 19}" y="${y - 7}" width="38" height="14" rx="7" fill="${colors[0]}" stroke="${colors[1]}" stroke-width="3"/>`;
  } else if (type === 'fruit') {
    food = `<circle cx="${x - 7}" cy="${y}" r="10" fill="${colors[0]}"/><circle cx="${x + 7}" cy="${y + 3}" r="9" fill="${colors[1]}"/>`;
  } else if (type === 'greens') {
    food = `<path d="M${x - 16} ${y + 5} Q${x - 11} ${y - 17} ${x + 5} ${y - 8} Q${x + 16} ${y - 16} ${x + 15} ${y + 3} Q${x + 3} ${y + 15} ${x - 16} ${y + 5}" fill="${colors[0]}"/><path d="M${x - 10} ${y + 4} Q${x} ${y - 1} ${x + 10} ${y - 8}" fill="none" stroke="${colors[1]}" stroke-width="2"/>`;
  } else if (type === 'drink') {
    food = `<path d="M${x - 12} ${y - 13} H${x + 12} L${x + 9} ${y + 13} H${x - 9} Z" fill="${colors[0]}" stroke="${colors[1]}" stroke-width="3"/><path d="M${x + 10} ${y - 8} Q${x + 21} ${y - 8} ${x + 18} ${y + 2} Q${x + 16} ${y + 7} ${x + 10} ${y + 6}" fill="none" stroke="${colors[1]}" stroke-width="3"/>`;
  } else {
    food = `<circle cx="${x - 7}" cy="${y}" r="9" fill="${colors[0]}"/><circle cx="${x + 7}" cy="${y + 5}" r="8" fill="${colors[1]}"/>`;
  }

  return `<g class="plate-food" transform="rotate(${rotation} ${x} ${y})" style="--food-delay:${index * 45}ms"><title>${E(item)}</title>${food}</g>`;
}

function previewItems() {
  const isLunch = customPlateCategory.trim().toLowerCase() === 'lunch';
  if (isLunch) {
    return $('customPlateNote').value
      .split(/,|;|\+|\band\b/i)
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 8);
  }

  return [...$('customPlateOptions').querySelectorAll('input:checked')]
    .map((input) => input.value);
}

function updatePlatePreview() {
  const selected = previewItems();
  const foodMarkup = selected.map((item, index) => plateFood(item, index, selected.length)).join('');
  const kinds = selected.map(foodType);
  const isLunch = customPlateCategory.trim().toLowerCase() === 'lunch';
  let tip = 'Plate assistant: pick an item and I will suggest a balanced pairing.';

  if (selected.length && isLunch && !kinds.includes('meat')) {
    tip = 'Plate assistant: add a protein such as chicken or beans for a more filling lunch.';
  } else if (selected.length && isLunch && !kinds.includes('greens')) {
    tip = 'Plate assistant: add fresh greens or kachumbari for a bright side.';
  } else if (selected.length && !isLunch && !kinds.includes('egg') && !kinds.includes('meat')) {
    tip = 'Plate assistant: eggs or sausage make a satisfying savory addition.';
  } else if (selected.length && !isLunch && !kinds.includes('drink')) {
    tip = 'Plate assistant: pair your plate with orange juice or coffee.';
  } else if (selected.length) {
    tip = 'Plate assistant: that is a balanced combination. Add or remove items to make it yours.';
  }

  $('customPlateArt').innerHTML = `<svg viewBox="0 0 240 240" role="img" aria-label="Plate with ${selected.length} selected items">
    <image href="assets/custom-plate/plate.png" x="0" y="0" width="240" height="240" preserveAspectRatio="xMidYMid meet" style="mix-blend-mode:multiply"/>
    ${foodMarkup}
  </svg>`;
  $('customPlateStatus').textContent = selected.length
    ? `${selected.length} ${selected.length === 1 ? 'item' : 'items'} on your plate`
    : 'Empty plate';
  $('customPlateSummary').textContent = selected.length
    ? selected.join(' · ')
    : 'Choose items to build your plate.';
  $('customPlateTip').textContent = tip;
}

function openCustomPlate(feature, categoryName) {
  customPlateCategory = categoryName;
  const isLunch = categoryName.trim().toLowerCase() === 'lunch';
  const groups = feature.groups || [];
  const noteWrap = $('customPlateNoteWrap');

  $('customPlateError').textContent = '';
  $('customPlateEyebrow').textContent = `Build your ${categoryName.toLowerCase()} plate`;
  $('customPlateDescription').textContent = isLunch
    ? 'Describe the dishes and sides you would like included.'
    : 'Choose the foods you would like on your plate.';
  $('customPlateOptions').hidden = isLunch;
  noteWrap.hidden = !isLunch;
  $('customPlateNote').value = '';
  $('customPlateOptions').innerHTML = groups.map((group, groupIndex) => `
    <fieldset>
      <legend>${E(group.group)}</legend>
      ${group.items.map((option, itemIndex) => {
        const id = `plate-${groupIndex}-${itemIndex}`;
        const photo = platePhoto(option);
        return `<label class="custom-option" for="${id}">
          <input id="${id}" type="checkbox" value="${E(option)}">
          ${photo ? `<img class="custom-option-photo" src="${photo}" alt="">` : ''}
          <span>${E(option)}</span>
        </label>`;
      }).join('')}
    </fieldset>
  `).join('');
  updatePlatePreview();
  $('customPlateDialog').showModal();
}

function addCustomPlate() {
  if (!customPlateCategory) return;

  const isLunch = customPlateCategory.trim().toLowerCase() === 'lunch';
  const selected = isLunch
    ? $('customPlateNote').value.split(/,|;|\n|\+|\band\b/i)
      .map((item) => item.trim())
      .filter(Boolean)
    : [...$('customPlateOptions').querySelectorAll('input:checked')]
      .map((input) => input.value);

  if (!selected.length) {
    $('customPlateError').textContent = isLunch
      ? 'Describe what you would like on your plate.'
      : 'Choose at least one item for your plate.';
    return;
  }

  selected.forEach((name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const key = `custom-${customPlateCategory.toLowerCase()}-${slug}`;
    if (cart[key]) {
      cart[key].q += 1;
    } else {
      cart[key] = { n: name, p: '', q: 1 };
    }
  });

  $('customPlateDialog').close();
  cartCount();
  toast(`${selected.length} ${selected.length === 1 ? 'item' : 'items'} added separately to your order.`);
}

$('customPlateAdd').addEventListener('click', addCustomPlate);
$('customPlateClose').addEventListener('click', () => $('customPlateDialog').close());
$('customPlateOptions').addEventListener('change', () => {
  $('customPlateError').textContent = '';
  updatePlatePreview();
});
$('customPlateNote').addEventListener('input', () => {
  $('customPlateError').textContent = '';
  updatePlatePreview();
});
$('customPlateDialog').addEventListener('close', () => {
  customPlateCategory = '';
});

// Render gallery photos and handle admin uploads.
const PHOTO_GRADIENTS = ['g1', 'g2', 'g3', 'g4'];
const PHOTO_LABELS = ['Photo 1', 'Photo 2', 'Photo 3', 'Photo 4', 'Photo 5', 'Photo 6'];

function gallery() {
  let photos = S.gal.map((url, index) => ({ url, index }));

  if (!admin) {
    const uploadedPhotos = photos.filter((photo) => photo.url);
    if (uploadedPhotos.length) photos = uploadedPhotos;
  }

  const photoCards = photos.map(({ url, index }, position) => {
    const gradient = PHOTO_GRADIENTS[index % PHOTO_GRADIENTS.length];
    const wide = position % 5 === 0 ? ' wide' : '';
    const label = url ? '' : PHOTO_LABELS[index % PHOTO_LABELS.length];
    const image = url
      ? `<img class="gallery-photo" src="${E(url)}" alt="Gallery photo ${index + 1}" loading="lazy">`
      : '';
    const controls = admin ? `
      <div class="ov">
        <label class="btn sm">${url ? 'Replace' : 'Upload'}
          <input type="file" accept="image/*" data-gs="${index}" hidden>
        </label>
        <button class="btn sm ghost" data-gr="${index}">Remove</button>
      </div>` : '';

    return `<div class="ph ${gradient}${wide}">
      ${image}${label}${controls}
    </div>`;
  }).join('');

  const addPhoto = admin ? `
    <div class="ph add">
      <label class="btn sm">+ Add photos
        <input type="file" accept="image/*" data-ga hidden multiple>
      </label>
    </div>` : '';

  $('gal').innerHTML = photoCards + addPhoto;
}

$('gal').onchange = (event) => {
  const input = event.target;
  const files = [...(input.files || [])];
  if (!files.length) return;

  busy(async () => {
    if (input.dataset.gs != null) {
      S.gal[Number(input.dataset.gs)] = await store.upload(files[0], true);
    } else {
      for (const file of files) {
        const url = await store.upload(file, true);
        const emptySlot = S.gal.indexOf('');
        if (emptySlot >= 0) S.gal[emptySlot] = url;
        else S.gal.push(url);
      }
    }

    persist();
    gallery();
  });
};

$('gal').onclick = (event) => {
  const index = event.target.dataset.gr;
  if (index == null) return;
  S.gal.splice(Number(index), 1);
  persist();
  gallery();
};


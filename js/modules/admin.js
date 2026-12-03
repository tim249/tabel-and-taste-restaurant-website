// Business settings and uploads for the demo admin view.
const FIELDS = [
  ['name', 'Restaurant name'],
  ['wa', 'WhatsApp / phone (with country code, e.g. +2567...)'],
  ['email', 'Order email'],
  ['addr', 'Address'],
  ['fb', 'Facebook page link'],
  ['ig', 'Instagram page link'],
  ['gg', 'Google Maps / reviews link'],
];

function settings() {
  const businessFields = FIELDS.map(([key, label]) => `
    <label>${label}<input data-k="${key}" value="${E(S[key])}"></label>
  `).join('');
  const videoStatus = S.video
    ? '<div class="ok">Video uploaded</div><button class="btn sm ghost red remove-video" data-rv>Remove video</button>'
    : '';

  $('sf').innerHTML = `
    <div class="sg">
      <h4>Business details</h4>
      ${businessFields}
    </div>
    <div class="sg">
      <h4>Welcome-screen video</h4>
      <p><small>A short video of the restaurant. It plays muted behind the welcome screen.</small></p>
      <label>Upload video<input type="file" accept="video/*" data-u="video"></label>
      ${videoStatus}
    </div>
    <p><small>Photos are uploaded where they appear: the main photo, the gallery and each dish.</small></p>
    <button class="btn sm ghost" data-out>Sign out of admin</button>`;
}

$('admB').onclick = () => {
  settings();
  $('set').classList.add('on');
};

$('sx').onclick = () => $('set').classList.remove('on');

$('sf').oninput = (event) => {
  const key = event.target.dataset.k;
  if (!key) return;
  S[key] = event.target.value;
  persist();
  site();
};

$('sf').onchange = (event) => {
  const file = event.target.files && event.target.files[0];
  if (event.target.dataset.u !== 'video' || !file) return;

  busy(async () => {
    S.video = await store.upload(file, false);
    persist();
    site();
    settings();
  });
};

$('sf').onclick = (event) => {
  if (event.target.dataset.rv != null) {
    S.video = '';
    persist();
    site();
    settings();
  }

  if (event.target.dataset.out != null) {
    try {
      sessionStorage.removeItem('admin');
    } catch (error) {
      // Reloading still ends the current admin view.
    }
    location.reload();
  }
};

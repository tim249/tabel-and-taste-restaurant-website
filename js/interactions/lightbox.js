// Optional full-screen gallery viewer.
(function () {
  const viewer = document.createElement('div');
  viewer.id = 'lb';
  viewer.setAttribute('role', 'dialog');
  viewer.setAttribute('aria-modal', 'true');
  viewer.setAttribute('aria-label', 'Photo viewer');
  viewer.innerHTML = '<button class="btn sm" id="lbx">Close</button><img alt="">';
  document.body.appendChild(viewer);

  let photoUrls = [];
  let currentIndex = 0;

  function photoUrl(element) {
    const match = /url\(["']?(.*?)["']?\)/.exec(element.style.backgroundImage || '');
    return match ? match[1] : '';
  }

  function showPhoto(index) {
    currentIndex = (index + photoUrls.length) % photoUrls.length;
    viewer.querySelector('img').src = photoUrls[currentIndex];
  }

  function closeViewer() {
    viewer.classList.remove('on');
  }

  $('gal').addEventListener('click', (event) => {
    if (admin) return;

    const selectedPhoto = event.target.closest('.ph:not(.add)');
    if (!selectedPhoto || !photoUrl(selectedPhoto)) return;

    const photos = [...document.querySelectorAll('#gal .ph:not(.add)')]
      .filter((photo) => photoUrl(photo));
    photoUrls = photos.map(photoUrl);
    showPhoto(photos.indexOf(selectedPhoto));
    viewer.classList.add('on');
    $('lbx').focus();
  });

  $('lbx').onclick = closeViewer;
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) closeViewer();
  });

  addEventListener('keydown', (event) => {
    if (!viewer.classList.contains('on')) return;
    if (event.key === 'Escape') closeViewer();
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  });
})();

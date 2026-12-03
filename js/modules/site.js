// Apply restaurant details to the header, contact block and photo areas.
function site() {
  const name = S.name || 'Restaurant';

  document.title = name + ' | Restaurant & Catering';
  $('lg').textContent = name;
  $('gn').textContent = name;
  $('ft').textContent = `© ${new Date().getFullYear()} ${name}. All rights reserved.`;
  $('fb').href = S.fb || '#';
  $('ig').href = S.ig || '#';
  $('gg').href = S.gg || '#';
  $('ct').innerHTML = [
    S.wa ? `<b>Phone / WhatsApp:</b> <a href="tel:${E(S.wa)}">${E(S.wa)}</a>` : '',
    S.email ? `<b>Email:</b> <a href="mailto:${E(S.email)}">${E(S.email)}</a>` : '',
    S.addr ? `<b>Address:</b> ${E(S.addr)}` : '',
  ].filter(Boolean).join('<br>');

  gallery();
  video();
}

async function video() {
  const players = [$('gv'), $('heroVideo')];
  const source = S.video || '';
  const url = await store.url(source);
  players.forEach((player) => {
    if (!player || player.dataset.ref === source) return;
    player.dataset.ref = source;
    player.loop = true;
    player.muted = true;
    player.playsInline = true;
    if (url) {
      player.src = url;
      player.play().catch(() => {});
    } else {
      player.removeAttribute('src');
      player.load();
    }
  });
}

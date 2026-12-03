// Collect the visitor's name and ordering mode before showing the menu.
function setMode(selectedMode) {
  mode = selectedMode;
  $('m1').classList.toggle('on', mode === 'online');
  $('m2').classList.toggle('on', mode === 'dine');
  $('gtb').style.display = mode === 'dine' ? '' : 'none';
  $('gph').style.display = mode === 'online' ? '' : 'none';
}

$('m1').onclick = () => setMode('online');
$('m2').onclick = () => setMode('dine');
setMode('online');

$('gok').onclick = () => {
  const name = $('gnm').value.trim();
  const phone = $('gph').value.trim();
  const table = $('gtb').value.trim();
  const missingDetails = !name || (mode === 'online' && !phone) || (mode === 'dine' && !table);

  if (missingDetails) {
    $('gerr').textContent = mode === 'online'
      ? 'Enter your name and phone number to continue.'
      : 'Enter your name and table number to continue.';
    return;
  }

  ctx = { mode, name, phone, table };
  try {
    sessionStorage.setItem('ctx', JSON.stringify(ctx));
  } catch (error) {
    // The order can continue without a saved session.
  }

  $('gate').classList.add('off');
  render();
  cartCount();
};

$('gbr').onclick = (event) => {
  event.preventDefault();
  $('gate').classList.add('off');
};

$('gad').onclick = (event) => {
  event.preventDefault();
  if (prompt('Admin passcode') !== CONFIG.adminPasscode) {
    alert('Wrong passcode.');
    return;
  }

  enableAdmin();
  $('gate').classList.add('off');
};

function enableAdmin() {
  admin = true;
  try {
    sessionStorage.setItem('admin', '1');
  } catch (error) {
    // Admin mode remains available for this page load.
  }

  site();
  render();
}

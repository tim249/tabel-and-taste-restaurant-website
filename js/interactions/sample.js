// Open the sample request form and prepare its WhatsApp or email message.
(function () {
  const dialog = $('sampleD');
  const pastrySelect = $('sx2');
  const errorMessage = $('sErr');

  function value(id) {
    return $(id).value.trim();
  }

  function requestText() {
    if (!value('sn') || !value('sp') || !value('sa')) {
      errorMessage.textContent = 'Enter your name, phone and delivery address.';
      return null;
    }

    errorMessage.textContent = '';
    return [
      'Free sample request',
      `Name: ${value('sn')}`,
      `Phone: ${value('sp')}`,
      `Address: ${value('sa')}`,
      `Pastry: ${pastrySelect.value}`,
    ].join('\n');
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sample]');
    if (!button) return;

    event.preventDefault();
    const pastries = data?.pastries || SEED.pastries;
    pastrySelect.innerHTML = pastries
      .map((pastry) => `<option>${E(pastry.name)}</option>`)
      .join('') + '<option>Surprise me</option>';

    if (button.dataset.sample) pastrySelect.value = button.dataset.sample;
    errorMessage.textContent = '';
    dialog.showModal();
  });

  $('sClose').onclick = () => dialog.close();
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  $('sW').onclick = () => {
    const message = requestText();
    if (!message) return;

    const phone = String(S.wa || '').replace(/\D/g, '');
    if (!phone) {
      errorMessage.textContent = 'No WhatsApp number has been added yet. Use email instead.';
      return;
    }

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  $('sE').onclick = () => {
    const message = requestText();
    if (!message) return;
    if (!S.email) {
      errorMessage.textContent = 'No email address has been added yet.';
      return;
    }

    const subject = encodeURIComponent('Free sample request');
    location.href = `mailto:${S.email}?subject=${subject}&body=${encodeURIComponent(message)}`;
  };
})();

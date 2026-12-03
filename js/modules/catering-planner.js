// Send the planner details to the existing catering enquiry form.
(function () {
  const form = document.getElementById('cateringPlanner');
  const guests = document.getElementById('eventGuests');
  const guestCount = document.getElementById('guestCount');

  function updateGuestCount() {
    const count = Number(guests.value) || 0;
    guestCount.textContent = `${count} ${count === 1 ? 'guest' : 'guests'}`;
  }

  function formatDate(value) {
    if (!value) return '';
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
      .format(new Date(`${value}T00:00:00`));
  }

  guests.addEventListener('input', updateGuestCount);
  updateGuestCount();

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const date = formatDate(document.getElementById('eventDate').value);
    const location = document.getElementById('eventLocation').value.trim();
    const type = document.getElementById('eventType').value;
    const details = [`${type}`, `${guests.value} guests`, date]
      .filter(Boolean)
      .join(', ');

    document.getElementById('s').value = 'Outdoor / event catering';
    document.getElementById('d').value = details;
    document.getElementById('m').value = [
      `Event location: ${location || 'To be confirmed'}`,
      'Please share menu ideas and any special requirements.',
    ].join('\n');

    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('n').focus({ preventScroll: true });
  });
})();

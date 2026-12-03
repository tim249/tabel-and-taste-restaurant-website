// Prepare a catering enquiry in the visitor's email app.
$('send').onclick = () => {
  const value = (id) => $(id).value;
  const body = [
    `Name: ${value('n')}`,
    `Service: ${value('s')}`,
    `Date/guests: ${value('d')}`,
    '',
    value('m'),
  ].join('\n');
  const subject = encodeURIComponent('Catering enquiry');
  location.href = `mailto:${S.email || ''}?subject=${subject}&body=${encodeURIComponent(body)}`;
};

// The site guide combines a short tour with simple, local answers.
(function () {
  const steps = [
    { id: 'home', text: 'Welcome to Table & Taste. Choose a way to enjoy the restaurant.' },
    { id: 'services', text: 'Explore pastry delivery, dining and catering.' },
    { id: 'catering', text: 'Plan an outdoor event and start a quote request.' },
    { id: 'pastries', text: 'Browse handmade pastries and request a sample.' },
    { id: 'menu', text: 'Search dishes, switch categories and build an order.' },
    { id: 'gallery', text: 'See our food and tables. Photos are shown in full.' },
    { id: 'contact', text: 'Send a question or event enquiry here.' },
  ];
  const bubble = document.getElementById('guideBubble');
  const message = document.getElementById('guideMessage');
  const progress = document.getElementById('guideProgress');
  const toggle = document.getElementById('guideToggle');
  const welcomeActions = document.getElementById('guideWelcomeActions');
  const tourActions = document.getElementById('guideTourActions');
  const chat = document.getElementById('guideChat');
  const replies = document.getElementById('guideReplies');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stepIndex = -1;
  let firstWelcomeTip = true;

  function setOpen(isOpen) {
    bubble.hidden = !isOpen;
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  function showWelcome() {
    stepIndex = -1;
    chat.hidden = true;
    message.hidden = false;
    message.textContent = 'Hi, I can show you around or answer questions about the menu and services.';
    progress.hidden = true;
    welcomeActions.hidden = false;
    tourActions.hidden = true;
    setOpen(true);
  }

  function showChat() {
    firstWelcomeTip = false;
    stepIndex = -1;
    message.hidden = true;
    progress.hidden = true;
    welcomeActions.hidden = true;
    tourActions.hidden = true;
    chat.hidden = false;
    if (!replies.children.length) addReply('Guide', 'Ask me about ordering, breakfast, lunch, custom plates, catering or contact details.');
    setOpen(true);
    document.getElementById('guideChatInput').focus();
  }

  function showStep() {
    firstWelcomeTip = false;
    const step = steps[stepIndex];
    chat.hidden = true;
    message.hidden = false;
    message.textContent = step.text;
    progress.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
    progress.hidden = false;
    welcomeActions.hidden = true;
    tourActions.hidden = false;
    document.getElementById('guidePrevious').hidden = stepIndex === 0;
    document.getElementById(step.id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    document.getElementById('guideNext').textContent = stepIndex === steps.length - 1 ? 'Finish tour' : 'Next';
    setOpen(true);
  }

  function addReply(who, text) {
    const line = document.createElement('p');
    line.className = 'guide-chat-line';
    const speaker = document.createElement('b');
    speaker.textContent = `${who}: `;
    line.append(speaker, document.createTextNode(text));
    replies.appendChild(line);
    replies.scrollTop = replies.scrollHeight;
  }

  function answerQuestion(question) {
    const text = question.toLowerCase();
    if (text.includes('breakfast') || text.includes('morning')) {
      addReply('Guide', 'Breakfast is on the Menu. In Kampala mornings, the site brings Breakfast to the first tab.');
      document.getElementById('menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('lunch') || text.includes('afternoon')) {
      addReply('Guide', 'Open Menu and choose Lunch. The site also brings Lunch forward in Kampala afternoons.');
      document.getElementById('menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('plate') || text.includes('custom')) {
      addReply('Guide', 'Choose Breakfast or Lunch in the Menu, then select Customize plate to build your meal.');
      document.getElementById('menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('cater') || text.includes('event') || text.includes('wedding')) {
      addReply('Guide', 'Use the Outdoor catering planner to share your event type, date, guest count and location.');
      document.getElementById('catering').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('order') || text.includes('cart') || text.includes('pay')) {
      addReply('Guide', 'Choose Online order at the welcome screen, then add dishes from Menu. Your order appears in the Order button.');
      document.getElementById('menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('contact') || text.includes('phone') || text.includes('address') || text.includes('where')) {
      addReply('Guide', 'Contact details and the enquiry form are at the bottom of the page.');
      document.getElementById('contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (text.includes('pastr') || text.includes('sample')) {
      addReply('Guide', 'Browse pastries and request a sample in the Pastries section.');
      document.getElementById('pastries').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      addReply('Guide', 'I can help with breakfast, lunch, custom plates, orders, pastries, catering or contact details.');
    }
  }

  document.getElementById('guideStart').addEventListener('click', () => { stepIndex = 0; showStep(); });
  document.getElementById('guideAsk').addEventListener('click', showChat);
  document.getElementById('guideDismiss').addEventListener('click', () => setOpen(false));
  document.getElementById('guideEnd').addEventListener('click', () => { stepIndex = -1; setOpen(false); });
  document.getElementById('guidePrevious').addEventListener('click', () => { if (stepIndex > 0) { stepIndex -= 1; showStep(); } });
  document.getElementById('guideNext').addEventListener('click', () => {
    if (stepIndex === steps.length - 1) { stepIndex = -1; setOpen(false); return; }
    stepIndex += 1;
    showStep();
  });
  document.getElementById('guideChatTour').addEventListener('click', () => { stepIndex = 0; showStep(); });
  document.getElementById('guideChatForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('guideChatInput');
    const question = input.value.trim();
    if (!question) return;
    addReply('You', question);
    input.value = '';
    answerQuestion(question);
  });
  toggle.addEventListener('click', () => {
    if (!bubble.hidden) setOpen(false);
    else if (stepIndex >= 0) showStep();
    else showWelcome();
  });

  addEventListener('scroll', () => {
    if (!firstWelcomeTip || window.scrollY < 180) return;
    setOpen(false);
    firstWelcomeTip = false;
  }, { passive: true });
  if (window.scrollY > 180 || (location.hash && location.hash !== '#top')) {
    setOpen(false);
    firstWelcomeTip = false;
  }
})();

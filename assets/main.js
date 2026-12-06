(() => {
  // Local DOM events only. No analytics service, cookies or network requests.
  const emit = (name, detail = {}) => document.dispatchEvent(new CustomEvent('school:event', { detail: { name, ...detail } }));
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const closeMenu = () => { navigation.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('open', open);
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape') { const active = navigation.contains(document.activeElement) || document.activeElement === toggle; document.querySelectorAll('details[open]').forEach(d => d.open = false); closeMenu(); if(active) toggle.focus(); }
  });
  document.querySelectorAll('.nav details').forEach(d => d.addEventListener('toggle', () => { if(d.open) document.querySelectorAll('.nav details').forEach(other => { if(other !== d) other.open = false; }); }));
  document.addEventListener('click', e => {
    const tracked = e.target.closest('[data-event]'); if(tracked) emit(tracked.dataset.event);
    if(!e.target.closest('.nav')) { document.querySelectorAll('.nav details').forEach(d => d.open = false); closeMenu(); }
  });
  const challenge = document.querySelector('[data-challenge]');
  if(challenge) challenge.addEventListener('submit', e => {
    e.preventDefault(); const correct = new FormData(challenge).get('answer') === challenge.dataset.correct;
    challenge.querySelector('.answer-title').textContent = correct ? 'That reasoning holds up.' : 'Let’s look more closely.';
    challenge.querySelector('.answer').hidden = false;
    emit('challenge_complete', { challenge: challenge.dataset.challenge, correct });
  });
})();

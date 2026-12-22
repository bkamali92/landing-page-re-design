// All behaviour is local to the page: nothing is stored or sent.
const quiz = document.getElementById('rp');
const steps = [...quiz.querySelectorAll('.step')];
const picked = {};

const show = (name) => {
  steps.forEach((s) => { s.hidden = s.dataset.step !== name; });
  const heading = steps.find((s) => !s.hidden).querySelector('h1');
  scrollTo({ top: 0, behavior: 'instant' });
  heading.focus({ preventScroll: true });
};

quiz.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.dataset.go) return show(button.dataset.go);
  const step = button.closest('.step').dataset.step;
  picked[step] = button;
  if (step === 'like') return show('place');
  for (const key of ['like', 'place']) {
    document.getElementById(`rp-${key}`).replaceChildren(picked[key].querySelector('svg').cloneNode(true));
  }
  document.getElementById('rp-say').textContent =
    `You like ${picked.like.dataset.say}, and you love to read ${picked.place.dataset.say}.`;
  show('done');
});

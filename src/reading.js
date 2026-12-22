// All behaviour is local to the page: nothing is stored or sent.
const quiz = document.getElementById('rp');
const steps = [...quiz.querySelectorAll('.step')];
const ORDER = ['like', 'place', 'who', 'often'];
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
  if (!button.closest('.around')) return;
  const step = button.closest('.step').dataset.step;
  picked[step] = button;
  if (step !== 'often') return show(ORDER[ORDER.indexOf(step) + 1]);
  for (const key of ORDER) {
    document.getElementById(`rp-${key}`).replaceChildren(picked[key].querySelector('svg').cloneNode(true));
  }
  const say = (key) => picked[key].dataset.say;
  document.getElementById('rp-say').textContent =
    `You like ${say('like')}, and you love to read ${say('place')} ${say('who')}. ${say('often')}`;
  show('done');
});

/* "Change my character" on the dashboard opens the builder directly */
if (new URLSearchParams(location.search).get('step') === 'build') {
  quiz.querySelector('[data-step="build"] [data-go="done"]').dataset.go = 'like'; // no quiz answers to go back to
  show('build');
}

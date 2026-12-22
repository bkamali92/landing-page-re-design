// All behaviour is local to the page: no requests, no storage, no tracking.
const $ = (id) => document.getElementById(id);

/* Mobile menu */
const burger = document.querySelector('.burger');
const menu = $('menu');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    burger.focus();
  }
});

/* Reading week: made-up minutes per day, and star heights as % of the sky */
const WEEK = [
  { day: 'Mon', name: 'Monday', min: 20, y: 66, on: true },
  { day: 'Tue', name: 'Tuesday', min: 15, y: 36, on: true },
  { day: 'Wed', name: 'Wednesday', min: 25, y: 56, on: true },
  { day: 'Thu', name: 'Thursday', min: 15, y: 24, on: false },
  { day: 'Fri', name: 'Friday', min: 10, y: 60, on: false },
  { day: 'Sat', name: 'Saturday', min: 30, y: 30, on: true },
  { day: 'Sun', name: 'Sunday', min: 20, y: 52, on: true },
];
const REFLECTIONS = [
  'A new week, ready to begin.',
  '“I picked this one myself.”',
  '“The dragon was my favourite.”',
  '“I read some to my little brother.”',
  '“It got really good in chapter three.”',
  '“I want to know what happens next.”',
  '“I’m choosing the next one already.”',
  '“I read every single day!”',
];
const STAR = 'M12 1.8 15 8.6l7.4.7-5.6 4.9 1.7 7.3L12 17.6l-6.5 3.9 1.7-7.3L1.6 9.3 9 8.6Z';
$('days').innerHTML = WEEK.map(
  (d, i) => `<button type="button" id="day-${i}" aria-pressed="${d.on}" aria-label="${d.name}" style="--x:${((i + 0.5) / 7) * 100}%;--y:${d.y}%">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}"/></svg><span>${d.day}</span></button>`
).join('');

function drawWeek() {
  const read = WEEK.filter((d) => d.on);
  let run = 0;
  let best = 0;
  let links = '';
  WEEK.forEach((d, i) => {
    run = d.on ? run + 1 : 0;
    best = Math.max(best, run);
    if (run > 1) {
      links += `<line x1="${i * 100 - 50}" y1="${WEEK[i - 1].y * 2}" x2="${i * 100 + 50}" y2="${d.y * 2}"/>`;
    }
    $(`day-${i}`).setAttribute('aria-pressed', d.on);
  });
  $('links').innerHTML = links;
  $('m-frequency').textContent = `${read.length} of 7 days`;
  $('m-consistency').textContent = best === 0 ? 'Not started yet' : best === 1 ? '1 day' : `${best} days in a row`;
  $('m-volume').textContent = `${read.reduce((sum, d) => sum + d.min, 0)} minutes`;
  $('m-engagement').textContent = REFLECTIONS[read.length];
}
$('days').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  const d = WEEK[button.id.slice(4)];
  d.on = !d.on;
  drawWeek();
});
drawWeek();

/* Example charts (made-up figures, labelled as such on the page) */
const CLASS = [['Sep', 22], ['Oct', 25], ['Nov', 24], ['Dec', 21], ['Jan', 26], ['Feb', 23], ['Mar', 27]];
$('class-chart').innerHTML = CLASS.map(
  ([month, n]) => `<div><b>${n}</b><i style="height:${(n / 30) * 100}%"></i><span>${month}</span></div>`
).join('');
const YEARS = [['Year 3', 3.8], ['Year 4', 4.4], ['Year 5', 4.1], ['Year 6', 3.5]];
$('year-chart').innerHTML = YEARS.map(
  ([year, n]) => `<div><span>${year}</span><div class="track"><i style="width:${(n / 7) * 100}%"></i></div><b>${n}</b></div>`
).join('');

/* Role tabs */
const tabs = [...document.querySelectorAll('[role=tab]')];
const selectTab = (tab) =>
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute('aria-selected', active);
    t.tabIndex = active ? 0 : -1;
    $(t.getAttribute('aria-controls')).hidden = !active;
  });
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (e) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    selectTab(target);
    target.focus();
  });
});
selectTab(tabs[0]);

/* Price estimate */
const PRICE_PER_PUPIL = 5;
const pupils = $('pupils');
const drawPrice = () => {
  $('pupil-count').textContent = pupils.value;
  $('total').textContent = `£${(pupils.value * PRICE_PER_PUPIL).toLocaleString('en-GB')}`;
  pupils.style.setProperty('--fill', `${((pupils.value - pupils.min) / (pupils.max - pupils.min)) * 100}%`);
};
pupils.addEventListener('input', drawPrice);
drawPrice();

/* Calls to action preselect the matching enquiry type */
document.querySelectorAll('[data-interest]').forEach((a) =>
  a.addEventListener('click', () => ($(`i-${a.dataset.interest}`).checked = true))
);

/* Enquiry form: deliberately not connected. Wire this up when integrating. */
$('enquiry').addEventListener('submit', (e) => {
  e.preventDefault();
  $('status').textContent = 'The form works, but nothing was sent. This is a design preview.';
  $('status').classList.add('done');
});

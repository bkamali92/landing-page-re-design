// Character builder. Drawn in the page from the choices below: nothing is stored or sent.
const INK = '#1c1b2b';

const CHOICES = {
  skin: { tab: 'Skin', swatch: true, options: [
    ['#ffe0c7', 'Skin tone 1'], ['#f3c49b', 'Skin tone 2'], ['#dba06d', 'Skin tone 3'],
    ['#b97a4b', 'Skin tone 4'], ['#8a5534', 'Skin tone 5'], ['#5c3622', 'Skin tone 6'],
  ] },
  hair: { tab: 'Hair', options: [
    ['short', 'Short'], ['long', 'Long'], ['afro', 'Afro'], ['bunches', 'Bunches'], ['braids', 'Braids'],
    ['spiky', 'Spiky'], ['scarf', 'Headscarf'], ['turban', 'Turban'], ['none', 'No hair'],
  ] },
  colour: { tab: 'Hair colour', swatch: true, options: [
    ['#2a1c18', 'Black'], ['#6b4226', 'Brown'], ['#d9702b', 'Ginger'], ['#ffd166', 'Blonde'],
    ['#f06cc3', 'Pink'], ['#9b5fcf', 'Purple'], ['#4cc7f0', 'Blue'], ['#2be0bc', 'Teal'],
  ] },
  top: { tab: 'Top', swatch: true, options: [
    ['#e444af', 'Pink'], ['#9b5fcf', 'Purple'], ['#4cc7f0', 'Blue'], ['#2be0bc', 'Teal'], ['#ffd166', 'Yellow'], ['#ff7d4d', 'Orange'],
  ] },
  extra: { tab: 'Extras', options: [
    ['nothing', 'Nothing'], ['glasses', 'Glasses'], ['hearing', 'Hearing aid'], ['headphones', 'Headphones'], ['crown', 'Crown'], ['helmet', 'Space helmet'],
  ] },
};

const you = { skin: '#dba06d', hair: 'short', colour: '#2a1c18', top: '#9b5fcf', extra: 'nothing' };

const fringe = '<path d="M50 90a50 50 0 0 1 100 0q-13-26-44-28-36-2-56 28z"/>';
const HAIR = {
  short: { front: fringe },
  long: { back: '<path d="M44 156V88a56 56 0 0 1 112 0v68q-56 16-112 0z"/>', front: fringe },
  afro: { back: '<circle cx="100" cy="76" r="62"/>', front: '<path d="M50 90a50 50 0 0 1 100 0q-18-24-50-24T50 90z" stroke="none"/><path d="M53 87q18-21 47-21t47 21" fill="none"/>' },
  bunches: { back: '<circle cx="42" cy="66" r="19"/><circle cx="158" cy="66" r="19"/>', front: fringe },
  braids: { front: `${fringe}${[50, 150].map((x) => [112, 130, 148, 166].map((y) => `<circle cx="${x}" cy="${y}" r="10"/>`).join('')).join('')}` },
  spiky: { front: '<path d="M50 92 42 60l19 3-1-28 21 12 13-26 16 23 21-15 4 26 21 2-6 35q-14-25-50-25T50 92z"/>' },
  scarf: { front: '<path fill-rule="evenodd" d="M42 92a58 58 0 0 1 116 0q4 50-12 74-46 22-92 0-16-24-12-74zM64 94a36 38 0 0 0 72 0 36 36 0 0 0-72 0z"/><path d="M66 146q34 20 72-6" fill="none"/>' },
  turban: { front: '<path d="M49 86Q38 22 100 18q62 4 51 68-20-22-51-22T49 86z"/><path d="M52 66q26-6 48-42M148 66q-26-6-48-42M62 72q24-6 38-26M138 72q-24-6-38-26" fill="none" stroke-width="3.5"/>' },
  none: {},
};
const EXTRA = {
  nothing: '',
  glasses: '<g fill="#fff" fill-opacity=".3"><circle cx="82" cy="93" r="15"/><circle cx="118" cy="93" r="15"/></g><path d="M97 91q3-3 6 0M67 90l-11-4M133 90l11-4" fill="none"/>',
  hearing: '<path d="M146 78q16-2 14 14-1 10-8 14" fill="none" stroke-width="12"/><path d="M146 78q16-2 14 14-1 10-8 14" fill="none" stroke="#f06cc3" stroke-width="5"/>',
  headphones: '<path d="M46 90a54 58 0 0 1 108 0" fill="none" stroke-width="13"/><path d="M46 90a54 58 0 0 1 108 0" fill="none" stroke="#4cc7f0" stroke-width="5"/><g fill="#e444af"><rect x="36" y="78" width="19" height="33" rx="9"/><rect x="145" y="78" width="19" height="33" rx="9"/></g>',
  crown: '<path d="M68 46 62 12l20 15L100 4l18 23 20-15-6 34q-32-9-64 0z" fill="#ffd166"/><circle cx="100" cy="31" r="5" fill="#e444af" stroke-width="3"/>',
  helmet: '<circle cx="100" cy="84" r="78" fill="#cfeaff" fill-opacity=".22" stroke-width="13"/><circle cx="100" cy="84" r="78" fill="none" stroke="#fff" stroke-width="5"/><path d="M52 46q12-18 30-24" fill="none" stroke="#fff" stroke-width="6"/><path d="M50 150q50 28 100 0l6 16q-56 30-112 0z" fill="#fff"/>',
};

const draw = ({ skin, hair, colour, top, extra }) => {
  const { back = '', front = '' } = HAIR[hair];
  return `<svg viewBox="0 -4 200 224" aria-hidden="true" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <g fill="${colour}">${back}</g>
    <path d="M36 218q0-64 64-64t64 64z" fill="${top}"/>
    <path d="M87 128v26q13 13 26 0v-26z" fill="${skin}"/>
    <g fill="${skin}"><circle cx="55" cy="94" r="9"/><circle cx="145" cy="94" r="9"/><circle cx="100" cy="90" r="46"/></g>
    <g stroke="none"><g fill="#ff5f8f" opacity=".35"><circle cx="72" cy="106" r="7"/><circle cx="128" cy="106" r="7"/></g>
      <g fill="${INK}"><circle cx="82" cy="93" r="6"/><circle cx="118" cy="93" r="6"/></g><g fill="#fff"><circle cx="84" cy="91" r="2"/><circle cx="120" cy="91" r="2"/></g></g>
    <path d="M86 109q14 13 28 0" fill="none" stroke-width="4"/>
    <g fill="${colour}">${front}</g>${EXTRA[extra]}
    <path d="M100 184q-22-12-48-4v34q26-8 48 4 22-12 48-4v-34q-26-8-48 4z" fill="#fff"/><path d="M100 184v34" fill="none"/>
    <g fill="${skin}"><circle cx="50" cy="200" r="10"/><circle cx="150" cy="200" r="10"/></g>
  </svg>`;
};

const tabs = document.getElementById('av-tabs');
const options = document.getElementById('av-options');
let open = 'skin';

const make = (label, pressed, html, onClick) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-pressed', pressed);
  button.innerHTML = html;
  if (label) button.setAttribute('aria-label', label);
  button.addEventListener('click', onClick);
  return button;
};

const render = () => {
  document.querySelectorAll('.avatar').forEach((el) => { el.innerHTML = draw(you); });
  tabs.replaceChildren(...Object.entries(CHOICES).map(([key, { tab }]) =>
    make('', key === open, tab, () => { open = key; render(); tabs.querySelector('[aria-pressed=true]').focus(); })));
  const { swatch, options: list } = CHOICES[open];
  options.className = `av-options${swatch ? ' swatches' : ''}`;
  options.replaceChildren(...list.map(([value, label], i) =>
    make(swatch ? label : '', you[open] === value,
      swatch ? `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${value}"/></svg>` : `${draw({ ...you, [open]: value })}${label}`,
      () => { you[open] = value; render(); options.children[i].focus(); })));
};

document.getElementById('av-random').addEventListener('click', () => {
  for (const [key, { options: list }] of Object.entries(CHOICES)) you[key] = list[Math.floor(Math.random() * list.length)][0];
  render();
});
render();

// Character builder, and the finished character on the pupil dashboard.
// The choices stay in this browser tab (sessionStorage) and are gone when it closes. Nothing is sent.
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
  outfit: { tab: 'Outfit', options: [
    ['astronaut', 'Astronaut'], ['captain', 'Space captain'], ['robot', 'Robot'], ['alien', 'Alien'], ['stars', 'Star jumper'], ['tee', 'T-shirt'],
  ] },
  top: { tab: 'Outfit colour', swatch: true, options: [
    ['#e444af', 'Pink'], ['#9b5fcf', 'Purple'], ['#4cc7f0', 'Blue'], ['#2be0bc', 'Teal'], ['#ffd166', 'Yellow'], ['#ff7d4d', 'Orange'],
  ] },
  extra: { tab: 'Extras', options: [
    ['nothing', 'Nothing'], ['glasses', 'Glasses'], ['hearing', 'Hearing aid'], ['headphones', 'Headphones'], ['crown', 'Crown'], ['helmet', 'Space helmet'],
    ['antennae', 'Alien antennae'], ['visor', 'Space visor'], ['clips', 'Star clips'],
  ] },
  buddy: { tab: 'Buddy', options: [
    ['none', 'No buddy'], ['alien', 'Alien'], ['robot', 'Robot'], ['rocket', 'Rocket'], ['cat', 'Space cat'], ['star', 'Star'],
  ] },
  place: { tab: 'Place', options: [
    ['sky', 'Starry sky'], ['moon', 'On the Moon'], ['planets', 'Planets'], ['launch', 'Rocket launch'], ['galaxy', 'Galaxy'], ['plain', 'Pink'],
  ] },
};

const you = { skin: '#dba06d', hair: 'short', colour: '#2a1c18', outfit: 'astronaut', top: '#e444af', extra: 'nothing', buddy: 'alien', place: 'planets' };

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

const star = (x, y, r, fill = '#ffd166', w = 3) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI * i) / 5, d = i % 2 ? r * 0.48 : r;
    return `${(x + d * Math.sin(a)).toFixed(1)},${(y - d * Math.cos(a)).toFixed(1)}`;
  });
  return `<polygon points="${points.join(' ')}" fill="${fill}" stroke-width="${w}"/>`;
};
EXTRA.antennae = '<path d="M80 46Q76 26 60 20M120 46q4-20 20-26" fill="none"/><g fill="#7be06a"><circle cx="58" cy="17" r="9"/><circle cx="142" cy="17" r="9"/></g>';
EXTRA.visor = '<path d="M52 82q48-14 96 0 4 12-4 22-20 6-34-4-10-6-20 0-14 10-34 4-8-10-4-22z" fill="#4cc7f0" fill-opacity=".75"/><path d="M64 88l10-3" fill="none" stroke="#fff" stroke-width="4"/>';
EXTRA.clips = star(64, 56, 13) + star(136, 56, 13, '#4cc7f0');

const torso = (fill) => `<path d="M36 218q0-64 64-64t64 64z" fill="${fill}"/>`;
const OUTFIT = {
  tee: { body: torso },
  stars: { body: (c) => torso(c) + star(70, 172, 9) + star(130, 172, 9) + star(100, 171, 6) },
  astronaut: {
    body: (c) => `<rect x="26" y="150" width="148" height="66" rx="16" fill="#c9c9d6"/>${torso('#fff')}<path d="M50 178q8-13 20-18l8 14q-10 4-16 14zM150 178q-8-13-20-18l-8 14q10 4 16 14z" fill="${c}"/>`,
    collar: (c) => `<path d="M72 146q28 16 56 0l4 13q-32 18-64 0z" fill="${c}"/>`,
  },
  captain: {
    body: (c) => `${torso('#312e81')}<path d="M44 184q6-18 24-26l8 10q-14 6-20 20zM156 184q-6-18-24-26l-8 10q14 6 20 20z" fill="#ffd166"/><path d="M84 157l16 24 16-24z" fill="${c}"/>`,
  },
  robot: {
    body: (c) => `<path d="M38 218v-42q0-18 18-18h88q18 0 18 18v42z" fill="#c3cbdc"/><g fill="${c}" stroke-width="3.5"><circle cx="58" cy="172" r="6"/><circle cx="142" cy="172" r="6"/></g><path d="M76 171h48" fill="none" stroke-width="3.5"/>`,
    collar: () => '<path d="M80 144h40v12H80z" fill="#8f9ab3"/>',
  },
  alien: {
    body: (c) => `${torso('#7be06a')}<g fill="${c}" stroke-width="3"><circle cx="64" cy="176" r="6"/><circle cx="82" cy="166" r="4"/><circle cx="136" cy="176" r="6"/><circle cx="120" cy="167" r="4"/></g>`,
    collar: () => '<path d="M70 150l12 3 8-5 10 7 10-7 8 5 12-3-6 13q-24 10-48 0z" fill="#4fb845"/>',
  },
};

/* Each buddy is drawn in a 60 x 60 box */
const dots = (a, b, y) => `<g fill="${INK}" stroke="none"><circle cx="${a}" cy="${y}" r="3"/><circle cx="${b}" cy="${y}" r="3"/></g>`;
const BUDDY = {
  none: '',
  alien: `<path d="M22 18Q20 8 12 7M38 18q2-10 10-11" fill="none"/><g fill="#ffd166"><circle cx="11" cy="7" r="4"/><circle cx="49" cy="7" r="4"/></g><path d="M30 15q22 0 22 17 0 9-6 13l2 11-9-5-9 6-9-6-9 5 2-11q-6-4-6-13 0-17 22-17z" fill="#ff9ed2"/>${dots(22, 38, 32)}<path d="M25 39q5 5 10 0" fill="none"/>`,
  robot: `<path d="M30 14V6" fill="none"/><circle cx="30" cy="5" r="3" fill="#e444af"/><rect x="9" y="14" width="42" height="30" rx="8" fill="#c3cbdc"/><rect x="16" y="21" width="28" height="15" rx="6" fill="#bff3ff"/>${dots(25, 35, 28)}<path d="M18 45h24v11H18z" fill="#4cc7f0"/>`,
  rocket: '<path d="M22 46q8 20 16 0z" fill="#ffd166"/><path d="M18 30 7 46l12-2zM42 30l11 16-12-2z" fill="#e444af"/><path d="M30 3q15 14 12 43H18Q15 17 30 3z" fill="#fff"/><circle cx="30" cy="25" r="6" fill="#4cc7f0"/>',
  cat: `<path d="M12 26 13 8l12 8h10l12-8 1 18q2 24-18 24T12 26z" fill="#ff9d4d"/>${dots(23, 37, 28)}<path d="M27 34h6l-3 4zM24 41q6 3 6-3 0 6 6 3" fill="none" stroke-width="2.5"/><circle cx="30" cy="30" r="27" fill="#cfeaff" fill-opacity=".25" stroke="#fff"/>`,
  star: `${star(30, 31, 27, '#ffd166', 4)}${dots(24, 36, 29)}<path d="M24 36q6 6 12 0" fill="none"/>`,
};

/* Places fill a 280 x 280 scene behind the character */
const twinkle = [[70, 40], [120, 22], [205, 38], [40, 95], [245, 100], [170, 18], [95, 62], [225, 70], [22, 150], [258, 160], [54, 205], [236, 215], [150, 44]]
  .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[2, 3, 1.6][i % 3]}" fill="${i % 4 ? '#fff' : '#ffd166'}"/>`).join('');
const fill = (c) => `<rect width="280" height="280" fill="${c}"/>`;
const PLACE = {
  plain: fill('#ffd6e8'),
  sky: `${fill('#312e81')}${twinkle}<path d="M222 40a24 24 0 1 0 22 36 20 20 0 0 1-22-36z" fill="#ffd166"/>`,
  moon: `${fill('#25215f')}${twinkle}<circle cx="222" cy="70" r="25" fill="#4cc7f0"/><path d="M204 58q14-12 22 0-2 12-12 10t-10-10zM226 80q12-6 18 0-6 12-16 12z" fill="#2be0bc"/><path d="M0 205q140-50 280 0v75H0z" fill="#cfcbe0"/><g fill="#aaa4c6"><ellipse cx="42" cy="222" rx="16" ry="6"/><ellipse cx="238" cy="226" rx="18" ry="7"/></g>`,
  planets: `${fill('#3d2a8c')}${twinkle}<g transform="translate(-14 -8)"><circle cx="226" cy="72" r="24" fill="#f06cc3"/><ellipse cx="226" cy="72" rx="40" ry="9" fill="none" stroke="#ffd166" stroke-width="5" transform="rotate(-20 226 72)"/><path d="M202.5 68a24 24 0 0 1 47-4l-47 17z" fill="#f06cc3"/></g><circle cx="62" cy="66" r="17" fill="#2be0bc"/><path d="M47 60q15 6 30 0M46 71q16 6 32 0" stroke="#1fb698" stroke-width="4" fill="none"/>`,
  launch: `${fill('#4b2a94')}${twinkle}<g transform="rotate(24 222 80)"><path d="M212 112q10 52 20 0z" fill="#ffd166"/><path d="M206 88l-13 24 15-4zM238 88l13 24-15-4z" fill="#e444af"/><path d="M222 38q20 22 15 72h-30q-5-50 15-72z" fill="#fff"/><circle cx="222" cy="76" r="8" fill="#4cc7f0"/></g>`,
  galaxy: `${fill('#581c87')}<ellipse cx="140" cy="110" rx="170" ry="52" fill="#e444af" opacity=".45" transform="rotate(-24 140 110)"/><ellipse cx="140" cy="110" rx="140" ry="24" fill="#4cc7f0" opacity=".45" transform="rotate(-24 140 110)"/>${twinkle}`,
};

const LINES = `stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const person = ({ skin, hair, colour, outfit, top, extra }) => {
  const { back = '', front = '' } = HAIR[hair];
  const { body, collar = () => '' } = OUTFIT[outfit];
  return `<g fill="${colour}">${back}</g>${body(top)}
    <path d="M87 128v26q13 13 26 0v-26z" fill="${skin}"/>${collar(top)}
    <g fill="${skin}"><circle cx="55" cy="94" r="9"/><circle cx="145" cy="94" r="9"/><circle cx="100" cy="90" r="46"/></g>
    <g stroke="none"><g fill="#ff5f8f" opacity=".35"><circle cx="72" cy="106" r="7"/><circle cx="128" cy="106" r="7"/></g>
      <g fill="${INK}"><circle cx="82" cy="93" r="6"/><circle cx="118" cy="93" r="6"/></g><g fill="#fff"><circle cx="84" cy="91" r="2"/><circle cx="120" cy="91" r="2"/></g></g>
    <path d="M86 109q14 13 28 0" fill="none" stroke-width="4"/>
    <g fill="${colour}">${front}</g>${EXTRA[extra]}
    <path d="M100 184q-22-12-48-4v34q26-8 48 4 22-12 48-4v-34q-26-8-48 4z" fill="#fff"/><path d="M100 184v34" fill="none"/>
    <g fill="${outfit === 'astronaut' ? top : skin}"><circle cx="50" cy="200" r="10"/><circle cx="150" cy="200" r="10"/></g>`;
};
const buddyArt = (name) => `<g ${LINES.replace('"5"', '"3.5"')}>${BUDDY[name]}</g>`;

/* The whole scene, and the small picture on each choice */
const scene = (c) => `<svg viewBox="0 0 280 280" aria-hidden="true">${PLACE[c.place]}
  <g ${LINES} transform="translate(${c.buddy === 'none' ? 40 : 54} 62)">${person(c)}</g>
  <g transform="translate(9 118)"><g class="buddy">${buddyArt(c.buddy)}</g></g></svg>`;
const thumb = (key, value) => {
  if (key === 'place') return `<svg class="round" viewBox="0 0 280 280" aria-hidden="true">${PLACE[value]}</svg>`;
  if (key === 'buddy') return `<svg viewBox="-8 -8 76 76" aria-hidden="true">${value === 'none' ? '<circle cx="30" cy="30" r="22" fill="none" stroke="#4d4a78" stroke-width="4" stroke-dasharray="7 8"/>' : buddyArt(value)}</svg>`;
  return `<svg viewBox="0 -4 200 224" aria-hidden="true" ${LINES}>${person({ ...you, [key]: value })}</svg>`;
};

/* Remember the finished character for this tab only */
const KEY = 'nova-character';
let finished = false;
try {
  const kept = JSON.parse(sessionStorage.getItem(KEY));
  if (kept && Object.keys(CHOICES).every((k) => CHOICES[k].options.some(([value]) => value === kept[k]))) {
    for (const k of Object.keys(CHOICES)) you[k] = kept[k];
    finished = true;
  }
} catch { /* storage is unavailable: the character still works on this page */ }

const showOnDashboard = () => {
  if (!finished) return;
  document.querySelectorAll('[data-character]').forEach((el) => { el.hidden = false; });
  document.querySelectorAll('[data-no-character]').forEach((el) => { el.hidden = true; });
  document.querySelectorAll('.avatar[data-character]').forEach((el) => { el.innerHTML = scene(you); });
};
showOnDashboard();

const builder = document.getElementById('av-options');
if (builder) startBuilder(document.getElementById('av-tabs'), builder);

function startBuilder(tabs, options) {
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
    document.querySelectorAll('.step .avatar').forEach((el) => { el.innerHTML = scene(you); });
    tabs.replaceChildren(...Object.entries(CHOICES).map(([key, { tab }]) =>
      make('', key === open, tab, () => { open = key; render(); tabs.querySelector('[aria-pressed=true]').focus(); })));
    const { swatch, options: list } = CHOICES[open];
    options.className = `av-options${swatch ? ' swatches' : ''}`;
    options.replaceChildren(...list.map(([value, label], i) =>
      make(swatch ? label : '', you[open] === value,
        swatch ? `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="${value}"/></svg>` : `${thumb(open, value)}${label}`,
        () => { you[open] = value; render(); options.children[i].focus(); })));
  };

  document.getElementById('av-random').addEventListener('click', () => {
    for (const [key, { options: list }] of Object.entries(CHOICES)) you[key] = list[Math.floor(Math.random() * list.length)][0];
    render();
  });
  render();

  document.querySelector('[data-go="meet"]').addEventListener('click', () => {
    finished = true;
    try { sessionStorage.setItem(KEY, JSON.stringify(you)); } catch { /* see above */ }
    showOnDashboard();
  });
}

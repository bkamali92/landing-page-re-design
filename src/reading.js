// All behaviour is local to the page: nothing is stored or sent.
const form = document.getElementById('rp-form');
const result = document.getElementById('rp-result');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const picked = new FormData(form);
  const likes = picked.getAll('like');
  const place = picked.get('place');
  const feel = picked.get('feel');
  if (!likes.length || !place || !feel) {
    result.textContent = 'Pick at least one answer for each question.';
    return;
  }
  result.textContent = `I’m a reader! I like: ${likes.join(', ')}. My favourite reading spot: ${place.toLowerCase()}. About reading: ${feel}.`;
});

/* Clear an old summary when an answer changes */
form.addEventListener('change', () => { result.textContent = ''; });

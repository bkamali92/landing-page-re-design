// All behaviour is local to the page: no requests, no storage, no tracking.
const $ = (id) => document.getElementById(id);

/* "Start a pilot" links arrive with ?interest=pilot */
if (new URLSearchParams(location.search).get('interest') === 'pilot') $('i-pilot').checked = true;

/* Enquiry form: deliberately not connected. Wire this up when integrating. */
$('enquiry').addEventListener('submit', (e) => {
  e.preventDefault();
  $('status').textContent = 'The form works, but nothing was sent. This is a design preview.';
  $('status').classList.add('done');
});

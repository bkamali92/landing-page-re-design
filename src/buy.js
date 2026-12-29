// Pricing page. Nothing is stored or sent from here.
const $ = (id) => document.getElementById(id);
const PRICE_PER_PUPIL = 8; // also in src/main.js

/* Paste the payment provider's hosted checkout address here (for example a Stripe Payment Link).
   Card details are then entered on the provider's page, never on this site.
   The buyer must confirm the number of pupils there: this page does not pass it on. */
const PAYMENT_LINK = '';

const seats = $('seats');
const total = () => `£${(seats.value * PRICE_PER_PUPIL).toLocaleString('en-GB')}`;

seats.addEventListener('input', () => {
  $('sum').textContent = seats.validity.valid ? total() : '–';
  $('order-status').hidden = true;
});

$('order').addEventListener('submit', (e) => {
  e.preventDefault();
  if (PAYMENT_LINK) {
    location.href = PAYMENT_LINK;
    return;
  }
  const body = `Hello,\n\nWe would like to buy Nova Books for ${seats.value} pupils for one year (${total()}).\n\nSchool name:\nContact name:\n`;
  $('order-email').href = `mailto:founder@nova-books.com?subject=${encodeURIComponent('Nova Books order')}&body=${encodeURIComponent(body)}`;
  $('order-status').hidden = false;
});

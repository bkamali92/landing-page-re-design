# Nova Books landing page redesign

A standalone front-end redesign of the public Nova Books landing page. It is separate from the live website and platform.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `dist/`; `npm run preview` serves that build.

## What it does and does not do

- Plain HTML, CSS and JavaScript, built with Vite. No framework, no backend, no Supabase.
- No analytics, cookies, storage or external requests. The font and images are bundled, and the production build has a content security policy with `connect-src 'none'`.
- The enquiry form is **not connected**: it validates, then says that nothing was sent.
- The reading week, class and year-group figures are made up and labelled as illustrative on the page.

## Where things are

| File | Contents |
| --- | --- |
| `index.html` | All page copy and illustrations |
| `privacy.html`, `terms.html`, `safeguarding.html`, `cookies.html`, `data-security.html`, `accessibility.html` | Compliance pages. `privacy.html` holds the supplied privacy notice v2.0 ; `data-security.html` summarises the DPA v1.0; `terms.html` and `cookies.html` hold the supplied terms v2.0 and cookie notice v1.0; `safeguarding.html` and `accessibility.html` are drafts with gaps |
| `#dashboard` in `index.html` | Sample pupil dashboard with made-up data |
| `#supporters` in `index.html` | Supporter logos (`src/logo-*.webp`) |
| `teacher-dashboard.html` | Sample teacher dashboard with made-up figures |
| `pupil-profile.html` | Sample profile for one made-up pupil, Sam |
| `reading-profile.html`, `src/reading.js`, `src/avatar.js` | "Create my reading profile" picture quiz and character builder; the character shows on `pupil-profile.html` until the tab closes |
| `my-class.html` | Sample class list, survey results and reviews, all made up |
| `login.html` | "Log in" choice: sample teacher dashboard, sample pupil dashboard, or the real platform login |
| `buy.html`, `src/buy.js` | Pricing and buying. Set `PAYMENT_LINK` in `src/buy.js` to switch on card payment |
| `demo.html`, `src/demo.js` | Demo and pilot enquiry page |
| `privacy-first.html` | Letter from Benazir, with links to all the documents |
| `src/footer.html` | Footer shared by every page, including company details |
| `src/style.css` | Styles; brand colours are the variables at the top |
| `src/main.js` | Menu, reading week, role tabs, price estimate |

## Before going live

- Connect the enquiry form (`#enquiry` in `src/demo.js`) and replace the "Design preview" line beneath it. The content security policy in `vite.config.js` will need to allow wherever it sends to.
- Replace every dashed "to be added" gap (`class="gap"`) and the draft notice on the compliance pages with approved wording. Have them checked by someone qualified in UK data protection.
- Confirm the company details and contact email in `src/footer.html`.
- If analytics are added, update `cookies.html` and ask for consent.
- Remove the `robots` noindex tag from every page.
- "Log in" opens `login.html`, which links to the real login at `https://nova-books.com/login`; change it there if that path moves.

## GitHub Pages

`docs/` is the built site that GitHub Pages serves. After changing the source, refresh it with `npm run build && rm -rf docs && cp -r dist docs && touch docs/.nojekyll`.

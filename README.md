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
| `src/style.css` | Styles; brand colours are the variables at the top |
| `src/main.js` | Menu, reading week, role tabs, price estimate, form |

## Before going live

- Connect the enquiry form (`#enquiry` in `src/main.js`) and replace the "Design preview" line beneath it. The content security policy in `vite.config.js` will need to allow wherever it sends to.
- Remove the `robots` noindex tag in `index.html`.
- The "Log in" link goes to `https://nova-books.com/login`; change it if that path moves.

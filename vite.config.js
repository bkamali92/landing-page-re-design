import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'vite';

// Added to production builds only: the dev server needs a websocket for live reload.
// connect-src 'none' means the built page cannot send data anywhere.
const csp = [
  "default-src 'self'",
  "connect-src 'none'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "form-action 'none'",
  "base-uri 'none'",
  "object-src 'none'",
].join('; ');

export default defineConfig({
  base: './',
  build: {
    // Every .html file in the project root is a page.
    rollupOptions: { input: readdirSync('.').filter((f) => f.endsWith('.html')) },
    modulePreload: { polyfill: false },
  },
  plugins: [
    {
      // One shared footer, so company details live in a single file.
      name: 'shared-footer',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) => html.replace('<!-- footer -->', () => readFileSync('src/footer.html', 'utf8')),
      },
    },
    {
      name: 'strict-csp',
      apply: 'build',
      transformIndexHtml: () => [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
          injectTo: 'head-prepend',
        },
      ],
    },
  ],
});

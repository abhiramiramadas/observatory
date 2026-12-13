import { defineConfig } from 'astro/config';

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/observatory").
// Locally and on Vercel/Netlify it stays "/".
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  site: process.env.SITE_URL || 'https://abhiramiramadas.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});

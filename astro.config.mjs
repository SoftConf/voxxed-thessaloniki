import { defineConfig } from 'astro/config';

// SITE and BASE are set by the GitHub Pages workflow. With the custom domain
// BASE is "/"; on the github.io preview it is "/voxxed-thessaloniki",
// and behind voxxeddays.com it would be "/thessaloniki".
const base = process.env.BASE || '/';

export default defineConfig({
  site: process.env.SITE || 'https://voxxeddays.com',
  base,
  trailingSlash: 'always',
});

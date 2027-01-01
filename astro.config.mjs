// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://cxmixer.com',
  // The rebrand was previewed at /new/ before it became the homepage.
  redirects: { '/new': '/' },
});

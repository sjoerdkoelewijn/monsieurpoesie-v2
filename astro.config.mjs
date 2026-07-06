// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// SITE_URL is leidend; op Netlify valt hij terug op de door Netlify gezette URL.
const SITE_URL = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [react(), sitemap()],
});

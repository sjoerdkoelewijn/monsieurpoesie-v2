// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// SITE_URL is leidend; op Netlify valt hij terug op de door Netlify gezette URL.
const SITE_URL = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

// Volledig statische site (geen serverfuncties) → gratis + rotsvaste deploys.
// Content bewerken gebeurt via /admin (TinaCMS, formulier-editing).
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [react(), sitemap()],
});

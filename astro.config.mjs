// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import tina from '@tinacms/astro/integration';

// SITE_URL is leidend; op Netlify valt hij terug op de door Netlify gezette URL.
const SITE_URL = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // Adapter nodig voor de on-demand /tina-island/[name] route (inline editing).
  // imageCDN: false → Astro optimaliseert beelden bij de build (webp), werkt
  // ook lokaal (astro dev) i.p.v. via de Netlify Image CDN op runtime.
  adapter: netlify({ imageCDN: false }),
  integrations: [react(), sitemap(), tina()],
});

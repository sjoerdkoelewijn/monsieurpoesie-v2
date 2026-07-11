import { defineConfig } from 'tinacms';

// Herbruikbaar SEO-object — op elke pagina-collectie.
const seoField = {
  type: 'object' as const,
  name: 'seo',
  label: 'SEO',
  fields: [
    { type: 'string' as const, name: 'metaTitle', label: 'Meta-titel', required: true },
    {
      type: 'string' as const,
      name: 'metaDescription',
      label: 'Meta-omschrijving',
      required: true,
      ui: { component: 'textarea' as const },
    },
    { type: 'image' as const, name: 'ogImage', label: 'OG-afbeelding' },
  ],
};

// Herbruikbare blokken voor content-pagina's — de editor bouwt de pagina zelf op.
const blokkenField = {
  type: 'object' as const,
  name: 'blokken',
  label: 'Blokken',
  list: true,
  ui: { visualSelector: true },
  templates: [
    {
      name: 'koptekst',
      label: 'Koptekst (H1)',
      ui: { itemProps: (i: any) => ({ label: i?.tekst || 'Koptekst' }) },
      fields: [{ type: 'string' as const, name: 'tekst', label: 'Koptekst' }],
    },
    {
      name: 'tekst',
      label: 'Tekst',
      ui: { itemProps: (i: any) => ({ label: (i?.inhoud || 'Tekst').slice(0, 40) }) },
      fields: [
        {
          type: 'string' as const,
          name: 'inhoud',
          label: 'Tekst',
          ui: { component: 'textarea' as const },
          description: 'Lege regel = nieuwe alinea.',
        },
      ],
    },
    {
      name: 'subkop',
      label: 'Subkop',
      ui: { itemProps: (i: any) => ({ label: i?.tekst || 'Subkop' }) },
      fields: [{ type: 'string' as const, name: 'tekst', label: 'Subkop' }],
    },
    {
      name: 'avatar',
      label: 'Avatar (rond)',
      fields: [
        { type: 'image' as const, name: 'afbeelding', label: 'Afbeelding' },
        { type: 'string' as const, name: 'alt', label: 'Alt-tekst' },
        {
          type: 'string' as const,
          name: 'grootte',
          label: 'Grootte',
          options: [
            { value: 'klein', label: 'Klein' },
            { value: 'medium', label: 'Medium' },
          ],
        },
      ],
    },
    {
      name: 'afbeelding',
      label: 'Afbeelding',
      fields: [
        { type: 'image' as const, name: 'afbeelding', label: 'Afbeelding' },
        { type: 'string' as const, name: 'alt', label: 'Alt-tekst' },
        { type: 'string' as const, name: 'onderschrift', label: 'Onderschrift (optioneel)' },
      ],
    },
    {
      name: 'socials',
      label: 'Social links',
      fields: [
        {
          type: 'object' as const,
          name: 'links',
          label: 'Links',
          list: true,
          ui: { itemProps: (i: any) => ({ label: i?.platform || 'link' }) },
          fields: [
            {
              type: 'string' as const,
              name: 'platform',
              label: 'Platform',
              options: [
                'instagram',
                'facebook',
                'x',
                'linkedin',
                'tiktok',
                'youtube',
                'email',
                'website',
              ],
            },
            { type: 'string' as const, name: 'url', label: 'URL (of e-mailadres)' },
          ],
        },
      ],
    },
    {
      name: 'citaat',
      label: 'Citaat',
      fields: [
        {
          type: 'string' as const,
          name: 'tekst',
          label: 'Citaat',
          ui: { component: 'textarea' as const },
        },
        { type: 'string' as const, name: 'bron', label: 'Bron (optioneel)' },
      ],
    },
  ],
};

const branch =
  process.env.TINA_BRANCH || process.env.HEAD || process.env.GITHUB_BRANCH || 'main';

export default defineConfig({
  branch,
  // Pas nodig voor Tina Cloud (Phase 4). Zonder deze waarden draait Tina lokaal.
  clientId: process.env.TINA_PUBLIC_CLIENT_ID || undefined,
  token: process.env.TINA_TOKEN || undefined,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      // Beeld leeft in de repo en wordt door Astro geoptimaliseerd.
      mediaRoot: 'images',
      publicFolder: 'src/assets',
    },
  },
  schema: {
    collections: [
      {
        name: 'gedichten',
        label: 'Gedichten',
        path: 'content/gedichten',
        format: 'md',
        ui: {
          // Opent de detailpagina van dít gedicht in de Tina-preview,
          // zodat je het juiste gedicht bewerkt (niet altijd het eerste).
          router: ({ document }: { document: any }) => {
            const naam = String(document?._sys?.filename ?? '');
            const slug = naam.replace(/^\d+[-_]/, '');
            return slug ? `/gedicht/${slug}` : '/';
          },
          filename: {
            readonly: false,
            slugify: (values: any) =>
              `${String(values?.volgorde ?? '').padStart(2, '0')}-${(values?.titel ?? 'gedicht')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '')}`,
          },
        },
        fields: [
          { type: 'string', name: 'titel', label: 'Titel (voor de lijst)', isTitle: true, required: true },
          { type: 'number', name: 'volgorde', label: 'Volgorde', required: true },
          {
            type: 'string',
            name: 'tekst',
            label: 'Gedicht',
            required: true,
            ui: { component: 'textarea' },
            description: 'Elke regel op een nieuwe regel — regeleindes blijven behouden.',
          },
          { type: 'image', name: 'foto', label: 'Foto', required: true },
          { type: 'string', name: 'fotoAlt', label: 'Alt-tekst foto' },
          {
            type: 'string',
            name: 'layout',
            label: 'Layout',
            options: [
              { value: 'fullbleed-center', label: 'Beeldvullend — tekst midden' },
              { value: 'split', label: 'Split — foto naast tekstpaneel' },
              { value: 'panorama', label: 'Panorama — brede strook' },
            ],
            description: 'Leeg = automatisch afgeleid uit de beeldverhouding.',
          },
          {
            type: 'string',
            name: 'paneelPositie',
            label: 'Paneelpositie (split)',
            options: [
              { value: 'links', label: 'Paneel links, foto rechts' },
              { value: 'rechts', label: 'Foto links, paneel rechts' },
            ],
          },
          {
            type: 'string',
            name: 'paneelKleur',
            label: 'Paneelkleur (split)',
            options: [
              { value: 'licht', label: 'Licht' },
              { value: 'donker', label: 'Donker' },
            ],
          },
          {
            type: 'string',
            name: 'focuspunt',
            label: 'Focuspunt (object-position)',
            description: 'Bijv. "62% center" — bepaalt de uitsnede bij croppen.',
          },
          { type: 'number', name: 'photoDimOverride', label: 'Foto-verdonkering (override, 0–0.6)' },
          { type: 'number', name: 'scrimStrengthOverride', label: 'Scrim-sterkte (override, 0.2–1)' },
        ],
      },
      {
        name: 'over',
        label: 'Over-pagina',
        path: 'content/over',
        format: 'md',
        ui: { router: () => '/over', allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'string', name: 'titel', label: 'Titel', isTitle: true, required: true },
          blokkenField,
          seoField,
        ],
      },
      {
        name: 'contact',
        label: 'Contact-pagina',
        path: 'content/contact',
        format: 'md',
        ui: { router: () => '/contact', allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'string', name: 'titel', label: 'Titel', isTitle: true, required: true },
          {
            type: 'string',
            name: 'intro',
            label: 'Intro',
            ui: { component: 'textarea' },
          },
          { type: 'string', name: 'emailadres', label: 'E-mailadres (optioneel)' },
          seoField,
        ],
      },
      {
        name: 'instellingen',
        label: 'Site-instellingen',
        path: 'content/instellingen',
        format: 'json',
        ui: { global: true, allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'string', name: 'siteNaam', label: 'Sitenaam', isTitle: true, required: true },
          { type: 'image', name: 'logo', label: 'Logo' },
          {
            type: 'object',
            name: 'menu',
            label: 'Menu',
            list: true,
            ui: { itemProps: (item: any) => ({ label: item?.label }) },
            fields: [
              { type: 'string', name: 'label', label: 'Label' },
              { type: 'string', name: 'pad', label: 'Pad (bijv. /over)' },
            ],
          },
          { type: 'number', name: 'photoDim', label: 'Foto-verdonkering (0–0.6)' },
          { type: 'number', name: 'scrimStrength', label: 'Scrim-sterkte (0.2–1)' },
          { type: 'string', name: 'footerTekst', label: 'Footer-tekst' },
          { type: 'image', name: 'standaardOgImage', label: 'Standaard OG-afbeelding' },
          seoField && { ...seoField, name: 'homeSeo', label: 'Home SEO' },
        ],
      },
    ],
  },
});

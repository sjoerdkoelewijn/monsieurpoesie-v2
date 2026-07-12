import { requestWithMetadata } from '@tinacms/astro';
import { client } from '../../tina/__generated__/client';

export interface Gedicht {
  titel?: string;
  slug: string;
  tekst: string;
  foto: string;
  fotoAlt?: string;
  layout?: 'fullbleed-center' | 'split' | 'panorama' | null;
  paneelPositie?: 'links' | 'rechts' | null;
  paneelKleur?: 'licht' | 'donker' | null;
  focuspunt?: string | null;
  photoDimOverride?: number | null;
  scrimStrengthOverride?: number | null;
}

/** De gedichten in de door de auteur ingestelde (sleep)volgorde. */
export async function loadGedichten(): Promise<Gedicht[]> {
  const res = await client.queries.gedichten({ relativePath: 'index.json' });
  const items = (res.data.gedichten as any).items ?? [];
  return items.filter((i: any): i is Gedicht => i && i.slug);
}

export function loadOver() {
  return requestWithMetadata(client.queries.over({ relativePath: 'index.md' }), {
    priority: 'primary',
  });
}

export function loadContact() {
  return requestWithMetadata(client.queries.contact({ relativePath: 'index.md' }), {
    priority: 'primary',
  });
}

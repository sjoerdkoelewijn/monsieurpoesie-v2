import type { ImageMetadata } from 'astro';

// Alle beeldbestanden in de repo. Raster-afbeeldingen worden door Astro
// geoptimaliseerd (ImageMetadata met width/height); SVG's als losse URL.
const raster = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);
const svg = import.meta.glob<string>('/src/assets/images/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

function basename(p: string | undefined | null): string {
  return (p ?? '').split('/').pop() ?? '';
}

/** Zoekt de geoptimaliseerde ImageMetadata bij een opgeslagen pad (bv. /images/foo.jpg). */
export function resolveImage(path: string | undefined | null): ImageMetadata | undefined {
  const name = basename(path);
  if (!name) return undefined;
  for (const [key, mod] of Object.entries(raster)) {
    if (key.endsWith('/' + name)) return mod.default;
  }
  return undefined;
}

/** Geeft een bruikbare URL-string terug (SVG's, of de src van een geoptimaliseerde afbeelding). */
export function resolveSrc(path: string | undefined | null): string {
  const name = basename(path);
  if (!name) return '';
  for (const [key, url] of Object.entries(svg)) {
    if (key.endsWith('/' + name)) return url;
  }
  const img = resolveImage(path);
  return img ? img.src : (path ?? '');
}

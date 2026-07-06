import { requestWithMetadata } from '@tinacms/astro';
import { client } from '../../tina/__generated__/client';

/** Slug voor een gedicht-URL uit het bestandspad: "01-het-is-niet-succes.md" → "het-is-niet-succes". */
export function slugFromRelativePath(relativePath: string): string {
  return relativePath.replace(/\.md$/i, '').replace(/^\d+[-_]/, '');
}

/** Alle gedicht-documenten met hun relativePath, gesorteerd op volgorde (voor detailpagina's). */
export async function loadGedichtPaden() {
  const conn = await client.queries.gedichtenConnection();
  const nodes = (conn.data.gedichtenConnection.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<typeof n> => Boolean(n));
  return nodes
    .map((n) => ({ relativePath: n._sys.relativePath, volgorde: (n as any).volgorde ?? 0 }))
    .sort((a, b) => a.volgorde - b.volgorde);
}

/** Eén gedicht met Tina-metadata (voor de detailpagina en de island). */
export function loadGedicht(relativePath: string) {
  return requestWithMetadata(client.queries.gedichten({ relativePath }), { priority: 'primary' });
}

/** Alle gedichten, elk als los document (met Tina-metadata voor inline editing),
 *  gesorteerd op `volgorde`. */
export async function loadGedichten() {
  const conn = await client.queries.gedichtenConnection();
  const edges = conn.data.gedichtenConnection.edges ?? [];
  const items = await Promise.all(
    edges
      .filter((e): e is NonNullable<typeof e> => Boolean(e?.node))
      .map((e) =>
        requestWithMetadata(
          client.queries.gedichten({ relativePath: e!.node!._sys.relativePath })
        )
      )
  );
  return items.sort(
    (a, b) => (a.data.gedichten.volgorde ?? 0) - (b.data.gedichten.volgorde ?? 0)
  );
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

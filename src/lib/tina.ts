import { requestWithMetadata } from '@tinacms/astro';
import { client } from '../../tina/__generated__/client';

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

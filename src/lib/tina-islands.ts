import type { IslandRegistry } from '@tinacms/astro/experimental';
import GedichtIsland from '../components/GedichtIsland.astro';
import OverArticle from '../components/OverArticle.astro';
import ContactIntro from '../components/ContactIntro.astro';
import { loadGedicht, loadOver, loadContact } from './tina';

// Registry voor de on-demand /tina-island/[name] route: koppelt elke
// bewerkbare regio aan zijn dataloader, component en wrapper-element.
export const islands: IslandRegistry = {
  gedicht: {
    fetch: (_req, params) => loadGedicht(params.get('relativePath') || ''),
    component: GedichtIsland,
    wrapper: { tag: 'main', className: 'stream' },
    propsFromData: (data) => ({ result: data }),
  },
  over: {
    fetch: () => loadOver(),
    component: OverArticle,
    wrapper: { tag: 'div', className: 'page__content' },
    propsFromData: (data) => ({ result: data }),
  },
  contact: {
    fetch: () => loadContact(),
    component: ContactIntro,
    wrapper: { tag: 'div', className: 'page__content' },
    propsFromData: (data) => ({ result: data }),
  },
};

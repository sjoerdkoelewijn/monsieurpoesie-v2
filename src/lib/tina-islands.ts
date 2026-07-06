import type { IslandRegistry } from '@tinacms/astro/experimental';
import HomeStream from '../components/HomeStream.astro';
import OverArticle from '../components/OverArticle.astro';
import ContactIntro from '../components/ContactIntro.astro';
import { loadGedichten, loadOver, loadContact } from './tina';

// Registry voor de on-demand /tina-island/[name] route: koppelt elke
// bewerkbare regio aan zijn dataloader, component en wrapper-element.
export const islands: IslandRegistry = {
  home: {
    fetch: () => loadGedichten(),
    component: HomeStream,
    wrapper: { tag: 'main', className: 'stream' },
    propsFromData: (data) => ({ poems: data }),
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

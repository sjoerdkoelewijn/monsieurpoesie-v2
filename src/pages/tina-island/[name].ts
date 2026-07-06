import { experimental_createIslandRoute } from '@tinacms/astro/experimental';
import { islands } from '../../lib/tina-islands';

// On-demand: de Tina-bridge vraagt deze route aan om een bewerkbare regio
// live opnieuw te renderen tijdens het editen.
export const prerender = false;
export const GET = experimental_createIslandRoute(islands);

import { experimental_createIslandRoute } from '@tinacms/astro/experimental';
import { islands } from '../../lib/tina-islands';

// On-demand: de Tina-bridge POST't naar deze route om een bewerkbare regio
// live opnieuw te renderen tijdens het editen. De route accepteert bewust
// alleen POST (GET wordt door de handler geweigerd).
export const prerender = false;
export const POST = experimental_createIslandRoute(islands);

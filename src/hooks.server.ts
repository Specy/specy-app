import type { Handle } from '@sveltejs/kit/hooks';
import { ROBOTS_META } from '$lib/environment';

/**
 * Fills the robots placeholder in app.html: the noindex meta on Beta, nothing on
 * production. It lives in app.html rather than in a component because the fallback
 * page (404.html) renders no component on the server, and Beta has to keep crawlers
 * off that page as well.
 */
export const handle: Handle = ({ event, resolve }) =>
    resolve(event, {
        transformPageChunk: ({ html }) =>
            html.replace('<!-- hub:robots -->', ROBOTS_META),
    });

import { IS_BETA } from '$lib/environment';
import { SITE_URL } from '$lib/seo';

export const prerender = true;

/** Production welcomes every crawler and points them at the sitemap. Beta is a copy
 *  of production, so it turns every crawler away. */
const ROBOTS_TXT = IS_BETA
    ? `User-agent: *
Disallow: /
`
    : `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Disallow:

Sitemap: ${SITE_URL}/sitemap.xml
`;

export const GET = () =>
    new Response(ROBOTS_TXT, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });

import { IS_BETA } from '$lib/environment';
import { SITE_URL } from '$lib/seo';

export const prerender = true;

/** Production welcomes every crawler and points them at the sitemap. Beta is a copy
 *  of production, kept out of search results by the noindex that every page and file
 *  carries there (app.html's robots meta and _headers). It lets crawlers in all the
 *  same: one kept out never reads a noindex, and may still list the bare address of a
 *  page someone linked to. */
const ROBOTS_TXT = IS_BETA
    ? `User-agent: *
Disallow:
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

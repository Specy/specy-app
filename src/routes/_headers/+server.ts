import { IS_BETA } from '$lib/environment';

export const prerender = true;

/** Cloudflare Pages' header rules for what it serves (build/_headers). On Beta every
 *  response carries a noindex, the images, fonts and feeds included, which the robots
 *  meta in app.html cannot reach as they are not pages. Production has no rules. */
const HEADERS = IS_BETA
    ? `/*
  X-Robots-Tag: noindex, nofollow
`
    : `# No header rules on production.
`;

export const GET = () =>
    new Response(HEADERS, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });

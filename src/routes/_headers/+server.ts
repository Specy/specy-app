import { IS_BETA } from '$lib/environment';

export const prerender = true;

/** Cloudflare Pages' header rules for what it serves (build/_headers). The files under
 *  /_app/immutable have a hash of their content in their name, so a browser keeps them for
 *  a year and never asks for them again. */
const IMMUTABLE = `/_app/immutable/*
  Cache-Control: public, max-age=31536000, immutable
`;

/** On Beta every response carries a noindex, the images, fonts and feeds included, which
 *  the robots meta in app.html cannot reach as they are not pages. */
const NOINDEX = `/*
  X-Robots-Tag: noindex, nofollow
`;

const HEADERS = IS_BETA ? `${NOINDEX}\n${IMMUTABLE}` : IMMUTABLE;

export const GET = () =>
    new Response(HEADERS, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });

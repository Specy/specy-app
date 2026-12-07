/**
 * Which copy of the Hub this build is, decided once at build time.
 *
 * Production builds `main` and Beta (beta.specy.app) builds `beta`, both on Cloudflare
 * Pages. Only a build of exactly the `beta` branch is Beta: every other build, local dev
 * included, is production.
 */
export const IS_BETA = __CF_PAGES_BRANCH__ === 'beta';

/** The Platform's address: its root signs people in, or shows their account when they
 *  already are. Beta talks to the Beta Platform so the two copies never mix accounts. */
export const PLATFORM_URL = IS_BETA
    ? 'https://beta.accounts.specy.app'
    : 'https://accounts.specy.app';

/** Beta is a copy of the site, so search engines are kept off it entirely. */
export const ROBOTS_META = IS_BETA
    ? '<meta name="robots" content="noindex, nofollow" />'
    : '';

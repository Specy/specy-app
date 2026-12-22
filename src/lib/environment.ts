/**
 * Which copy of the Hub this build is, decided once at build time.
 *
 * Production builds `main` and Beta (beta.specy.app) builds `beta`, both on Cloudflare
 * Pages. Local dev (`vp dev`) sets `import.meta.env.DEV` to `true`, which points links
 * to the local servers so cross-site flows can be tested on localhost without affecting
 * production or Beta builds.
 */
export const IS_BETA = __CF_PAGES_BRANCH__ === 'beta';
export const IS_DEV = import.meta.env.DEV;

/**
 * Whether the Hub shows accounts: the Account button, and the texts about accounts, sync and the
 * Song Library. Off in production, where the Hub is published before accounts open. The commit
 * that opens them there, made once the account site and both music apps run in production, sets
 * this to `true`. The legal pages do not wait for it.
 */
export const ACCOUNTS_OPEN = IS_DEV || IS_BETA;

/** The Platform's address: its root signs people in, or shows their account when they
 *  already are. Each environment talks to its own Platform so accounts never mix. */
export const PLATFORM_URL = IS_DEV
    ? 'http://accounts.specy.localhost:8801'
    : IS_BETA
      ? 'https://beta.accounts.specy.app'
      : 'https://accounts.specy.app';

/** The Hub's own address, for the links that need a whole one. */
export const HUB_URL = IS_DEV
    ? 'http://specy.localhost:3000'
    : IS_BETA
      ? 'https://beta.specy.app'
      : 'https://specy.app';

/** Genshin Music's address for the current environment. */
export const GENSHIN_MUSIC_URL = IS_DEV
    ? 'http://genshin-music.specy.localhost:8603'
    : IS_BETA
      ? 'https://beta.genshin-music.specy.app'
      : 'https://genshin-music.specy.app';

/** Sky Music's address for the current environment. */
export const SKY_MUSIC_URL = IS_DEV
    ? 'http://sky-music.specy.localhost:8602'
    : IS_BETA
      ? 'https://beta.sky-music.specy.app'
      : 'https://sky-music.specy.app';

/** Beta is a copy of the site, so search engines are kept off it entirely. */
export const ROBOTS_META = IS_BETA
    ? '<meta name="robots" content="noindex, nofollow" />'
    : '';

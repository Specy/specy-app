/**
 * Cloudflare Web Analytics on the Hub: page views, the site a visitor came from, their country, browser
 * and device, and load times, as totals in Cloudflare's dashboard. The Hub loads the script itself, so
 * that the switch on the privacy page covers it: on until the person turns it off. The script keeps no
 * cookie and nothing in the browser; the choice itself is kept in localStorage, only while it is off.
 */
const KEY = 'usage_counts';
const SCRIPT = 'https://static.cloudflareinsights.com/beacon.min.js';
/** The zone's site in Web Analytics, which covers every address under specy.app. Not a secret: it is in each page. */
const TOKEN = '39f388aa519244be8d9e60294bbdcf5f';

/**
 * Whether the page has the script, this module's or the one Cloudflare puts into pages by itself while
 * the zone's setting is automatic: two would count a visit twice.
 */
function loaded(): boolean {
    return document.querySelector('script[data-cf-beacon]') !== null;
}

/** Where storage cannot be read, an "off" could not be seen either, so nothing is counted. */
export function visitsCounted(): boolean {
    try {
        return localStorage.getItem(KEY) !== 'off';
    } catch {
        return false;
    }
}

/** Loads the script on the Hub's own addresses, unless the person said no or the page has it. */
export function countVisit(): void {
    const { hostname } = window.location;
    if (hostname !== 'specy.app' && !hostname.endsWith('.specy.app')) return;
    if (!visitsCounted() || loaded()) return;
    const script = document.createElement('script');
    script.defer = true;
    script.src = SCRIPT;
    script.dataset.cfBeacon = JSON.stringify({ token: TOKEN });
    document.head.append(script);
}

/**
 * Keeps the person's choice, and answers whether it was kept. What is loaded cannot be unloaded, so a page
 * that has the script starts again without it.
 */
export function setVisitsCounted(on: boolean): boolean {
    try {
        if (on) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, 'off');
    } catch {
        return false;
    }
    if (on) countVisit();
    else if (loaded()) window.location.reload();
    return true;
}

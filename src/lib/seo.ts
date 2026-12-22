import { resolveShareImageUrl } from './imagePreviews.js';

export const SITE_URL = 'https://specy.app';

/**
 * Link preview image for pages that don't bring one of their own: a screenshot
 * of the home page. Pages with their own screenshot keep it next to this one in
 * /images/share, taken at 1200x630 or 1280x672 at 2x so every link preview comes
 * out 1200x630 (1.91:1, the shape link previews crop to).
 *
 * The image before this one, /images/description.webp, stays in place: previews of links shared
 * earlier still point to it.
 */
export const DEFAULT_SHARE_IMAGE = '/images/share/home.jpg';

/** Crawlers ignore relative image URLs, so everything shared has to be absolute */
export function toAbsoluteUrl(url: string) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return url;
    return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * The single image a page shares: its own when it has one, the site default
 * otherwise. Both go through the JPEG generated for link previews, so crawlers
 * fetch under 100KB instead of the multi megabyte original, in a format every site
 * that reads og:image shows.
 */
export function resolveShareImage(image?: string | null) {
    const own = resolveShareImageUrl(image);
    return {
        url: toAbsoluteUrl(
            own ??
                resolveShareImageUrl(DEFAULT_SHARE_IMAGE) ??
                DEFAULT_SHARE_IMAGE,
        ),
        isOwnImage: own !== null,
    };
}

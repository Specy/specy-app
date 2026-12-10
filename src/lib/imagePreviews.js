const SOURCE_URL_PREFIX = '/images/';
const PREVIEW_URL_PREFIX = '/generated/markdown-images/';
const SUPPORTED_EXTENSIONS = new Set([
    '.avif',
    '.jpeg',
    '.jpg',
    '.png',
    '.tif',
    '.tiff',
    '.webp',
]);

/**
 * Turns a public, full-resolution image URL into its generated preview URL.
 * Keeping this mapping in one place ensures the UI and Vite always agree.
 *
 * @param {string} source
 */
export function getImagePreviewUrl(source) {
    const relativePath = getSourceRelativePath(source);
    return relativePath === null
        ? null
        : `${PREVIEW_URL_PREFIX}${relativePath}.webp`;
}

/**
 * Turns a public, full-resolution image URL into the JPEG generated next to its
 * preview for link previews: some sites that read og:image (LinkedIn among
 * them) don't show WebP.
 *
 * @param {string} source
 */
export function getShareImageUrl(source) {
    const relativePath = getSourceRelativePath(source);
    return relativePath === null
        ? null
        : `${PREVIEW_URL_PREFIX}${relativePath}.jpg`;
}

/**
 * The path of a source image under /images/, or null when nothing is generated
 * for it.
 *
 * @param {string} source
 */
function getSourceRelativePath(source) {
    const pathname = source.split(/[?#]/, 1)[0];
    const extensionStart = pathname.lastIndexOf('.');
    const extension =
        extensionStart === -1
            ? ''
            : pathname.slice(extensionStart).toLowerCase();

    if (
        !pathname.startsWith(SOURCE_URL_PREFIX) ||
        !SUPPORTED_EXTENSIONS.has(extension)
    ) {
        return null;
    }

    const relativePath = pathname.slice(SOURCE_URL_PREFIX.length);
    if (
        !relativePath ||
        relativePath.split('/').some((segment) => segment === '..')
    ) {
        return null;
    }

    return relativePath;
}

/**
 * Same as `getImagePreviewUrl`, but falls back to the original URL when no
 * preview is generated for it (external images, unsupported extensions, ...).
 *
 * @param {string | undefined | null} source
 * @returns {string | null}
 */
export function resolveImagePreviewUrl(source) {
    if (!source) return null;
    return getImagePreviewUrl(source) ?? source;
}

/**
 * Same as `getShareImageUrl`, but falls back to the original URL when no JPEG
 * is generated for it.
 *
 * @param {string | undefined | null} source
 * @returns {string | null}
 */
export function resolveShareImageUrl(source) {
    if (!source) return null;
    return getShareImageUrl(source) ?? source;
}

export { SUPPORTED_EXTENSIONS };

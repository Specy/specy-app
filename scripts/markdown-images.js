import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { SUPPORTED_EXTENSIONS } from '../src/lib/imagePreviews.js';

/**
 * Generates the preview files both for `vite dev` and production builds.
 *
 * @returns {import('vite').Plugin}
 */
export function markdownImagePreviews() {
    let projectRoot = process.cwd();
    let sourceDirectory = path.join(projectRoot, 'static/images');
    let outputDirectory = path.join(
        projectRoot,
        'static/generated/markdown-images',
    );

    const generateAll = async () => {
        const sources = await findImageFiles(sourceDirectory);
        const generated = await Promise.all(
            sources.map((source) =>
                generatePreview(source, sourceDirectory, outputDirectory),
            ),
        );
        return generated.filter(Boolean).length;
    };

    return {
        name: 'markdown-image-previews',
        enforce: 'pre',
        configResolved(config) {
            projectRoot = config.root;
            sourceDirectory = path.join(projectRoot, 'static/images');
            outputDirectory = path.join(
                projectRoot,
                'static/generated/markdown-images',
            );
        },
        async buildStart() {
            const count = await generateAll();
            this.info(
                count > 0
                    ? `Generated ${count} Markdown image previews`
                    : 'Markdown image previews are up to date',
            );
        },
        configureServer(server) {
            server.watcher.add(sourceDirectory);

            const updatePreview = async (file) => {
                if (!isSourceImage(file, sourceDirectory)) return;

                try {
                    const generated = await generatePreview(
                        file,
                        sourceDirectory,
                        outputDirectory,
                    );
                    if (generated) server.ws.send({ type: 'full-reload' });
                } catch (error) {
                    server.config.logger.error(
                        `Could not generate a Markdown image preview for ${file}: ${String(error)}`,
                    );
                }
            };

            server.watcher.on('add', updatePreview);
            server.watcher.on('change', updatePreview);
        },
    };
}

/** @param {string} directory */
async function findImageFiles(directory) {
    /** @type {string[]} */
    const files = [];
    const entries = await readdir(directory, { withFileTypes: true });

    await Promise.all(
        entries.map(async (entry) => {
            const entryPath = path.join(directory, entry.name);
            if (entry.isDirectory()) {
                files.push(...(await findImageFiles(entryPath)));
            } else if (
                entry.isFile() &&
                SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
            ) {
                files.push(entryPath);
            }
        }),
    );

    return files;
}

/** @param {string} file @param {string} sourceDirectory */
function isSourceImage(file, sourceDirectory) {
    const relativePath = path.relative(sourceDirectory, file);
    return (
        relativePath !== '' &&
        !relativePath.startsWith('..') &&
        !path.isAbsolute(relativePath) &&
        SUPPORTED_EXTENSIONS.has(path.extname(file).toLowerCase())
    );
}

/**
 * What every source image is turned into, each next to the other with its own
 * extension appended: the WebP preview the pages show, and the JPEG that link
 * previews use, since some sites that read og:image don't show WebP. The JPEG is
 * 1200px wide, the size those sites ask for, and JPEG has no transparency, so
 * it is laid on the page background.
 *
 * @type {{ extension: string, encode: (image: import('sharp').Sharp) => import('sharp').Sharp }[]}
 */
const VARIANTS = [
    {
        extension: '.webp',
        encode: (image) =>
            image
                .resize({ width: 1280, withoutEnlargement: true })
                .webp({ quality: 72, effort: 4, smartSubsample: true }),
    },
    {
        extension: '.jpg',
        encode: (image) =>
            image
                .resize({ width: 1200, withoutEnlargement: true })
                .flatten({ background: '#171A21' })
                .jpeg({ quality: 82, mozjpeg: true }),
    },
];

/**
 * @param {string} source
 * @param {string} sourceDirectory
 * @param {string} outputDirectory
 */
async function generatePreview(source, sourceDirectory, outputDirectory) {
    const relativePath = path.relative(sourceDirectory, source);
    const sourceStats = await stat(source);

    const generated = await Promise.all(
        VARIANTS.map(async ({ extension, encode }) => {
            const output = path.join(
                outputDirectory,
                `${relativePath}${extension}`,
            );
            try {
                const outputStats = await stat(output);
                if (outputStats.mtimeMs >= sourceStats.mtimeMs) return false;
            } catch {
                // A missing preview is the normal first-run case.
            }

            await mkdir(path.dirname(output), { recursive: true });
            await encode(sharp(source).rotate()).toFile(output);
            return true;
        }),
    );
    return generated.some(Boolean);
}

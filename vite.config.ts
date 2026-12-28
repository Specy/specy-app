import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import Icons from 'unplugin-icons/vite';
import { defineConfig, loadEnv } from 'vite-plus';
import { markdown } from './scripts/markdown.js';
import { markdownImagePreviews } from './scripts/markdown-images.js';

/**
 * The Pages branch this build is for, read by src/lib/environment.ts. Cloudflare Pages sets
 * CF_PAGES_BRANCH in its builds: `main` for production and `beta` for beta.specy.app. Every
 * other build, local ones included, leaves it empty and counts as production. Read from the
 * process environment only (`false` skips .env files, so the mode does not matter).
 */
const PAGES_BRANCH =
    loadEnv('production', false, 'CF_PAGES_BRANCH').CF_PAGES_BRANCH ?? '';

/** What `vp fmt` and `vp lint` leave alone: what is generated or installed, and the posts' markdown. */
const NOT_OURS = [
    '**/node_modules/',
    '.svelte-kit/',
    'build/',
    'static/generated/',
    'pnpm-lock.yaml',
    // Written by `npx skills` when agent skills are installed.
    'skills-lock.json',
    '**/*.md',
];

export default defineConfig({
    define: {
        __CF_PAGES_BRANCH__: JSON.stringify(PAGES_BRANCH),
    },
    server: {
        port: 3000,
        allowedHosts: ['specy.localhost'],
    },
    plugins: [
        markdownImagePreviews(),
        sveltekit({
            extensions: ['.svelte', '.svx', '.md', '.mdx'],
            preprocess: [vitePreprocess(), markdown],
            adapter: adapter({
                fallback: '404.html',
            }),
            // Here so that they reach both Vite and the tsconfig SvelteKit makes, or svelte-check
            // cannot resolve them. SvelteKit 3 no longer makes `$lib` itself.
            alias: {
                $lib: 'src/lib',
                $cmp: 'src/components',
                $src: 'src',
                $stores: 'src/stores',
                $utils: 'src/utils',
            },
        }),
        Icons({
            compiler: 'svelte',
            defaultStyle: 'width: 100%; height: auto; max-height: 100%;',
        }),
    ],
    // The Hub's own style, as its Prettier configuration had it: four spaces, single quotes,
    // semicolons, and Prettier's defaults for the rest.
    fmt: {
        semi: true,
        singleQuote: true,
        tabWidth: 4,
        printWidth: 80,
        trailingComma: 'all',
        svelte: {},
        sortPackageJson: false,
        ignorePatterns: NOT_OURS,
    },
    lint: {
        // Oxlint does not read Svelte components; svelte-check type checks them (`pnpm check`).
        ignorePatterns: [...NOT_OURS, '**/*.svelte'],
        // Type information for the rules that need it, and the type check that `vp check` runs.
        options: { typeAware: true, typeCheck: true },
        plugins: ['typescript'],
        env: { browser: true, node: true },
    },
});

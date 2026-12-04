import { sveltekit } from '@sveltejs/kit/vite';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vite-plus';
import { markdownImagePreviews } from './scripts/markdown-images.js';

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
    server: {
        port: 3000,
        allowedHosts: [],
    },
    plugins: [
        markdownImagePreviews(),
        sveltekit(),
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

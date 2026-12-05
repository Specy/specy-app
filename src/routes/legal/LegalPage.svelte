<script lang="ts">
    import type { Snippet } from 'svelte';
    import Seo from '$cmp/Seo.svelte';

    let { title, description, children } = $props<{
        title: string;
        description: string;
        children: Snippet;
    }>();
</script>

<Seo title={`${title} | Specy`} {description} />

<main class="legal-page">
    <header>
        <h1>{title}</h1>
        <p class="version">
            Version 2026-12 · <time datetime="2026-12-05">5 December 2026</time>
        </p>
        <div class="draft">
            <p>
                <strong>Draft, pending legal review.</strong> [[COUNSEL_REVIEW_PENDING]]
            </p>
            <p>
                The Italian translation and the contact mailboxes listed here
                are pending.
            </p>
        </div>
    </header>

    {@render children()}
</main>

<style lang="scss">
    .legal-page {
        width: 100%;
        max-width: 52rem;
        margin: 0 auto;
        padding: clamp(1.5rem, 5vw, 4rem) clamp(1rem, 4vw, 2rem);
        color: var(--primary-text);
        font-size: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
        line-height: 1.65;
        overflow-wrap: anywhere;
    }

    h1,
    .legal-page :global(h2),
    .legal-page :global(h3) {
        font-family: var(--heading-font), Rubik, sans-serif;
        font-weight: var(--heading-weight);
        line-height: 1.15;
    }

    h1 {
        font-size: clamp(2.1rem, 1.5rem + 2.8vw, 3.6rem);
    }

    .version {
        margin-top: 0.55rem;
    }

    .draft {
        margin-top: 1.35rem;
        padding: 0.85rem 1rem;
        border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
        border-radius: var(--radius-2xl);
        background: color-mix(in srgb, var(--accent) 10%, transparent);
        font-size: 0.95rem;
    }

    .legal-page :global(nav),
    .legal-page :global(section) {
        margin-top: 2rem;
    }

    .legal-page :global(h2) {
        margin-bottom: 0.65rem;
        font-size: clamp(1.45rem, 1.15rem + 1vw, 2rem);
    }

    .legal-page :global(h3) {
        margin: 1.2rem 0 0.5rem;
        font-size: 1.2rem;
    }

    .legal-page :global(p + p),
    .legal-page :global(p + ul),
    .legal-page :global(p + ol),
    .legal-page :global(ul + p),
    .legal-page :global(ol + p) {
        margin-top: 0.7rem;
    }

    .legal-page :global(ul),
    .legal-page :global(ol) {
        padding-inline-start: 1.5rem;
    }

    .legal-page :global(li + li) {
        margin-top: 0.35rem;
    }

    .legal-page :global(a) {
        color: var(--accent);
        text-decoration: underline;
        text-underline-offset: 0.15em;
    }

    .legal-page :global(a:focus-visible) {
        outline: 2px solid var(--accent);
        outline-offset: 3px;
    }

    .legal-page :global([id]) {
        scroll-margin-top: 6rem;
    }
</style>

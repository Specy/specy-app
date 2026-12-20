<script lang="ts">
    /**
     * A demo hosted on another company's site. It loads only when the reader asks for it, so that
     * site receives nothing, and sets no cookie, before then.
     */
    let {
        src,
        title,
        site,
        height = '300px',
    } = $props<{
        src: string;
        title: string;
        /** The name of the site that hosts the demo, as the reader knows it */
        site: string;
        height?: string;
    }>();

    let shown = $state(false);
</script>

{#if shown}
    <iframe {title} {src} class="embed" style:height></iframe>
{:else}
    <div class="embed placeholder" style:min-height={height}>
        <p>
            This demo is hosted on {site}. When you load it, {site} receives your
            IP address and may set cookies.
        </p>
        <button type="button" onclick={() => (shown = true)}>
            Load the demo
        </button>
    </div>
{/if}

<style lang="scss">
    .embed {
        width: 100%;
        border-radius: var(--radius-lg);
    }

    .placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        padding: 1.5rem;
        text-align: center;
        border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
        background: color-mix(in srgb, var(--accent) 6%, transparent);
    }

    p {
        max-width: 32rem;
    }

    /* Darkened from the accent until white text on it passes AA, as the donate button is */
    button {
        padding: 0.7rem 1.3rem;
        border: none;
        border-radius: var(--radius-xl);
        background-color: color-mix(in srgb, var(--accent) 80%, black);
        color: white;
        font-size: 1rem;
        cursor: pointer;
        transition: filter 0.2s;
    }
    button:hover {
        filter: brightness(1.15);
    }
    button:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 3px;
    }
</style>

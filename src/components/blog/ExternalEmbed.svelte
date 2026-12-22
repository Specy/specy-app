<script lang="ts">
    /**
     * A demo that brings in another company: its site is theirs, or it loads files from them. It
     * loads only when the reader asks for it, so that nobody receives anything, or sets a cookie,
     * before then.
     */
    let {
        src,
        title,
        site,
        filesFrom,
        height = '300px',
    } = $props<{
        src: string;
        title: string;
        /** The name of the site that hosts the demo, as the reader knows it */
        site: string;
        /** For a demo on a site of ours: the companies whose files it loads */
        filesFrom?: string;
        height?: string;
    }>();

    let shown = $state(false);
</script>

{#if shown}
    <iframe {title} {src} class="embed" style:height></iframe>
{:else}
    <div class="embed placeholder" style:min-height={height}>
        <p>
            {#if filesFrom}
                This demo is hosted on {site} and loads files from {filesFrom}.
                When you load it, the host and each file provider receive your
                IP address.
            {:else}
                This demo is hosted on {site}. When you load it, {site} receives your
                IP address and may set cookies.
            {/if}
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

    /* No color-mix() here or on the button: the liquid glass post draws the page through
       html2canvas, which stops at the colors it computes to */
    .placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        padding: 1.5rem;
        text-align: center;
        border: 1px solid rgba(var(--RGB-accent), 0.35);
        background: rgba(var(--RGB-accent), 0.06);
    }

    p {
        max-width: 32rem;
    }

    /* Darkened from the accent until white text on it passes AA, as the donate button is */
    button {
        padding: 0.7rem 1.3rem;
        border: none;
        border-radius: var(--radius-xl);
        background: linear-gradient(rgb(0 0 0 / 20%), rgb(0 0 0 / 20%))
            var(--accent);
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

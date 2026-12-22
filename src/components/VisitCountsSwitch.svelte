<script lang="ts">
    import { onMount } from 'svelte';
    import { setVisitsCounted, visitsCounted } from '$src/lib/webAnalytics';

    let on = $state(true);
    let unsaved = $state(false);

    onMount(() => {
        on = visitsCounted();
    });

    function choose(event: Event & { currentTarget: HTMLInputElement }) {
        unsaved = !setVisitsCounted(event.currentTarget.checked);
        on = visitsCounted();
        event.currentTarget.checked = on;
    }
</script>

<label>
    <input type="checkbox" checked={on} onchange={choose} />
    <span>Send usage counts</span>
</label>
{#if unsaved}
    <p role="status">Your browser couldn’t save this choice.</p>
{/if}

<style>
    label {
        display: inline-flex;
        align-items: center;
        gap: 0.7rem;
        min-height: 2.75rem;
        margin-top: 0.5rem;
        cursor: pointer;
    }

    input {
        width: 1.25rem;
        height: 1.25rem;
        accent-color: var(--accent);
    }
</style>

<script lang="ts">
    import Seo from '$cmp/Seo.svelte';
    import PostCard from '$cmp/PostCard.svelte';

    let {
        data,
    }: {
        data: import('./$types').PageData;
    } = $props();
</script>

<Seo
    title="Specy's Blog"
    description="Articles by Specy on web development, TypeScript and Rust, CSS tricks, assembly and compilers, optimization modeling, AI and RAG, and photography."
    image="/images/share/blog.jpg"
/>

<div class="content-wrapper">
    <div class="content">
        <h1 class="main-title">Specy's Blog</h1>
        <div style="display: flex; flex-direction: column; gap: 1.5rem">
            {#each data.posts as post (post.slug)}
                <PostCard {post} />
            {/each}
        </div>
    </div>
</div>

<style>
    .main-title {
        font-size: 2.5rem;
        margin-bottom: 2rem;
        font-weight: bold;
    }

    @media (max-width: 650px) {
        .main-title {
            margin-bottom: 1rem;
        }
    }

    .content-wrapper {
        padding: 1rem;
        flex-direction: column;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .content {
        display: flex;
        /* Room under the bar on a wide screen, none on a phone, where the bar's own margin is enough and
           more pushed the posts below the fold. */
        margin-top: clamp(0rem, 10vw - 3rem, 5rem);
        width: 100%;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 8rem;
        max-width: 80ch;
    }
</style>

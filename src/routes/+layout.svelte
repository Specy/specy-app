<script lang="ts">
    import ThemeProvider from '../themes/ThemeProvider.svelte';
    import { currentTheme, themeStorage } from '../stores/themeStore';
    import Nav from '$cmp/Nav.svelte';
    import ErrorLogger from '$cmp/ErrorLogger.svelte';
    import Footer from '$cmp/Footer.svelte';
    import PageTransition from '$cmp/PageTransition.svelte';
    import Background from '$cmp/Background.svelte';
    import { page } from '$app/state';
    // The site's fonts, served from the Hub itself so that no visitor's browser asks Google for them:
    // the families and weights the Hub loaded from Google Fonts before.
    import '@fontsource/rubik/400.css';
    import '@fontsource-variable/noto-serif/wght.css';
    import '@fontsource-variable/noto-serif/wght-italic.css';
    import '@fontsource-variable/fira-code/wght.css';
    import '@fontsource/libre-baskerville/400.css';
    import '@fontsource/libre-baskerville/400-italic.css';
    import '@fontsource/libre-baskerville/700.css';
    import '../global.scss';
    import { onMount } from 'svelte';
    import { countVisit } from '$src/lib/webAnalytics';
    interface Props {
        children?: import('svelte').Snippet;
    }

    let { children }: Props = $props();

    // An app page wears its app's color across the whole site, not only in its own
    // content: the theme (background, nav, footer, accents) and the animated
    // background are recolored while it is open. In the layout because those live here.
    let appAccent = $derived<string | undefined>(
        page.route.id === '/apps/[id]'
            ? page.data.project?.details?.accent
            : undefined,
    );

    onMount(() => {
        themeStorage.load();
        countVisit();
    });
</script>

<svelte:head>
    <link
        rel="alternate"
        type="application/rss+xml"
        title="RSS Feed"
        href="/feed.xml"
    />
</svelte:head>

<ThemeProvider
    theme={currentTheme}
    accent={appAccent}
    style="color: var(--primary-text); flex: 1; background-color: var(--background);"
>
    <ErrorLogger>
        <Background color={appAccent}>
            <!-- The Tab key's first stop, out of sight until then -->
            <a class="skip-link radius-md" href="#main-content"
                >Skip to main content</a
            >
            <Nav />
            <PageTransition refresh={page.url.pathname}>
                {@render children?.()}
            </PageTransition>
        </Background>
        <Footer />
    </ErrorLogger>
</ThemeProvider>

<style lang="scss">
    /* Above the page until it has focus */
    .skip-link {
        position: absolute;
        top: 0.5rem;
        left: 0.5rem;
        z-index: 1001;
        padding: 0.6rem 1rem;
        background-color: var(--secondary);
        color: var(--secondary-text);
    }
    .skip-link:not(:focus) {
        transform: translateY(-200%);
    }
</style>

<script lang="ts">
    import MdClose from '~icons/mdi/close';
    import MdMenu from '~icons/mdi/menu';
    import FaUserCircle from '~icons/fa-regular/user-circle';
    import Logo from './logo.svelte';
    import BeatingHeart from './BeatingHeart.svelte';
    import { page } from '$app/stores';
    import { fromStore } from 'svelte/store';
    import { PLATFORM_URL } from '$lib/environment';

    const _page = fromStore(page);
    let path = $derived(_page.current.url.pathname);
    let menuOpen = $state(false);
    let donateHovered = $state(false);
</script>

{#snippet donateLink(onclick?: () => void)}
    <a
        href="/donate"
        class="donate-link"
        style={path === '/donate' ? 'color: var(--accent)' : ''}
        {onclick}
        onmouseenter={() => (donateHovered = true)}
        onmouseleave={() => (donateHovered = false)}
        onfocus={() => (donateHovered = true)}
        onblur={() => (donateHovered = false)}
    >
        <span class="donate-heart"
            ><BeatingHeart beating={donateHovered} /></span
        >
        Donate
    </a>
{/snippet}

<!-- The Platform's root signs people in, or shows their account. The button is the
     Platform's own sign-in button (its .nav-sign-in), so the two sites look the same. -->
{#snippet accountButton()}
    <a href={PLATFORM_URL} class="account-button radius-xl">
        <span class="account-icon"><FaUserCircle /></span>
        Account
    </a>
{/snippet}

<nav class="nav">
    <div class="desktop-menu">
        <Logo />
        <div class="links">
            <a href="/" style={path === '/' ? 'color: var(--accent)' : ''}
                >Home</a
            >
            <a href="/#web-apps"> Apps </a>
            <a
                href="/blog"
                style={path?.startsWith('/blog') ? 'color: var(--accent)' : ''}
            >
                Blog
            </a>
            <a
                href="/about"
                style={path === '/about' ? 'color: var(--accent)' : ''}>About</a
            >
            {@render donateLink()}
            {@render accountButton()}
        </div>
    </div>

    <div class="mobile-menu html2canvas-ignore" class:menuOpen>
        <div class="mobile-row">
            <Logo logoToggled={menuOpen} />
            <div class="top-mobile-menu">
                {@render accountButton()}
                <button
                    type="button"
                    class="menu-toggle"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    onclick={() => {
                        menuOpen = !menuOpen;
                    }}
                >
                    {#if menuOpen}
                        <MdClose />
                    {:else}
                        <MdMenu />
                    {/if}
                </button>
            </div>
        </div>

        <div class="links-mobile" class:menuOpen>
            <a
                href="/"
                onclick={() => (menuOpen = false)}
                style={path === '/' ? 'color: var(--accent)' : ''}>Home</a
            >
            <a
                href="/#web-apps"
                onclick={() => (menuOpen = false)}
                style={path === '/#web-apps' ? 'color: var(--accent)' : ''}
                >Apps</a
            >
            <a
                href="/blog"
                onclick={() => (menuOpen = false)}
                style={path?.startsWith('/blog') ? 'color: var(--accent)' : ''}
                >Blog</a
            >
            <a
                href="/about"
                onclick={() => (menuOpen = false)}
                style={path === '/about' ? 'color: var(--accent)' : ''}>About</a
            >
            {@render donateLink(() => (menuOpen = false))}
        </div>
    </div>
</nav>

<style lang="scss">
    .desktop-menu {
        width: 100%;
        display: flex;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .mobile-row {
        display: flex;
        padding: 0.5rem;

        justify-content: space-between;
        align-items: center;
    }

    .mobile-menu {
        padding-bottom: 0;
        color: var(--primary-text);
        width: 100%;
        display: none;
        flex-direction: column;
        transition: all 0.2s ease-out;
    }

    /* Backdrop only while open, so the page shows through an idle navbar */
    .mobile-menu.menuOpen {
        background: linear-gradient(
            180deg,
            rgba(var(--RGB-background), 1) 0%,
            rgba(var(--RGB-background), 0.7) 100%
        );
        box-shadow: 0 0 1rem 1.5rem rgba(var(--RGB-background), 0.7);
    }

    .top-mobile-menu {
        height: 2rem;
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .menu-toggle {
        width: 2rem;
        display: flex;
        align-items: center;
        padding: 0;
        border: none;
        background: none;
        color: inherit;
        font-size: 2rem;
        cursor: pointer;
    }

    .links {
        display: flex;
        flex-direction: row;
        align-items: center;
        margin-right: 3rem;

        > a {
            margin-left: 1.5rem;
            transition: all 0.2s ease-in-out;
            cursor: pointer;
            text-decoration: none;
        }
    }

    .links-mobile {
        width: 100%;
        flex-direction: column;
        position: absolute;
        top: 4.5rem;
        left: 0;
        overflow: hidden;
        height: 0;
        display: flex;
        padding: 0;
        transition: all 0.3s ease-out;
        backdrop-filter: blur(6px);
        justify-content: space-around;
        background-color: rgba(var(--RGB-background), 0.8);

        > a {
            padding: 0.2rem;
            margin-left: 2rem;
        }
    }

    .links-mobile.menuOpen {
        opacity: 1;
        border-bottom: solid 2px var(--accent);
        height: 12rem;
    }

    .links a:hover {
        color: var(--accent);
    }

    .account-icon {
        display: inline-flex;
        flex-shrink: 0;
        width: 1.2em;
        height: 1.2em;
    }

    /* The Platform's sign-in button, as its global.css draws it */
    .account-button {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        min-height: 2.5rem;
        padding: 0.4rem 0.9rem;
        background-color: rgb(255 255 255 / 8%);
        color: var(--primary-text);
        text-decoration: none;
        transition: background-color 0.2s;
    }
    .account-button:hover,
    .links > .account-button:hover {
        background-color: color-mix(
            in srgb,
            var(--accent) 22%,
            rgb(255 255 255 / 10%)
        );
        color: #ffffff;
    }

    .donate-link {
        --heart-size: 1.2em;
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
    }
    .donate-heart {
        display: flex;
        width: var(--heart-size);
        height: var(--heart-size);
    }
    /* The heart hangs in the margin, so the word lines up with the other links */
    .links-mobile > .donate-link {
        margin-left: calc(2rem - var(--heart-size) - 0.35rem);
    }

    .nav {
        padding: 0.2rem;
        margin: 3rem;
        margin-top: 2rem;
        margin-bottom: 0;
        display: flex;
        /* Needed for the z-index below to apply, so the nav stays above the
           post hero image and the positioned post content */
        position: relative;
        z-index: 10;
        justify-content: space-between;
        align-items: center;
    }

    @media (max-width: 650px) {
        .mobile-menu {
            display: flex;
        }
        .desktop-menu {
            display: none;
        }
        .nav {
            width: 100%;
            margin: 0rem;
            margin-bottom: 2rem;
            padding: 1rem;
        }
        .links {
            display: none;
            flex-direction: column;
        }
    }
</style>

<script lang="ts">
    import FaUserCircle from '~icons/fa-regular/user-circle';
    import Logo from './logo.svelte';
    import BeatingHeart from './BeatingHeart.svelte';
    import { page } from '$app/state';
    import { pushState } from '$app/navigation';
    import { ACCOUNTS_OPEN, PLATFORM_URL } from '$lib/environment';
    import { holdLinksWhileOpen, leaveMenuStep } from '$lib/menuHistory';

    let path = $derived(page.url.pathname);
    // The menu is a step in history (lib/menuHistory.ts), so going back closes it
    let menuOpen = $derived(page.state.menuOpen === true);
    let donateHovered = $state(false);
    let toggle = $state<HTMLButtonElement | null>(null);

    function openMenu() {
        pushState('', { menuOpen: true });
    }
    function closeMenu() {
        if (page.state.menuOpen) leaveMenuStep();
    }

    $effect(() => holdLinksWhileOpen(() => page.state.menuOpen === true));
</script>

<svelte:window
    onkeydown={(event) => {
        if (event.key !== 'Escape' || !menuOpen) return;
        closeMenu();
        toggle?.focus();
    }}
/>

{#snippet donateLink()}
    <a
        href="/donate"
        class="donate-link"
        style={path === '/donate' ? 'color: var(--accent)' : ''}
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
    {#if ACCOUNTS_OPEN}
        <a href={PLATFORM_URL} class="account-button radius-xl">
            <span class="account-icon"><FaUserCircle /></span>
            Account
        </a>
    {/if}
{/snippet}

<nav class="nav" class:menuOpen>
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
                    bind:this={toggle}
                    type="button"
                    class="menu-toggle"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    onclick={() => (menuOpen ? closeMenu() : openMenu())}
                >
                    <!-- Three lines that turn into a cross, drawn rather than swapped,
                         so the change can move -->
                    <span class="menu-icon" aria-hidden="true"
                        ><span></span><span></span><span></span></span
                    >
                </button>
            </div>
        </div>

        <!-- A tap anywhere outside the bar and the band lands here and closes the menu,
             rather than on the page beneath -->
        {#if menuOpen}
            <!-- Escape closes it from the keyboard -->
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
                class="menu-scrim"
                role="presentation"
                aria-hidden="true"
                onclick={closeMenu}
            ></div>
        {/if}

        <!-- The band slides down out of the bar's bottom edge: the clip keeps it hidden
             above that edge, with room below for its shadow -->
        <div class="links-mobile-clip">
            <div class="links-mobile" class:menuOpen>
                <a href="/" style={path === '/' ? 'color: var(--accent)' : ''}
                    >Home</a
                >
                <a
                    href="/#web-apps"
                    style={path === '/#web-apps' ? 'color: var(--accent)' : ''}
                    >Apps</a
                >
                <a
                    href="/blog"
                    style={path?.startsWith('/blog')
                        ? 'color: var(--accent)'
                        : ''}>Blog</a
                >
                <a
                    href="/about"
                    style={path === '/about' ? 'color: var(--accent)' : ''}
                    >About</a
                >
                {@render donateLink()}
            </div>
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
    }

    .top-mobile-menu {
        height: 2rem;
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .menu-toggle {
        width: 2rem;
        height: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: none;
        background: none;
        color: inherit;
        cursor: pointer;
    }

    /* The menu icon's three lines, sized as Material's: 24px wide, 16px tall.
       Opened, the outer two turn into a cross and the middle one fades. */
    .menu-icon {
        position: relative;
        display: block;
        width: 1.5rem;
        height: 1rem;

        > span {
            position: absolute;
            left: 0;
            width: 100%;
            height: 0.1667rem;
            border-radius: 1px;
            background-color: currentColor;
            transition:
                transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
                opacity 0.2s ease-out;
        }
        > span:nth-child(1) {
            top: 0;
        }
        > span:nth-child(2) {
            top: calc(50% - 0.0833rem);
        }
        > span:nth-child(3) {
            bottom: 0;
        }
    }
    .menuOpen .menu-icon {
        > span:nth-child(1) {
            transform: translateY(calc(0.5rem - 0.0833rem)) rotate(45deg)
                scaleX(1.1);
        }
        > span:nth-child(2) {
            opacity: 0;
            transform: scaleX(0.3);
        }
        > span:nth-child(3) {
            transform: translateY(calc(-0.5rem + 0.0833rem)) rotate(-45deg)
                scaleX(1.1);
        }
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

    /* The open menu is one surface: the bar takes on the band's colour while the band
       slides down out of its bottom edge. Only transform and opacity move, so the
       browser never lays the page out again while it plays. */
    /* Under the bar and the band, over the page */
    .menu-scrim {
        position: fixed;
        inset: 0;
        z-index: -2;
    }

    .links-mobile-clip {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        overflow: hidden;
        /* room for the band's shadow inside the clip */
        padding-bottom: 2.5rem;
        pointer-events: none;
    }

    .links-mobile {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        height: 11rem;
        padding-bottom: 0.5rem;
        background-color: rgba(var(--RGB-background), 0.85);
        backdrop-filter: blur(6px);
        /* A faint line where the band ends, to set it apart from the page beneath */
        border-bottom: 1px solid
            color-mix(in srgb, var(--primary-text) 8%, transparent);
        border-radius: 0 0 calc(1.15rem * var(--radius-scale))
            calc(1.15rem * var(--radius-scale));
        box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.35);
        pointer-events: auto;
        visibility: hidden;
        transform: translateY(calc(-100% - 2.5rem));
        transition:
            transform 0.2s cubic-bezier(0.4, 0, 1, 1),
            visibility 0s 0.2s;

        > a {
            padding: 0.2rem;
            margin-left: 2rem;
        }
    }

    .links-mobile.menuOpen {
        visibility: visible;
        transform: none;
        transition:
            transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
            visibility 0s;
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

    @media (prefers-reduced-motion: reduce) {
        .links-mobile,
        .links-mobile.menuOpen,
        .menu-icon > span {
            transition-property: visibility;
        }
    }

    @media (max-width: 700px) {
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
        /* The bar's half of the open menu's surface, the same colour as the band */
        .nav::before {
            content: '';
            position: absolute;
            inset: 0;
            z-index: -1;
            background-color: rgba(var(--RGB-background), 0.85);
            backdrop-filter: blur(6px);
            pointer-events: none;
            opacity: 0;
            visibility: hidden;
            transition:
                opacity 0.2s ease-in 0.05s,
                visibility 0s 0.25s;
        }
        .nav.menuOpen::before {
            opacity: 1;
            visibility: visible;
            transition:
                opacity 0.2s ease-out,
                visibility 0s;
        }
        .links {
            display: none;
            flex-direction: column;
        }
    }
</style>

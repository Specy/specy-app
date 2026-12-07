import { goto } from '$app/navigation';

/**
 * The phone menu is a step in the browser's history: opening it adds one (a shallow route,
 * page.state.menuOpen), so going back closes it, as people expect from a phone. Closing it any
 * other way removes the step again with history.back().
 *
 * A link followed while the menu is open would otherwise land after the menu's step, or race the
 * step's removal. So a click on a link waits until the step is gone, then follows the link: history
 * keeps one entry per page, and going back from the next page returns to this one with the menu
 * closed.
 */

let leaving = false;
const afterLeaving: Array<() => void> = [];

/** Removes the menu's step from history; whatever waits on it runs once it is gone. */
export function leaveMenuStep(): void {
    if (leaving) return;
    leaving = true;
    addEventListener(
        'popstate',
        () => {
            leaving = false;
            // After SvelteKit's own popstate handling has settled page.state
            for (const run of afterLeaving.splice(0)) setTimeout(run);
        },
        { once: true },
    );
    history.back();
}

/**
 * While `isOpen()` (or while the step is being removed), holds back a plain click on any link on
 * the page and follows it once the menu's step is gone. Returns the function that stops.
 */
export function holdLinksWhileOpen(isOpen: () => boolean): () => void {
    const click = (event: MouseEvent) => {
        if (!isOpen() && !leaving) return;
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        )
            return;
        const link =
            event.target instanceof Element
                ? event.target.closest('a[href]')
                : null;
        if (!(link instanceof HTMLAnchorElement)) return;
        if (
            (link.target && link.target !== '_self') ||
            link.hasAttribute('download')
        )
            return;
        event.preventDefault();
        const href = link.href;
        const sameOrigin = link.origin === location.origin;
        afterLeaving.push(() => {
            if (href === location.href) return;
            if (sameOrigin) void goto(href);
            else location.assign(href);
        });
        leaveMenuStep();
    };
    addEventListener('click', click, true);
    return () => removeEventListener('click', click, true);
}

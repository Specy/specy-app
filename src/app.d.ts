import 'unplugin-icons/types/svelte';

declare global {
    namespace App {
        interface PageState {
            /** The phone menu is open: a step in history, so going back closes it. */
            menuOpen?: boolean;
        }
    }

    /** The Cloudflare Pages branch of this build, or '' outside Pages. Set by `define` in
     *  vite.config.ts; read it through $lib/environment rather than directly. */
    const __CF_PAGES_BRANCH__: string;
}

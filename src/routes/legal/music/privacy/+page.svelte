<script lang="ts">
    import { resolve } from '$app/paths';
    import { IS_BETA } from '$lib/environment';
    import LegalPage from '../../LegalPage.svelte';
    const prefix = IS_BETA ? 'beta.' : '';
</script>

<LegalPage
    version="2026-12-17"
    title="Music Privacy Policy"
    description="What Genshin Music and Sky Music store, what others can see, how usage counts and error reports work and how to get a copy of your songs."
>
    <p>
        Specy is the data controller for Genshin Music, Sky Music and their
        shared Song Library. The <a href={resolve('/legal/privacy', {})}
            >Privacy &amp; Cookie Policy</a
        >
        covers your Specy account, our legal reasons for using data and
        <a href={resolve('/legal/privacy#rights', {})}>your privacy rights</a>.
    </p>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#songs">Songs, sign-in and cookies</a></li>
            <li><a href="#sharing">What others see</a></li>
            <li><a href="#checks">Reports and daily limits</a></li>
            <li>
                <a href="#diagnostics"
                    >Automatic usage counts and error reports</a
                >
            </li>
            <li><a href="#choices">Optional analytics settings</a></li>
            <li><a href="#feedback">Feedback and help</a></li>
            <li><a href="#providers">Where we store data</a></li>
            <li><a href="#retention">How long we keep it</a></li>
            <li><a href="#download">Download your music data</a></li>
        </ul>
    </nav>

    <section id="songs">
        <h2>Songs, sign-in and cookies</h2>
        <p>
            Your browser saves local songs and folders, themes, settings and
            copies of account songs you use on this device. A cookie remembers
            your language for one year. A temporary cookie helps you sign in and
            another keeps you signed in to the music server. The app page cannot
            read these sign-in cookies.
        </p>
        <p>
            Under our contract, we store the songs and folders you save to your
            account, their names and changes to keep your devices in sync. Only
            you can access these songs unless you share them.
        </p>
    </section>

    <section id="sharing">
        <h2>What others see</h2>
        <p>
            Anyone with a shared link can open and play the latest version
            without signing in and save a copy on their device. The page shows
            the title if it passes an automatic check when opened. Once your
            music profile is public, even older links show your public handle.
            Search engines may list links posted publicly.
        </p>
        <p>
            If you last changed a song’s notes, files you download or share by
            link can credit your music profile. To leave out that credit, turn
            off <strong>Credit me if I edited the song last</strong> on the Account
            page. This setting does not hide your public handle on a shared page.
        </p>
        <p>
            To end the link, stop sharing, delete the song or keep it only on
            your device. The page may still open for about a minute and a known
            file address for up to ten minutes. Saved copies remain on people’s
            devices. Sharing again creates a new link.
        </p>
        <p>
            Publishing a song or setting up a public profile makes your music
            profile public. Visitors can see your handle, approved display name,
            picture, description and links. The Library shows published files,
            notes, titles, artists or sources and descriptions. We record review
            scores and, when you’re signed in, downloads and their dates. These
            contribute to public scores and counts. We use this data under our
            contract to provide sharing and Library features.
        </p>
        <p>
            The older Song Library search also sends what you type to <code
                >sky-music.herokuapp.com</code
            >.
        </p>
    </section>

    <section id="checks">
        <h2>Reports and daily limits</h2>
        <p>
            We record what you report, why, your notes, our decisions and
            notices. If you’re signed in, we link the report to your account.
            Cloudflare’s AI checks public text, including profiles, song titles
            and text in published files. It can block text or publication. We
            keep refused or nearly refused text and results to check for
            mistakes. You can <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
        <p>
            We have a legitimate interest in preventing abuse and bulk copying.
            We also act on reports to meet legal obligations where required.
        </p>

        <h3>Opening songs</h3>
        <p>
            We may limit how many different Library songs you open each day.
            Shared links do not count. We record songs opened and times under a
            daily code for your account or internet address. We delete counts
            one hour after the UTC day ends.
        </p>
        <p>
            We may flag accounts that approach the limit for review and keep the
            flag for up to 90 days. Reaching the limit can lower it until we
            review your account.
        </p>
        <p>
            If your network reaches a limit while you’re signed out, we use a
            code to count repeat occurrences. We keep the code for 14 days and
            totals without it for 90 days. Server logs can match it to your
            network for 7 days.
        </p>
        <p>
            Cloudflare may check your browser and connection to tell whether
            you’re a person. We use its country estimate to offer an alternative
            check in mainland China and do not keep the estimate. Your tab
            remembers a successful check for up to an hour or until closed.
        </p>
    </section>

    <section id="diagnostics">
        <h2>Automatic usage counts and error reports</h2>
        <p>
            When collection is enabled, both apps automatically send usage
            events and error reports to Specy, even when you’re signed out and
            both optional switches are off. We rely on our legitimate interest
            in understanding how the apps work and fixing problems. Our
            collection service does not keep your IP address.
        </p>
        <p>
            Usage events record actions such as opening a screen or playing a
            song, their timing and details about the app, device and sign-in
            status. They exclude account IDs and typed text. A random visit ID
            links events without a cookie. It changes after 30 minutes away and
            disappears when you close the page.
        </p>
        <p>
            Error reports include a short code, the error message, where it
            happened, device and browser details and up to 30 preceding events.
            They carry no account, visit or device ID. A failed request’s
            reference number can link a report to your account through server
            logs for up to 7 days.
        </p>
        <p>
            The app and server filter errors for personal details, such as email
            addresses, file names and private links. These filters can miss
            unusual details.
        </p>
    </section>

    <section id="choices">
        <h2>Optional analytics settings</h2>
        <p>
            Both choices rely on consent. Change them on the Privacy page in <a
                href={`https://${prefix}genshin-music.specy.app/privacy`}
                >Genshin Music</a
            >
            or
            <a href={`https://${prefix}sky-music.specy.app/privacy`}
                >Sky Music</a
            >.
        </p>
        <ul>
            <li>
                <strong>Remember this device</strong> adds a random browser ID to
                usage events to count return visits. It’s off by default. Switching
                it off deletes the ID immediately. It switches off automatically after
                13 months.
            </li>
            <li>
                <strong>Google Analytics</strong> starts only if you allow it
                for that app in that browser. Your choice lasts six months.
                Google uses cookies and browser and device details to count page
                views and actions. Search events exclude what you typed.
                <a href="https://support.google.com/analytics/answer/6004245"
                    >Google says</a
                > it uses your IP address to estimate location and discards it. Turning
                this off stops those events and removes the app’s Google Analytics
                cookies.
            </li>
        </ul>
    </section>

    <section id="feedback">
        <h2>Feedback and help</h2>
        <p>
            You can send a message without signing in. We receive the category,
            title, description, app, version and language. Files, a contact
            email and linking your account are separate choices. Only the
            developer reads these messages. We have a legitimate interest in
            answering requests and fixing problems.
        </p>
        <p>
            Each message automatically includes device details, such as screen
            size and browser, and up to 30 recent errors saved in this browser.
            The form does not show these details. Each filtered error shows what
            went wrong, where, when and how often. If reported, it includes the
            report code and context. Recent errors exclude visit, device and
            request IDs. Use <strong>Clear logs</strong> on the Error page to delete
            local errors.
        </p>
        <p>
            A report code connects the report to your message and any account
            you linked for as long as we keep both, even beyond 7 days.
        </p>
    </section>

    <section id="providers">
        <h2>Where we store data</h2>
        <p>
            Cloudflare hosts the music service, usage events, errors, messages
            and attachments. We request Western Europe for music data and files,
            without a location guarantee. Error report storage is configured for
            the EU. Cloudflare can process requests and store daily counts near
            readers outside the EU. See <a
                href={resolve('/legal/privacy#providers', {})}
                >Cloudflare transfer safeguards</a
            >. Google Analytics sharing settings, retention and safeguards for
            transfers outside the EU remain unconfirmed.
        </p>
    </section>

    <section id="retention">
        <h2>How long we keep it</h2>
        <ul>
            <li>
                We keep a limited number of deleted account songs for recovery
                for up to 30 days. We keep text check samples for up to 30 days
                and change records for up to 90 days. Released handles usually
                stay unavailable for up to 90 days.
            </li>
            <li>
                We keep usage events for about three months. Daily totals last
                longer and omit visit and device IDs.
            </li>
            <li>
                Server logs last 7 days. We remove request references from error
                reports within 7 days and keep reports for up to 3 months (90
                days). We group similar errors and keep their type, latest
                message, code location and version counts for 13 months (390
                days) after the last report. Daily counts last 390 days. These
                summaries omit visit, device and request IDs.
            </li>
            <li>
                We have yet to set maximum periods for feedback messages, files
                and attached errors.
            </li>
        </ul>
        <p>
            Closing or suspending an account pauses shared links. Cancelling
            deletion within 14 days can reactivate them. When we process account
            deletion, we end links and remove your music profile, account songs,
            published songs, reviews and other music account records. Copies on
            other people’s devices remain. We can retain reports after removing
            account links and keep your deleted account ID to block reuse.
            Maximum periods for these reports and IDs remain open. See <a
                href={resolve('/legal/privacy#retention', {})}
                >account and legal records</a
            >.
        </p>
    </section>

    <section id="download">
        <h2>Download your music data</h2>
        <p>
            Before closing your account, sign in to either app and choose <strong
                >Download my music account data</strong
            > on the Account page. It includes account songs and folders, published
            songs, reviews, profile, downloads, notices and refused or nearly refused
            text.
        </p>
        <p>
            If you cannot sign in or decline revised Terms, <a
                href={resolve('/legal/privacy#rights', {})}
                >send a privacy request</a
            >. You can also request reports and internal moderation records. The
            account site’s download is separate.
        </p>
    </section>
</LegalPage>

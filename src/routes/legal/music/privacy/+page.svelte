<script lang="ts">
    import { resolve } from '$app/paths';
    import { GENSHIN_MUSIC_URL, SKY_MUSIC_URL } from '$lib/environment';
    import LegalPage from '../../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-28"
    title="Music Privacy Policy"
    description="What our music apps (including Genshin Music and Sky Music) store, what others can see, how usage counts and error reports work and how to get a copy of your data."
>
    <p>
        Specy is responsible for your data (the “data controller” under EU law)
        in our music apps (including Genshin Music and Sky Music) and their
        shared Song Library. The <a href={resolve('/legal/privacy', {})}
            >Privacy &amp; Cookie Policy</a
        >
        covers your account, our legal reasons for using data and
        <a href={resolve('/legal/privacy#rights', {})}>your privacy rights</a>.
    </p>

    <p>
        We store, sync, share and publish your songs because you ask us to (our
        contract with you). Usage counts, error reports, daily limits, text
        checks, publishing confirmations, feedback and content reports rely on
        our legitimate interests in running and protecting the apps. We handle
        legal reports because the law requires it. <a href="#choices"
            >Remember this device</a
        > relies on your consent.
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
            <li><a href="#object">Your right to object</a></li>
            <li><a href="#choices">Remember this device (optional)</a></li>
            <li><a href="#feedback">Feedback and help</a></li>
            <li><a href="#providers">Where we store data</a></li>
            <li><a href="#retention">How long we keep it</a></li>
            <li><a href="#download">Download your music data</a></li>
        </ul>
    </nav>

    <section id="songs">
        <h2>Songs, sign-in and cookies</h2>
        <p>
            Your browser saves local data (such as songs, folders, themes,
            settings and synced copies) on this device. A cookie remembers your
            language choice. Essential cookies help you sign in and keep you
            signed in. The language cookie lasts up to one year. Sign-in cookies
            last up to 30 days.
        </p>
        <p>
            A video in the apps' blog plays from YouTube. Your browser contacts
            YouTube only when you press play. YouTube then receives your IP
            address and may set cookies.
        </p>
        <p>
            We store data connected to your account, such as the songs and
            folders you sync, their names and changes, to keep your devices in
            sync. Your synced items stay private to your account unless you
            share them.
        </p>
    </section>

    <section id="sharing">
        <h2>What others see</h2>
        <p>
            Anyone with a shared link can view or use the latest version of what
            you shared (for example, play a song) without signing in. They can
            also save a copy on their device. Publishing a song or setting up a
            public profile makes your music profile public. If your music
            profile is public, shared links (including older ones) may show your
            public handle. Search engines may list links posted publicly.
        </p>
        <p>
            If you were the last person to edit a song’s notes, copies you
            download or share by link can name your music profile as the editor.
            Editor credit is on until you turn it off in your account settings
            in the app. Turning it off does not hide your public handle on a
            shared page.
        </p>
        <p>
            To end the link, stop sharing, delete the shared item or move it so
            it is saved only on your device. The link or file may keep working
            for a short time after you stop sharing. Saved copies remain on
            people’s devices. Sharing again creates a new link.
        </p>
        <p>
            Visitors can see your public profile details (such as your handle,
            display name, picture, description and links). The Library shows
            published files, notes, titles, artists or sources and descriptions.
            We record review scores and, when you’re signed in, downloads and
            their dates, which contribute to public scores and counts.
        </p>
        <p id="publishing-record">
            Each time you publish a song, we record your confirmation that you
            have the right to publish it. The record contains your account, the
            song and its version, a code worked out from its notes, the wording
            you saw, the language it was shown in and the time. We keep it to
            resolve disputes and defend legal claims. Other players cannot see
            it.
        </p>
    </section>

    <section id="checks">
        <h2>Reports and daily limits</h2>
        <p>
            We record what you report, why, your notes, our decisions and
            notices. If you’re signed in, we link the report to your account.
            Automated checks (currently using Cloudflare) may review public
            text, including profiles, song titles and text in published files.
            They can block text or publication. We keep refused or nearly
            refused text and results to check for mistakes. You can <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>

        <h3>Daily limits on opening songs</h3>
        <p>
            We may limit how many different Library songs you can open each day.
            The limit is there to stop bulk copying. If you reach the limit or
            come close to it, a person may check your account for misuse. If you
            reach the limit, we may also lower it until a person has checked
            your account. You can <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >. We record which days you reached the limit or came close to it
            and how many songs you opened on those days. We keep this record for
            up to 90 days.
        </p>
        <p>
            To track this limit, we temporarily record which Library songs an
            account or internet connection opens each day and clear those daily
            counts shortly after the day ends.
        </p>
        <p>
            If your internet connection reaches a limit while you’re signed out,
            we use a temporary code for up to 14 days to count repeat
            occurrences (server logs can match it to your internet connection
            for up to 7 days). After that, we may keep anonymous daily totals
            for up to 90 days.
        </p>
        <p>
            Automated checks (such as Cloudflare Turnstile) may verify your
            browser and connection to check that you’re human. Passing a check
            may be remembered temporarily in your browser.
        </p>
    </section>

    <section id="diagnostics">
        <h2>Automatic usage counts and error reports</h2>
        <p>
            Our music apps may automatically send us usage events and error
            reports, including when you’re signed out. The optional <a
                href="#choices">Remember this device</a
            > setting does not change this.
        </p>
        <p>
            Usage events record what you do, such as opening a screen or playing
            a song, and when you do it. They also include the country you
            connect from and basic details about the app, your device and your
            sign-in status. A temporary random ID groups events within a visit
            without using cookies.
        </p>
        <p>
            We also use Cloudflare Web Analytics to count visits to our music
            apps. It tells us which pages people open, which site they came from
            and how fast pages load. It also shows us visit counts by country,
            browser and type of device. It uses no cookies and saves nothing in
            your browser. It doesn’t load when you open a shared link.
        </p>
        <p>
            Error reports include a short code, the error message and where the
            error occurred. They also include the country you connect from,
            basic details about your browser and device, and your recent actions
            in the app. For up to 7 days, we can connect an error report to your
            account.
        </p>
        <p>
            The app and server filter errors for personal details, such as email
            addresses, file names and private links. These filters can miss
            unusual details.
        </p>
    </section>

    <section id="object">
        <h2>Your right to object</h2>
        <p>
            You can object to any use of your data that relies on our legitimate
            interests. To stop the app from sending usage events and using
            Cloudflare Web Analytics, turn off <strong>Send usage counts</strong
            >
            on the app’s Privacy page. For anything else,
            <a href={resolve('/legal/privacy#rights', {})}
                >send a privacy request</a
            >.
        </p>
    </section>

    <section id="choices">
        <h2>Remember this device (optional)</h2>
        <p>
            This setting relies on your consent. You can change it on the
            Privacy page of our music apps (such as <a
                href={`${GENSHIN_MUSIC_URL}/privacy`}>Genshin Music</a
            >
            or
            <a href={`${SKY_MUSIC_URL}/privacy`}>Sky Music</a>).
        </p>
        <p>
            <strong>Remember this device</strong> adds a random browser ID to
            usage events to count return visits. It’s off by default. Switching
            it off deletes the ID immediately. The setting turns off
            automatically after the period shown in the app (up to 13 months).
            It also turns off automatically when you turn off
            <strong>Send usage counts</strong>.
        </p>
        <p>
            Turn it on only if you are 16 or over, or if a parent or guardian
            agrees.
        </p>
    </section>

    <section id="feedback">
        <h2>Feedback and help</h2>
        <p>
            You can send a message without signing in. We receive your message
            and basic app details (such as the app, version and language).
            Attaching files, giving a contact email and linking your account are
            optional. If you link your account, the link stays with the message
            for as long as we keep the message, even if you delete your account
            in the meantime.
        </p>
        <p>
            Each message automatically includes device details, such as screen
            size and browser, and recent errors saved in this browser. Attached
            errors are filtered to remove personal details where possible and
            show what went wrong, where and when. You can clear saved local
            errors in the app.
        </p>
    </section>

    <section id="providers">
        <h2>Where we store data</h2>
        <p>
            Cloudflare hosts the music service, usage events, errors, messages
            and attachments. We configure primary storage for Western Europe or
            the EU where supported, without a location guarantee. Cloudflare can
            process requests and temporary data outside the EU. See <a
                href={resolve('/legal/privacy#providers', {})}
                >Cloudflare transfer safeguards</a
            >.
        </p>
    </section>

    <section id="retention">
        <h2>How long we keep it</h2>
        <ul>
            <li>
                We keep a limited number of deleted synced items (such as songs)
                for recovery for up to 30 days. We keep text check samples for
                up to 30 days and change records for up to 90 days. Released
                handles usually stay unavailable for up to 90 days.
            </li>
            <li>
                We keep individual usage events for up to 3 months, and may keep
                anonymous summary totals longer.
            </li>
            <li>
                <strong>Server logs</strong> are kept briefly (typically up to 7 days).
            </li>
            <li>
                <strong>Individual error reports</strong> can be connected to your
                account for up to 7 days and are kept for up to 3 months.
            </li>
            <li>
                <strong>Grouped error summaries and daily error counts</strong>
                are kept for up to 13 months after the last report.
            </li>
            <li>
                <strong>Feedback messages, files and attached errors</strong>
                are kept for up to 12 months from the last update to a ticket that
                is resolved or closed, and for up to 24 months from the last update
                to one left open.
            </li>
            <li>
                <strong>Content reports</strong> are kept while we review them and
                for up to 12 months after we close them. If a report leads to a takedown
                or a strike, we keep a record of the takedown or strike for up to
                three years.
            </li>
            <li>
                <strong>Publishing confirmations</strong> are kept while a song is
                published and for up to three years after it leaves the Library, even
                if you delete your account.
            </li>
        </ul>
        <p>
            Closing or suspending an account pauses shared links. If you cancel
            within the grace period (currently 14 days), they work again. When
            we process account deletion, we end links and remove your music
            profile, synced items, published songs, reviews and other music
            account records. Copies on other people’s devices remain. We can
            retain closed reports without account links for up to 12 months and
            keep a small record that the account was deleted for up to 90 days,
            so devices that are still signed in cannot reconnect to it. See <a
                href={resolve('/legal/privacy#retention', {})}
                >account and legal records</a
            >.
        </p>
        <p>
            When we delete data, copies can remain in our database backups for
            up to 30 more days. We use these backups only to recover from a
            failure.
        </p>
    </section>

    <section id="download">
        <h2>Download your music data</h2>
        <p>
            Before closing your account, sign in to any of our music apps and
            use the data download option in the app. It includes data connected
            to your music account, such as synced songs and folders, published
            songs, publishing confirmations, reviews, profile details, downloads
            and moderation notices. Send a privacy request for a copy of
            anything else we keep, such as copyright strikes or reports you
            sent.
        </p>
        <p>
            If we ask you to accept updated Music Terms, you can choose
            <strong>Download my music data</strong> on that page without
            accepting them. If you can’t access either download,
            <a href={resolve('/legal/privacy#rights', {})}
                >send a privacy request</a
            >. The account site’s download is separate.
        </p>
    </section>
</LegalPage>

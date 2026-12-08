<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    title="Privacy &amp; Cookie Policy"
    description="Draft privacy and cookie information for the Specy Hub, Accounts, the music Apps and the Song Library. Find out what data is used and how to exercise your rights."
>
    <nav aria-label="On this page">
        <ul>
            <li>
                <a href="#controller">Who is responsible for your data</a>
            </li>
            <li><a href="#hub">The Hub (specy.app)</a></li>
            <li>
                <a href="#platform"
                    >The Platform and your Account (accounts.specy.app)</a
                >
            </li>
            <li>
                <a href="#music">The music Apps and the Song Library</a>
            </li>
            <li><a href="#paid">Later paid features</a></li>
            <li><a href="#diagnostics">Service diagnostics</a></li>
            <li><a href="#browser">Cookies and browser storage</a></li>
            <li><a href="#providers">Who handles your data and where</a></li>
            <li>
                <a href="#legal-notices">Legal notices and counter-notices</a>
            </li>
            <li><a href="#retention">How long data is kept</a></li>
            <li><a href="#rights">Your privacy rights</a></li>
            <li><a href="#changes">Changes to this policy</a></li>
        </ul>
    </nav>

    <section id="controller">
        <h2>Who is responsible for your data</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, is the data
            controller for the Specy Hub, the Platform that holds your Account,
            and the Genshin Music and Sky Music Apps and their shared music App
            Service. The controller decides why and how to use your personal
            data. For privacy requests, the contact is
            <a href="mailto:privacy@specy.app">privacy@specy.app</a>. The
            sections below describe what each service uses.
        </p>
    </section>

    <section id="hub">
        <h2>The Hub (specy.app)</h2>
        <p>
            The Hub lists the Apps and hosts the blog and these policies. You
            can read them without an Account. The Hub serves its fonts itself
            and loads no fonts from third parties.
        </p>
        <p>
            Cloudflare hosts the Hub, as it hosts every Specy service. When you
            open a page, Cloudflare receives your IP address and browser
            information to deliver the page and protect the site from abuse.
        </p>
        <p>
            Some blog posts embed content from CodePen, a code playground. When
            you open such a post, your browser loads the embedded content from
            CodePen, which receives your IP address and browser information and
            may set its own cookies. CodePen handles this data under its own
            <a href="https://blog.codepen.io/legal/privacy-policy/"
                >privacy policy</a
            >.
        </p>
        <p>
            If you send Specy an email, we use your address, message and any
            attachments to reply and handle your request. Our legitimate
            interest is to respond to questions and keep the services working.
            If the law requires us to act on a request, we use the information
            needed to comply with that duty.
        </p>
    </section>

    <section id="platform">
        <h2>The Platform and your Account (accounts.specy.app)</h2>
        <p>
            The Platform holds your Account ID, verified email address, a
            protected version of your password if you set one, your linked
            Google or Discord sign-in identifiers if you use them, your Profile,
            language and connected Apps. It uses your email for verification
            codes and Account security messages. An App Service receives your
            Account ID and Profile on sign-in. Your email stays with the
            Platform.
        </p>
        <p>
            Specy uses this information to provide and manage your Account under
            its contract with you. If you choose a sign-in method, Specy needs
            the information for that method to sign you in. The Platform also
            records the IP address and browser information (User-Agent) for its
            sessions, sends security messages and logs security events and
            Account changes. Specy has a legitimate interest in securing
            Accounts and investigating misuse.
        </p>
        <p>
            When you create an Account, by email and password or by signing in
            with Google or Discord for the first time, the Platform asks you to
            accept the current Terms of Service. It records which version you
            accepted and when. It does not ask your age. If you start signing up
            with Google or Discord and do not accept, the Platform removes the
            unfinished Account after 24 hours. When the Terms change, the
            Platform asks you to accept the new version. If you do not accept
            it, you can still download your data and close your Account from the
            Platform's account settings. The proposed bases are setting up an
            Account under the contract with you and Specy's legitimate interest
            in documenting your acceptance. Counsel review is pending.
        </p>
        <p>
            When you choose or change your display name, the Platform sends it
            to Cloudflare Workers AI's Clef models for the automated Text Check.
            The Apps show a display name only once it has passed the check. If
            the check cannot be made at that moment, you can still choose the
            name and the Platform checks it again later. The Platform keeps a
            display name the check refused or almost refused in a Text Check
            Note with the result for up to 30 days, so the operator can review
            mistakes. Your Text Check Notes are included when you download your
            Platform data. This serves Specy's legitimate interest in preventing
            abusive public content. You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
    </section>

    <section id="music">
        <h2>The music Apps and the Song Library</h2>
        <p>
            This section covers Genshin Music (genshin-music.specy.app), Sky
            Music (sky-music.specy.app), the music App Service behind them and
            the Song Library they share.
        </p>
        <p>
            Local Songs, themes and settings stay in your browser. If you use
            sync, the music App Service receives the Synced Songs you choose to
            store, their files and names, their folders and records of
            collection changes. Synced Songs are private to your Account. Specy
            uses this information to provide sync under its contract with you.
        </p>
        <p>
            The Song Library receives the song files and details you choose to
            publish, such as the title, artist or source, and description.
            Visitors can see your Published Songs and the public details of your
            App Profile, such as your handle, accepted display name, picture,
            description and links. Setting up a public profile or publishing a
            song makes the profile public. The music App Service records
            Reviews, which contain scores, and keeps Download records linked to
            your Account when you are signed in. Reviews contribute to public
            scores and Downloads to counts. Specy uses these records to provide
            the features you request under its contract with you.
        </p>
        <p>
            Reports include the reason, the item reported and any note you send,
            plus your Account if you send one while signed in. Specy uses
            reports, moderation records and Notices to review problems and
            communicate decisions. Its legitimate interests are keeping the
            library usable and preventing abuse. When the law requires a
            restriction or a response, Specy uses the relevant information to
            comply with that legal duty.
        </p>
        <p>
            The automated Text Check sends public-facing text, such as profile
            text, song titles and text in Published Song files, to Cloudflare
            Workers AI's Clef models. The result can prevent the text from being
            shown or the song from being published. The service keeps text the
            check refused or almost refused in a Text Check Note with the
            result, so the operator can review mistakes. This serves Specy's
            legitimate interest in preventing abusive public content. You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
        <p>
            When the Listening Limit is switched on, the music App Service uses
            your network address or your Account to count how many different
            song files you open. The short-lived counting records hold song IDs
            and times under a different protected identifier each day. They hold
            no raw network address or Account ID. The service can flag signed-in
            Accounts that make unusually many requests and can lower their limit
            to 50 songs a day until Specy reviews the Account. A new Account can
            open up to 50 songs a day in its first week. Specy's legitimate
            interest is protecting the library from bulk copying and misuse.
        </p>
        <p>
            When a network address or IPv6 block reaches the daily limit of song
            files, the music App Service records that day under an identifier
            made from the address with a secret key, so we can see when the same
            address or block reaches the limit day after day. The record holds
            no address, Account or song. The service deletes it after 14 days
            and keeps daily totals with no identifier for 90 days.
        </p>
        <p>
            When you are signed in, the Account page in each music App has a
            Download my data action. It downloads, as one file, your Synced
            Songs, folders, Published Songs, Reviews, music profile, Downloads,
            Notices and Text Check Notes. The file does not include reports or
            internal moderation records. You can ask for those with a privacy
            request.
        </p>

        <h3>Google Analytics in the music Apps</h3>
        <p>
            Genshin Music and Sky Music use separate Google Analytics 4
            properties to count page views and actions such as playing or
            creating a song. Analytics can use cookies and receive technical
            information about your browser and device. Google says GA4 uses your
            IP address to estimate location without logging or storing the
            address. The updated music App code counts a song search without
            sending the words you typed to Analytics.
            <a href="https://support.google.com/analytics/answer/6004245"
                >Google Analytics data privacy and controls</a
            >.
        </p>
        <p>
            The music App starts Google Analytics only if you allow it. Your
            choice applies to that app in that browser and lasts six months. You
            can change it on the app’s Privacy page. When you turn it off, the
            app stops sending Analytics events and removes the Analytics cookies
            it set for that app.
        </p>
    </section>

    <section id="paid">
        <h2>Later paid features</h2>
        <p>
            Specy offers no paid features today. If Specy later introduces paid
            sync or paid App features, the privacy information for those
            features will describe the data and providers involved before you
            use them. The Song Library stays free.
        </p>
    </section>

    <section id="diagnostics">
        <h2>Service diagnostics</h2>
        <p>
            The Platform and App Services write short-lived Logs about requests
            and failures. A Log can record an Account ID. Specy uses these
            records in its legitimate interest of fixing problems.
        </p>
        <p>
            When collection is enabled, the music Apps send Usage Events and
            Error Reports to Specy’s Collector. Usage Events describe app
            activity and include a random visit ID held in memory. They carry no
            Account ID. If you turn on Remember this device, the app keeps a
            random device ID in that browser and sends it with Usage Events so
            the Collector can count return visits. You can turn it off at any
            time to delete that ID from the browser. The app removes the ID
            after 13 months if it is still there.
        </p>
        <p>
            An Error Report can include the request ID, error details and App
            version. It carries no Account ID. A request ID can match the report
            to an Account in the Logs while both records exist. The Collector
            drops IP addresses.
        </p>
    </section>

    <section id="browser">
        <h2>Cookies and browser storage</h2>
        <ul>
            <li>
                <strong>Hub.</strong> The Hub uses browser storage for its theme.
                It sets no cookies. Embedded CodePen content can set CodePen's own
                cookies, as described above.
            </li>
            <li>
                <strong>Platform.</strong> Essential <code>__Host-</code>
                cookies maintain and protect your sign-in. A language cookie remembers
                your choice. The Platform uses no analytics. See the
                <a href="https://accounts.specy.app/privacy"
                    >Platform privacy notice</a
                >.
            </li>
            <li>
                <strong>Music Apps.</strong> Essential <code>__Host-</code>
                cookies protect sign-in to the music App Service. A language cookie
                remembers your choice. IndexedDB and local storage keep your Local
                Songs, themes and settings and the copies of Synced Songs used on
                this device. When the Listening Limit is switched on, the Reader Pass
                is a short-lived value held in the App's memory to apply it. Google
                Analytics uses its own cookies, as described above. See the
                <a href="https://genshin-music.specy.app/privacy"
                    >Genshin Music privacy notice</a
                >
                or the
                <a href="https://sky-music.specy.app/privacy"
                    >Sky Music privacy notice</a
                >.
            </li>
            <li>
                <strong>Cloudflare Turnstile.</strong> When available, this security
                check can help you get past a sign-in or verification code limit on
                the Platform. When the Listening Limit is switched on, the music Apps
                can also show it to signed-out readers who need a Reader Pass. It
                processes browser and network signals and issues a short-lived verification
                token. In the music Apps, the check uses a managed widget, which asks
                for a click when needed.
            </li>
            <li>
                <strong>Reader Pass puzzle.</strong> Turnstile often cannot load in
                mainland China. When Cloudflare identifies a request as coming from
                there, the music Apps may offer a small puzzle as another way to get
                a Reader Pass. Your device takes a few seconds to solve it and sends
                the answer only to the music App Service. The service reads the country
                Cloudflare gives it only to decide whether to offer the puzzle. It
                never stores or logs the country.
            </li>
        </ul>
    </section>

    <section id="providers">
        <h2>Who handles your data and where</h2>
        <p>
            Cloudflare, a U.S. company, handles data on Specy's behalf for
            hosting and security, for every service including the Hub. This
            includes Workers that process requests, D1 database and R2 file
            storage, Turnstile security checks, Durable Objects for Listening
            Limit counts where enabled, Workers AI for the Text Check, and Email
            Service for Platform emails.
        </p>
        <p>
            The Platform's D1 database is configured with an EU jurisdiction.
            The music App Service requests a Western Europe location for D1 and
            R2 on a best-effort basis. Workers, Turnstile and Durable Objects
            can process data outside the EU and Listening Limit counts can be
            stored near the reader. Confirming Cloudflare's data processing
            addendum and safeguards for international transfers is pending.
            Cloudflare's published addendum describes the EU–U.S. Data Privacy
            Framework and standard contractual clauses as transfer safeguards
            where applicable.
            <a href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                >Cloudflare's data processing addendum</a
            >.
        </p>
        <p>
            Google and Discord act as independent controllers when you choose
            their sign-in. CodePen handles the data its embedded content
            receives under its own privacy policy. Ko-fi, PayPal and GitHub
            Sponsors handle your data under their own privacy policies if you
            follow the Hub's donation links. Google receives data for audience
            measurement when the music Apps use Google Analytics. Google's role
            in any additional processing depends on the data-sharing settings.
            Confirmation of those settings, retention and safeguards for any
            transfers outside the EU is pending.
        </p>
    </section>

    <section id="legal-notices">
        <h2>Legal notices and counter-notices</h2>
        <p>
            A legal notice or counter-notice can include your contact details,
            statements, evidence, and the links or Account involved. Under the
            draft process, Specy uses this information to assess claims, handle
            disputes, comply with applicable legal duties and defend legal
            claims. Where the law requires us to act, the basis is compliance
            with a legal obligation. Where we handle or defend claims on our own
            behalf, the proposed basis is our legitimate interest in doing so.
        </p>
        <p>
            If you submit a valid U.S. copyright counter-notice under the
            <a href={resolve('/legal/copyright#counter-notice', {})}
                >draft counter-notice procedure</a
            >, Specy forwards it to the claimant. The copy includes your legal
            name, physical address, telephone number, signature and consent to
            U.S. court jurisdiction. The claimant may be outside the EU,
            including in the United States. The proposed basis for a transfer
            needed to establish, exercise or defend a legal claim is the
            exception for legal claims under Article 49(1)(e) of the GDPR.
            Counsel review of that basis is pending.
        </p>
        <p>
            The draft Repeat Infringer Policy uses keyed hashes, protected
            matches made from your email address and any linked sign-in
            identifiers, to block re-registration after a human review finds
            repeated infringement. The proposed basis for matching sign-in
            details is Specy's legitimate interest in preventing repeat
            infringement. The proposed maximum for takedown, strike and
            re-registration block records is three years. Counsel review of that
            basis and period is pending.
        </p>
    </section>

    <section id="retention">
        <h2>How long data is kept</h2>
        <p>
            We keep Account details while you have an Account. When you request
            deletion, the Account is closed and its Published Songs are hidden.
            You have 14 days to cancel by signing in at the Platform. After 14
            days the Platform's scheduled job deletes the Account. The music App
            Service removes its App Profile, Synced Songs, Published Songs,
            Reviews and other operational Account data when it processes the
            deletion. Other people's existing Downloads stay on their devices.
            Reports can remain without the deleted Account's identifying
            details. The App Service keeps the Account ID to reject attempts to
            reuse that Account. Security entries in the Audit Log can outlast
            the Account. Specy can keep limited records where required by law or
            needed for a legal claim.
        </p>
        <ul>
            <li>
                <strong>Platform sessions.</strong> 30 days from last use. The Platform
                clears expired sessions.
            </li>
            <li>
                <strong>Unfinished Google or Discord sign-ups.</strong> Removed 24
                hours after they start if the Terms were not accepted.
            </li>
            <li>
                <strong>Deleted Synced Songs.</strong> Up to 30 days to let you restore
                them, subject to the limit on how many deleted songs the service keeps.
            </li>
            <li>
                <strong>Text Check Notes.</strong> Up to 30 days, at the Platform
                and in the music App Service.
            </li>
            <li>
                <strong
                    >Released handles, sync change notices and heavy-reader
                    flags.</strong
                >
                Up to 90 days for the ordinary hold on a released handle, sync change
                notices and flags when the Listening Limit is enabled.
            </li>
            <li>
                <strong>Logs and Error Reports.</strong> 7 days.
                <strong>Usage Events in the Collector.</strong> About 3 months. Daily
                totals are kept longer and contain no visit or device IDs.
            </li>
            <li>
                <strong>Listening Limit counts.</strong> About a day when enabled.
                Counts are deleted one hour after the UTC day ends.
            </li>
            <li>
                <strong>Crawl records.</strong> 14 days for records with an address
                or IPv6 block identifier. Daily totals with no identifier are kept
                for 90 days.
            </li>
            <li>
                <strong
                    >Audit Log, moderation reports, deleted Account IDs and
                    legal mailbox messages and attachments.</strong
                > The maximum periods for these records are pending counsel review.
            </li>
        </ul>
    </section>

    <section id="rights">
        <h2>Your privacy rights</h2>
        <p>
            You can ask for access to your personal data and a copy, ask us to
            correct it or erase it, or ask us to restrict how we use it. Where
            the right to data portability applies, you can get the data you
            provided in a usable electronic format. You can object to uses based
            on legitimate interests and withdraw consent for uses that rely on
            it. Withdrawing consent does not affect uses that took place before
            you withdrew it.
        </p>
        <p>
            Use <a href="https://accounts.specy.app/settings"
                >Platform account settings</a
            >
            to download the data the Platform holds or request Account deletion, including
            when you have not accepted an updated version of the Terms. Use Download
            my data on the Account page of a music App to download the data the music
            App Service holds.
        </p>
        <p>
            The privacy mailbox is pending setup. Once it is set up, you can
            <a href="mailto:privacy@specy.app?subject=Privacy%20request"
                >email a privacy request</a
            >. Tell us which Account the request is about and what you want to
            do. One request can cover both the Platform and the music App
            Service. If your Account is suspended and you cannot reach account
            settings or the Apps, Specy handles export and deletion requests
            sent through this address once it has verified them. We may ask for
            information needed to verify your identity. Keep your password and
            verification codes private.
        </p>
        <p>
            The GDPR gives you a right to a response within one month. If a
            request is complex or we get many requests, we can take up to two
            additional months and will explain the extension within the first
            month. You can complain to Italy's Garante per la protezione dei
            dati personali or to the relevant data protection authority where
            you live or work or believe your rights were infringed.
            <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
                >Read the GDPR</a
            >.
        </p>
    </section>

    <section id="changes">
        <h2>Changes to this policy</h2>
        <p>
            The version and date at the top of this page change when this policy
            changes.
        </p>
    </section>
</LegalPage>

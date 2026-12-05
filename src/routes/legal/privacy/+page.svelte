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
            <li><a href="#services">What each service uses</a></li>
            <li><a href="#browser">Cookies and browser storage</a></li>
            <li><a href="#providers">Who handles your data and where</a></li>
            <li>
                <a href="#legal-notices">Legal notices and counter-notices</a>
            </li>
            <li><a href="#retention">How long data is kept</a></li>
            <li><a href="#rights">Your privacy rights</a></li>
        </ul>
    </nav>

    <section id="services">
        <h2>Who is responsible for your data</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, is the data
            controller for the Specy Hub, the Platform that holds your Account,
            and the Genshin Music and Sky Music Apps and their shared music App
            Service. The controller decides why and how to use your personal
            data. For privacy requests, the contact is
            <a href="mailto:privacy@specy.app">privacy@specy.app</a>.
        </p>

        <h3>The Hub</h3>
        <p>
            The Hub lists the Apps and hosts the blog and these policies. You
            can read them without an Account. If you send Specy an email, we use
            your address, message and any attachments to reply and handle your
            request. Our legitimate interest is to respond to questions and keep
            the services working. If the law requires us to act on a request, we
            use the information needed to comply with that duty.
        </p>

        <h3>The Platform and your Account</h3>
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
            The planned sign-up process checks age eligibility and records
            whether you are eligible and when and which version of the Terms you
            accept. The proposed bases are setting up an Account under the
            contract with you and Specy's legitimate interest in documenting
            your acceptance. Counsel review is pending.
        </p>

        <h3>Genshin Music and Sky Music</h3>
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
            The automated Text Check sends public-facing text, such as display
            names, profile text, song titles and text in Published Song files,
            to Cloudflare Workers AI's Clef models. The result can prevent the
            text from being shown or the song from being published. The service
            keeps text the check refused or almost refused in a Text Check Note
            with the result, so the operator can review mistakes. This serves
            Specy's legitimate interest in preventing abusive public content.
            You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >
            through the draft moderation procedure.
        </p>
        <p>
            The planned Listening Limit uses your network address or your
            Account to count how many different song files you open. The
            short-lived counting records hold song IDs and times under a
            different protected identifier each day. They hold no raw network
            address or Account ID. The service can flag signed-in Accounts that
            make unusually many requests. Specy's legitimate interest is
            protecting the library from bulk copying and misuse.
        </p>

        <h3>Service diagnostics</h3>
        <p>
            The Platform and App Services write short-lived Logs about requests
            and failures. A Log can record an Account ID. When an App sends an
            Error Report to the Collector, the report carries a request ID and
            information about the error and the App version. The report carries
            no Account ID, but the request ID can match it to an Account in the
            Logs while both records exist. Specy uses these records in its
            legitimate interest of fixing problems.
        </p>
        <p>
            The Collector is designed to count anonymous Usage Events from Apps
            that send them. It drops IP addresses and the events carry no
            Account ID or persistent identifier. The music Apps currently use
            Google Analytics as described below.
        </p>
    </section>

    <section id="browser">
        <h2>Cookies and browser storage</h2>
        <ul>
            <li>
                <strong>Hub.</strong> The Hub uses browser storage for its theme.
            </li>
            <li>
                <strong>Platform.</strong> Essential <code>__Host-</code>
                cookies maintain and protect your sign-in. A language cookie remembers
                your choice. The Platform uses no Google Analytics. See the
                <a href="https://accounts.specy.app/privacy"
                    >Platform privacy notice</a
                >.
            </li>
            <li>
                <strong>Music Apps.</strong> Essential <code>__Host-</code>
                cookies protect sign-in to the music App Service. IndexedDB and local
                storage keep your Local Songs, themes and settings and the copies
                of Synced Songs used on this device. The planned Reader Pass is a
                short-lived value held in the App's memory to apply the Listening
                Limit. See the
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
                the Platform. The planned library can also offer it to signed-out
                readers who need a Reader Pass. It processes browser and network signals
                and issues a short-lived verification token. In the planned library,
                the check uses a managed widget, which asks for a click when needed.
            </li>
        </ul>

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
            Analytics currently starts automatically in both music Apps. The
            controls for asking for your permission before it starts are
            pending. The intended legal basis for optional analytics is your
            consent. You can block or clear Analytics cookies using your browser
            settings. Clearing all stored App data can also delete Local Songs
            on that browser.
        </p>
    </section>

    <section id="providers">
        <h2>Who handles your data and where</h2>
        <p>
            Cloudflare, a U.S. company, handles data on Specy's behalf for
            hosting and security. This includes Workers that process requests,
            D1 database and R2 file storage, Turnstile security checks, Durable
            Objects for Listening Limit counts where enabled, Workers AI for the
            Text Check, and Email Service for Platform emails.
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
            their sign-in. Ko-fi, PayPal and GitHub Sponsors handle your data
            under their own privacy policies if you follow the Hub's donation
            links. Google receives data for audience measurement when the music
            Apps use Google Analytics. Google's role in any additional
            processing depends on the data-sharing settings. Confirmation of
            those settings, retention and safeguards for any transfers outside
            the EU is pending.
        </p>
        <p>
            If Specy later introduces paid sync or paid App features, the
            privacy information for those features will describe the data and
            providers involved before you use them. The Song Library stays free.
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
            identifiers, to block re-registration after repeat infringement. The
            proposed basis for matching sign-in details is Specy's legitimate
            interest in preventing repeat infringement. The proposed maximum for
            takedown, strike and re-registration block records is three years.
            Counsel review of that basis and period is pending.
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
                <strong>Deleted Synced Songs.</strong> Up to 30 days to let you restore
                them, subject to the limit on how many deleted songs the service keeps.
            </li>
            <li><strong>Text Check Notes.</strong> Up to 30 days.</li>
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
                <strong>Anonymous Usage Events in the Collector.</strong>
                About 3 months.
            </li>
            <li>
                <strong>Listening Limit counts.</strong> About a day when enabled.
                Counts are deleted one hour after the UTC day ends.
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
            to export the data the Platform holds or request Account deletion. An
            in-App export for the music App Service is planned. The privacy mailbox
            is pending setup. Once it is set up, you can
            <a href="mailto:privacy@specy.app?subject=Privacy%20request"
                >email a privacy request</a
            >, including when a suspension blocks access to account settings.
            Tell us which Account the request is about and what you want to do.
            One request can cover both the Platform and the music App Service.
            Specy plans to handle verified export and deletion requests from
            suspended Accounts manually. We may ask for information needed to
            verify your identity. Keep your password and verification codes
            private.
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
</LegalPage>

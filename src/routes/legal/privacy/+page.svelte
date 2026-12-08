<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    title="Privacy &amp; Cookie Policy"
    description="Draft policy on what Specy does with your songs, account details and other data, and how to download your data or ask us to delete it."
>
    <nav aria-label="On this page">
        <ul>
            <li><a href="#controller">Who is responsible for your data</a></li>
            <li>
                <a href="#legal-reasons">Why the law lets us use your data</a>
            </li>
            <li><a href="#hub">This website (specy.app)</a></li>
            <li>
                <a href="#platform">Your Specy account (accounts.specy.app)</a>
            </li>
            <li><a href="#music">The music apps and the Song Library</a></li>
            <li><a href="#paid">Later paid features</a></li>
            <li><a href="#diagnostics">Usage data and error reports</a></li>
            <li>
                <a href="#browser">Cookies and data saved in your browser</a>
            </li>
            <li><a href="#providers">Who handles your data and where</a></li>
            <li>
                <a href="#legal-notices">Legal notices and counter-notices</a>
            </li>
            <li><a href="#retention">How long we keep your data</a></li>
            <li><a href="#rights">Your privacy rights</a></li>
            <li><a href="#changes">Changes to this policy</a></li>
        </ul>
    </nav>

    <section id="controller">
        <h2>Who is responsible for your data</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, runs
            specy.app, the Specy account site, Genshin Music, Sky Music and
            their shared music server. As the data controller, this operator
            decides why and how to use your personal data. For privacy requests,
            the contact is <a href="mailto:privacy@specy.app"
                >privacy@specy.app</a
            >.
        </p>
    </section>

    <section id="legal-reasons">
        <h2>Why the law lets us use your data</h2>
        <p>
            The EU's General Data Protection Regulation (GDPR) requires us to
            explain our legal reasons for using your data.
        </p>
        <ul>
            <li>
                <strong>Contract.</strong> We need the data to set up or provide a
                service you ask for.
            </li>
            <li>
                <strong>Consent.</strong> You agreed to a specific use of your data.
                You can take back that permission.
            </li>
            <li>
                <strong>Legal obligation.</strong> The law requires us to use the
                data.
            </li>
            <li>
                <strong>Legitimate interest.</strong> We have a fair reason to
                use the data, such as protecting accounts, and your rights and
                interests do not outweigh that reason. You can
                <a href="#rights">object to this use</a>.
            </li>
        </ul>
    </section>

    <section id="hub">
        <h2>This website (specy.app)</h2>
        <p>
            This website lists Specy's apps and hosts the blog and these
            policies. You can read them without an account. The site provides
            its own fonts and loads none from other companies.
        </p>
        <p>
            Cloudflare hosts this website and the other Specy services. When you
            open a page, Cloudflare receives your IP address and information
            about your browser to deliver the page and protect the site from
            abuse.
        </p>
        <p>
            Some blog posts include code demos from CodePen, a site where you
            can try out code. When you open one of those posts, your browser
            loads the demo from CodePen. CodePen receives your IP address and
            browser information and may set its own cookies. It handles that
            data under its own <a
                href="https://blog.codepen.io/legal/privacy-policy/"
                >privacy policy</a
            >.
        </p>
        <p>
            If you email us, we use your address, message and any attachments to
            reply and handle your request. We have a legitimate interest in
            answering questions and keeping the services working. If the law
            requires us to act, we use the information needed to meet that legal
            obligation.
        </p>
    </section>

    <section id="platform">
        <h2>Your Specy account (accounts.specy.app)</h2>
        <p>
            We keep your account ID, verified email address, a protected version
            of your password if you set one, and details that identify your
            linked Google or Discord sign-in if you use one. We also keep your
            account profile, language and the apps you connect. We use your
            email to send verification codes and security messages. When you
            sign in to an app, its server receives your account ID and profile.
            Your email address stays with the account site.
        </p>
        <p>
            We use this information to provide and manage your account under our
            contract with you. We need the information for the sign-in method
            you choose so we can sign you in. The account site also records your
            IP address and browser information for each sign-in session, sends
            security messages and keeps a security log of events and account
            changes. We have a legitimate interest in protecting accounts and
            investigating misuse.
        </p>
        <p>
            When you create an account with an email address and password or
            sign in with Google or Discord for the first time, we ask you to
            accept the current Terms of Service. We record which version you
            accepted and when. We do not ask for your age. If you start signing
            up with Google or Discord and leave without accepting the Terms, we
            delete the unfinished account 24 hours after you started.
        </p>
        <p>
            We ask you to accept the new version when the Terms change. You can
            still download your account data or close your account from account
            settings if you choose not to accept. We propose using the contract
            as our legal reason for setting up your account and our legitimate
            interest as the reason for recording your acceptance. These reasons
            are awaiting review by a lawyer.
        </p>
        <p>
            When you choose or change your display name, the account site sends
            it to Cloudflare's Clef AI model for an automatic check of names and
            text. The apps show the name only after it passes. If we cannot
            check it right away, you can still choose the name and we check it
            later. We keep a copy of names the check refused or nearly refused,
            with the result, for up to 30 days so we can review mistakes. These
            copies are included when you download your data from the account
            site. We have a legitimate interest in preventing abusive public
            content. You can <a href={resolve('/legal/copyright#contest', {})}
                >ask a person to review the decision</a
            >.
        </p>
    </section>

    <section id="music">
        <h2>The music apps and the Song Library</h2>
        <p>
            Genshin Music (genshin-music.specy.app) and Sky Music
            (sky-music.specy.app) share a music server and the Song Library.
            Songs only on this device, themes and settings stay in your browser.
        </p>
        <p>
            For songs you choose to keep in your account, the music server
            stores the song files, names and folders. It also keeps a record of
            changes you make to your songs and folders so your other devices can
            catch up. We use this data to keep your songs up to date across
            devices under our contract with you.
        </p>
        <p>
            Access to songs in your account is limited to you unless you share a
            link. Anyone with the link can open and play the song. They can also
            save a copy, which the app saves only on their own device. If you
            edit the song, the same link opens the updated song. The page shows
            the song's title if it passes the automatic check of names and text
            when the page is opened. If your music profile is public, the page
            also shows your public handle. This can happen on links you shared
            before making your profile public. Search engines can list the page
            if someone posts the link publicly. Stopping sharing, deleting the
            song or moving it to only this device ends the link.
        </p>
        <p>
            When you publish in the Song Library, visitors can see the song
            files and the details you publish, such as the title, artist or
            source, and description. Your music profile becomes public when you
            set up a public profile or publish a song. Visitors can see its
            public details, such as your handle, approved display name, picture,
            description and links.
        </p>
        <p>
            The music server records the scores you give in reviews. When you
            download a song while signed in, it records the download in your
            account. Reviews contribute to public scores and downloads to public
            counts. We use these records to provide the features you request
            under our contract with you.
        </p>
        <p>
            When you report something, we keep the item you reported, your
            reason and any note you send. If you are signed in, we also record
            which account sent the report. We use reports, records of decisions
            and notices in the app to review problems and tell you what we
            decided. We have a legitimate interest in keeping the Song Library
            usable and preventing abuse. If the law requires us to restrict
            something or respond, we use the information needed to meet that
            legal obligation.
        </p>
        <p>
            We send text other people may see to Cloudflare's Clef AI model for
            an automatic check of names and text. This can include profile text,
            song titles and text inside published song files. The check can stop
            the text from appearing or the song from being published. We keep a
            copy of refused or nearly refused text, with the result, so we can
            review mistakes. We have a legitimate interest in preventing abusive
            public content. You can <a
                href={resolve('/legal/copyright#contest', {})}
                >ask a person to review the decision</a
            >.
        </p>

        <h3>The daily limit on opening songs</h3>
        <p>
            To help stop people from copying the Song Library in bulk or
            misusing it, we can limit how many different song files you open
            each day. This is our legitimate interest. When the limit is on, the
            music server counts by account or internet address. The record holds
            the IDs of songs you opened and when, under a scrambled code that
            changes each day. The record contains neither your internet address
            nor your account ID.
        </p>
        <p>
            When the limit is on, a new account can open up to 50 songs a day
            for the first seven days after its first sign-in to either music
            app. We can mark signed-in accounts that use most of their daily
            limit for review. If an account reaches its daily limit, we can
            lower its limit to 50 songs a day until we review it.
        </p>
        <p>
            When you are signed out and an internet address or group of related
            addresses reaches the daily limit, we keep a record of the day under
            a scrambled code. This code stays the same across days so we can see
            if the same address or group keeps reaching the limit. The record
            itself contains no address, account or song. For 7 days, the server
            logs can match the code to the network. We delete the records with
            the code after 14 days and keep daily totals without the code for 90
            days.
        </p>

        <h3>Download your music account data</h3>
        <p>
            When you are signed in, open the Account page in either music app
            and choose <strong>Download my music account data</strong>. One file
            contains the songs and folders in your account, songs you published,
            reviews, your music profile, download records, notices in the app
            and copies of text the automatic check refused or nearly refused.
            Reports and internal moderation records are outside this download.
            You can ask for them in a privacy request.
        </p>

        <h3>Google Analytics in the music apps</h3>
        <p>
            Genshin Music and Sky Music count page views and actions such as
            playing or creating a song separately in Google Analytics. Analytics
            can use cookies and receive information about your browser and
            device. Google says it uses your IP address to estimate your
            location without logging or storing the address. The app counts song
            searches without sending what you typed to Google.
            <a href="https://support.google.com/analytics/answer/6004245"
                >How Google Analytics handles your data</a
            >.
        </p>
        <p>
            The app starts Google Analytics only if you allow it. Your consent
            applies to that app in that browser and lasts six months. You can
            change your choice on the app's Privacy page. When you turn it off,
            the app stops sending events to Google Analytics and removes the
            Google Analytics cookies it set for that app.
        </p>
    </section>

    <section id="paid">
        <h2>Later paid features</h2>
        <p>
            Specy offers no paid features today. If we later charge for keeping
            songs in your account or for other app features, we will explain
            what data and providers are involved before you use those features.
            The Song Library stays free.
        </p>
    </section>

    <section id="diagnostics">
        <h2>Usage data and error reports</h2>
        <p>
            The account site and app servers keep server logs of requests and
            failures. A log can include your account ID. We have a legitimate
            interest in using these records to fix problems.
        </p>
        <p>
            When collection is enabled, the music apps send usage events and
            error reports to our own server for usage data. Usage events
            describe what you do in the app. A random visit ID links the events
            from a visit and is forgotten when you close the page. These events
            carry no account ID.
        </p>
        <p>
            If you turn on <strong>Remember this device</strong>, the app saves
            a random device ID in that browser and sends it with usage events so
            we can count return visits. You can turn the switch off at any time
            to delete that ID from the browser. The app removes the ID after 13
            months if it is still there.
        </p>
        <p>
            An error report can include what went wrong, the app version and a
            reference number for the request. The report carries no account ID.
            The reference number lets us match the report to an account in the
            server logs while both records exist. Our server for usage data does
            not keep IP addresses.
        </p>
    </section>

    <section id="browser">
        <h2>Cookies and data saved in your browser</h2>
        <ul>
            <li>
                <strong>This website.</strong> The site saves your theme in your browser
                and sets no cookies of its own. CodePen content on this site can set
                CodePen's own cookies.
            </li>
            <li>
                <strong>The account site.</strong> Cookies keep you signed in
                securely and remember your language. The account site uses no
                analytics. Read the
                <a href="https://accounts.specy.app/privacy"
                    >account site privacy notice</a
                >.
            </li>
            <li>
                <strong>The music apps.</strong> Cookies keep you signed in
                securely to the music server and remember your language. Your
                browser saves songs only on this device, themes, settings and
                the copies of songs in your account that you use on this device.
                When the daily song limit is on, the app temporarily remembers
                that you passed the check for opening Song Library songs. It
                forgets the result when you close the page. Google Analytics
                uses its own cookies if you allow it. Read the
                <a href="https://genshin-music.specy.app/privacy"
                    >Genshin Music privacy notice</a
                >
                or the
                <a href="https://sky-music.specy.app/privacy"
                    >Sky Music privacy notice</a
                >.
            </li>
            <li>
                <strong>Cloudflare Turnstile.</strong> This check can help you get
                past a sign-in or verification code limit on the account site when
                Turnstile is available. If the daily song limit is on, the music apps
                can also use it before letting you open Song Library songs while signed
                out. Cloudflare looks at your browser and internet connection to check
                that you are a person. The result is valid for a short time. In the
                music apps, the check sometimes asks you to click a box.
            </li>
            <li>
                <strong>A puzzle you may get in mainland China.</strong>
                Turnstile often cannot load in mainland China. If Cloudflare tells
                the music server your connection seems to come from there, the app
                may offer a small puzzle so you can open songs. Your device takes
                a few seconds to solve it. Only the music server receives the answer.
                We use the country only to decide whether to offer the puzzle and
                never store or log it.
            </li>
        </ul>
    </section>

    <section id="providers">
        <h2>Who handles your data and where</h2>
        <p>
            Cloudflare is a U.S. company that hosts and protects all Specy
            services, including this website. It runs our servers, databases and
            file storage, handles security checks and counts songs when daily
            limits are on. It also runs the automatic check of names and text
            and sends account emails for us.
        </p>
        <p>
            The account site's database is set up to store data in the EU. We
            ask Cloudflare to store the music server's data and files in Western
            Europe, which it does where it can. This location is not guaranteed.
            Cloudflare can handle requests and run security checks and
            song-limit counts outside the EU. It can store the counts near the
            person opening songs.
        </p>
        <p>
            Cloudflare sets out how it handles data for us in its contract (the
            data processing addendum). The published contract describes the
            EU–U.S. Data Privacy Framework and standard contractual clauses as
            safeguards for transfers outside the EU where they apply. We still
            need to confirm the contract and the transfer safeguards.
            <a href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                >Cloudflare's data processing addendum</a
            >.
        </p>
        <p>
            When you choose to sign in with Google or Discord, they decide how
            to use the data for their sign-in services. CodePen handles the data
            its embedded content receives under its own privacy policy. If you
            follow a donation link from this website, Ko-fi, PayPal and GitHub
            Sponsors handle your data under their own privacy policies.
        </p>
        <p>
            If you allow Google Analytics in a music app, Google receives data
            to measure visits and activity in the app. Google's role in any
            other use depends on the settings that control what we share with
            Google. We still need to confirm those settings, how long the data
            is kept and what safeguards apply to any transfers outside the EU.
        </p>
    </section>

    <section id="legal-notices">
        <h2>Legal notices and counter-notices</h2>
        <p>
            A legal notice or counter-notice can include your contact details,
            statements and evidence, and the links or account involved. Under
            the draft process, we use this information to assess claims, handle
            disputes, comply with our legal duties and defend legal claims. When
            the law requires us to act, we use the information to meet a legal
            obligation. For claims we handle or defend on our own behalf, we
            propose relying on our legitimate interest in doing so.
        </p>
        <p>
            If you send a valid U.S. copyright counter-notice under the
            <a href={resolve('/legal/copyright#counter-notice', {})}
                >draft counter-notice procedure</a
            >, we forward it to the person who filed the notice. The copy
            includes your legal name, physical address, telephone number,
            signature and consent to U.S. court jurisdiction. The recipient may
            be outside the EU, including in the United States.
        </p>
        <p>
            Article 49(1)(e) of the GDPR allows data to be sent outside the EU
            when it is needed to establish, exercise or defend a legal claim. We
            propose relying on that exception for transfers needed for a legal
            claim. This reason is awaiting review by a lawyer.
        </p>
        <p>
            Under the draft Repeat Infringer Policy, a person reviews repeated
            copyright violations. If the review finds repeated infringement, we
            use scrambled codes made from your email address and any linked
            Google or Discord sign-in details. The codes let us tell if you try
            to sign up again with the same details and block that registration.
            We propose relying on our legitimate interest in preventing repeat
            infringement. The proposed maximum for keeping records of takedowns,
            strikes and registration blocks is three years. This reason and
            period are awaiting review by a lawyer.
        </p>
    </section>

    <section id="retention">
        <h2>How long we keep your data</h2>
        <p>
            We keep your account details while you have an account. When you
            request deletion, we close your account and hide the songs you
            published. You have 14 days to sign in at the account site and
            cancel the deletion. After 14 days we delete your account.
        </p>
        <p>
            When the music server processes the deletion, it removes your music
            profile, songs in your account, published songs, reviews and the
            rest of the data it uses to run your music account. People keep
            copies they already downloaded to their devices. Reports can stay
            after we remove the details that identify the deleted account. The
            music server keeps your account ID to block attempts to reuse that
            account. Security log entries can stay after we delete the account.
            We can keep limited records if the law requires it or if we need
            them for a legal claim.
        </p>
        <ul>
            <li>
                <strong>Account site sign-ins.</strong> Sign-ins expire 30 days after
                they were last used. We clear expired sign-ins.
            </li>
            <li>
                <strong>Unfinished Google or Discord sign-ups.</strong> We delete
                them after 24 hours if you did not accept the Terms.
            </li>
            <li>
                <strong>Deleted songs from your account.</strong> We keep them for
                up to 30 days so you can restore them. There is a limit on how many
                deleted songs we keep.
            </li>
            <li>
                <strong
                    >Copies of text the automatic check refused or nearly
                    refused.</strong
                >
                The account site and music server keep them for up to 30 days.
            </li>
            <li>
                <strong>Handles you give up.</strong> A handle you give up normally
                stays unavailable to other people for up to 90 days.
            </li>
            <li>
                <strong>Changes to songs and folders in your account.</strong> We
                keep the records that help your other devices catch up for up to 90
                days.
            </li>
            <li>
                <strong
                    >Accounts marked for reaching most or all of their daily
                    song limit.</strong
                >
                When the limit is on, we keep a mark for up to 90 days if an account
                uses at least three quarters of its daily limit.
            </li>
            <li>
                <strong>Server logs and error reports.</strong> We keep them for 7
                days.
            </li>
            <li>
                <strong>Usage events.</strong> We keep them for about 3 months. We
                keep daily totals longer, without visit or device IDs.
            </li>
            <li>
                <strong>Daily counts of songs opened.</strong> When the limit is on,
                we keep these counts for about a day and delete them one hour after
                the day ends in UTC.
            </li>
            <li>
                <strong
                    >Records of addresses that reach the daily song limit.</strong
                >
                We keep records with a scrambled code for 14 days and daily totals
                without the code for 90 days.
            </li>
            <li>
                <strong
                    >Security log entries, moderation reports, deleted account
                    IDs, and legal mailbox messages and attachments.</strong
                > The maximum periods for these records are awaiting review by a lawyer.
            </li>
        </ul>
    </section>

    <section id="rights">
        <h2>Your privacy rights</h2>
        <p>
            You can ask to see or get a copy of your personal data. You can ask
            us to correct it, delete it or limit how we use it. If the right to
            data portability applies, you can get the data you gave us in a
            usable electronic format. You can object to uses based on legitimate
            interests and withdraw consent for uses that depend on it.
            Withdrawing consent does not affect how we used the data before you
            withdrew it.
        </p>
        <p>
            Use <a href="https://accounts.specy.app/settings"
                >account settings</a
            >
            to download the data the account site holds or ask us to delete your account.
            You can do this even if you have yet to accept a new version of the Terms.
            To get the data the music server holds, choose
            <strong>Download my music account data</strong> on the Account page in
            either music app.
        </p>
        <p>
            We still need to set up the privacy mailbox. Once it is ready, you
            can <a href="mailto:privacy@specy.app?subject=Privacy%20request"
                >email a privacy request</a
            >. Tell us which account it is about and what you want to do. One
            request can cover both the account site and the music server. If
            your account is suspended and you cannot reach account settings or
            the apps, we handle requests to download or delete your data sent to
            this address once we verify them. We may ask for details to verify
            your identity. Keep your password and verification codes private.
        </p>
        <p>
            The GDPR gives you the right to a response within one month. If your
            request is complex or we get many requests, we can take up to two
            more months. We will explain why within the first month. You can
            complain to Italy's Garante per la protezione dei dati personali or
            to the relevant data protection authority where you live, work or
            believe your rights were violated.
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

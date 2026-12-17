<script lang="ts">
    import { resolve } from '$app/paths';
    import { PLATFORM_URL } from '$lib/environment';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-17"
    title="Privacy &amp; Cookie Policy"
    description="How Specy handles your data on specy.app and the account site, what we keep after deletion and how to exercise your privacy rights."
>
    <section id="controller">
        <h2>Who is responsible for your data?</h2>
        <p>
            Specy is the data controller for specy.app and accounts.specy.app.
            Email <a href="mailto:privacy@specy.app">privacy@specy.app</a>
            about privacy or <a href="#rights">request a copy of your data</a>.
        </p>
        <p id="music">
            For Genshin Music and Sky Music, see the <a
                href={resolve('/legal/music/privacy', {})}
                >Music Privacy Policy</a
            >. It covers songs, links, Library activity, diagnostics and
            feedback.
        </p>
    </section>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#legal-reasons">Why we use your data</a></li>
            <li><a href="#hub">This site and its cookies</a></li>
            <li><a href="#platform">Your Specy account</a></li>
            <li>
                <a href="#providers">Service providers and storage locations</a>
            </li>
            <li><a href="#legal-notices">Legal reports and challenges</a></li>
            <li><a href="#retention">How long we keep your data</a></li>
            <li><a href="#rights">Your privacy rights</a></li>
        </ul>
    </nav>

    <section id="legal-reasons">
        <h2>Why we use your data</h2>
        <p>
            Our legal bases under the EU General Data Protection Regulation
            (GDPR) are providing contracted services, meeting legal obligations,
            consent and legitimate interests. We can rely on a legitimate
            interest only if your rights and interests do not outweigh it.
        </p>
    </section>

    <section id="hub">
        <h2>This site and its cookies</h2>
        <p id="browser">
            You need no account here. This site stores your theme locally,
            serves its own fonts and sets no cookies of its own. Cloudflare
            receives your IP address and browser details to deliver pages and
            prevent abuse. We have a legitimate interest in running and
            protecting the site.
        </p>
        <p>
            Some blog posts load demos from CodePen or our other sites. When you
            open one, the site hosting the demo receives your IP address and
            browser details. CodePen may set cookies under its <a
                href="https://blog.codepen.io/legal/privacy-policy/"
                >privacy policy</a
            >. Following a donation link takes you to Ko-fi, PayPal or GitHub
            Sponsors, which have their own privacy policies.
        </p>
        <p>
            We use your email address, message and attachments to meet legal
            obligations or pursue our legitimate interest in answering questions
            and fixing problems.
        </p>
    </section>

    <section id="platform">
        <h2>Your Specy account</h2>
        <p>
            To provide your account under our contract, we keep your account ID,
            verified email, a protected version of any password you set, linked
            Google or Discord sign-in details, profile, language and connected
            apps. We need the details for your chosen sign-in method. Google and
            Discord decide how they use data for their own sign-in services.
        </p>
        <p>
            We email verification codes and security messages. When you sign in
            to an app, it receives your account ID and profile. Your email stays
            with the account site. Cookies keep you signed in and remember your
            language. The account site uses no analytics. See the <a
                href={`${PLATFORM_URL}/privacy`}>account site privacy notice</a
            >.
        </p>
        <p>
            We have a legitimate interest in documenting your agreement, so we
            record the version of each set of Terms you accept and when. We
            neither ask for nor record your age.
        </p>
        <p id="diagnostics">
            We record session IP addresses and browser details and log security
            events and account changes. Cloudflare Turnstile may check your
            browser and connection to let you continue after a sign-in or
            verification code limit. Server logs of requests and failures can
            include account IDs. We rely on our legitimate interests in security
            and fixing errors.
        </p>
        <p>
            Cloudflare’s automated checks review display names for abusive
            content. We keep refused or nearly refused names and results to
            review mistakes and include them in your account download. You can <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >. Our legal basis is our legitimate interest in preventing abusive
            public content.
        </p>
    </section>

    <section id="providers">
        <h2>Service providers and storage locations</h2>
        <p>
            Cloudflare, a US company, hosts our sites, apps, databases and
            files. It sends account emails, runs security and text checks and
            handles song limits. The account database is configured for EU
            storage. Cloudflare can process requests and security checks outside
            the EU. See <a href={resolve('/legal/music/privacy#providers', {})}
                >where Music data goes</a
            >.
        </p>
        <p>
            <a href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                >Cloudflare’s published data processing agreement</a
            > describes the EU–US Data Privacy Framework and standard contractual
            clauses for transfers where applicable. We have yet to confirm which contract
            terms and transfer safeguards apply to our services.
        </p>
    </section>

    <section id="legal-notices">
        <h2>Legal reports and challenges</h2>
        <p>
            We use contact details, statements, evidence, links and account
            information to investigate <a href={resolve('/legal/copyright', {})}
                >reports and challenges</a
            >. We meet legal obligations to act or respond and have a legitimate
            interest in resolving disputes and defending claims. We name a
            reporter in our explanation only when strictly necessary.
        </p>
        <p>
            After human review finds repeated infringement, we may use limited,
            non-reversible identifiers derived from your sign-in details to
            temporarily block matching registrations. We have a legitimate
            interest in preventing repeat infringement. Copyright strikes last
            up to three years from the notice. A successful challenge reverses
            the strike.
        </p>
    </section>

    <section id="retention">
        <h2>How long we keep your data</h2>
        <p>
            We keep account details while your account is open. Requesting
            deletion closes it immediately and hides your published songs. You
            have a grace period (currently 14 days) to sign in at the account
            site and cancel deletion before we delete your account. See <a
                href={resolve('/legal/music/privacy#retention', {})}
                >what happens to your music data</a
            >.
        </p>
        <ul>
            <li>
                We delete unfinished Google and Discord sign-ups automatically
                (usually within 24 hours) if you leave without accepting the
                Terms.
            </li>
            <li>
                Account site sign-ins expire after a period of inactivity (up to
                30 days). We clear expired sign-ins.
            </li>
            <li>
                We keep copies of refused or nearly refused names and results
                for up to 30 days and server logs briefly (typically up to 7
                days).
            </li>
        </ul>
        <p>
            Security and legal records can survive account deletion. We keep
            routine security and account logs for up to 12 months, and
            moderation, takedown and registration-block records for up to three
            years. We keep support and privacy emails and attachments for as
            long as needed to handle your request (typically up to two years),
            and legal or copyright correspondence for up to three years, or
            longer where required for an active dispute or legal duty.
        </p>
    </section>

    <section id="rights">
        <h2>Your privacy rights</h2>
        <p>
            You can ask to see, copy, correct or delete your data or limit how
            we use it. Where portability applies, you can get data you provided
            in a usable electronic format. You can object to uses based on
            legitimate interests. You can withdraw consent at any time. This
            does not affect earlier uses.
        </p>
        <p>
            In <a href={`${PLATFORM_URL}/settings`}>account settings</a>
            you can download account data or request deletion even if you decline
            revised Terms.
            <a href={resolve('/legal/music/privacy#download', {})}
                >Download music data separately</a
            > before closing your account.
        </p>
        <p>
            If you cannot sign in, including during suspension, or want to
            exercise any right, <a
                href="mailto:privacy@specy.app?subject=Privacy%20request"
                >email a privacy request</a
            >. One request can cover both account and music data. Identify your
            account and what you want us to do. We may need to verify your
            identity. Never send passwords or verification codes.
        </p>
        <p>
            We respond within one month. For complex or numerous requests, we
            can take two more months and explain why within the first month. You
            can complain to Italy’s Garante per la protezione dei dati personali
            or the authority where you live, work or believe your rights were
            violated. <a
                href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
                >Read the GDPR</a
            >.
        </p>
    </section>

    <section id="changes">
        <h2>Changes to this policy</h2>
        <p>We update the version date above when we change this policy.</p>
    </section>
</LegalPage>

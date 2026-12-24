<script lang="ts">
    import { resolve } from '$app/paths';
    import { PLATFORM_URL } from '$lib/environment';
    import LegalPage from '../LegalPage.svelte';
    import VisitCountsSwitch from '$cmp/VisitCountsSwitch.svelte';
</script>

<LegalPage
    version="2026-12-24"
    title="Privacy &amp; Cookie Policy"
    description="How we handle your data on specy.app and the account site, what we keep after deletion and how to exercise your privacy rights."
>
    <section id="controller">
        <h2>Who is responsible for your data?</h2>
        <p>
            Specy is the online name of Enrico Menichelli, who runs these
            services from Italy and is responsible for your data on specy.app
            and accounts.specy.app (the “data controller” under EU law). Email <a
                href="mailto:privacy@specy.app">privacy@specy.app</a
            >
            about privacy or <a href="#rights">request a copy of your data</a>.
        </p>
        <p id="music">
            Apps that handle additional data have their own privacy policies.
            See the <a href={resolve('/legal/music/privacy', {})}
                >Music Privacy Policy</a
            >
            for our music apps, the
            <a href="https://loom-timeline.specy.app/privacy"
                >Loom Timeline Privacy Policy</a
            >
            or the
            <a href="https://asm-editor.specy.app/privacy"
                >ASM Editor Privacy Policy</a
            >.
        </p>
    </section>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#legal-reasons">Why we use your data</a></li>
            <li><a href="#hub">This site and its cookies</a></li>
            <li><a href="#platform">Your account</a></li>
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
            Under the EU General Data Protection Regulation (GDPR), we need a
            legal reason for each use of your data.
        </p>
        <ul>
            <li>
                To provide your account and the apps you connect to it: our
                contract with you.
            </li>
            <li>
                To handle legal notices and meet our other legal obligations:
                the law requires it.
            </li>
            <li>Where we ask you first: your consent.</li>
            <li>
                To run, improve and secure our services, understand how our
                sites and apps are used, prevent abuse and repeat infringement,
                answer messages, fix errors, resolve disputes about content,
                record the Terms you accepted, defend legal claims and move our
                services to a new operator: our legitimate interests, where your
                rights do not outweigh them.
            </li>
        </ul>
    </section>

    <section id="hub">
        <h2>This site and its cookies</h2>
        <p id="browser">
            You can browse this site without an account. It may store basic
            preferences (such as your theme) in your browser. Cloudflare
            receives your IP address and browser details to deliver pages and
            protect the site.
        </p>
        <h3 id="usage-counts">Usage counts</h3>
        <p>
            We use Cloudflare Web Analytics to count visits to this site. It
            tells us which pages people open, which site they came from and how
            fast pages load. It also shows us visit counts by country, browser
            and type of device. We see totals, not who you are. It uses no
            cookies and saves nothing in your browser.
        </p>
        <p>
            “Send usage counts” is on by default. Turn it off to stop us from
            counting visits to this site in this browser. If the site is open in
            other tabs, reload them too.
        </p>
        <VisitCountsSwitch />
        <h3>Demos and links</h3>
        <p>
            Some blog posts show demos from our other sites (rooc.specy.app,
            liquid-glass.specy.app and gen-animation.pages.dev), or from
            third-party sites (such as CodePen). The site that hosts a demo
            receives your IP address and browser details. Demos hosted on
            third-party sites load only when you choose to load them. The same
            applies to demos that load files from third-party sites such as
            Google Fonts or jsDelivr. The third party then receives the same
            details. Third-party demos may set cookies under their own privacy
            policies (for example, <a
                href="https://blog.codepen.io/legal/privacy-policy/"
                >CodePen’s privacy policy</a
            >). Following a donation link takes you to a third-party service
            (such as Ko-fi, PayPal or GitHub Sponsors), which has its own
            privacy policy.
        </p>
        <p>
            If you email us, we use your email address, message and attachments
            to answer your request, fix problems or meet legal obligations.
        </p>
    </section>

    <section id="platform">
        <h2>Your account</h2>
        <p>
            To provide your account, we keep data connected to your account,
            such as your account ID, verified email, a securely hashed version
            of any password you set, details from third-party sign-in providers
            you link (such as Google or Discord), profile details, preferences
            and connected apps. We need the details for your chosen sign-in
            method. Third-party sign-in providers decide how they use data for
            their own sign-in services.
        </p>
        <p>
            We use your email address to send verification codes, security
            alerts and important notices about your account or our services, and
            to reply if you contact us. When you sign in to an app, it receives
            your account ID and profile details. Cookies keep you signed in,
            remember your language and remember that you have signed in from
            this browser before. See the <a href={`${PLATFORM_URL}/privacy`}
                >account site privacy notice</a
            >. Sign-in cookies last up to 30 days after you last use the account
            site. The cookies that remember your language and this browser last
            up to 400 days after they are last updated.
        </p>
        <p>We record the version of each set of Terms you accept and when.</p>
        <p id="age">
            Accounts are for people aged 16 or over. If you believe someone
            under 16 has created an account, email <a
                href="mailto:privacy@specy.app">privacy@specy.app</a
            > so we can remove it.
        </p>
        <p id="diagnostics">
            We record session IP addresses and browser details and log security
            events and account changes. Automated checks (such as Cloudflare
            Turnstile) may verify your browser and connection to prevent abuse.
            Server logs of requests and failures can include account IDs.
        </p>
        <p>
            Automated checks (currently using Cloudflare) may review display
            names for abusive content. We keep refused or nearly refused names
            and results to review mistakes. You can <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
    </section>

    <section id="providers">
        <h2>Service providers and storage locations</h2>
        <p>
            Cloudflare, a US company, hosts our sites, apps, databases and
            files. It sends account emails, counts visits to our sites and music
            apps, runs security and text checks and helps prevent abuse. The
            account database is configured for EU storage. Cloudflare can
            process requests and security checks outside the EU. App-specific
            privacy policies (such as the <a
                href={resolve('/legal/music/privacy#providers', {})}
                >Music Privacy Policy</a
            >) explain where app data is stored.
        </p>
        <p>
            Zoho hosts the mailbox that receives email sent to our addresses
            (such as support@specy.app, privacy@specy.app and legal@specy.app).
            Zoho stores that mailbox in the EU. Under standard contractual
            clauses, Zoho staff in India may sometimes access the mailbox to
            provide technical support.
        </p>
        <p>
            Cloudflare processes data under its <a
                href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                >Customer Data Processing Addendum</a
            >, which covers transfers outside the EU through the EU–US Data
            Privacy Framework and standard contractual clauses.
        </p>
    </section>

    <section id="legal-notices">
        <h2>Legal reports and challenges</h2>
        <p>
            We use contact details, statements, evidence, links and account
            information to investigate <a href={resolve('/legal/copyright', {})}
                >reports and challenges</a
            >, resolve disputes, defend claims and meet legal obligations. We
            tell the person reported what the report is about. We name the
            reporter only when strictly necessary, for example when a rights
            holder’s identity is needed to judge a challenge. We give a reporter
            the account details of the person they reported only if a court or
            authority orders it, or if we need to share those details to defend
            ourselves against a legal claim. We share report details with courts
            or authorities when the law requires it.
        </p>
        <p>
            After human review finds repeated infringement, we may keep a coded
            form of your sign-in details to block new registrations that match
            them for up to three years. Copyright strikes last up to three years
            from the date of the report. A successful challenge reverses the
            strike.
        </p>
    </section>

    <section id="retention">
        <h2>How long we keep your data</h2>
        <p>
            We keep account details while your account is open. We may close
            accounts that have not been used for more than three years. We email
            you at least 30 days before, so you can keep the account by signing
            in. When you close your account, it closes immediately and content
            you published is hidden. We delete the account after a grace period
            (currently 14 days), unless you sign in at the account site during
            that time to cancel. See the relevant app privacy policy (such as
            the <a href={resolve('/legal/music/privacy#retention', {})}
                >Music Privacy Policy</a
            >) for what happens to app-specific data.
        </p>
        <ul>
            <li>
                We delete unfinished sign-ups automatically (usually within 24
                hours) if you leave without accepting the Terms.
            </li>
            <li>
                Account sessions expire after a period of inactivity (up to 30
                days) and are cleared automatically.
            </li>
            <li>
                We keep copies of refused or nearly refused names and results
                for up to 30 days and server logs briefly (typically up to 7
                days).
            </li>
        </ul>
        <p>
            Security and legal records can survive account deletion. We keep
            routine security and account logs for up to 12 months, and records
            of takedowns, strikes, suspensions and registration blocks for up to
            three years. After deletion, we can also keep records of what you
            confirm when you publish in an app, as that app’s privacy policy
            explains. We keep support and privacy emails and attachments for as
            long as needed to handle your request (typically up to two years),
            and legal or copyright correspondence for up to three years, or
            longer where required for an active dispute or legal duty.
        </p>
        <p>
            When we delete data, copies can remain in our database backups for
            up to 30 more days. We use these backups only to recover from a
            failure.
        </p>
    </section>

    <section id="rights">
        <h2>Your privacy rights</h2>
        <p>
            You can ask to see, copy, correct or delete your data or limit how
            we use it. Where portability applies, you can get data you provided
            in a usable electronic format. You can withdraw consent at any time.
            This does not affect how we used your data before then.
        </p>
        <p>
            <strong>You have the right to object</strong> to any use of your data
            that relies on our legitimate interests. Tell us which use you object
            to and why. We stop using your data that way unless we have a strong legal
            reason to continue.
        </p>
        <p>
            In <a href={`${PLATFORM_URL}/settings`}>account settings</a>
            you can download your account data or close your account even if you decline
            revised Terms. Download app-specific data (for example, your
            <a href={resolve('/legal/music/privacy#download', {})}>music data</a
            >) separately before closing your account.
        </p>
        <p>
            If you cannot sign in, including during suspension, or want to
            exercise any right, <a
                href="mailto:privacy@specy.app?subject=Privacy%20request"
                >email a privacy request</a
            >. One request can cover both your account and any connected apps.
            Identify your account and what you want us to do. We may need to
            verify your identity. Never send passwords or verification codes.
            After your account is deleted, you can still ask for a copy of what
            we keep.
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
        <p>
            We update the version date above when we change this policy. If our
            services move to a company or another operator, your data moves with
            them. We tell you beforehand so you can download your data or close
            your account first.
        </p>
    </section>
</LegalPage>

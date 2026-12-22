<script lang="ts">
    import { resolve } from '$app/paths';
    import { PLATFORM_URL } from '$lib/environment';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-22"
    title="Terms of Service"
    description="The rules for using specy.app and your account, what we are responsible for, when app terms apply and how to download your data or close your account."
>
    <section id="summary">
        <h2>In short</h2>
        <p>
            This summary helps you read the Terms. The full text below is what
            applies.
        </p>
        <ul>
            <li>You must be at least 16 to have an account.</li>
            <li>Respect other people, their privacy and their copyright.</li>
            <li>
                If we hide your content or suspend your account, we tell you
                why. You can ask a person to look at the decision again.
            </li>
            <li>
                Our apps can change, and we can stop offering them. Keep your
                own copies of what matters to you.
            </li>
            <li>You can download your data and close your account.</li>
        </ul>
    </section>

    <section id="operator">
        <h2>What these Terms cover</h2>
        <p>
            Specy is the online name of Enrico Menichelli, who runs these
            services from Italy. These Terms cover specy.app, our apps and your
            account at accounts.specy.app. For help, email <a
                href="mailto:support@specy.app">support@specy.app</a
            >. Our
            <a href={resolve('/legal/privacy', {})}
                >Privacy &amp; Cookie Policy</a
            > explains how we use your data.
        </p>
        <p id="hub">
            You can browse this site and its blog without an account. Some pages
            include embedded content from other sites. Those sites and the
            services you reach through donation links have their own terms.
        </p>
    </section>

    <section id="platform">
        <h2>Your account</h2>
        <p>
            You must be at least 16 to create an account. You confirm this by
            accepting these Terms when you create an account or sign in for the
            first time with a third-party provider (such as Google or Discord).
            We record the version you accept and when. If you leave a sign-up
            unfinished without accepting these Terms, we delete it
            automatically.
        </p>
        <p>
            We may close accounts that have not been used for more than three
            years. We email you at least 30 days before, so you can keep the
            account by signing in.
        </p>
        <p>
            Keep your sign-in details secure. Contact support if someone else
            uses your account.
        </p>
    </section>

    <section id="acceptable-use">
        <h2>Using our services</h2>
        <p>
            Use our sites, apps and your account only in ways the law allows. Do
            not try to break or overload our services, get around their security
            or limits, or access other people’s accounts or data. Do not create
            accounts with bots or scripts.
        </p>
        <p>
            Limits apply to each person, not to each account. Do not use extra
            accounts, or someone else’s account, to get around a limit or a
            restriction. If you do, we may limit or suspend the accounts
            involved.
        </p>
    </section>

    <section id="apps">
        <h2>Additional app terms</h2>
        <p>
            Some apps or groups of apps have their own additional terms (for
            example, the <a href={resolve('/legal/music/terms', {})}
                >Music Terms</a
            > for our music apps). When an app has its own terms, we’ll ask you to
            accept them before you use your account with that app. Creating an account
            doesn’t mean you agree to the rules of other or future apps.
        </p>
    </section>

    <section id="moderation">
        <h2>Content rules</h2>
        <p>
            These rules cover your display name and anything you share or
            publish. Respect copyright, trademarks and privacy. Do not
            impersonate others, harass people, post hate speech, run scams or
            share phishing links. Do not post sexually explicit or graphically
            violent content, spam or unrelated advertising, or links to harmful
            software. Do not post anything that puts children at risk. Do not
            bypass restrictions with another account.
        </p>
        <p>
            You are responsible for what you share or publish and for having the
            rights to it. If it breaks these Terms or the law, and you knew or
            should have known that, you are responsible for the harm it causes,
            including to us.
        </p>
        <p>
            We do not approve content before people share or publish it. Our
            checks and moderation do not mean we have approved a piece of
            content or confirmed that it is accurate or lawful. If you think
            someone’s content breaks the law or these Terms, for example by
            copying your song, you can
            <a href={resolve('/legal/copyright', {})}>report it to us</a>.
            Disagreements that don’t involve the law or these Terms are for you
            and the other person to sort out.
        </p>
        <p>
            We may use automated checks on display names before apps show them.
            You can edit a refused name or <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >. We may restrict content while we look into a report, or when we
            reasonably believe it breaks these rules or the law. Individual apps
            may also explain app-specific moderation rules in their own terms.
        </p>
        <p>
            If you break these Terms, we suspend your whole account only after a
            person reviews it and finds repeated or serious violations. The
            decision tells you how long the suspension lasts, or that it lasts
            until we lift it. A suspended account keeps its data, and you can
            still ask for a copy of it or ask us to delete it. We can suspend an
            account straight away when we need to protect it or our services
            (for example, if we think someone else has taken it over) or when
            the law requires it. We lift that suspension when its reason no
            longer applies.
        </p>
    </section>

    <section id="service-changes">
        <h2>Changes to our services</h2>
        <p>
            We keep working on our sites and apps, so they change. We can add,
            change, limit or remove features, and we can stop offering an app or
            service. Our reasons include security, legal requirements, technical
            changes, running costs, misuse and features that few people use.
        </p>
        <p>
            If a change would take away your access to data you store with us,
            we tell you beforehand where we reasonably can, so you have time to
            download it.
        </p>
        <p>
            Beta versions (at addresses that start with “beta.”) are for
            testing. They can change, stop working or lose data at any time.
        </p>
    </section>

    <section id="donations">
        <h2>Donations and feedback</h2>
        <p>
            Donations are voluntary and support development. They are not a
            payment for anything: they give you no extra features or access, and
            no right to extra help from us or to a service staying available.
            The donation service you choose (such as Ko-fi, PayPal or GitHub
            Sponsors) handles the payment and any refund under its own terms.
        </p>
        <p>
            Thank you for any feedback or ideas you send us. We can use them
            freely to improve our services.
        </p>
    </section>

    <section id="changes">
        <h2>If the Terms change or you want to leave</h2>
        <p>
            When these Terms change, we update the version above and list the
            important changes at the top of this page. You must accept the new
            version to keep using your account across our apps. If an app has
            its own terms and you decline an update to them, that only stops you
            signing in to the apps covered by those terms, not your account or
            other apps.
        </p>
        <p>
            Even if you decline updated terms, you can still download your
            account data and close your account in <a
                href={`${PLATFORM_URL}/settings`}>account settings</a
            >. Data in an app, such as your songs in our music apps, is
            downloaded separately: in the app, or on the page that asks you to
            accept that app’s new terms. If you can do neither,
            <a href={resolve('/legal/privacy#rights', {})}>request a copy</a>.
        </p>
        <p>
            Closing your account signs you out of our apps and hides content you
            published. We delete the account after a grace period (currently 14
            days), unless you sign in at the account site during that time to
            cancel. See <a href={resolve('/legal/privacy#retention', {})}
                >what we keep after deletion</a
            >.
        </p>
    </section>

    <section id="liability">
        <h2>What we are responsible for</h2>
        <p>
            We work to keep our sites and apps running and your data safe, but
            we provide them as they are. We do not promise that they will always
            be available or free of errors, that they will suit a particular
            purpose or that data you store with us will never be lost. Keep your
            own copies of anything you would not want to lose, for example by
            downloading your data.
        </p>
        <p>Where the law allows, we are not liable for:</p>
        <ul>
            <li>
                other people’s content, including what they share or publish in
                our apps
            </li>
            <li>
                services we do not run, such as third-party sign-in providers,
                embedded content, linked sites and donation services
            </li>
            <li>
                interruptions, errors, lost data and changes to our services,
                including the end of a feature or app
            </li>
            <li>
                indirect losses (such as lost income or opportunities) and
                losses we could not reasonably have foreseen
            </li>
        </ul>
        <p>
            We remain liable for intentional misconduct, gross negligence, death
            or personal injury we cause and any liability the law prevents us
            from limiting. If you are a consumer, this section does not take
            away rights that consumer law does not let us limit.
        </p>
    </section>

    <section id="law">
        <h2>Which laws apply</h2>
        <p>
            Italian law and applicable EU law govern these Terms. You keep all
            mandatory consumer protections and rights to go to court. If you are
            a consumer, you can also bring a claim in the courts where you live.
            For anyone else, the Italian courts decide disputes about these
            Terms.
        </p>
        <p>
            If a court finds part of these Terms invalid, the rest still
            applies. If we move our services to a company or another operator,
            these Terms move with them. We tell you beforehand, and your rights
            stay the same.
        </p>
        <p>
            We write these Terms in English. If we provide a translation, the
            English text applies where the two differ, unless the law where you
            live says otherwise.
        </p>
    </section>
</LegalPage>

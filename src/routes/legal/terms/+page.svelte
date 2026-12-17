<script lang="ts">
    import { resolve } from '$app/paths';
    import { PLATFORM_URL } from '$lib/environment';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-17"
    title="Terms of Service"
    description="The rules for using specy.app and your Specy account, when app terms apply and how to download your data or close your account."
>
    <section id="operator">
        <h2>What these Terms cover</h2>
        <p>
            These Terms cover specy.app and your Specy account at
            accounts.specy.app. For help, email <a
                href="mailto:support@specy.app">support@specy.app</a
            >. Our
            <a href={resolve('/legal/privacy', {})}
                >Privacy &amp; Cookie Policy</a
            > explains how we use your data.
        </p>
        <p id="hub">
            You can browse this site and its blog without an account. Some posts
            include code demos from other sites. Those sites and the services
            you reach through donation links have their own terms.
        </p>
    </section>

    <section id="platform">
        <h2>Your Specy account</h2>
        <p>
            You must be at least 16 to create an account. You confirm this by
            accepting these Terms when you sign up with email or first sign in
            with Google or Discord. We record the version you accept and when.
            If you leave a sign-up unfinished without accepting these Terms, we
            delete it automatically.
        </p>
        <p>
            Keep your sign-in details secure. Contact support if someone else
            uses your account.
        </p>
    </section>

    <section id="music">
        <h2>Which apps have additional terms?</h2>
        <p>
            When you sign in to Genshin Music or Sky Music, we ask you to accept
            the <a href={resolve('/legal/music/terms', {})}>Music Terms</a>
            once for both apps. They cover
            <a
                id="song-library-fair-use"
                href={resolve('/legal/music/terms#song-library-fair-use', {})}
                >using the Song Library</a
            >, sharing links and
            <a
                id="publishing"
                href={resolve('/legal/music/terms#publishing', {})}
                >publishing songs and remixes</a
            >. If another app has its own terms, we’ll ask you to accept them
            when you use that app. Creating a Specy account doesn’t mean you
            agree to the rules of future apps.
        </p>
    </section>

    <section id="moderation">
        <h2>Content rules</h2>
        <p>
            These rules cover your display name and anything you share or
            publish. Respect copyright, trademarks and privacy. Do not
            impersonate others, harass people, post hate speech, run scams or
            share phishing links. Do not bypass restrictions with another
            account.
        </p>
        <p>
            We may use automated checks on display names before apps show them.
            You can edit a refused name or <a
                href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >. We may restrict content that breaks these rules. See
            <a href={resolve('/legal/music/terms#moderation', {})}
                >how we moderate the music apps</a
            >. Suspending or closing your whole Specy account requires a
            separate human review that finds repeated or serious violations.
        </p>
    </section>

    <section id="changes">
        <h2>If the Terms change or you want to leave</h2>
        <p>
            When these Terms change, we update the version above. You must
            accept the new version to continue using your account or sign in to
            any app. Declining updated Music Terms blocks sign-in to the two
            music apps only.
        </p>
        <p>
            You can still download your account data and close your account in <a
                href={`${PLATFORM_URL}/settings`}>account settings</a
            >. Songs are in a separate
            <a href={resolve('/legal/music/privacy#download', {})}
                >music download</a
            >. If you cannot sign in to a music app,
            <a href={resolve('/legal/privacy#rights', {})}
                >request your music data</a
            > before closing your account.
        </p>
        <p>
            Closing your account signs you out of the apps and hides published
            songs. You have a grace period (currently 14 days) to sign in at the
            account site and cancel deletion before we delete your account. See <a
                href={resolve('/legal/privacy#retention', {})}
                >what we keep after deletion</a
            >.
        </p>
    </section>

    <section id="law">
        <h2>Which laws apply</h2>
        <p>
            Italian law and applicable EU law govern these Terms. You keep all
            mandatory consumer protections and rights to go to court. Where the
            law allows, Specy excludes liability for other people’s content and
            interruptions beyond our reasonable control. We remain liable for
            intentional misconduct, gross negligence and any liability the law
            prevents us from limiting.
        </p>
    </section>
</LegalPage>

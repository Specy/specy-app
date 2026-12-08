<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    title="Terms of Service"
    description="Draft rules for using specy.app, your Specy account, Genshin Music, Sky Music and the Song Library. See what you agree to when you publish a song."
>
    <nav aria-label="On this page">
        <ul>
            <li><a href="#operator">Who runs these services</a></li>
            <li><a href="#hub">This website (specy.app)</a></li>
            <li>
                <a href="#platform">Your Specy account (accounts.specy.app)</a>
            </li>
            <li>
                <a href="#music">The music apps and the Song Library</a>
                <ul>
                    <li>
                        <a href="#song-library-fair-use"
                            >Rules for using the Song Library</a
                        >
                    </li>
                </ul>
            </li>
            <li><a href="#paid">Later paid features</a></li>
            <li>
                <a href="#moderation">Content rules and how we enforce them</a>
            </li>
            <li><a href="#changes">Changes to these Terms</a></li>
            <li>
                <a href="#law"
                    >Which laws apply and what Specy is responsible for</a
                >
            </li>
        </ul>
    </nav>

    <section id="operator">
        <h2>Who runs these services</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, runs
            specy.app, the Specy account site, Genshin Music, Sky Music and
            their shared music server. In these Terms, “Specy” means that
            operator. These Terms cover all of these services.
        </p>
        <p>
            For help, email <a href="mailto:support@specy.app"
                >support@specy.app</a
            >. For an explanation of how we use your data, read the
            <a href={resolve('/legal/privacy', {})}
                >Privacy &amp; Cookie Policy</a
            >.
        </p>
    </section>

    <section id="hub">
        <h2>This website (specy.app)</h2>
        <p>
            This website lists Specy's apps and hosts the blog and these
            policies. You can read it without an account. Some blog posts
            include demos or tools for trying out code from other sites.
            Donation links take you to other services. Those sites and services
            have their own terms.
        </p>
    </section>

    <section id="platform">
        <h2>Your Specy account (accounts.specy.app)</h2>
        <p>
            You use your Specy account to sign in to the apps. You must be at
            least 16 to create an account. This minimum age is awaiting legal
            review.
        </p>
        <p>
            When you create an account with an email address and password or
            sign in with Google or Discord for the first time, we ask you to
            accept the current version of these Terms. By accepting, you confirm
            that you meet the minimum age. We record which version you accepted
            and when. You must accept before we sign you in to any app. If you
            start signing up with Google or Discord and leave without accepting,
            we delete the unfinished account 24 hours after you started.
        </p>
        <p>
            Keep your sign-in details secure and contact support if someone else
            uses your account.
        </p>
        <p>
            You can ask us to delete your account in account settings. We close
            your account when you ask. This hides the songs you published and
            stops you from using the apps with that account. You have 14 days to
            sign in at the account site and cancel the deletion. After 14 days
            we delete your account.
        </p>
        <p>
            When the music server processes the deletion, it removes its records
            for your account, including songs you published and reviews you
            left. It keeps your account ID to block attempts to reuse that
            account. The <a href={resolve('/legal/privacy#retention', {})}
                >Privacy &amp; Cookie Policy</a
            >
            explains which security and legal records we may keep after deletion.
            People keep songs they already downloaded to their devices.
        </p>
    </section>

    <section id="music">
        <h2>The music apps and the Song Library</h2>
        <p>
            Genshin Music (genshin-music.specy.app) and Sky Music
            (sky-music.specy.app) share a music server and the Song Library.
            They are independent fan-made apps with no affiliation with
            HoYoverse or thatgamecompany. Game names and marks belong to their
            respective owners.
        </p>

        <h3>Songs only on this device and songs in your account</h3>
        <p>
            You can use the music apps without an account and keep songs only on
            this device. Sign in to keep songs in your account and use them on
            your other devices. Access to those songs is limited to you unless
            you share a link. Anyone with the link can open and play the song.
            They can also save a copy, which the app saves only on their own
            device. You need an account to publish or write a review in the Song
            Library.
        </p>

        <h3>The free Song Library</h3>
        <p>
            The Song Library is free and ad-free. You can browse, listen to and
            download published songs without an account. We can limit how many
            different songs you can open to help stop bulk copying. Payments or
            donations do not give you extra access.
        </p>

        <h3 id="song-library-fair-use">Rules for using the Song Library</h3>
        <p>
            The Song Library is for listening, practising and remixing in the
            music apps. Do not copy the Song Library or a large part of it,
            including to fill another song collection, app, website or dataset
            for uses such as training AI. Use the apps as offered to open songs.
            Do not use scripts, bots or scrapers to read the library outside the
            apps. Do not get around limits with multiple accounts, internet
            addresses or proxies that route your connection through another
            server. The music apps and specy-client, the code library we publish
            for talking to the music server, are open source. Their licences
            cover only the code. These Terms govern access to the Song Library
            and its songs. If you break these rules, Specy may limit, suspend or
            close your account or block your access.
        </p>

        <h3 id="publishing">What you agree to when you publish</h3>
        <p>
            You can publish playable songs recorded or composed in the apps. The
            Song Library accepts the apps' song format and excludes rhythm-game
            charts and audio files. Publishing adds a public copy of your song.
            You confirm that you have the rights or permission to publish
            everything in that copy, including the underlying music and
            arrangement, and that you can grant the permissions below. Crediting
            the artist does not give you permission to use their work.
        </p>
        <p>
            Publishing gives the permissions below and leaves ownership with
            whoever holds the rights. You let Specy keep your published song in
            the Song Library, show it, play it, convert it between supported
            games and make it available to others. You let other players
            download, play, practise and remix it in the music apps. Specy and
            those players can use these permissions without paying royalties.
        </p>
        <ul>
            <li>
                <strong>Permission for Specy.</strong> You grant Specy a worldwide,
                non-exclusive, royalty-free licence to host, display, play back, convert
                between supported games and distribute your published song through
                the Song Library. You can take down a song you published. This licence
                ends when the song is taken down or permanently removed.
            </li>
            <li>
                <strong>Permission for people using the Song Library.</strong>
                You grant them a worldwide, non-exclusive, royalty-free licence to
                download, play and practise your published song in the music apps,
                make a remix and publish it in the Song Library if they meet these
                Terms and have any other rights they need. If your published song
                comes down, they can keep the copies they already downloaded to their
                devices and keep playing and practising them in the apps. Any use
                beyond these permissions needs separate permission unless the law
                allows it. What other permissions apply to a new or existing remix
                after the original comes down is still open and awaiting legal review.
            </li>
        </ul>
    </section>

    <section id="paid">
        <h2>Later paid features</h2>
        <p>
            Specy offers no paid features today. If we later charge for keeping
            songs in your account or for other app features, you will see
            separate terms before you pay. The Song Library stays free.
        </p>
    </section>

    <section id="moderation">
        <h2>Content rules and how we enforce them</h2>
        <p>
            These rules apply to everything you make public through the account
            site and the music apps, such as display names, music profiles,
            songs you publish and reviews. Do not publish content that infringes
            copyright or trademarks, impersonates anyone, contains hate speech
            or harassment, shares someone else's private information without
            permission, or includes scams or phishing links. Do not use another
            account to get around a restriction.
        </p>
        <p>
            You cannot publish invalid or nearly empty song files, songs for the
            wrong game or exact copies of songs already public in the library.
            Changing only a song's name or instruments can still leave an exact
            copy. You also cannot publish a song with the same notes as one of
            your songs that we hid. There is a daily limit on how many songs you
            can publish. If you publish a remix with a link to the original, the
            original must be public when you publish.
        </p>
        <p>
            Some kinds of text are always refused, such as titles with hidden
            characters and descriptions with links or embedded images. We also
            use an AI model run by Cloudflare for an automatic check of names
            and text other people may see. The account site checks display
            names. The music server checks text such as handles, profile text,
            song titles and descriptions. If we refuse your text, you can edit
            it and try again or
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
        <p>
            We review a report before deciding whether to hide content. We may
            hide or restore songs and profiles or restrict accounts. If we
            restrict your content or account, or if the automatic check refuses
            your text, we explain why in a notice in the app or a refusal
            message where applicable. We also email affected account holders
            about takedowns, hiding decisions and suspensions. When the law
            requires us to explain and we know how to contact you, we explain by
            the time the restriction starts. You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >, even if you have no notice in the app or email.
        </p>
        <p>
            The <a href={resolve('/legal/copyright#repeat-infringement', {})}
                >Repeat Infringer Policy</a
            >
            calls for a person to review your account if you have three active copyright
            strikes. If that review finds repeated infringement, Specy may close your
            account and temporarily block new accounts that use matching sign-in details.
        </p>
    </section>

    <section id="changes">
        <h2>Changes to these Terms</h2>
        <p>
            The version and date at the top of this page change when these Terms
            change. When a new version takes effect, we ask you to accept it
            before you continue using your account at the account site or sign
            in to an app.
        </p>
        <p>
            If you do not accept the new version, you can still download your
            data and close your account from account settings. You can sign in
            to the apps once you accept.
        </p>
    </section>

    <section id="law">
        <h2>Which laws apply and what Specy is responsible for</h2>
        <p>
            Italian law and applicable EU law govern these Terms. You keep the
            consumer protections the law requires and any right the law gives
            you to bring a claim in court.
        </p>
        <p>
            As far as the law allows, Specy is not legally responsible for
            losses caused by other people's content or interruptions beyond
            Specy's reasonable control. Specy remains legally responsible for
            intentional misconduct, gross negligence and anything else for which
            the law prevents Specy from excluding or limiting its liability.
        </p>
    </section>
</LegalPage>

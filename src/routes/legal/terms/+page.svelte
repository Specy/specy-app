<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    title="Terms of Service"
    description="Draft terms for the Specy Hub, Specy Accounts, the music Apps and the Song Library, including the permissions you give when you publish a song."
>
    <nav aria-label="On this page">
        <ul>
            <li><a href="#operator">Who runs these services</a></li>
            <li><a href="#hub">The Hub (specy.app)</a></li>
            <li>
                <a href="#platform"
                    >The Platform and your Account (accounts.specy.app)</a
                >
            </li>
            <li>
                <a href="#music">The music Apps and the Song Library</a>
                <ul>
                    <li>
                        <a href="#song-library-fair-use"
                            >Using the Song Library fairly</a
                        >
                    </li>
                </ul>
            </li>
            <li><a href="#paid">Later paid features</a></li>
            <li><a href="#moderation">Content rules and moderation</a></li>
            <li><a href="#changes">Changes to these Terms</a></li>
            <li><a href="#law">Applicable law and liability</a></li>
        </ul>
    </nav>

    <section id="operator">
        <h2>Who runs these services</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, operates the
            Specy Hub, the Platform that holds your Account, and the Genshin
            Music and Sky Music Apps and their shared music App Service. In
            these Terms, “Specy” means that operator. One set of Terms covers
            all of these services. The sections below say what applies to each
            one.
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
        <h2>The Hub (specy.app)</h2>
        <p>
            The Hub lists Specy's Apps and hosts the blog and these policies.
            You can read it without an Account. Some blog posts embed demos or
            code playgrounds from other sites, and the donation links lead to
            other services. Those sites and services apply their own terms.
        </p>
    </section>

    <section id="platform">
        <h2>The Platform and your Account (accounts.specy.app)</h2>
        <p>
            The Platform holds your Specy Account, which you use to sign in to
            the Apps. You must be at least 16 to create an Account. This minimum
            age is pending legal review.
        </p>
        <p>
            When you create an Account with an email address and password, or
            sign in with Google or Discord for the first time, the Platform asks
            you to accept the current version of these Terms. By accepting them,
            you confirm that you meet the minimum age. The Platform records
            which version you accepted and when. Until you accept, the Platform
            does not sign you in to any App. If you start signing up with Google
            or Discord and do not accept, the Platform removes the unfinished
            Account after 24 hours.
        </p>
        <p>
            Keep your sign-in details secure and contact support if someone else
            uses your Account.
        </p>
        <p>
            You can request deletion in Platform account settings. Closing your
            Account hides your Published Songs and ends access to the Apps
            through that Account. You have 14 days to sign in at the Platform
            and cancel the closure. After 14 days the Platform's scheduled job
            deletes the Account. The music App Service removes its records,
            including Published Songs and Reviews, when it processes the
            deletion. It keeps the Account ID to reject attempts to reuse that
            Account. The <a href={resolve('/legal/privacy#retention', {})}
                >Privacy &amp; Cookie Policy</a
            >
            explains security and legal records that can outlast the Account. Other
            people's existing Downloads stay on their devices.
        </p>
    </section>

    <section id="music">
        <h2>The music Apps and the Song Library</h2>
        <p>
            This section covers Genshin Music (genshin-music.specy.app), Sky
            Music (sky-music.specy.app), the music App Service behind them and
            the Song Library they share. Genshin Music and Sky Music are
            independent fan-made Apps, unaffiliated with HoYoverse or
            thatgamecompany. Game names and marks belong to their respective
            owners.
        </p>

        <h3>Local and Synced Songs</h3>
        <p>
            You can use the music Apps without an Account. A Local Song stays on
            your device. You can sign in to keep private Synced Songs in your
            Account and use them on your other devices. Publishing or writing a
            Review in the Song Library requires an Account.
        </p>

        <h3>The free Song Library</h3>
        <p>
            The Song Library is free and ad-free. You can browse, listen to and
            download Published Songs without an Account, subject to limits that
            help protect the library from bulk copying. Everyone has the same
            access to the Song Library regardless of payments or donations.
        </p>

        <h3 id="song-library-fair-use">Using the Song Library fairly.</h3>
        <p>
            The Song Library is for listening, practising and remixing in the
            music Apps. Do not copy the Song Library or a large part of it, for
            example to fill another song collection, app, website or dataset,
            including one for training AI. Do not use scripts, bots or scrapers
            to read the Song Library, other than through the Apps as offered,
            and do not get around its limits with many Accounts, addresses or
            proxies. The music Apps' code and the specy-client library are open
            source; their licences cover the code, not access to the Song
            Library or its songs. Specy may limit, suspend or close Accounts or
            block access that breaks this rule.
        </p>

        <h3 id="publishing">What you agree to when you publish</h3>
        <p>
            You can publish playable songs recorded or composed in the Apps. The
            Song Library accepts the Apps' song format and excludes rhythm-game
            charts and audio files. Publishing adds a public copy of your song.
            You confirm that you have the rights or permission to publish
            everything in that copy, including the underlying music and
            arrangement, and that you can grant the permissions below. Crediting
            an artist is separate from getting permission to use their work.
        </p>
        <ul>
            <li>
                <strong>Permission for Specy.</strong> You grant Specy a worldwide,
                non-exclusive, royalty-free license to host, display, play back, convert
                between supported games and distribute your Published Song through
                the Song Library. The license ends when the song is taken down or
                permanently removed. You can take down a song you published.
            </li>
            <li>
                <strong>Permission for people using the Song Library.</strong>
                You grant them a worldwide, non-exclusive, royalty-free license to
                download, play and practise your Published Song in the music Apps,
                make a Remix and publish that Remix in the Song Library if they meet
                these Terms and have any other rights needed. If your Published Song
                comes down, they can keep their existing local Downloads and keep
                playing and practising them in the Apps. Any use beyond these permissions
                needs separate permission unless the law allows it. This draft leaves
                other permissions for a new or existing Remix after the original comes
                down open for legal review.
            </li>
        </ul>
    </section>

    <section id="paid">
        <h2>Later paid features</h2>
        <p>
            Specy offers no paid features today. If Specy later offers paid sync
            or paid App features, they will have separate terms, which you will
            see before you pay. The Song Library stays free.
        </p>
    </section>

    <section id="moderation">
        <h2>Content rules and moderation</h2>
        <p>
            These rules apply to everything you make public through the Platform
            and the music Apps, such as display names, App Profiles, Published
            Songs and Reviews. Do not publish content that infringes copyright
            or trademarks, impersonates anyone, contains hate speech or
            harassment, shares someone else's private information without
            permission, or includes scams or phishing links. Do not use another
            Account to bypass a restriction.
        </p>
        <p>
            The music App Service rejects invalid or nearly empty song files,
            songs for the wrong game and exact copies of songs already public in
            the library. Changing a song's name or instruments alone can still
            leave an exact copy. The service also rejects notes already hidden
            under the same Account and applies a daily publishing limit. If you
            publish a Remix with a link to its original, the original must be
            public when you publish.
        </p>
        <p>
            Fixed rules reject some public text, such as titles with invisible
            control characters and descriptions with links or embedded images.
            An automated Text Check, which uses Cloudflare Workers AI's Clef
            models, checks text people may see. The Platform checks display
            names. The music App Service checks text such as handles, profile
            text, song titles and descriptions. If your text is refused, you can
            revise it and try again or
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >.
        </p>
        <p>
            Specy reviews reports and may hide or restore songs and profiles or
            restrict Accounts. Specy reviews a report before it decides whether
            to hide content. When Specy restricts your content or Account, or
            the automated check refuses your text, you receive the reasons in an
            in-App Notice or refusal message where applicable. The Platform also
            emails affected Account holders about takedowns, hiding decisions
            and suspensions. Where the law requires it and Specy knows how to
            contact you, it provides the reasons by the time the restriction is
            imposed. You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >, even if you have no Notice or email.
        </p>
        <p>
            The <a href={resolve('/legal/copyright#repeat-infringement', {})}
                >Repeat Infringer Policy</a
            >
            calls for human review at three active copyright strikes. After review,
            Specy may close an Account for repeated infringement and temporarily block
            it from signing up again.
        </p>
    </section>

    <section id="changes">
        <h2>Changes to these Terms</h2>
        <p>
            The version and date at the top of this page change when these Terms
            change. When a new version takes effect, the Platform asks you to
            accept it before you continue using your Account at the Platform or
            sign in to an App.
        </p>
        <p>
            If you do not accept the new version, you can still download your
            data and close your Account from the Platform's account settings.
            The Platform does not sign you in to the Apps until you accept.
        </p>
    </section>

    <section id="law">
        <h2>Applicable law and liability</h2>
        <p>
            Italian law and applicable EU law govern these Terms. You keep any
            mandatory consumer protections and right to bring a claim in a court
            that the law gives you.
        </p>
        <p>
            To the extent the law allows, Specy is not liable for losses caused
            by third-party content or interruptions beyond its reasonable
            control. These Terms preserve liability for intentional misconduct,
            gross negligence and any other liability that the law protects from
            exclusion or limitation.
        </p>
    </section>
</LegalPage>

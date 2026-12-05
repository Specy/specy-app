<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    title="Terms of Service"
    description="Draft terms for Specy Accounts, the music Apps and the Song Library, including the permissions you give when you publish a song."
>
    <section>
        <h2>Who runs these services</h2>
        <p>
            [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]], Italy, operates the
            Specy Hub, the Platform that holds your Account, and the Genshin
            Music and Sky Music Apps and their shared music App Service. In
            these Terms, “Specy” means that operator.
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

    <section>
        <h2>Accounts and private songs</h2>
        <p>
            You must be at least 16 to create an Account. This minimum age is
            proposed and pending legal review. Under these draft Terms, the
            Platform will ask about your age and record which version you accept
            and when. It will ask you to accept a new version before you
            continue using your Account. Keep your sign-in details secure and
            contact support if someone else uses your Account.
        </p>
        <p>
            You can use the music Apps without an Account. A Local Song stays on
            your device. You can sign in to keep private Synced Songs in your
            Account and use them on your other devices. Publishing or writing a
            Review in the Song Library requires an Account.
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

    <section>
        <h2>The free Song Library</h2>
        <p>
            The Song Library is free and ad-free. You can browse, listen to and
            download Published Songs without an Account, subject to limits that
            help protect the library from bulk copying. If Specy later offers
            paid sync or paid App features, they will have separate terms.
            Everyone has the same access to the Song Library regardless of
            payments or donations.
        </p>
        <p>
            Genshin Music and Sky Music are independent fan-made Apps,
            unaffiliated with HoYoverse or thatgamecompany. Game names and marks
            belong to their respective owners.
        </p>
    </section>

    <section id="publishing">
        <h2>What you agree to when you publish</h2>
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

    <section id="moderation">
        <h2>Content rules and moderation</h2>
        <p>
            Do not publish content that infringes copyright or trademarks,
            impersonates anyone, contains hate speech or harassment, shares
            someone else's private information without permission, or includes
            scams or phishing links. Do not use another Account to bypass a
            restriction.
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
            The Platform and music App Service use Cloudflare Workers AI's Clef
            models for an automated Text Check of text people may see, including
            display names, handles and song titles. If your text is refused, you
            can revise it and try again or request human review under the
            planned procedure.
        </p>
        <p>
            Specy reviews reports and may hide or restore songs and profiles or
            restrict Accounts. Specy reviews a report before it decides whether
            to hide content. Under the draft procedure, you will receive reasons
            for a restriction, including automated refusals, through an in-App
            Notice or refusal message where applicable. The Platform will also
            email affected Account holders about takedowns, hiding decisions and
            suspensions. Where the law requires it and Specy knows how to
            contact you, it will provide the reasons by the time the restriction
            is imposed. You can
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >, even if you have no Notice or email.
        </p>
        <p>
            The proposed <a
                href={resolve('/legal/copyright#repeat-infringement', {})}
                >Repeat Infringer Policy</a
            >
            provides for closing Accounts for repeated copyright infringement and
            temporarily blocking them from signing up again.
        </p>
    </section>

    <section>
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

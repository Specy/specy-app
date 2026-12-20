<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-20"
    title="Music Terms"
    description="How to use our music apps (such as Genshin Music and Sky Music) and the free Song Library, including what you can share, publish and remix."
>
    <p>
        Our music apps (including Genshin Music and Sky Music) are independent
        fan projects and are not affiliated with game publishers such as
        HoYoverse or thatgamecompany. Game names and trademarks belong to their
        owners. We may have to change or withdraw an app, a feature or songs if
        a game publisher or rights holder asks us to, or if the law requires it.
    </p>
    <p>
        The Music Terms apply to our music apps alongside the <a
            href={resolve('/legal/terms', {})}>Terms of Service</a
        >. We ask you to accept these Terms once when you sign in. If they
        change, we ask again at your next sign-in. If you decline, you can still
        use our music apps signed out. See
        <a href={resolve('/legal/music/privacy#download', {})}
            >how to get your music data</a
        >.
    </p>

    <section id="sharing">
        <h2>Your synced content and shared links</h2>
        <p>
            You can keep songs and other data on your device without an account.
            When you sign in and save songs or other data to your account, you
            let us store and sync them across your devices. They stay private to
            your account unless you share them.
        </p>
        <p>
            Keep your own copies of the songs you care about. Songs kept only on
            your device can be lost if your browser clears the site’s data, and
            we cannot promise that synced songs will never be lost. You can
            download your songs in the app.
        </p>
        <p>
            Before sharing a link, make sure you have the rights to let us
            deliver what you share (such as a song or arrangement) to anyone
            with the link. You let recipients access the current version,
            including later edits, and save a copy on their device. Sharing a
            link does not give recipients permission to republish or
            redistribute it.
        </p>
        <p>
            To end the link, stop sharing, delete the shared item or keep it
            only on your device. This leaves saved copies on other devices. See <a
                href={resolve('/legal/music/privacy#sharing', {})}
                >what the link reveals and when it stops working</a
            >.
        </p>
    </section>

    <section id="song-library-fair-use">
        <h2>Using the Song Library</h2>
        <p>
            The Song Library is free and ad-free. Anyone can browse, listen and
            download. We may limit how many different songs you open each day.
            Donations give no extra access. Sign in to publish or review songs.
        </p>
        <p>
            Use the apps to open songs. Do not scrape the Library or use bots or
            scripts to access it. Do not copy songs in bulk, including for other
            collections, services or AI training datasets. Do not bypass limits
            with extra accounts, addresses or proxies. Open-source licences for
            the apps and their client software cover the code only. We may block
            access for misuse. These rules do not limit rights the law gives
            you.
        </p>
    </section>

    <section id="publishing">
        <h2>Publishing songs and remixes</h2>
        <p>
            Publishing creates a public copy. You must hold the rights or
            permission to publish every part, including the underlying music and
            arrangement, and to grant both licences below. Crediting an artist
            alone gives you no permission. Ownership stays with the rights
            holders.
        </p>
        <p>
            Both licences are worldwide, non-exclusive and royalty-free. Uses
            beyond those listed below require separate permission unless the law
            allows them.
        </p>
        <ul>
            <li>
                You let us host, display, play, convert between supported games,
                distribute and analyse the song (for example, for search,
                previews, moderation, statistics and improving our apps) while
                it remains published in the Library. We can also keep a copy
                while the song is hidden or while we need it to handle a report,
                legal claim or dispute.
            </li>
            <li>
                You let other players download, play, practise, convert between
                supported games and remix the song in the apps. They can publish
                remixes in the Library if they meet these Terms and have any
                other rights they need.
            </li>
        </ul>
        <p>
            If you voluntarily take your song down, players can keep playing and
            practising copies already downloaded. Players can keep authorised
            remixes they already made, including those published in the Library.
            New remixes and new publications need separate rights. If we remove
            a song for copyright infringement, we review related remixes and
            copies. If a publisher did not have the rights to a song, they could
            not grant permission to reuse or remix it.
        </p>
    </section>

    <section id="moderation">
        <h2>What we check and when we intervene</h2>
        <p>
            Songs appear in the Library as soon as they are published. We do not
            review them first, and our checks do not mean we have approved a
            song or confirmed who holds its rights. Songs, credits and remix
            links come from the people who publish them and can be wrong.
        </p>
        <p>
            Publish only playable songs made for the right game. We may refuse
            or remove unsupported formats, broken or empty files, duplicates and
            reposts of songs we previously removed from your account. Publishing
            limits may apply.
        </p>
        <p>
            We may restrict formatting, links or embedded media in titles and
            descriptions. We may also use automated checks on public text,
            including handles, profiles and song details. You can edit refused
            text and try again.
        </p>
        <p>
            We review reports under the <a
                href={resolve('/legal/terms#moderation', {})}>content rules</a
            >. We can end a shared link or hide or restore songs and profiles.
            You can
            <a href={resolve('/legal/copyright#illegal-content', {})}
                >report content</a
            >
            or
            <a href={resolve('/legal/copyright#contest', {})}
                >ask for human review</a
            >, even without a notice.
            <a href={resolve('/legal/copyright#repeat-infringement', {})}
                >Three active copyright strikes</a
            > trigger a human review.
        </p>
    </section>
</LegalPage>

<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-17"
    title="Music Terms"
    description="How to use Genshin Music, Sky Music and the free Song Library, including what you can share, publish and remix."
>
    <p>
        Genshin Music and Sky Music are independent fan projects. Neither is
        affiliated with HoYoverse or thatgamecompany. Game names and trademarks
        belong to their owners.
    </p>
    <p>
        The Music Terms apply to both apps alongside the <a
            href={resolve('/legal/terms', {})}>Specy Terms of Service</a
        >. We ask you to accept these Terms once for both apps when you sign in.
        If they change, we ask again at your next sign-in. If you decline, you
        can still use both apps signed out. See
        <a href={resolve('/legal/music/privacy#download', {})}
            >how to get your music data</a
        >.
    </p>

    <section id="sharing">
        <h2>Your songs and shared links</h2>
        <p>
            You can keep songs on your device without an account. When you sign
            in and save songs to your account, you let Specy store and sync them
            across your devices. Only you can open them unless you share them.
        </p>
        <p>
            Before sharing a link, make sure you have the rights to let Specy
            deliver the music and arrangement to anyone with the link. You let
            recipients play the current version, including later edits, and save
            a copy on their device. They need separate permission to share or
            publish it unless the law allows it.
        </p>
        <p>
            To end the link, stop sharing, delete the song or keep it only on
            your device. This leaves saved copies on other devices. See <a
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
            access for misuse. These rules preserve any exceptions the law gives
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
                You let Specy host, display, play, convert between the two games
                and distribute the song through the Library until it comes down.
            </li>
            <li>
                You let other players download, play, practise, convert between
                games and remix the song in the apps. They can publish remixes
                in the Library if they meet these Terms and have any other
                rights they need.
            </li>
        </ul>
        <p>
            If you voluntarily take your song down, players can keep playing and
            practising copies already downloaded. Players can keep authorised
            remixes they already made, including those published in the Library.
            New remixes and new publications need separate rights. If we remove
            a song for copyright infringement, we review related remixes and
            copies. You cannot rely on permission the publisher never had.
        </p>
    </section>

    <section id="moderation">
        <h2>What we check and when we intervene</h2>
        <p>
            Publish playable songs recorded or composed in the apps. We exclude
            audio files, rhythm-game charts, invalid or nearly empty files,
            songs for the wrong game and exact duplicates, even if renamed or
            played with different instruments. Do not repost the same notes as a
            song we hid from your account. Daily publishing limits apply. If you
            link a remix to its original, the original must be public when you
            publish the remix.
        </p>
        <p>
            We reject hidden characters in titles and links or embedded images
            in descriptions. Cloudflare’s AI checks public text, including
            handles, profiles and song details. You can edit refused text and
            try again.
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

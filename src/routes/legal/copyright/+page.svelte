<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-17"
    title="Copyright &amp; Legal Takedown"
    description="Report copyright infringement or other illegal content to Specy without an account. Learn how to challenge a decision and how copyright strikes work."
>
    <section id="contact">
        <h2>How to send a report</h2>
        <p>
            To report a shared song link, a Song Library entry, a public profile
            or other content on Specy, Genshin Music or Sky Music, email <a
                href="mailto:legal@specy.app">legal@specy.app</a
            > in English or Italian. Anyone can send a report and you do not need
            an account.
        </p>
    </section>

    <nav aria-label="On this page">
        <ul>
            <li><a href="#illegal-content">What to include in a report</a></li>
            <li><a href="#decision">What happens after a report</a></li>
            <li><a href="#contest">Ask for human review</a></li>
            <li>
                <a href="#repeat-infringement">How we count copyright strikes</a
                >
            </li>
            <li><a href="#dsa-contact">Proposed EU DSA contact</a></li>
        </ul>
    </nav>

    <section id="illegal-content">
        <h2>What to include in a report</h2>
        <p>
            If you are <a
                href="mailto:legal@specy.app?subject=Illegal%20content%20report"
                >reporting illegal content by email</a
            >
            under Article 16 of the
            <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng"
                >EU Digital Services Act (DSA)</a
            >, include these four details.
        </p>
        <ol>
            <li>
                The exact URL of each item, including the shared link if that is
                how you opened the song. Identify the part you are reporting and
                add the song or profile ID if you know it.
            </li>
            <li>
                Why you believe the content is illegal. Explain what happened
                and include relevant evidence. You can name the law if you know
                it.
            </li>
            <li>
                Your name and email address, unless the exception below applies.
            </li>
            <li>
                A statement such as “I believe in good faith that the
                information and claims in this report are accurate and
                complete.”
            </li>
        </ol>
        <p>
            If you report a child sexual abuse or exploitation offence under
            Articles 3 to 7 of Directive 2011/93/EU, you can leave out your name
            and contact details. We still see the email address you send from.
            You can use one that does not identify you.
        </p>
        <p>
            Leave out unrelated personal information. Do not attach abusive
            material. See <a href={resolve('/legal/privacy#legal-notices', {})}
                >how we use report details</a
            >.
        </p>

        <h3>Copyright</h3>
        <p>
            Identify the original work, who owns it and the rights you believe
            were infringed. For example, say whether the claim concerns the
            composition or a particular arrangement. Link to the original if
            possible. Explain which parts each song or remix uses and why you
            believe that use is unauthorised. If you represent a rights holder,
            explain your authority to act for them.
        </p>

        <h3>Trademarks and impersonation</h3>
        <p>
            For a trademark, include the mark, its owner, where it is protected
            and any registration number. Explain how the content uses it or
            misleads people. If you represent the owner, show your permission.
            For impersonation, tell us who the person claims to be and point out
            the misleading details.
        </p>
        <p>
            You can also report violations of our <a
                href={resolve('/legal/terms#moderation', {})}>content rules</a
            > in the app.
        </p>
    </section>

    <section id="decision">
        <h2>What happens after a report</h2>
        <p>
            We review reports promptly and impartially. If you give an
            electronic contact address, we confirm receipt and send our decision
            and ways to challenge it without undue delay. We tell you if we used
            automated tools to process the report or decide the outcome.
        </p>
        <p>
            We can end a shared link, hide a song or restrict a profile. If we
            remove a song for copyright infringement, we also review related
            copies and remixes to see which use the disputed material and
            whether they have independent permission or a legal exception.
        </p>
        <p>
            We explain restrictions in the app or in a refusal message where
            available. We also email affected account holders about takedowns,
            decisions to hide content and suspensions. Ending a shared link can
            leave you without an in-app notice. When the law requires an
            explanation and we know how to reach you, we provide it by the time
            the restriction starts.
        </p>
        <p>
            Our statement of reasons explains what we restricted, where and for
            how long, the facts, the law or rule involved and how to challenge
            the decision. It says whether we acted on a report or our own
            investigation and whether we used automated tools. We identify a
            reporter only when strictly necessary.
        </p>
    </section>

    <section id="contest">
        <h2>Ask for human review</h2>
        <p>
            <a
                href="mailto:legal@specy.app?subject=Request%20for%20human%20review"
                >Email a request for human review</a
            > if we rejected your report, refused text automatically, ended a link,
            restricted content or your account, or added a strike. You can ask even
            if you received no notice.
        </p>
        <p>
            Explain what we got wrong. Include relevant links, any notice or
            error message and evidence such as permission to use a song. Tell us
            if you believe a legal exception applies.
        </p>
        <p>
            You can also go to court. Where the DSA gives you access to an
            internal complaints process or a certified out-of-court dispute
            settlement body, our decision explains how to use it.
        </p>
    </section>

    <section id="repeat-infringement">
        <h2>How we count copyright strikes</h2>
        <p>
            For songs and profiles in the Library, one substantiated copyright
            notice counts as one strike per affected account, even if it covers
            several songs. We tell you your strike count and how to challenge
            the decision. A strike stays active for up to three years from the
            notice. We reverse it if your challenge succeeds.
        </p>
        <p>
            At three active strikes, a person reviews the takedowns and
            challenges. Suspending or closing your whole Specy account requires
            a separate human review that finds repeated or serious violations.
            If we find repeated infringement, we may temporarily block new
            registrations using matching sign-in details.
        </p>
    </section>

    <section id="dsa-contact">
        <h2>Proposed EU Digital Services Act contact</h2>
        <p>
            <a href="mailto:legal@specy.app">legal@specy.app</a> is Specy’s
            proposed single point of contact under Articles 11 and 12 of the
            <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng"
                >EU Digital Services Act (DSA)</a
            >. It is proposed as the contact for users, EU Member State
            authorities, the European Commission and the European Board for
            Digital Services.
        </p>
    </section>
</LegalPage>

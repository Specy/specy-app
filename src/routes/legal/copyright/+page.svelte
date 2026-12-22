<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';
</script>

<LegalPage
    version="2026-12-22"
    title="Copyright &amp; Legal Takedown"
    description="Report copyright infringement or other illegal content without an account. Learn how to challenge a decision and how copyright strikes work."
>
    <section id="contact">
        <h2>How to send a report</h2>
        <p>
            To report a shared link, published content, a public profile or
            other material on our websites or apps (such as the Song Library in
            our music apps), email <a href="mailto:legal@specy.app"
                >legal@specy.app</a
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
            <li><a href="#dsa-contact">EU DSA contact</a></li>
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
            >, include at least these four details.
        </p>
        <ol>
            <li>
                The exact URL of each item (including any shared link). Identify
                the part you are reporting and add any item or profile ID if you
                know it.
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
            You are responsible for the accuracy of your report. A report you
            know to be false can make you liable for the harm it causes.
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
            were infringed (for example, a musical composition, arrangement,
            artwork or text). Link to the original if possible. Explain which
            parts the reported content (such as a song or remix) uses and why
            you believe that use is unauthorised. If you represent a rights
            holder, explain your authority to act for them.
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
            We can end a shared link, remove or hide published content, or limit
            what a profile or account can do. We suspend a whole account only as
            our <a href={resolve('/legal/terms#moderation', {})}>Terms</a>
            describe. Hidden content stays out of public view until we restore it.
            An ended link cannot be restored. If your challenge succeeds, you can
            share the item again to get a new link. If we remove content after a copyright
            report, we may also review related published copies or derivative works
            (such as remixes) to see which use the disputed material and whether they
            have independent permission or a legal exception. To make sure a copy
            is removed, include its link in your report. After a copyright report
            about a song, we may also refuse the same song if someone tries to publish
            it again from any account. If we refuse a song you have the right to publish,
            <a href="#contest">ask for human review</a>.
        </p>
        <p>
            We explain restrictions in the app or in a refusal message where
            available. We also email affected account holders about takedowns,
            decisions to hide content and suspensions. If we end one of your
            shared links, the app may show no message, so we email you the
            reasons. When the law requires an explanation and we know how to
            reach you, we provide it by the time the restriction starts.
        </p>
        <p>
            Our statement of reasons explains what we restricted, where and for
            how long, the facts, the law or rule involved and how to challenge
            the decision. It says whether we acted on a report or our own
            investigation and whether we used automated tools. We name the
            reporter only when strictly necessary, for example when a rights
            holder’s identity is needed to judge a challenge. We give a reporter
            the account details of the person they reported only if a court or
            authority orders it, or if we need to share those details to defend
            ourselves against a legal claim.
        </p>
    </section>

    <section id="contest">
        <h2>Ask for human review</h2>
        <p>
            <a
                href="mailto:legal@specy.app?subject=Request%20for%20human%20review"
                >Email a request for human review</a
            > if we rejected your report, refused a song or text automatically, ended
            a link, restricted content or your account, limited or blocked your access
            to the Library, blocked a new registration, or added a strike. You can
            ask even if you received no notice.
        </p>
        <p>
            Explain what we got wrong. Include relevant links, any notice or
            error message and evidence (such as permission to use the material).
            Tell us if you believe a legal exception applies. A person reads
            your request and emails you the decision. The restriction stays in
            place until then.
        </p>
    </section>

    <section id="repeat-infringement">
        <h2>How we count copyright strikes</h2>
        <p>
            For published content, profiles and shared links, when we accept a
            copyright report, each account whose content it covers normally gets
            one strike. This applies even if the report names several items from
            the same account. A report against a song does not by itself give a
            strike to people who remixed it. We tell you your strike count and
            how to challenge the decision. A strike stays active for up to three
            years from the date of the report. We reverse it if your challenge
            succeeds.
        </p>
        <p>
            At three active strikes, or sooner when infringement is serious or
            large in scale, a person reviews the takedowns and challenges. For
            copyright strikes, we only suspend your whole account after that
            review finds repeated or serious violations. If we find repeated
            infringement, we may block new registrations using matching sign-in
            details for up to three years.
        </p>
    </section>

    <section id="dsa-contact">
        <h2>EU Digital Services Act contact</h2>
        <p>
            <a href="mailto:legal@specy.app">legal@specy.app</a> is our single
            point of contact under Articles 11 and 12 of the
            <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng"
                >EU Digital Services Act (DSA)</a
            > for users, EU Member State authorities, the European Commission and
            the European Board for Digital Services. You can contact us in English
            or Italian.
        </p>
    </section>
</LegalPage>

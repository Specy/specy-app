<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';

    const illegalContentTemplate = [
        'Where the content appears: [exact link for each item]',
        'Why I believe it is illegal: [facts and relevant details]',
        'Name and email: [unless the exception below applies]',
        'Good-faith statement: I believe in good faith that the information and allegations in this notice are accurate and complete.',
    ].join('\n\n');
</script>

<LegalPage
    title="Copyright &amp; Legal Takedown"
    description="Draft instructions for reporting copyright infringement or other illegal content in Specy's Song Library and for contesting a removal."
>
    <nav aria-label="On this page">
        <ul>
            <li>
                <a href="#contact">Legal contact for users and authorities</a>
            </li>
            <li>
                <a href="#illegal-content"
                    >Report illegal content or impersonation</a
                >
            </li>
            <li><a href="#us-copyright">Send a U.S. copyright notice</a></li>
            <li>
                <a href="#contest">Contest a restriction</a>
                <ul>
                    <li>
                        <a href="#counter-notice"
                            >Counter a U.S. copyright removal</a
                        >
                    </li>
                </ul>
            </li>
            <li><a href="#repeat-infringement">Repeat Infringer Policy</a></li>
        </ul>
    </nav>

    <section id="contact">
        <h2>Legal contact for users and authorities</h2>
        <p>
            The proposed Single Point of Contact under Articles 11 and 12 of the
            EU Digital Services Act (DSA) is
            <a href="mailto:legal@specy.app">legal@specy.app</a>. Users, EU
            Member State authorities, the European Commission and the European
            Board for Digital Services can write directly in Italian or English.
        </p>
        <p>
            Specy's operator is [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]],
            Italy. This procedure covers content in the Song Library and public
            profiles in Genshin Music and Sky Music. The Hub hosts these
            policies. The Platform handles restrictions on your Account.
        </p>
    </section>

    <section id="illegal-content">
        <h2>Report illegal content or impersonation</h2>
        <p>
            Under the draft Article 16 procedure you can
            <a href="mailto:legal@specy.app?subject=Illegal%20content%20notice"
                >email an illegal content notice</a
            >
            without an Account. Copy and fill in these four fields.
        </p>
        <pre class="notice-template">{illegalContentTemplate}</pre>
        <p>
            Add the song or profile ID if you have it. If a link contains
            several items, identify the part you are reporting. Explain the
            facts that make you believe the content is illegal. You can cite a
            law if you know it. Leave out unrelated private information and do
            not attach abusive material.
        </p>
        <p>
            You may omit your name and contact details for reports of child
            sexual abuse or exploitation offences under Articles 3 to 7 of
            Directive 2011/93/EU. Email shows the address you send from. You can
            choose to send from an address that does not identify you. If we
            restrict the content, we share your identity in the statement of
            reasons only when it is strictly necessary.
        </p>
        <p>
            For a trademark complaint, identify the mark and its owner, where it
            is protected, any registration number, and how the material uses it
            or confuses people. If you act for the owner, include your authority
            to do so. For impersonation, identify who is being impersonated and
            point out the name, claim or other detail that makes the profile
            misleading. You can also use the App's report option for violations
            of the <a href={resolve('/legal/terms#moderation', {})}
                >content rules</a
            >.
        </p>
        <p>
            If you give an electronic contact address, the draft procedure
            provides for acknowledging receipt and sending you the decision and
            available ways to challenge it without undue delay. Specy will
            assess notices promptly and impartially and tell you if automated
            tools were used to process the notice or make the decision. You can
            <a href="#contest">ask a person to review the decision</a>.
            <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng"
                >Read the Digital Services Act</a
            >.
        </p>
    </section>

    <section id="us-copyright">
        <h2>Send a U.S. copyright notice</h2>
        <p>
            If you own a copyright or are authorized to act for the owner of the
            right at issue, you can
            <a href="mailto:legal@specy.app?subject=U.S.%20copyright%20notice"
                >email a U.S. copyright notice</a
            >. This is the interim legal contact. Specy has no registered U.S.
            DMCA Designated Agent. [[DMCA_AGENT_DETAILS — not registered yet]]
        </p>
        <p>
            For a notice under 17 U.S.C. § 512(c)(3), include all of the
            following.
        </p>
        <ol>
            <li>Your physical or electronic signature.</li>
            <li>
                Identify the copyrighted work. If one notice covers several
                works at a single online location, you can give a representative
                list.
            </li>
            <li>
                Identify the material you want removed or disabled and give
                enough information to find it, such as the exact URL for each
                Published Song and the song ID if you have it.
            </li>
            <li>
                Give your name, mailing address, telephone number and email
                address if available.
            </li>
            <li>
                State that you believe in good faith that the use you report is
                unauthorized by the copyright owner, its agent, or the law.
            </li>
            <li>
                State that the notice is accurate and, under penalty of perjury,
                that you are authorized to act for the owner of the exclusive
                right you say was infringed.
            </li>
        </ol>
        <p>
            If Specy removes or disables material in response to a U.S.
            copyright notice under this draft procedure, it will promptly notify
            the uploader. The notice will include the reason, any strike and
            instructions for submitting a counter-notice.
        </p>
        <p>
            <a href="https://www.copyright.gov/512/"
                >U.S. Copyright Office guidance on notices and counter-notices</a
            >
        </p>
    </section>

    <section id="contest">
        <h2>Contest a restriction</h2>
        <p>
            You can
            <a
                href="mailto:legal@specy.app?subject=Request%20for%20human%20review"
                >ask for human review</a
            >
            of a rejected notice, a restriction on your song, profile or Account,
            or an automated Text Check refusal. Include the notice reference or refusal
            message if you have it, the song or profile link if relevant, what you
            want reviewed and why you think the decision was wrong. You can ask even
            if you have no Notice or email. Include relevant links and details. Leave
            out unrelated private information and do not attach abusive material.
        </p>
        <p>
            Under the draft process, if Specy restricts access to material or an
            Account because of illegal content or a breach of the Terms, the
            affected person will receive the reasons in an in-App Notice or
            refusal message where applicable. The Platform also emails affected
            Account holders about takedowns, hiding decisions and suspensions.
            Where the law requires it and Specy knows how to contact the
            affected person, Specy will provide reasons by the time it imposes
            the restriction. This includes automated Text Check refusals.
        </p>
        <p>
            The statement of reasons will cover the restriction and, where
            relevant, its scope and duration. It explains what happened, whether
            the restriction followed a notice or Specy's own investigation,
            which law or Term applies and why, whether automated tools were
            used, and how to challenge the decision. For a DSA statement, Specy
            will identify the reporter only if strictly necessary.
        </p>
        <p>
            You can also seek a court remedy. Where the DSA gives you access to
            an internal complaint system or a certified out-of-court dispute
            settlement body, the decision will explain how to use it.
        </p>

        <h3 id="counter-notice">Counter a U.S. copyright removal</h3>
        <p>
            If your material was removed or disabled over a U.S. copyright claim
            and you believe this was a mistake or the wrong material was
            identified, you can
            <a
                href="mailto:legal@specy.app?subject=U.S.%20copyright%20counter-notice"
                >email a counter-notice</a
            >
            under 17 U.S.C. § 512(g). This is the interim legal contact. Specy has
            no registered U.S. DMCA Designated Agent.
        </p>
        <p>Include the following.</p>
        <ol>
            <li>Your physical or electronic signature.</li>
            <li>
                Identify the removed or disabled material and give its exact URL
                or other location before it was removed. Include the notice
                reference if you have it.
            </li>
            <li>
                State under penalty of perjury that you believe in good faith
                that the material was removed or disabled because of a mistake
                or a misidentification.
            </li>
            <li>
                Give your legal name, physical address and telephone number.
            </li>
            <li>
                Consent to the jurisdiction of the U.S. federal district court
                for the district that covers your address. If your address is
                outside the United States, consent to the jurisdiction of any
                U.S. federal district where Specy may be found. State that you
                will accept service of process from the person who sent the
                original notice or their agent.
            </li>
        </ol>
        <p>
            Under this draft procedure, Specy forwards a copy of a valid
            counter-notice to the claimant. The copy includes your legal name,
            physical address, telephone number, signature and consent to
            jurisdiction. The claimant may be outside the EU, including in the
            United States. Read the
            <a href={resolve('/legal/privacy#legal-notices', {})}
                >privacy information on legal notices</a
            >
            before submitting.
        </p>
        <p>
            Specy will promptly forward the counter-notice and tell the claimant
            that we plan to restore the material or end the restriction. The
            draft U.S. process provides for restoration between 10 and 14
            business days after receipt of a valid counter-notice, unless the
            claimant first tells Specy that they have filed a court action
            seeking an order to keep the uploader from infringing through that
            material.
        </p>
    </section>

    <section id="repeat-infringement">
        <h2>Repeat Infringer Policy</h2>
        <p>
            A qualifying copyright takedown can result in a strike. You will be
            told the number of strikes on your Account and how to contest the
            takedown. A successful challenge reverses the associated strike. The
            rule for counting strikes when one notice covers several songs is
            pending.
        </p>
        <p>
            At three active copyright strikes, a person reviews your Account’s
            takedowns and any challenges you have made. If the review finds
            repeated infringement, Specy may suspend or close your Account and
            temporarily block new registrations that match your sign-in details.
            The
            <a href={resolve('/legal/privacy#legal-notices', {})}
                >privacy policy</a
            > explains the proposed retention period.
        </p>
    </section>
</LegalPage>

<style lang="scss">
    .notice-template {
        margin-top: 0.7rem;
        margin-bottom: 0.9rem;
        padding: 0.85rem 1rem;
        border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent);
        border-radius: var(--radius-2xl);
        background: color-mix(in srgb, var(--accent) 6%, transparent);
        font-family: var(--code-font), monospace;
        font-size: 0.92em;
        white-space: pre-wrap;
    }
</style>

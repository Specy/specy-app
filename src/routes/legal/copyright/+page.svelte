<script lang="ts">
    import { resolve } from '$app/paths';
    import LegalPage from '../LegalPage.svelte';

    const illegalContentTemplate = [
        'Where the content appears\n[exact link for each item]',
        'Why I believe it is illegal\n[facts and relevant details]',
        'My name and email address\n[unless the exception below applies]',
        'Good-faith statement\nI believe in good faith that the information and claims in this report are accurate and complete.',
    ].join('\n\n');
</script>

<LegalPage
    title="Copyright &amp; Legal Takedown"
    description="Draft instructions for reporting copyright infringement, impersonation or other illegal content in the Song Library or on public profiles, and asking Specy to review a decision."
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
                <a href="#contest">Ask a person to review a decision</a>
                <ul>
                    <li>
                        <a href="#counter-notice"
                            >Send a U.S. copyright counter-notice</a
                        >
                    </li>
                </ul>
            </li>
            <li>
                <a href="#repeat-infringement"
                    >Copyright strikes and repeat infringement</a
                >
            </li>
        </ul>
    </nav>

    <section id="contact">
        <h2>Legal contact for users and authorities</h2>
        <p>
            Anyone can email <a href="mailto:legal@specy.app">legal@specy.app</a
            >
            directly in Italian or English. This includes EU Member State authorities,
            the European Commission and the European Board for Digital Services. This
            email address is the proposed Single Point of Contact under Articles 11
            and 12 of the EU Digital Services Act (DSA).
        </p>
        <p>
            Specy's operator is [[OPERATOR_LEGAL_NAME]], [[OPERATOR_ADDRESS]],
            Italy. These procedures cover content in the Song Library and public
            profiles in Genshin Music and Sky Music. You can read these policies
            on this website. The account site handles restrictions on your
            account.
        </p>
    </section>

    <section id="illegal-content">
        <h2>Report illegal content or impersonation</h2>
        <p>
            You can
            <a href="mailto:legal@specy.app?subject=Illegal%20content%20notice"
                >report illegal content by email</a
            >
            without an account. This is the draft reporting process under Article
            16 of the DSA. Copy these four fields into your email and fill them in.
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
            If you report a child sexual abuse or exploitation offence under
            Articles 3 to 7 of Directive 2011/93/EU, you can leave out your name
            and contact details. We still see the email address you send from.
            You can use an address that does not identify you. If we restrict
            the content, we include your identity in the explanation of the
            decision (the statement of reasons) only when doing so is strictly
            necessary.
        </p>
        <p>
            To report a trademark issue, tell us what the trademark is, who owns
            it, where it is protected and its registration number if it has one.
            Explain how the content uses the trademark or confuses people. If
            you are acting for the owner, show that you have permission to do
            so. To report impersonation, tell us who the profile is pretending
            to be. Point out the name, claim or other detail that makes it
            misleading. You can also use the report option in the app for
            violations of the <a href={resolve('/legal/terms#moderation', {})}
                >content rules</a
            >.
        </p>
        <p>
            If you give an email address or another electronic contact address,
            the draft process says Specy will confirm that it received your
            report and send you the decision and any ways to challenge it
            without undue delay. Specy will review reports promptly and
            impartially. It will tell you if it used automated tools to process
            your report or make the decision. You can
            <a href="#contest">ask a person to review the decision</a>.
            <a href="https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng"
                >Read the Digital Services Act</a
            >.
        </p>
    </section>

    <section id="us-copyright">
        <h2>Send a U.S. copyright notice</h2>
        <p>
            If you own the copyright or have permission to act for the owner of
            the right you are reporting, you can
            <a href="mailto:legal@specy.app?subject=U.S.%20copyright%20notice"
                >email a U.S. copyright notice</a
            >. This is the temporary legal contact. Specy has no registered U.S.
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
                list of the works there.
            </li>
            <li>
                Identify the material you want removed or blocked. Give Specy
                enough information to find it, such as the exact link to each
                published song and the song ID if you have it.
            </li>
            <li>
                Give your name, mailing address, telephone number and email
                address if available.
            </li>
            <li>
                State that you believe in good faith that the use you are
                reporting is not authorized by the copyright owner, its agent or
                the law.
            </li>
            <li>
                State that the information in the notice is accurate. State,
                under penalty of perjury, that you have permission to act for
                the owner of the exclusive right you say was infringed.
            </li>
        </ol>
        <p>
            If Specy removes material or blocks access to it in response to a
            U.S. copyright notice under this draft process, it will promptly
            tell the person who uploaded it. Specy will explain why it took
            action, list any strike it added to the account and explain how to
            send a counter-notice.
        </p>
        <p>
            <a href="https://www.copyright.gov/512/"
                >U.S. Copyright Office guidance on notices and counter-notices</a
            >
        </p>
    </section>

    <section id="contest">
        <h2>Ask a person to review a decision</h2>
        <p>
            You can
            <a
                href="mailto:legal@specy.app?subject=Request%20for%20human%20review"
                >ask a person to review a decision</a
            >
            if Specy rejected your report, restricted your song, profile or account,
            or if the automatic check of names and text refused something you entered.
            Tell us what you want reviewed and why you think the decision was wrong.
            Include any relevant links and details, such as the link to your song
            or profile. Include the notice reference or refusal message if you have
            it. You can ask even if you did not get a notice in the app or by email.
            Leave out unrelated private information and do not attach abusive material.
        </p>
        <p>
            Under the draft process, if Specy restricts access to your material
            or account because of illegal content or a violation of the Terms,
            it will explain why in a notice in the app or a refusal message,
            where applicable. The account site also emails affected account
            holders about takedowns, decisions to hide content and suspensions.
            If the law requires it and Specy knows how to contact you, Specy
            will explain why by the time it puts the restriction in place. This
            includes refusals from the automatic check of names and text.
        </p>
        <p>
            The explanation of the decision is called a statement of reasons. It
            explains what Specy restricted and, when relevant, who or what the
            restriction affects, where it applies and how long it will last. It
            explains whether Specy acted after receiving a report or after its
            own investigation, which law or part of the Terms applies and why,
            whether Specy used automated tools and how to challenge the
            decision. In a statement of reasons under the DSA, Specy identifies
            the person who reported the content only if strictly necessary.
        </p>
        <p>
            You can also ask a court to resolve the dispute. If the DSA gives
            you access to Specy's own system for reviewing complaints (an
            internal complaint system), the decision will explain how to use it.
            If the DSA gives you access to a certified out-of-court dispute
            settlement body, the decision will explain how to use it too. This
            is an independent organization certified to help resolve disputes
            without going to court.
        </p>

        <h3 id="counter-notice">Send a U.S. copyright counter-notice</h3>
        <p>
            You can send a counter-notice under 17 U.S.C. § 512(g) if Specy
            removed your material or blocked access to it because of a U.S.
            copyright claim and you believe there was a mistake or the wrong
            material was identified.
        </p>
        <p>
            Under this draft process, Specy sends a copy of your valid
            counter-notice to the person who sent the original copyright notice. <strong
                >They will get your legal name, physical address, telephone
                number and signature. You agree that they can take you to U.S.
                federal court.</strong
            >
            The copy also includes your consent to that court's jurisdiction. The
            person who receives it may be outside the EU, including in the United
            States. Read the
            <a href={resolve('/legal/privacy#legal-notices', {})}
                >privacy information on legal notices</a
            > before you send a counter-notice.
        </p>
        <p>
            Include the following. A statement under penalty of perjury can
            carry legal penalties if you knowingly make a false statement.
        </p>
        <ol>
            <li>Your physical or electronic signature.</li>
            <li>
                Identify the material Specy removed or blocked. Give the exact
                link or other location where it appeared before the removal or
                restriction. Include the notice reference if you have it.
            </li>
            <li>
                State under penalty of perjury that you believe in good faith
                that Specy removed the material or blocked access to it by
                mistake or because the wrong material was identified.
            </li>
            <li>
                Give your legal name, physical address and telephone number.
            </li>
            <li>
                State that you agree to let the U.S. federal district court for
                the district that covers your address hear the case. If your
                address is outside the United States, give that consent for any
                U.S. federal district court in a district where Specy may be
                found. State that you will accept service of process from the
                person who sent the original notice or their agent. This means
                you agree to receive the court papers from them.
            </li>
        </ol>
        <p>
            Send these details by
            <a
                href="mailto:legal@specy.app?subject=U.S.%20copyright%20counter-notice"
                >emailing a counter-notice</a
            >. This is the temporary legal contact. Specy has no registered U.S.
            DMCA Designated Agent.
        </p>
        <p>
            Specy will promptly send the counter-notice to the person who sent
            the original notice and tell them it plans to restore the material
            or end the restriction. Under the draft U.S. process, Specy will
            restore the material or end the restriction 10 to 14 business days
            after it receives a valid counter-notice, unless that person tells
            Specy before then that they filed a court case. The case must ask
            for an order to stop the uploader from infringing copyright through
            that material.
        </p>
    </section>

    <section id="repeat-infringement">
        <h2>Copyright strikes and repeat infringement</h2>
        <p>
            Under the Repeat Infringer Policy, Specy can add a strike to your
            account after a qualifying copyright takedown. A strike is a record
            of the takedown that counts toward an account review. Specy will
            tell you how many strikes you have and how to challenge the
            takedown. If your challenge succeeds, Specy reverses the strike for
            that takedown. Specy has yet to decide how to count strikes when one
            notice covers several songs.
        </p>
        <p>
            When your account reaches three active copyright strikes, a person
            reviews the takedowns and any challenges you have made. If they find
            that you infringed copyright more than once, Specy may suspend or
            close your account and temporarily block new registrations that
            match your sign-in details. The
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

import { PageHero, PageShell } from "@/components/page-shell"

export default function TermsPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title="Terms of Service">
        <p>
          Effective July 10, 2026. These terms govern use of Dodecanic System,
          its readings, accounts, and Guild membership.
        </p>
      </PageHero>
      <article className="mx-auto max-w-4xl space-y-10 px-6 py-20 leading-7 text-bone/72">
        <section>
          <h2 className="font-display text-2xl text-halo">The Service</h2>
          <p className="mt-4">
            Dodecanic System provides archetypal and educational materials.
            Readings are for reflection and exploration; they are not medical,
            legal, financial, mental-health, or professional advice.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-halo">Guild Membership</h2>
          <p className="mt-4">
            Guild membership is billed at the displayed monthly rate until
            cancelled. You may cancel at any time through your account.
            Cancellation ends future renewals; access remains available through
            the current billing period unless otherwise stated.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-halo">Acceptable Use</h2>
          <p className="mt-4">
            Do not misuse the service, interfere with access, attempt
            unauthorized access, or use member information outside the purposes
            for which it was shared. We may suspend access for material
            violations.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-halo">
            Content & Intellectual Property
          </h2>
          <p className="mt-4">
            The Dodecanic System system, site content, and marks are owned by
            Whole Body Mastery LLC or its licensors. You may use materials for
            personal, non-commercial purposes unless we agree otherwise in
            writing.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-halo">Contact</h2>
          <p className="mt-4">
            Questions about these terms can be sent to hello@dodeca.life.
          </p>
        </section>
      </article>
    </PageShell>
  )
}

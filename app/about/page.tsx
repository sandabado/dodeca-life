import Link from "next/link"

import { PageHero, PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <PageShell bridge="about">
      <PageHero eyebrow="About" title="The Story Behind the System">
        <p>
          Dodecanic System was built by Jesse Gawlik, founder of Whole Body
          Mastery LLC, to give people a clear coordinate for where they fit and
          what they are here to build.
        </p>
      </PageHero>
      <div className="mx-auto max-w-4xl space-y-16 px-6 py-20 text-lg leading-8 text-bone/72">
        <section>
          <p>
            After years studying astrology, Human Design, Gene Keys, Enneagram,
            Tarot, and numerology, Jesse recognized a pattern: every system
            pointed to the same twelve archetypes, expressed through five
            elements.
          </p>
          <p className="mt-5">
            The Dodecanic System unifies them. Twelve Houses. Five elements.
            Five pillars. One architecture.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl text-halo">
            The Feed First Model
          </h2>
          <p className="mt-5">
            The old formula takes more than it gives. WholeBody inverts that
            equation: Coherence, Community, Presence. The creator eats first.
          </p>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              ["Coherence", "The parts speak to each other."],
              ["Community", "The circle holds the work."],
              ["Presence", "The source feeds first."],
            ].map(([title, body]) => (
              <div
                className="rounded-lg border border-halo/15 bg-void/76 p-5"
                key={title}
              >
                <h3 className="font-display text-xl text-bone">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-bone/62">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="font-display text-3xl text-halo">The Ecosystem</h2>
          <div className="mt-5 space-y-4">
            <p>
              <a
                className="text-halo hover:text-halo/75"
                href="https://wholebody.earth"
              >
                wholebody.earth
              </a>{" "}
              is the product suite: pillars, Codex, music, events,
              consultations, and physical builds.
            </p>
            <p>
              <strong className="font-medium text-bone">
                dodeca.life
              </strong>{" "}
              is the discovery layer: readings, Houses, and Guild membership.
            </p>
            <p>
              <a
                className="text-halo hover:text-halo/75"
                href="https://fate.energy"
              >
                fate.energy
              </a>{" "}
              is the calculation engine powering the reading experience.
            </p>
          </div>
        </section>
        <section>
          <h2 className="font-display text-3xl text-halo">The Founder</h2>
          <p className="mt-5">
            Jesse Gawlik is the architect of the Whole Body Constellation. Based
            in Morongo Valley, California, he is building creator-owned,
            sovereignty-first infrastructure through Whole Body Mastery LLC.
          </p>
        </section>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" variant="halo" asChild>
            <Link href="/reading">Get Your Reading →</Link>
          </Button>
          <Button size="lg" variant="plasmaOutline" asChild>
            <Link href="/houses">Explore the Houses →</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  )
}

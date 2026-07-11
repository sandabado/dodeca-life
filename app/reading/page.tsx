import { PageShell } from "@/components/page-shell"
import { StarReadingForm } from "@/components/star-reading-form"

const steps = [
  [
    "01",
    "Enter Data",
    "Birth date, time, and location. Leave the time blank if you do not know it.",
  ],
  [
    "02",
    "Receive Your House",
    "Your House, element, archetype, and pillar appear instantly.",
  ],
  [
    "03",
    "Save & Explore",
    "Create an account to keep your reading and explore the network.",
  ],
] as const

export default function ReadingPage() {
  return (
    <PageShell bridge="reading">
      <section className="relative overflow-hidden px-6 py-20 text-center sm:py-24">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-5xl">
          <p className="font-mono text-xs tracking-[0.3em] text-plasma uppercase">
            Dodecanic Reading
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold text-bone sm:text-6xl">
            Decode Your House
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ghost">
            Enter your birth data. The Dodecahedron maps twelve Houses. Yours is
            written in the coordinates of your arrival.
          </p>

          <section
            className="mx-auto mt-12 max-w-4xl text-left"
            aria-labelledby="how-it-works"
          >
            <h2
              id="how-it-works"
              className="text-center font-display text-2xl text-halo"
            >
              How It Works
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {steps.map(([number, title, body]) => (
                <div
                  className="card-punk hud-frame p-5"
                  key={number}
                >
                  <p className="font-mono text-xs text-plasma">{number}</p>
                  <h3 className="mt-3 font-display text-xl text-bone">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ghost">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="card-punk hud-frame mx-auto mt-12 max-w-4xl p-6 text-left glow-border-plasma backdrop-blur-md sm:p-8">
            <StarReadingForm />
          </div>
          <p className="mt-5 font-mono text-xs text-ghost/50">
            <span className="pulse-dot mr-2" />60 SEC · ENCRYPTED · NO EMAIL REQUIRED
          </p>
        </div>
      </section>
    </PageShell>
  )
}

import Link from "next/link"

import { PlatonicBackground } from "@/components/platonic-background"
import { EarthBridge } from "@/components/earth-bridge"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { StarReadingForm } from "@/components/star-reading-form"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const architecture = [
  {
    symbol: "🜂",
    title: "Element",
    description:
      "Your primary frequency. Fire, Air, Water, Earth, or Ether. Determines how you move energy.",
  },
  {
    symbol: "🧭",
    title: "Archetype",
    description:
      "The role you play in the system. Ignition, Signal, Ground, and more. Determines your function.",
  },
  {
    symbol: "🏛️",
    title: "Pillar",
    description:
      "Where your design manifests: Presence, Press, Studios, Foundation, or Guardian. Determines your output.",
  },
] as const

const featuredHouses = [
  {
    house: "I",
    symbol: "🜂",
    element: "Fire",
    archetype: "Ignition",
    quote: "You begin. You start. You are the spark.",
    implication:
      "You’re designed to initiate projects, lead circles, and be the first mover.",
    pillar: "Presence",
    tone: "text-house-fire border-house-fire/25",
  },
  {
    house: "III",
    symbol: "🜁",
    element: "Air",
    archetype: "Signal",
    quote: "You carry the word. You transmit what needs to be heard.",
    implication:
      "You’re designed to communicate, publish, and carry signal to those who need it.",
    pillar: "Press",
    tone: "text-house-air border-house-air/25",
  },
  {
    house: "IV",
    symbol: "🜃",
    element: "Earth",
    archetype: "Ground",
    quote: "You root the vision. You build what lasts.",
    implication:
      "You’re designed to build foundations, hold land, and create what endures.",
    pillar: "Foundation",
    tone: "text-house-earth border-house-earth/25",
  },
  {
    house: "V",
    symbol: "⊙",
    element: "Ether",
    archetype: "Sovereign",
    quote: "You protect the system. You ensure the work outlasts you.",
    implication:
      "You’re designed to architect trust, shield assets, and hold the container.",
    pillar: "Guardian",
    tone: "text-house-ether border-house-ether/25",
  },
] as const

const guildBenefits = [
  "Dodecanic Reading archive",
  "Monthly virtual gathering (first Tuesday)",
  "Member directory (search by House or Element)",
  "Voting rights on Guild decisions",
  "Direct AMA with Jesse (quarterly)",
  "15% discount on wholebody.earth products",
] as const

const trustSignals = [
  ["🔒", "Zero-Knowledge Encryption", "Your data is yours. We cannot read it."],
  ["🍀", "Feed First Model", "Creators eat before platforms. No extraction."],
  ["🤝", "200+ Members Active", "Growing network of sovereign builders."],
] as const

export default function HomePage() {
  return (
    <>
      <PlatonicBackground
        sections={[
          { id: "hero", solid: "heroDodecahedron" },
          { id: "problem", solid: "dodecahedron" },
          { id: "architecture", solid: "dodecahedron" },
          { id: "glimpse", solid: "dodecahedron" },
          { id: "reading", solid: "dodecahedron" },
          { id: "guild", solid: "dodecahedron" },
        ]}
      />
      <div className="relative z-10 min-h-screen scanlines">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
        <SiteNav />
        <main>
          <section
            id="hero"
            className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden px-6 py-20 text-center sm:py-24"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(176,38,255,0.18),transparent_42%),linear-gradient(180deg,rgba(5,5,5,0.25),rgba(10,10,15,0.75),rgba(5,5,5,0.94))]" />
            <div className="relative mx-auto max-w-4xl [text-shadow:0_2px_24px_rgba(0,0,0,0.88)]">
              <p className="inline-flex items-center gap-2 font-mono text-xs text-flux uppercase sm:text-sm">
                <span className="pulse-dot" /> SYSTEM ONLINE · 200+ NODES ACTIVE
              </p>
              <h1 className="mt-6 font-display text-5xl leading-none font-bold text-bone sm:text-6xl lg:text-7xl">
                <span className="glitch" data-text="Decode Your House">Decode Your House</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-ghost">
                Birth data in. Architecture out. The Dodecanic System maps twelve Houses. Yours is written in the coordinates of your arrival.
              </p>
              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Button className="px-8 py-4" size="lg" variant="default" asChild>
                  <Link href="/reading">
                    <span>Get Your Reading →</span>
                  </Link>
                </Button>
                <Button
                  className="px-8 py-4"
                  size="lg"
                  variant="outline"
                  asChild
                >
                  <Link href="/houses"><span>Explore Houses</span></Link>
                </Button>
              </div>
            </div>
          </section>

          <section
            id="problem"
            className="border-t border-mercury px-6 py-20 text-center"
          >
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display text-3xl text-halo">
                You Were Built for a Specific Purpose.
              </h2>
              <div className="mt-7 space-y-6 text-lg leading-8 text-ghost">
                <p>
                  Most systems tell you who you are after you&apos;ve already
                  started. They categorize. They limit. They sell you labels you
                  didn&apos;t choose.
                </p>
                <p>
                  The Dodecanic System doesn&apos;t tell you what to do. It
                  tells you where you fit. Twelve Houses. Five Elements. One
                  architecture.
                </p>
                <p>
                  When you know your House, you stop forcing the wrong path. You
                  build where the ground is solid.
                </p>
              </div>
              <div className="mx-auto mt-10 h-px w-16 bg-halo/30" />
            </div>
          </section>

          <section
            id="architecture"
            className="border-t border-mercury px-6 py-20 text-center"
          >
            <div className="mx-auto max-w-5xl">
              <h2 className="font-display text-3xl text-halo">
                The Architecture
              </h2>
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {architecture.map((item) => (
                  <Card
                    className="card-punk hud-frame p-7 text-left"
                    key={item.title}
                  >
                    <p className="text-2xl" aria-hidden="true">
                      {item.symbol}
                    </p>
                    <h3 className="mt-4 font-display text-2xl text-bone">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-ghost">
                      {item.description}
                    </p>
                  </Card>
                ))}
              </div>
              <p className="mx-auto mt-8 max-w-3xl text-sm leading-6 text-ghost/70">
                Together, these three coordinates define your Dodecanic System.
              </p>
              <Link
                className="mt-6 inline-block font-mono text-sm text-flux transition hover:text-bone"
                href="/houses"
              >
                Learn How It Maps →
              </Link>
            </div>
          </section>

          <section id="glimpse" className="border-t border-mercury px-6 py-20">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-center font-display text-3xl text-halo">
                A Glimpse of the 12
              </h2>
              <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {featuredHouses.map((house) => (
                  <Card
                    className={`card-punk hud-frame flex min-h-64 flex-col p-6 ${house.tone}`}
                    key={house.house}
                  >
                    <p className="font-mono text-xs tracking-[0.18em] uppercase">
                      {house.symbol} House {house.house} — {house.archetype}
                    </p>
                    <p className="mt-5 flex-1 text-sm leading-6 text-ghost">
                      “{house.quote}”
                    </p>
                    <p className="mt-4 text-xs leading-5 text-ghost/70">
                      {house.implication}
                    </p>
                    <p className="mt-5 font-mono text-xs text-ghost/70">
                      Element: {house.element} · Pillar: {house.pillar}
                    </p>
                  </Card>
                ))}
              </div>
              <p className="mt-8 text-center">
                <Link
                  className="font-mono text-sm text-flux transition hover:text-bone"
                  href="/houses"
                >
                  See All 12 Houses →
                </Link>
              </p>
            </div>
          </section>

          <section
            id="reading"
            className="relative overflow-hidden border-t border-mercury px-6 py-20 text-center"
          >
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl text-halo">
                Discover Your Coordinates
              </h2>
              <p className="mt-6 text-lg leading-8 text-ghost">
                Enter your birth date, time, and location. We calculate your
                House, Element, and Archetype instantly. Your email saves your
                reading for full access.
              </p>
              <div className="card-punk hud-frame mt-10 p-6 text-left backdrop-blur-md sm:p-8">
                <StarReadingForm />
              </div>
              <p className="mt-5 font-mono text-xs text-ghost/50">
                60 SEC · ENCRYPTED · NO EMAIL REQUIRED
              </p>
            </div>
          </section>

          <section id="guild" className="border-t border-mercury px-6 py-20">
            <div className="card-punk hud-frame mx-auto max-w-4xl p-8 text-center sm:p-10">
              <h2 className="font-display text-3xl text-halo">
                Join the Sovereign Network
              </h2>
              <p className="mt-5 text-lg text-ghost">
                Know your House. Meet your people. Build together.
              </p>
              <ul className="mt-9 grid gap-4 text-left font-mono text-sm leading-6 text-ghost md:grid-cols-2">
                {guildBenefits.map((benefit) => (
                  <li className="flex gap-3" key={benefit}>
                    <span className="text-flux" aria-hidden="true">
                      ▸
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <div className="mt-9 border border-mercury bg-void p-6">
                <p className="glow-halo font-mono text-4xl text-halo">$11.11</p>
                <p className="mt-2 text-sm text-ghost">
                  One tier. Cancel anytime. No upsells.
                </p>
              </div>
              <Button
                className="mt-6 w-full"
                size="lg"
                variant="default"
                asChild
              >
                <Link href="/guild">Join the Guild — $11.11/mo →</Link>
              </Button>
              <div className="mt-8 border-t border-mercury pt-6 font-mono text-xs text-ghost/70">
                Already know your House?{" "}
                <Link className="text-flux hover:text-bone" href="/account">
                  Login to your Account →
                </Link>
              </div>
            </div>
          </section>

          <section className="border-t border-mercury px-6 py-20 text-center">
            <div className="mx-auto max-w-5xl">
              <div className="grid gap-6 md:grid-cols-3">
                {trustSignals.map(([symbol, title, description]) => (
                  <div key={title}>
                    <p className="text-2xl" aria-hidden="true">
                      {symbol}
                    </p>
                    <h2 className="mt-4 font-display text-xl text-bone">
                      {title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-ghost">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mx-auto mt-12 h-px w-1/2 bg-halo/30" />
              <p className="mt-8 font-display text-xl text-halo">
                “So It Is Built. So It Holds. So It Is. 🍀”
              </p>
            </div>
          </section>
        </main>
        <EarthBridge />
        <SiteFooter />
      </div>
    </>
  )
}
